// The real box. Reads and moves real USDT on BNB Smart Chain through AnomaPay. There is no server of ours.
import * as C from "./core"; import { DOORWORDS } from "./signin/door"; import { decodeFunctionResult, encodeFunctionData, formatUnits, bytesToHex, isAddress, type Address, type Hex, type PrivateKeyAccount } from "viem";
const API = "https://pay.v2.prod.heliax.app", FIND = "https://galileo.v2.prod.heliax.app", RPC = "https://bsc-dataseed.bnbchain.org";
/** The most one box can hold, in cents. Small on purpose while Matchbox is new. */
export const MOST = 6000;
export class Say extends Error {}
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms)), hex = (b: Uint8Array) => bytesToHex(b).slice(2), low = (a: string) => a.toLowerCase();
const within = <T,>(p: Promise<T>, ms: number) => Promise.race([p, new Promise<never>((_, no) => setTimeout(() => no(new Say("That took too long. Check your connection and try again.")), ms))]);
export const cents = (v: bigint) => Number(v / 10n ** 16n), wei = (c: number) => BigInt(c) * 10n ** 16n;
export interface Lit { n: number; size: number; at: number; done?: boolean }
type Journal = { v: 1; next: number; matches: Lit[]; notes: C.Note[] };
type Eth = { request(a: { method: string; params?: unknown[] }): Promise<any>; on?(e: string, f: () => void): void; who?: string };
/** Your side is asked about here when your wallet has no node of its own. It is never the one asked about a match. */
export const MYSIDE = "https://bsc-rpc.publicnode.com";

export function explain(e: any): string {
  if (e instanceof Say) return e.message; if (e?.signin) return DOORWORDS; if (e?.code === 4001 || /user (rejected|denied)/i.test(String(e?.message))) return "You said no in your wallet. Nothing happened.";
  const m = String(e?.message ?? ""); if (/insufficient funds/i.test(m)) return "Your wallet needs a little BNB for the network fee."; if (/451|region/i.test(m)) return "AnomaPay isn't available where you are, so Matchbox can't open here.";
  if (/^(AnomaPay|There isn't|No BNB|Nothing to|This kind)/.test(m)) return m; return "That didn't go through. Nothing was sent twice. Check your connection and try again.";
}

/** Asked before anything else, so nobody connects a wallet only to find the door shut. */
export async function ready(): Promise<void> {
  let r: Response; try { r = await within(fetch(API + "/configuration/all", { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" }), 20000); } catch { throw new Say("AnomaPay isn't answering right now. Try again in a few minutes."); }
  if (r.status === 451) throw new Say("AnomaPay isn't available where you are, so you can't open a box here. You can still press Let me play."); if (!r.ok) throw new Say("AnomaPay is having a moment. Try again in a few minutes."); C.readConfig(await r.json());
}

export class Real {
  inside = 0n; live: Lit | null = null; usdt = 0n; bnb = 0n; main = { usdt: 0n, bnb: 0n }; stale = false; step: (s: string) => void = () => {};
  private j: Journal = { v: 1, next: 1, matches: [], notes: [] }; private chain!: C.Chain; private tb!: C.TransferBuilder; private kit!: C.Kit;
  private constructor(readonly me: Address, private eth: Eth) {}
  /** Signed in with email. Their wallet lives behind the sign-in, so we do the wallet chores for them. */
  get who() { return this.eth.who; }
  private get mail() { return !!this.eth.who; }
  get history() { return this.j.matches.filter((m) => m.done).slice(-6).reverse(); }
  get account(): PrivateKeyAccount { if (!this.live) throw new Say("No match is lit."); return this.kit.match(this.live.n); }
  /** Four letters that name this box, without giving anything away. The same wallet must always show the same four. */
  get mark() { return this.kit.match(1).address.slice(2, 6).toUpperCase(); }
  addressOf(n: number) { return this.kit.match(n).address; }

  static async open(step: (s: string) => void, eth: Eth): Promise<Real> {
    step(eth.who ? "Opening your box" : "Waiting for your wallet");
    const [a] = await eth.request({ method: "eth_requestAccounts" }) as Address[]; if (!a) throw new Say("Your wallet didn't share an account."); const r = new Real(low(a) as Address, eth); r.step = step;
    await r.network(); step("Talking to AnomaPay"); r.chain = C.readConfig(await r.api("/configuration/all")); r.tb = await C.TransferBuilder.init(r.chain.transferLogicVerifyingKey);
    const words = C.openingWords(r.me), sign = async () => await eth.request({ method: "personal_sign", params: [bytesToHex(new TextEncoder().encode(words)), r.me] }) as Hex;
    step(eth.who ? "Opening your box" : "Sign in your wallet to open your box. It's free and moves nothing."); const one = await sign(), known = r.stored(); r.kit = C.kitFrom(one, r.me);
    if (!known) { if (!eth.who) step("Once more, to be sure your wallet can always open it again"); const two = await sign(); if (one.slice(0, 130) !== two.slice(0, 130)) throw new Say("This wallet signs differently every time, so it couldn't open your box again. Use an ordinary MetaMask account."); }
    await r.load(); step("Looking for your money"); await r.sync(); return r;
  }
  private async network() {
    if (Number(await this.eth.request({ method: "eth_chainId" })) === 56) return;
    try { await this.eth.request({ method: "wallet_switchEthereumChain", params: [{ chainId: "0x38" }] }); } catch (e: any) { if (e?.code === 4001) throw e; await this.eth.request({ method: "wallet_addEthereumChain", params: [{ chainId: "0x38", chainName: "BNB Smart Chain", nativeCurrency: { name: "BNB", symbol: "BNB", decimals: 18 }, rpcUrls: [RPC], blockExplorerUrls: ["https://bscscan.com"] }] }); }
    if (Number(await this.eth.request({ method: "eth_chainId" })) !== 56) throw new Say("Switch your wallet to BNB Smart Chain.");
  }
  private async mine() { await this.network(); const [a] = await this.eth.request({ method: "eth_accounts" }) as string[]; if (!a || low(a) !== this.me) throw new Say("Your wallet switched accounts. Reload the page."); }

  // ---- talking to others
  private async http(url: string, init: RequestInit = {}) { const r = await within(fetch(url, { ...init, credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" }), 60000), t = await r.text(); if (!r.ok) { const e: any = new Error(`AnomaPay said ${r.status}. ${t.slice(0, 160)}`); e.status = r.status; throw e; } return t ? JSON.parse(t) : null; }
  private api(path: string, body?: unknown) { return this.http(API + path, body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body, C.json) } : {}); }
  /** `via` keeps the two sides apart: your wallet's own node answers for your main wallet, a public node answers for a match. */
  private async rpc(via: "me" | "match", method: string, params: unknown[]): Promise<any> { if (via === "me") return this.eth.request({ method, params }); const j = await this.http(RPC, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }) }); if (j.error) throw new Error(String(j.error.message)); return j.result; }
  private async read(via: "me" | "match", to: Address, functionName: any, args: any): Promise<any> { return decodeFunctionResult({ abi: C.ABI, functionName, data: await this.rpc(via, "eth_call", [{ to, data: encodeFunctionData({ abi: C.ABI, functionName, args }) }, "latest"]) } as any); }
  private async mined(via: "me" | "match", hash: string) { for (let i = 0; i < 60; i++) { const r = await this.rpc(via, "eth_getTransactionReceipt", [hash]); if (r) { if (r.status !== "0x1") throw new Say("BNB Chain refused that. Nothing moved."); return; } await wait(2000); } throw new Say("BNB Chain is slow right now. Reload in a minute before you try again."); }

  // ---- what this device remembers, locked with the box's own key
  private key = () => "matchbox:" + this.me; private stored() { try { return localStorage.getItem(this.key()); } catch { return null; } }
  private aes(use: KeyUsage) { return crypto.subtle.importKey("raw", this.kit.journal, "AES-GCM", false, [use]); }
  private async load() { const s = this.stored(); if (!s) return; try { const b = Uint8Array.from(atob(s), (c) => c.charCodeAt(0)), t = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(0, 12) }, await this.aes("decrypt"), b.slice(12)), j = JSON.parse(new TextDecoder().decode(t)); if (j?.v === 1 && Number.isSafeInteger(j.next)) this.j = { ...j, notes: j.notes.map((n: any) => ({ ...n, quantity: BigInt(n.quantity) })) }; } catch { /* made by another box on this device: find everything again */ } }
  private async save() { const iv = crypto.getRandomValues(new Uint8Array(12)), t = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await this.aes("encrypt"), new TextEncoder().encode(JSON.stringify(this.j, C.json)))), b = new Uint8Array([...iv, ...t]); try { localStorage.setItem(this.key(), btoa(String.fromCharCode(...b))); } catch { throw new Say("This browser is blocking storage. Turn off private mode, then try again."); } }

  // ---- where the money is
  private notes: C.Note[] = [];
  async sync() {
    const k = this.kit.keys.discoveryKeyPair, sk = hex(k.privateKey), tags = () => this.http(FIND + "/tags", { headers: { "x-discovery-key": sk } }); let found: { id: string; note: C.Note }[] = []; this.stale = false;
    try { let t: any; try { t = await tags(); } catch (e: any) { if (e?.status !== 401) throw e; await this.http(FIND + "/add_key", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ public_key: hex(k.publicKey), secret_key: sk }) }); t = await tags(); } found = await C.readNotes(this.kit, t, this.chain); } catch (e) { if (!this.j.notes.length) throw e; this.stale = true; }
    const all = new Map(found.map((x) => [x.id, x.note])); for (const n of this.j.notes) { const id = C.noteId(this.kit, n); if (!all.has(id)) all.set(id, n); }
    if (all.size) { const spent: any = await this.http(FIND + "/nullifying-transactions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ nullifiers: [...all.keys()] }) }); for (const c of spent ?? []) if (c.chain_id === 56) for (const x of c.nullifiers ?? []) all.delete(String(x.tag).replace(/^0x/i, "").toLowerCase()); }
    for (const id of this.gone) all.delete(id); this.notes = [...all.values()]; this.inside = C.total(this.notes); this.j.notes = this.notes; this.live = this.j.matches.find((m) => !m.done) ?? null; await this.save(); await this.look();
  }
  private gone = new Set<string>();
  /** Fresh balances of the main wallet and the lit match. */
  async look() { const [u, b] = await Promise.all([this.read("me", C.USDT, "balanceOf", [this.me]), this.rpc("me", "eth_getBalance", [this.me, "latest"])]); this.main = { usdt: u, bnb: BigInt(b) }; if (this.live) { const a = this.account.address, [x, y] = await Promise.all([this.read("match", C.USDT, "balanceOf", [a]), this.rpc("match", "eth_getBalance", [a, "latest"])]); this.usdt = x; this.bnb = BigInt(y); } }
  /** On a new device: find matches that still hold money. */
  async findOld() { let quiet = 0, best = 0; const had = new Map(this.j.matches.map((m) => [m.n, m])); for (let n = 1; quiet < 5; n++) { this.step(`Checking match ${n}`); const a = this.kit.match(n).address, [u, b] = await Promise.all([this.read("match", C.USDT, "balanceOf", [a]), this.rpc("match", "eth_getTransactionCount", [a, "latest"])]), bal = BigInt(await this.rpc("match", "eth_getBalance", [a, "latest"])); if (!u && !Number(b) && !bal) { quiet++; continue; } quiet = 0; best = n; if (u >= C.usd(0.01)) had.set(n, { n, size: had.get(n)?.size ?? cents(u), at: had.get(n)?.at ?? Date.now(), done: false }); }
    this.j.matches = [...had.values()].sort((x, y) => x.n - y.n); this.j.next = Math.max(this.j.next, best + 1); await this.sync(); return !!this.live; }

  // ---- moving money
  private async send(params: any, why: string): Promise<string> {
    this.step(why); const r = await this.api("/transactions/bsc", C.wire(params)), id = String(r?.requestId ?? r?.request_id ?? r?.id ?? ""); if (!/^[\w-]{8,64}$/.test(id)) throw new Say("AnomaPay gave an unexpected answer. Wait a few minutes, reload, and check your box before you try again.");
    const t0 = Date.now(); while (Date.now() - t0 < 300000) { await wait(2500); let s: any; try { s = await this.api("/transactions/" + id); } catch { continue; } const st = String(s?.status); if (/^failed$/i.test(st)) throw new Say("AnomaPay couldn't finish this one. Nothing moved."); if (/^completed$/i.test(st)) return String(s.transactionHash ?? ""); }
    throw new Say("AnomaPay is taking longer than usual. Don't send it again. Reload in a few minutes and your box will be up to date.");
  }
  private async quote(p: any): Promise<bigint> { for (let i = 0; ; i++) try { const f = await this.api("/transactions/bsc/estimate-fee", { feeToken: C.USDT.toLowerCase(), transaction: C.wire(p) }); if (f.token?.decimals !== 18) throw new Say("AnomaPay sent an unexpected price."); return BigInt(f.baseFee) + BigInt(f.percentageFee); } catch (e) { if (i >= 5 || e instanceof Say) throw e; await wait(5000); } }
  private async put(tb: { typed: any; note: C.Note; finish(s: Hex): any }, sig: Hex, why: string) { const p = tb.finish(sig); await this.send(p, why); this.j.notes = [...this.j.notes, tb.note]; await this.save(); await this.sync(); }
  /** What the email wallet needs in BNB for its own few transactions. */
  private async chores() { return BigInt(await this.rpc("me", "eth_gasPrice", [])) * 12n / 10n * 300_000n; }
  private async bnbFor(usdt: bigint): Promise<bigint> { return (await this.read("me", C.ROUTER, "getAmountsIn", [usdt, [C.WBNB, C.USDT]]) as bigint[])[0]; }
  /** How much an email wallet could put in right now, in cents. BNB counts too, because we swap it. */
  async ready(): Promise<number> { await this.look(); const spare = this.main.bnb - await this.chores(); if (spare <= 0n) return 0; let more = 0n; if (spare > 10n ** 14n) more = (await this.read("me", C.ROUTER, "getAmountsOut", [spare, [C.WBNB, C.USDT]]) as bigint[])[1] * 98n / 100n; return cents(this.main.usdt + more); }
  /** Turns just enough BNB into USDT. The router sends back whatever it doesn't use. */
  private async swapIn(short: bigint) {
    const cost = await this.bnbFor(short), value = cost * 101n / 100n; if (this.main.bnb < value + await this.chores()) throw new Say("There isn't enough here for that yet. Send a little more, or choose a smaller amount.");
    this.step("Turning your BNB into USDT"); await this.mined("me", await this.eth.request({ method: "eth_sendTransaction", params: [{ from: this.me, to: C.ROUTER, value: "0x" + value.toString(16), data: encodeFunctionData({ abi: C.ABI, functionName: "swapETHForExactTokens", args: [short, [C.WBNB, C.USDT], this.me, BigInt(Math.floor(Date.now() / 1000) + 600)] }) }] })); await this.look();
  }
  /** Sends whatever is left in the email wallet itself somewhere else, so nothing is stranded there. */
  async clear(to: string) {
    if (!isAddress(to)) throw new Say("That address isn't right. Copy it again rather than typing it."); if (low(to) === this.me) throw new Say("That's this same wallet. Use an address from another app."); await this.look(); const tx = async (t: object) => this.mined("me", await this.eth.request({ method: "eth_sendTransaction", params: [{ from: this.me, ...t }] }));
    if (this.main.usdt >= C.usd(0.01)) { if (this.main.bnb < await this.chores()) throw new Say("It needs a few cents of BNB to pay the network. Send a little BNB here first."); this.step("Sending your USDT"); await tx({ to: C.USDT, value: "0x0", data: encodeFunctionData({ abi: C.ABI, functionName: "transfer", args: [to, this.main.usdt] }) }); await this.look(); }
    const price = BigInt(await this.rpc("me", "eth_gasPrice", [])), left = this.main.bnb - price * 13n / 10n * 60_000n; if (left > 10n ** 14n) { this.step("Sending your BNB"); await tx({ to, value: "0x" + left.toString(16) }); } await this.look();
  }
  async fill(c: number) {
    const amount = wei(c); await this.mine(); await this.look(); if (!Number.isSafeInteger(c) || c < 100) throw new Say("Put in at least $1."); if (cents(this.inside) + c > MOST) throw new Say(`A box holds up to $${MOST / 100}. You can add $${Math.max(0, (MOST - cents(this.inside)) / 100).toFixed(2)} more.`); if (this.mail && this.main.usdt < amount) await this.swapIn(amount - this.main.usdt); if (this.main.usdt < amount) throw new Say(`Your wallet has $${(cents(this.main.usdt) / 100).toFixed(2)} in USDT on BNB Smart Chain.`);
    if (await this.read("me", C.USDT, "allowance", [this.me, C.PERMIT2]) < amount) { if (this.main.bnb < 10n ** 13n) throw new Say("Your wallet needs a little BNB for one network fee. A few cents is plenty."); this.step(this.mail ? "Getting your money ready" : `1 of 2. In your wallet, allow exactly ${c / 100} USDT. If it says unlimited, say no.`); await this.mined("me", await this.eth.request({ method: "eth_sendTransaction", params: [{ from: this.me, to: C.USDT, value: "0x0", data: encodeFunctionData({ abi: C.ABI, functionName: "approve", args: [C.PERMIT2, amount] }) }] })); }
    const d = C.draftDeposit(this.tb, this.kit, this.me, amount); this.step(this.mail ? "Getting your money ready" : "2 of 2. Sign in your wallet to put it in your box"); const sig = await this.eth.request({ method: "eth_signTypedData_v4", params: [this.me, JSON.stringify(d.typed)] }) as Hex; await this.put(d, sig, "Putting your money in. About 20 seconds.");
  }
  private async out(to: Address, give: (fee: bigint) => bigint, bnb: bigint | null, why: string, before?: (s: C.Strike) => Promise<void>, cap = C.FEE_CAP) {
    this.step("Asking AnomaPay for the price"); const s = await C.settleFee((p) => this.quote(p), (fee) => C.draftSpend(this.tb, this.kit, this.chain, this.notes, to, give(fee), fee, bnb, cap), cap); await before?.(s); const used = s.params.resources.flatMap((r: any) => r.consumed?.witnessData?.TokenTransferPersistent ? [r.consumed.resource] : []).map((n: any) => C.noteId(this.kit, n)), left = C.change(this.kit, s.params);
    await this.send(s.params, why); used.forEach((x: string) => this.gone.add(x)); this.j.notes = [...this.j.notes.filter((n) => !used.includes(C.noteId(this.kit, n))), ...left]; await this.save(); return s;
  }
  async strike(size: number) {
    if (this.live) throw new Say("Burn the match you're holding first."); if (this.inside < wei(size) + C.GAS + C.FEE_START) throw new Say("There isn't enough in your box for that match. It needs about 15 cents on top for fees.");
    const [, bnbOut] = await this.read("match", C.ROUTER, "getAmountsOut", [C.GAS, [C.USDT, C.WBNB]]) as bigint[], n = this.j.next, m = this.kit.match(n).address; if (await this.read("match", C.USDT, "balanceOf", [m]) > 0n || Number(await this.rpc("match", "eth_getTransactionCount", [m, "latest"]))) { await this.findOld(); throw new Say("We found an older match on this wallet. Look at it first."); }
    // Written down before anything is sent, so a closed page can't lose the match.
    await this.out(m, () => wei(size), bnbOut * 97n / 100n, "Lighting your match. About 30 seconds.", async () => { this.j.next = n + 1; this.j.matches.push({ n, size, at: Date.now() }); await this.save(); }).catch(async (e) => { if (/Nothing moved/.test(String(e?.message))) { this.j.matches = this.j.matches.filter((x) => x.n !== n); await this.save(); } throw e; });
    await this.sync(); for (let i = 0; i < 10 && this.usdt < wei(size); i++) { await wait(2000); await this.look(); }
  }
  /** Send from the lit match. The match pays its own fee in BNB. */
  async pay(to: string, c: number) { if (!isAddress(to)) throw new Say("That address isn't right. Copy it again rather than typing it."); if (low(to) === this.me) throw new Say("That's your main wallet. Paying it from a match would link the two."); await this.look(); if (!Number.isSafeInteger(c) || c < 1 || wei(c) > this.usdt) throw new Say(`This match holds $${(cents(this.usdt) / 100).toFixed(2)}.`); await this.fromMatch(C.USDT, encodeFunctionData({ abi: C.ABI, functionName: "transfer", args: [to, wei(c)] }), "Sending from your match"); await this.look(); }
  private async fromMatch(to: Address, data: Hex, why: string) {
    this.step(why); const a = this.account, gasPrice = BigInt(await this.rpc("match", "eth_gasPrice", [])), gas = BigInt(await this.rpc("match", "eth_estimateGas", [{ from: a.address, to, data }])) * 12n / 10n; if (gas * gasPrice > this.bnb) throw new Say("This match has run out of BNB for fees.");
    const raw = await a.signTransaction({ chainId: 56, to, data, gas, gasPrice, nonce: Number(await this.rpc("match", "eth_getTransactionCount", [a.address, "pending"])), type: "legacy" }); await this.mined("match", await this.rpc("match", "eth_sendRawTransaction", [raw]));
  }
  /** Put what's left back in the box, privately, then retire the wallet. */
  async burn(): Promise<number> {
    const m = this.live; if (!m) return 0; await this.look(); let back = 0;
    if (this.usdt >= C.usd(0.05)) { const v = this.usdt, a = this.account; if (await this.read("match", C.USDT, "allowance", [a.address, C.PERMIT2]) < v) await this.fromMatch(C.USDT, encodeFunctionData({ abi: C.ABI, functionName: "approve", args: [C.PERMIT2, v] }), "Getting what's left out of the match"); const d = C.draftDeposit(this.tb, this.kit, a.address, v); await this.put(d, await a.signTypedData(d.typed as any), "Putting it back in your box. About 20 seconds."); back = cents(v); }
    this.j.matches = this.j.matches.map((x) => x.n === m.n ? { ...x, done: true } : x); await this.save(); this.live = null; this.usdt = this.bnb = 0n; return back;
  }
  /** Everything out of the box, to the wallet that opened it or to an address they give. */
  async empty(to: string = this.me): Promise<number> { await this.mine(); if (!isAddress(to)) throw new Say("That address isn't right. Copy it again rather than typing it."); const all = this.inside, s = await this.out(to as Address, (fee) => all - fee, null, "Taking your money out. About 20 seconds.", async (s) => { if (s.fee > C.FEE_CAP && !confirm(`AnomaPay is charging $${(cents(s.fee) / 100).toFixed(2)} right now, more than usual. Take your money out anyway?`)) throw new Say("Nothing moved. Your money is still in your box."); }, C.EXIT_CAP); await this.sync(); return cents(s.toMatch); }
  /** For using the match in another wallet app. Shown once, on request, never stored. */
  secret(): Hex { if (!this.live) throw new Say("No match is lit."); return this.kit.secret(this.live.n); }
}
export const bnbText = (v: bigint) => Number(formatUnits(v, 18)).toFixed(5);
