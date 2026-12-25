// Everything that decides where money goes. No page code in here, so it can be tested alone.
import { appendGenericCallLeg, createUserKeyring, getUserPublicKeysFromKeyring, ParametersDraftResolver, PayloadBuilder, TransferBuilder, type UserKeyring } from "@anomaorg/anoma-app-sdk";
import { hkdf } from "@noble/hashes/hkdf"; import { sha256 } from "@noble/hashes/sha2";
import { bytesToHex, encodeFunctionData, hexToBytes, parseAbi, type Address, type Hex } from "viem";
import { privateKeyToAccount } from "viem/accounts";

export const EXPECT = { protocolAdapterAddress: "0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b", forwarderAddress: "0x4902fDf89CaA9F5957892367FE6ef2fa65Daa607", genericCallForwarderAddress: "0xd6809e7fee86a353986ddda268d081559b722bcc" } as const;
export const USDT = "0x55d398326f99059fF775485246999027B3197955" as Address, WBNB = "0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c" as Address, ROUTER = "0x10ED43C718714eb63d5aA57B78B54704E256024E" as Address, PERMIT2 = "0x000000000022D473030F116dDEE9F6B43aC78BA3" as Address;
export const ABI = parseAbi(["function approve(address,uint256) returns(bool)", "function allowance(address,address) view returns(uint256)", "function balanceOf(address) view returns(uint256)", "function transfer(address,uint256) returns(bool)", "function getAmountsOut(uint256,address[]) view returns(uint256[])", "function swapExactTokensForETH(uint256,uint256,address[],address,uint256) returns(uint256[])"]);
export const usd = (n: number) => BigInt(Math.round(n * 100)) * 10n ** 16n;
export const DEPOSIT = usd(2), GAS = usd(0.1), FEE_CAP = usd(0.3), FEE_START = usd(0.03);
const same = (a: unknown, b: string) => String(a).toLowerCase() === b.toLowerCase();
const b64 = (b: Uint8Array) => btoa(String.fromCharCode(...b));
export const json = (_: string, v: unknown) => typeof v === "bigint" ? v.toString() : v;

export type Chain = any;
export function readConfig(j: any): Chain {
  const c = j?.configurations?.find((x: any) => x?.chainId === 56);
  if (!c?.enabled || c.testnet) throw new Error("AnomaPay has BNB Chain switched off");
  for (const [k, v] of Object.entries(EXPECT)) if (!same(c[k], v)) throw new Error(`AnomaPay's ${k} has changed. Stopping to be safe.`);
  const t = c.tokens?.find((x: any) => same(x.address, USDT)); if (!t?.feeEnabled || t.decimals !== 18) throw new Error("AnomaPay isn't accepting USDT");
  const key = (h: unknown, n: number) => { const b = hexToBytes(`0x${String(h).replace(/^0x/, "")}`); if (b.length !== n) throw new Error("AnomaPay sent a bad key"); return b; };
  return { ...c, ...EXPECT, network: "bsc", token: { ...t, address: USDT, network: "bsc" }, feePublicKeys: { authorityPublicKey: key(c.feeAuthorityPk, 33), discoveryPublicKey: key(c.feeDiscoveryPk, 33), encryptionPublicKey: key(c.feeEncryptionPk, 33), nullifierKeyCommitment: key(c.feeNullifierKeyCommitment, 32) } };
}
// One random secret per test. The private balance and the match both come from it, so one file recovers both.
export type Kit = { seed: Hex; keys: UserKeyring; match: ReturnType<typeof privateKeyToAccount> };
export function kitFrom(seed: Hex): Kit {
  if (!/^0x[0-9a-f]{64}$/.test(seed)) throw new Error("That isn't a Matchbox recovery file");
  const s = hexToBytes(seed), sub = (info: string) => hkdf(sha256, s, "matchbox/v1", info, 32) as Uint8Array<ArrayBuffer>;
  return { seed, keys: createUserKeyring(sub("private-balance")), match: privateKeyToAccount(bytesToHex(sub("match-1"))) };
}
export type Saved = { kind: "matchbox-recovery"; v: 1; seed: Hex; wallet: Address; amount: string; note: any; made: string };
export function readSaved(text: string): Saved {
  let s: any; try { s = JSON.parse(text); } catch { throw new Error("That isn't a Matchbox recovery file"); }
  if (s?.kind !== "matchbox-recovery" || s.v !== 1 || !/^0x[0-9a-fA-F]{40}$/.test(s.wallet) || !/^\d{1,30}$/.test(s.amount) || String(s.note?.quantity) !== s.amount) throw new Error("That isn't a Matchbox recovery file");
  kitFrom(s.seed); return { ...s, note: { ...s.note, quantity: BigInt(s.note.quantity) } };
}
export function draftDeposit(tb: TransferBuilder, kit: Kit, wallet: Address) {
  const m = tb.client.createMintResources({ userAddress: wallet, forwarderAddress: EXPECT.forwarderAddress, token: USDT, quantity: DEPOSIT, keyring: kit.keys });
  const nonce = crypto.getRandomValues(new Uint8Array(32)), deadline = Math.floor(Date.now() / 1000) + 1800, root = `0x${m.actionTree.toWitness().replace(/^0x/, "")}` as Hex;
  if (!/^0x[0-9a-fA-F]{64}$/.test(root)) throw new Error("Couldn't build the deposit");
  const typed = { domain: { name: "Permit2", chainId: 56, verifyingContract: PERMIT2 }, primaryType: "PermitWitnessTransferFrom" as const,
    types: { EIP712Domain: [{ name: "name", type: "string" }, { name: "chainId", type: "uint256" }, { name: "verifyingContract", type: "address" }], PermitWitnessTransferFrom: [{ name: "permitted", type: "TokenPermissions" }, { name: "spender", type: "address" }, { name: "nonce", type: "uint256" }, { name: "deadline", type: "uint256" }, { name: "witness", type: "Witness" }], TokenPermissions: [{ name: "token", type: "address" }, { name: "amount", type: "uint256" }], Witness: [{ name: "actionTreeRoot", type: "bytes32" }] },
    message: { permitted: { token: USDT, amount: DEPOSIT.toString() }, spender: EXPECT.forwarderAddress, nonce: BigInt(bytesToHex(nonce)).toString(), deadline: String(deadline), witness: { actionTreeRoot: root } } };
  return { note: m.createdResource.encode(), typed, finish: (sig: Hex) => { const s = hexToBytes(sig); if (s.length !== 65) throw new Error("MetaMask sent an unusual signature"); if (s[64] < 27) s[64] += 27; return tb.buildMintParameters(m, { deadline, nonce: b64(nonce), signature: b64(s) }, wallet, USDT, kit.keys); } };
}
export type Strike = { params: any; toMatch: bigint; fee: bigint; gas: bigint };
/** Spend the whole note: `to` gets everything except the fee and, for a match, the slice swapped into BNB for `to`. */
export function draftSpend(tb: TransferBuilder, kit: Kit, chain: Chain, note: any, to: Address, fee: bigint, minBnb: bigint | null): Strike {
  const total = BigInt(note.quantity), gas = minBnb === null ? 0n : GAS, left = total - gas - fee;
  if (fee < 0n || fee > FEE_CAP) throw new Error("AnomaPay's fee is higher than our limit of $0.30"); if (left <= 0n) throw new Error("Not enough left after fees"); if (minBnb !== null && minBnb <= 0n) throw new Error("No BNB price");
  const d = new ParametersDraftResolver(tb, getUserPublicKeysFromKeyring(kit.keys), kit.keys.nullifierKeyPair.nk, chain);
  d.addReceiver({ type: "EvmAddress", address: to, quantity: left, token: chain.token });
  if (gas) d.addReceiver({ type: "EvmAddress", address: EXPECT.genericCallForwarderAddress, quantity: gas, token: chain.token });
  if (fee) d.addReceiver({ type: "AnomaAddress", userPublicKeys: chain.feePublicKeys, quantity: fee, token: chain.token });
  let r = d.build([{ ...note, erc20TokenAddress: USDT, forwarder: EXPECT.forwarderAddress, network: "bsc", chainId: 56 } as any]);
  if (minBnb !== null) r = appendGenericCallLeg(r, { chain, calls: [{ to: USDT, value: 0n, data: encodeFunctionData({ abi: ABI, functionName: "approve", args: [ROUTER, gas] }) }, { to: ROUTER, value: 0n, data: encodeFunctionData({ abi: ABI, functionName: "swapExactTokensForETH", args: [gas, minBnb, [USDT, WBNB], to, BigInt(Math.floor(Date.now() / 1000) + 1800)] }) }] });
  return { params: new PayloadBuilder(r).withAuthorization(kit.keys.authorityKeyPair.privateKey).build(), toMatch: left, fee, gas };
}
/** Ask for the price until the fee inside the payment covers what AnomaPay wants. */
export async function settleFee(quote: (p: any) => Promise<bigint>, draft: (fee: bigint) => Strike): Promise<Strike> {
  let fee = FEE_START;
  for (let i = 0; i < 5; i++) { const s = draft(fee), want = await quote(s.params); if (want < 0n || want > FEE_CAP) throw new Error("AnomaPay's fee is higher than our limit of $0.30"); if (fee >= want && fee <= want * 3n / 2n + usd(0.01)) return s; fee = want + want / 10n + 1n; if (fee > FEE_CAP) fee = FEE_CAP; }
  throw new Error("AnomaPay's fee kept changing. Try again.");
}
export const wire = (p: any) => ({ ...p, resources: p.resources.map((r: any) => Object.fromEntries(Object.entries(r).map(([k, v]: any) => [k, { ...v, resource: Object.fromEntries(Object.entries(v.resource).map(([n, x]) => [n.replace(/[A-Z]/g, (l) => "_" + l.toLowerCase()), x])) }]))) });
export { TransferBuilder };
