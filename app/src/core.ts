// Everything that decides where money goes. No page code in here, so it can be tested alone.
import { appendGenericCallLeg, attachNullifiers, deserializeResourcesPayload, getOwnedCreatedResources, pickNonEphemeralResources, createUserKeyring, getUserPublicKeysFromKeyring, ParametersDraftResolver, PayloadBuilder, TransferBuilder, type UserKeyring } from "@anomaorg/anoma-app-sdk";
import { NullifierKey, Resource } from "@anomaorg/arm-bindings";
import { hkdf } from "@noble/hashes/hkdf"; import { sha256 } from "@noble/hashes/sha2";
import { bytesToHex, encodeFunctionData, hexToBytes, parseAbi, type Address, type Hex } from "viem";
import { privateKeyToAccount, type PrivateKeyAccount } from "viem/accounts";

export const EXPECT = { protocolAdapterAddress: "0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b", forwarderAddress: "0x4902fDf89CaA9F5957892367FE6ef2fa65Daa607", genericCallForwarderAddress: "0xd6809e7fee86a353986ddda268d081559b722bcc" } as const;
export const USDT = "0x55d398326f99059fF775485246999027B3197955" as Address, WBNB = "0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c" as Address, ROUTER = "0x10ED43C718714eb63d5aA57B78B54704E256024E" as Address, PERMIT2 = "0x000000000022D473030F116dDEE9F6B43aC78BA3" as Address;
export const ABI = parseAbi(["function approve(address,uint256) returns(bool)", "function allowance(address,address) view returns(uint256)", "function balanceOf(address) view returns(uint256)", "function transfer(address,uint256) returns(bool)", "function getAmountsOut(uint256,address[]) view returns(uint256[])", "function getAmountsIn(uint256,address[]) view returns(uint256[])", "function swapETHForExactTokens(uint256,address[],address,uint256) payable returns(uint256[])", "function swapExactTokensForETH(uint256,uint256,address[],address,uint256) returns(uint256[])"]);
export const usd = (n: number) => BigInt(Math.round(n * 100)) * 10n ** 16n;
export const GAS = usd(0.1), FEE_CAP = usd(0.3), FEE_START = usd(0.03);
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
// The whole box comes back from one wallet signature. Each match is its own key, and nothing public ties them together.
export const HOME = "usematchbox.vercel.app";
export const openingWords = (wallet: Address) => `Open my Matchbox\n\nThis signature is the key to your box and your matches. Anyone who gets it can take what's inside.\n\nOnly sign it on ${HOME}\n\nWallet: ${wallet.toLowerCase()}`;
export type Kit = { keys: UserKeyring; journal: Uint8Array<ArrayBuffer>; match(n: number): PrivateKeyAccount; secret(n: number): Hex };
/** Only r and s are used: wallets disagree about the last byte. */
export function kitFrom(signature: Hex, wallet: Address): Kit {
  const sig = hexToBytes(signature); if (sig.length !== 65) throw new Error("This kind of wallet isn't supported yet. Use an ordinary MetaMask account.");
  const sub = (info: string) => hkdf(sha256, sig.subarray(0, 64), "matchbox/v2/" + wallet.toLowerCase(), info, 32) as Uint8Array<ArrayBuffer>;
  const secret = (n: number): Hex => { if (!Number.isSafeInteger(n) || n < 1) throw new Error("bad match number"); return bytesToHex(sub("match-" + n)); };
  return { keys: createUserKeyring(sub("box")), journal: sub("journal"), secret, match: (n) => privateKeyToAccount(secret(n)) };
}
export type Note = any; // an encoded AnomaPay note that belongs to this box
export const total = (n: Note[]) => n.reduce((s, x) => s + BigInt(x.quantity), 0n);
const plain = (h: string) => h.replace(/^0x/i, "").toLowerCase();
/** Turn the finder's answer into spendable notes. Anything that isn't exactly our USDT on our contracts is ignored. */
export async function readNotes(kit: Kit, tags: any, chain: Chain): Promise<{ id: string; note: Note }[]> {
  const mine = (tags?.resources ?? []).filter((r: any) => r?.chain === 56 && plain(String(r.contract)) === plain(EXPECT.protocolAdapterAddress)).flatMap((r: any) => r.resources ?? []).map((x: any) => ({ payload: `0x${plain(String(x.resource_payload?.blob ?? ""))}` as Hex, transactionHash: `0x${plain(String(x.transaction_hash))}`, transactionTimestamp: 0, chainId: 56 }));
  const open = pickNonEphemeralResources(await deserializeResourcesPayload(kit.keys.encryptionKeyPair.privateKey, mine)).filter((r) => plain(r.erc20TokenAddress) === plain(USDT) && plain(r.forwarder) === plain(EXPECT.forwarderAddress) && r.encoded.quantity > 0n);
  const seen = new Set<string>(); return attachNullifiers(open, new NullifierKey(kit.keys.nullifierKeyPair.nk)).map((r) => ({ id: plain(r.nullifierHex), note: r.encoded as Note })).filter((x) => !seen.has(x.id) && seen.add(x.id));
}
export function noteId(kit: Kit, note: Note): string { return plain(Resource.decode(note).nullifier(new NullifierKey(kit.keys.nullifierKeyPair.nk)).toHex()); }
/** Notes this payment leaves for us: the change. */
export const change = (kit: Kit, params: any): Note[] => getOwnedCreatedResources(params.resources.flatMap((r: any) => r.created ? [r.created] : []), kit.keys.encryptionKeyPair.publicKey).map((x: any) => x.resource);
export function draftDeposit(tb: TransferBuilder, kit: Kit, wallet: Address, amount: bigint) {
  if (amount <= 0n) throw new Error("Nothing to put in");
  const m = tb.client.createMintResources({ userAddress: wallet, forwarderAddress: EXPECT.forwarderAddress, token: USDT, quantity: amount, keyring: kit.keys });
  const nonce = crypto.getRandomValues(new Uint8Array(32)), deadline = Math.floor(Date.now() / 1000) + 1800, root = `0x${m.actionTree.toWitness().replace(/^0x/, "")}` as Hex;
  if (!/^0x[0-9a-fA-F]{64}$/.test(root)) throw new Error("Couldn't build the deposit");
  const typed = { domain: { name: "Permit2", chainId: 56, verifyingContract: PERMIT2 }, primaryType: "PermitWitnessTransferFrom" as const,
    types: { EIP712Domain: [{ name: "name", type: "string" }, { name: "chainId", type: "uint256" }, { name: "verifyingContract", type: "address" }], PermitWitnessTransferFrom: [{ name: "permitted", type: "TokenPermissions" }, { name: "spender", type: "address" }, { name: "nonce", type: "uint256" }, { name: "deadline", type: "uint256" }, { name: "witness", type: "Witness" }], TokenPermissions: [{ name: "token", type: "address" }, { name: "amount", type: "uint256" }], Witness: [{ name: "actionTreeRoot", type: "bytes32" }] },
    message: { permitted: { token: USDT, amount: amount.toString() }, spender: EXPECT.forwarderAddress, nonce: BigInt(bytesToHex(nonce)).toString(), deadline: String(deadline), witness: { actionTreeRoot: root } } };
  return { note: m.createdResource.encode(), typed, finish: (sig: Hex) => { const s = hexToBytes(sig); if (s.length !== 65) throw new Error("MetaMask sent an unusual signature"); if (s[64] < 27) s[64] += 27; return tb.buildMintParameters(m, { deadline, nonce: b64(nonce), signature: b64(s) }, wallet, USDT, kit.keys); } };
}
const tooDear = (cap: bigint) => `AnomaPay's fee is higher than our limit of $${(Number(cap / 10n ** 16n) / 100).toFixed(2)}`;
/** Leaving must never be blocked by a busy day, so taking money out may cost more, and the owner is asked first. */
export const EXIT_CAP = usd(2);
export type Strike = { params: any; toMatch: bigint; fee: bigint; gas: bigint };
/** Pay `give` to `to`. For a match, also swap a small slice into BNB for `to`. The rest comes back to the box as change. */
export function draftSpend(tb: TransferBuilder, kit: Kit, chain: Chain, notes: Note[], to: Address, give: bigint, fee: bigint, minBnb: bigint | null, cap = FEE_CAP): Strike {
  const gas = minBnb === null ? 0n : GAS, left = give;
  if (fee < 0n || fee > cap) throw new Error(tooDear(cap)); if (give <= 0n || give + gas + fee > total(notes)) throw new Error("There isn't enough in your box for that."); if (minBnb !== null && minBnb <= 0n) throw new Error("No BNB price right now. Try again.");
  const d = new ParametersDraftResolver(tb, getUserPublicKeysFromKeyring(kit.keys), kit.keys.nullifierKeyPair.nk, chain);
  d.addReceiver({ type: "EvmAddress", address: to, quantity: left, token: chain.token });
  if (gas) d.addReceiver({ type: "EvmAddress", address: EXPECT.genericCallForwarderAddress, quantity: gas, token: chain.token });
  if (fee) d.addReceiver({ type: "AnomaAddress", userPublicKeys: chain.feePublicKeys, quantity: fee, token: chain.token });
  let r = d.build(notes.map((note) => ({ ...note, erc20TokenAddress: USDT, forwarder: EXPECT.forwarderAddress, network: "bsc", chainId: 56 }) as any));
  if (minBnb !== null) r = appendGenericCallLeg(r, { chain, calls: [{ to: USDT, value: 0n, data: encodeFunctionData({ abi: ABI, functionName: "approve", args: [ROUTER, gas] }) }, { to: ROUTER, value: 0n, data: encodeFunctionData({ abi: ABI, functionName: "swapExactTokensForETH", args: [gas, minBnb, [USDT, WBNB], to, BigInt(Math.floor(Date.now() / 1000) + 1800)] }) }] });
  return { params: new PayloadBuilder(r).withAuthorization(kit.keys.authorityKeyPair.privateKey).build(), toMatch: left, fee, gas };
}
/** Ask for the price until the fee inside the payment covers what AnomaPay wants. */
export async function settleFee(quote: (p: any) => Promise<bigint>, draft: (fee: bigint) => Strike, cap = FEE_CAP): Promise<Strike> {
  let fee = FEE_START;
  for (let i = 0; i < 5; i++) { const s = draft(fee), want = await quote(s.params); if (want < 0n || want > cap) throw new Error(tooDear(cap)); if (fee >= want && fee <= want * 3n / 2n + usd(0.01)) return s; fee = want + want / 10n + 1n; if (fee > cap) fee = cap; }
  throw new Error("AnomaPay's fee kept changing. Try again.");
}
export const wire = (p: any) => ({ ...p, resources: p.resources.map((r: any) => Object.fromEntries(Object.entries(r).map(([k, v]: any) => [k, { ...v, resource: Object.fromEntries(Object.entries(v.resource).map(([n, x]) => [n.replace(/[A-Z]/g, (l) => "_" + l.toLowerCase()), x])) }]))) });
export { TransferBuilder };
