import { appendGenericCallLeg, createUserKeyring, getUserPublicKeysFromKeyring, ParametersDraftResolver, PayloadBuilder, TransferBuilder } from "@anomaorg/anoma-app-sdk";
import { Digest, randomBytes } from "@anomaorg/arm-bindings";
import { encodeFunctionData, parseAbi, type Address, type Hex } from "viem";
import { generatePrivateKey, privateKeyToAddress } from "viem/accounts";

const API = "https://pay.v2.prod.heliax.app", RPC = "https://bsc-dataseed.bnbchain.org";
// What we read and checked earlier. If AnomaPay ever answers something else, stop.
export const EXPECT = { protocolAdapterAddress: "0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b", forwarderAddress: "0x4902fDf89CaA9F5957892367FE6ef2fa65Daa607", genericCallForwarderAddress: "0xd6809e7fee86a353986ddda268d081559b722bcc" } as const;
const USDT = "0x55d398326f99059fF775485246999027B3197955" as Address, WBNB = "0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c" as Address, ROUTER = "0x10ED43C718714eb63d5aA57B78B54704E256024E" as Address;
const usd = (n: number) => BigInt(Math.round(n * 100)) * 10n ** 16n, same = (a: unknown, b: string) => String(a).toLowerCase() === b.toLowerCase();
const bytes = (h: string) => Uint8Array.from((h.replace(/^0x/, "").match(/../g) ?? []).map((x) => parseInt(x, 16)));
const b64 = (b: Uint8Array) => btoa(String.fromCharCode(...b));
const big = (_: string, v: unknown) => typeof v === "bigint" ? v.toString() : v;
const log: string[] = [], out = document.getElementById("out")!, bar = document.getElementById("status")!;
function line(ok: boolean | null, title: string, detail = "") {
  log.push(`${ok === null ? "INFO" : ok ? "PASS" : "FAIL"} ${title}${detail ? ": " + detail : ""}`);
  const li = document.createElement("li"), b = document.createElement("b"), p = document.createElement("span"); li.className = ok === null ? "" : ok ? "ok" : "bad"; b.textContent = title; p.textContent = detail; li.append(b, p); out.append(li);
}
// A plain timer, because some previews and extensions wrap fetch and choke on an AbortSignal.
const within = <T,>(p: Promise<T>, ms: number) => Promise.race([p, new Promise<never>((_, no) => setTimeout(() => no(new Error("No answer in time")), ms))]);
async function call(path: string, body?: unknown): Promise<any> {
  const r = await within(fetch(API + path, { method: body ? "POST" : "GET", headers: body ? { "content-type": "application/json" } : {}, body: body ? JSON.stringify(body, big) : undefined, credentials: "omit", referrerPolicy: "no-referrer" }), 60000);
  const t = await r.text(); if (!r.ok) throw new Error(`${r.status} ${t.slice(0, 700)}`); try { return JSON.parse(t); } catch { return t; }
}
async function step(name: string, f: () => Promise<string>) { bar.textContent = name + "…"; try { line(true, name, await f()); return true; } catch (e) { line(false, name, e instanceof Error ? e.message : String(e)); return false; } }

async function run() {
  out.textContent = ""; log.length = 0; let c: any;
  if (!await step("AnomaPay answers", async () => { const j = await call("/configuration/all"); c = j.configurations?.find((x: any) => x.chainId === 56); if (!c?.enabled) throw new Error("BNB Chain is not switched on"); for (const [k, v] of Object.entries(EXPECT)) if (!same(c[k], v)) throw new Error(`${k} changed to ${String(c[k])}`); if (!c.tokens.some((t: any) => same(t.address, USDT) && t.feeEnabled)) throw new Error("USDT is not accepted"); return "Same addresses we checked. USDT is accepted."; })) return done();
  const tok = { ...c.tokens.find((t: any) => same(t.address, USDT)), address: USDT, network: "bsc" };
  const chain: any = { ...c, network: "bsc", feePublicKeys: { authorityPublicKey: bytes(c.feeAuthorityPk), discoveryPublicKey: bytes(c.feeDiscoveryPk), encryptionPublicKey: bytes(c.feeEncryptionPk), nullifierKeyCommitment: bytes(c.feeNullifierKeyCommitment) } };
  // Throwaway keys, made here and forgotten when the page closes. They never hold money.
  let tb!: TransferBuilder, note: any, dep: any; const me = createUserKeyring(), pub = getUserPublicKeysFromKeyring(me), match = privateKeyToAddress(generatePrivateKey());
  if (!await step("Privacy kit starts on this laptop", async () => { tb = await TransferBuilder.init(c.transferLogicVerifyingKey);
    const wallet = privateKeyToAddress(generatePrivateKey()), m = tb.client.createMintResources({ userAddress: wallet, forwarderAddress: chain.forwarderAddress, token: USDT, quantity: usd(5), keyring: me });
    const sig = new Uint8Array(65).fill(1); sig[64] = 27; dep = tb.buildMintParameters(m, { deadline: Math.floor(Date.now() / 1000) + 1800, nonce: b64(randomBytes()), signature: b64(sig) }, wallet, USDT, me);
    const r = tb.client.createTransferResource({ forwarderAddress: chain.forwarderAddress, quantity: usd(5), receiverPublicKeys: pub, token: USDT }).withNonce(Digest.fromBytes(randomBytes()));
    note = { ...r.encode(), erc20TokenAddress: USDT, forwarder: chain.forwarderAddress, network: "bsc", chainId: 56 }; return "Ready."; })) return done();
  // The kit no longer says how its resources are spelled on the wire, so try both and report which one is understood.
  const snake = (t: any) => ({ ...t, resources: t.resources.map((r: any) => Object.fromEntries(Object.entries(r).map(([k, v]: any) => [k, { ...v, resource: Object.fromEntries(Object.entries(v.resource).map(([n, x]) => [n.replace(/[A-Z]/g, (l) => "_" + l.toLowerCase()), x])) }]))) });
  let shape = "";
  const ask = async (path: string, wrap: (t: any) => unknown, t: any) => { const errs: string[] = []; for (const s of shape ? [shape] : ["snake", "camel"]) { try { const j = await call(path, wrap(s === "snake" ? snake(t) : t)); shape = s; return j; } catch (e) { errs.push(`[${s}] ${e instanceof Error ? e.message : e}`); } } throw new Error(errs.join(" | ")); };
  const price = async (t: unknown) => { const f = await ask("/transactions/bsc/estimate-fee", (transaction) => ({ feeToken: USDT.toLowerCase(), transaction }), t); const d = f.token?.decimals ?? 18, n = (x: unknown) => Number(x ?? 0) / 10 ** d; return `$${n(f.baseFee).toFixed(4)} base, $${n(f.percentageFee).toFixed(4)} percentage (${shape}). Raw: ${JSON.stringify(f).slice(0, 300)}`; };
  const build = (gas: number) => { const d = new ParametersDraftResolver(tb, pub, me.nullifierKeyPair.nk, chain); d.addReceiver({ type: "EvmAddress", address: match, quantity: usd(2), token: tok });
    if (gas) d.addReceiver({ type: "EvmAddress", address: chain.genericCallForwarderAddress, quantity: usd(gas), token: tok });
    d.addReceiver({ type: "AnomaAddress", userPublicKeys: chain.feePublicKeys, quantity: usd(0.05), token: tok });
    let r = d.build([note]);
    if (gas) { const abi = parseAbi(["function approve(address,uint256) returns(bool)", "function swapExactTokensForETH(uint256,uint256,address[],address,uint256) returns(uint256[])"]);
      r = appendGenericCallLeg(r, { chain, calls: [{ to: USDT, value: 0n, data: encodeFunctionData({ abi, functionName: "approve", args: [ROUTER, usd(gas)] }) }, { to: ROUTER, value: 0n, data: encodeFunctionData({ abi, functionName: "swapExactTokensForETH", args: [usd(gas), minOut(gas), [USDT, WBNB], match, BigInt(Math.floor(Date.now() / 1000) + 1800)] }) }] }); }
    return new PayloadBuilder(r).withAuthorization(me.authorityKeyPair.privateKey).build(); };
  await step("Price to put $5 in", () => price(dep));
  await step("Price to light a $2 match", () => price(build(0)));
  if (rate) await step("Price to light a $2 match with BNB for fees inside", () => price(build(0.3))); else line(false, "Match with BNB for fees", "No BNB price, so not tried.");
  await step("How long a match takes", async () => JSON.stringify(await ask("/transactions/bsc/estimate-duration", (t) => t, build(0))).slice(0, 300));
  if (rate) await step("AnomaPay understands the match with BNB inside", async () => JSON.stringify(await ask("/transactions/bsc/estimate-duration", (t) => t, build(0.3))).slice(0, 300));
  done();
}
let rate = 0n; // BNB (wei) for $1, from PancakeSwap itself
const minOut = (gas: number) => rate * BigInt(Math.round(gas * 100)) / 100n * 95n / 100n;
async function getRate() { const data = encodeFunctionData({ abi: parseAbi(["function getAmountsOut(uint256,address[]) view returns(uint256[])"]), functionName: "getAmountsOut", args: [usd(1), [USDT, WBNB]] });
  try { const r = await within(fetch(RPC, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_call", params: [{ to: ROUTER, data }, "latest"] }) }), 15000); const h = (await r.json()).result as Hex; if (/^0x[0-9a-f]{256}$/.test(h)) rate = BigInt("0x" + h.slice(-64)); } catch { rate = 0n; } }
function done() { bar.textContent = log.some((l) => l.startsWith("FAIL")) ? "Finished. Some checks failed, which is useful to know." : "Finished. Everything passed."; (document.getElementById("copy") as HTMLButtonElement).hidden = false; btn.disabled = false; btn.textContent = "Run again"; }
const btn = document.getElementById("go") as HTMLButtonElement;
if (window.top !== window.self) { btn.disabled = true; bar.textContent = "This is a preview, so it can't reach AnomaPay. Download the file, then open it from your Downloads folder in Chrome."; }
btn.onclick = async () => { btn.disabled = true; try { await getRate(); await run(); } catch (e) { line(false, "Unexpected", String(e)); done(); } };
document.getElementById("copy")!.onclick = async (e) => { const t = log.join("\n"), b = e.currentTarget as HTMLButtonElement; try { await navigator.clipboard.writeText(t); b.textContent = "Copied"; } catch { const a = document.getElementById("raw") as HTMLTextAreaElement; a.hidden = false; a.value = t; a.select(); b.textContent = "Press Ctrl+C"; } };
