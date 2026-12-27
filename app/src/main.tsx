import { Logo } from "./logo";
import { h, render, Fragment } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { Box, BoxError, SIZES, type Match } from "./box";
import { MatchArt } from "./art";
import { LiveMatch } from "./flame-match";
import { Open } from "./open"; import { Real, explain, ready } from "./real";
import { Landing } from "./landing"; import { enter, returning, type Look } from "./signin/door"; import { MYSIDE } from "./real";
const DOOR: Look = { chain: 56, rpc: MYSIDE, color: "#1c3ee0", dark: false, email: /[?&]email=1/.test(location.search) || returning, title: "Whose box is it?", line: "Pick how you want to get in." };
const usd = (c: number) => "$" + (c / 100).toLocaleString("en-US", { minimumFractionDigits: c % 100 ? 2 : 0 }), cut = (a: string) => a.slice(0, 6) + "…" + a.slice(-4);
const MAIN = { total: "$48,210", count: "1,204" }; // example of what an ordinary wallet would show
let box = new Box(24000);

function App() {
  const [view, setView] = useState<"land" | "example" | "box">("land"), [lit, setLit] = useState(false), [step, setStep] = useState(""), [toast, setToast] = useState(""), real = useRef<Real | null>(null), entering = useRef(false);
  useEffect(() => { scrollTo(0, 0); document.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true }); }, [view]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 7000); return () => clearTimeout(t); }, [toast]);
  useEffect(() => { if (!step) return; const f = (e: BeforeUnloadEvent) => e.preventDefault(); addEventListener("beforeunload", f); return () => removeEventListener("beforeunload", f); }, [!!step]);
  /** One thing at a time. Says what's happening, and says plainly when it doesn't work. */
  const run = async (f: () => Promise<unknown>, done?: string) => { if (step) return false; setToast(""); setStep("One moment"); try { await f(); if (done) setToast(done); return true; } catch (e) { console.warn("Matchbox:", (e as any)?.message ?? e); setToast(explain(e)); return false; } finally { setStep(""); } };
  const open = async () => { if (step || entering.current) return; let eth; if (!real.current) { entering.current = true; try { setStep("One moment"); try { await ready(); } finally { setStep(""); } eth = await enter(DOOR); } catch (e: any) { if (!e?.closed) setToast(explain(e)); return; } finally { entering.current = false; } } return run(async () => { if (!real.current) { real.current = await Real.open(setStep, eth!); eth!.on?.("accountsChanged", () => location.reload()); if (DOOR.email) setTimeout(() => setToast(`This box is ${real.current!.mark}`), 300); } setLit(true); setView("box"); }); };
  return <>{view === "land" ? <Landing wasLit={lit} open={open} example={() => { setLit(true); setView("example"); }} /> : view === "box" && real.current ? <Open box={real.current} run={run} leave={() => setView("land")} /> : <Inside leave={() => setView("land")} open={open} />}
    {step && <div class="working" role="alertdialog" aria-modal="true" aria-label="Working"><div><span class="spark" aria-hidden="true"><MatchArt /></span><p role="status">{step}</p><p class="small">Keep this page open.</p></div></div>}
    <div role="status" aria-live="polite">{toast && <div class="toast" key={toast}>{toast}<button onClick={() => setToast("")} aria-label="Close">×</button></div>}</div></>;
}

type Stage = "pick" | "held" | "site" | "after" | "ash";
interface Site { name: string; line: string; does: string; scam: boolean; cost: number }
const SITES: Site[] = [{ name: "Picnic Swap", line: "Swap some coins", does: "Swap $12", scam: false, cost: 1200 }, { name: "Free Mint Party", line: "Claim a free picture", does: "Claim it for free", scam: true, cost: 0 }];

function Inside({ leave, open }: { leave: () => void; open: () => void }) {
  const [size, setSize] = useState<number>(2000), [stage, setStage] = useState<Stage>(box.live ? "held" : "pick"), [site, setSite] = useState<Site>(SITES[0]), [took, setTook] = useState(0), [back, setBack] = useState(0), [burning, setBurning] = useState(false), [err, setErr] = useState(""), [holding, setHolding] = useState<Match | null>(box.live);
  useEffect(() => { document.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true }); if (innerWidth < 900 && stage !== "pick") scrollTo(0, 0); }, [stage]);
  const act = (f: () => void) => { try { setErr(""); f(); } catch (e) { if (!(e instanceof BoxError)) throw e; setErr(e.message); } };
  const strike = () => act(() => { setHolding(box.strike(size)); setStage("held"); });
  const use = () => act(() => { const m = holding!; if (site.scam) setTook(box.drain(m.id)); else { box.spend(m.id, site.cost); setTook(site.cost); } setStage("after"); });
  const burn = () => { if (!burning) setBurning(true); };
  const burnt = () => act(() => { setBack(box.burn(holding!.id)); setBurning(false); setHolding(null); setStage("ash"); });
  const n = Math.min(12, Math.floor(box.inside / size)), old = box.matches.filter((m) => !m.lit);
  return <div class="inside"><header class="wrap top"><button class="brand" onClick={leave} aria-label="Matchbox, home"><Logo /></button><button class="btn small yellow" onClick={open}>Open my own box</button></header>
    <main class="wrap room">
      <div class="pic-side">{holding ? <LiveMatch key={holding.id} m={holding} burning={burning} done={burnt} /> : <div class="tray" role="img" aria-label={`${n} matches in the box`}><div class="heads">{Array.from({ length: n }, (_, i) => <span class={i === n - 1 ? "next" : ""} key={i + "-" + size}><MatchArt /></span>)}{n === 0 && <p>No {usd(size)} matches left</p>}</div><div class="lip" /></div>}</div>
      <div class="talk">
        {stage === "pick" && <><h1 tabIndex={-1}>{usd(box.inside)} in your box</h1><p class="soft">Pretend money, so go wild. How much could you lose without crying?</p>
          <div role="radiogroup" aria-label="Match size" class="sizes">{SIZES.map((s) => <label key={s}><input type="radio" name="size" checked={size === s} onChange={() => setSize(s)} /><span>{usd(s)}</span></label>)}</div>
          {err && <p class="err" role="alert">{err}</p>}<div><button class="btn red" onClick={strike}>Strike a {usd(size)} match</button></div><p class="small soft">Everyone gets the same three sizes, so yours blends in.</p></>}
        {stage === "held" && holding && <><h1 tabIndex={-1}>It's lit!</h1><p class="soft">A brand new wallet with {usd(holding.left)} in it. No name, no past.</p><p class="addr">{cut(holding.addr)}</p><h2>Where to?</h2><div class="sites">{SITES.map((s) => <button key={s.name} onClick={() => { setSite(s); setStage("site"); }}><b>{s.name}</b><span>{s.line}</span></button>)}</div><p class="small soft">Two pretend sites. One of them is up to no good.</p><div><button class="link" onClick={burn} aria-disabled={burning}>{burning ? "Burning…" : "Burn it without using it"}</button></div></>}
        {stage === "site" && holding && <><h1 tabIndex={-1}>{site.name} wants to connect</h1><p class="soft">Here's what it would find out.</p><table><thead><tr><td /><th scope="col">Your match</th><th scope="col">Your main wallet</th></tr></thead><tbody><tr><th scope="row">Money</th><td>{usd(holding.left)}</td><td class="hot">{MAIN.total}</td></tr><tr><th scope="row">Past payments</th><td>None</td><td class="hot">{MAIN.count}</td></tr><tr><th scope="row">Most it can take</th><td>{usd(holding.left)}</td><td class="hot">{MAIN.total}</td></tr></tbody></table>{err && <p class="err" role="alert">{err}</p>}<div class="row"><button class="btn red" onClick={use}>{site.does}</button><button class="link" onClick={() => setStage("held")}>Go back</button></div><p class="small soft">Pretend wallet. Very real habit.</p></>}
        {stage === "after" && holding && <>{site.scam ? <><h1 tabIndex={-1}>Scam! But it only got {usd(took)}</h1><p class="soft">{site.name} grabbed everything it could reach, which was one little match. Your {MAIN.total} is fine. So is your box, with {usd(box.inside)}.</p></> : <><h1 tabIndex={-1}>Done. You spent {usd(took)}</h1><p class="soft">{site.name} met a stranger with {usd(size)}. That's all it knows. {usd(holding.left)} is left in the match.</p></>}<div class="row"><button class="btn red" onClick={burn} aria-disabled={burning}>{burning ? "Burning…" : "Burn the match"}</button>{!site.scam && !burning && <button class="link" onClick={() => setStage("held")}>Use it somewhere else</button>}</div></>}
        {stage === "ash" && <><h1 tabIndex={-1}>{back ? `${usd(back)} went back in your box` : "Poof. Gone"}</h1><p class="soft">If that site comes sniffing around again, it'll find ash.</p><div class="row"><button class="btn red" onClick={() => setStage("pick")}>Strike another</button><button class="link" onClick={leave}>How it works</button></div></>}
        {old.length > 0 && <section class="ashes"><h2>Burnt</h2><ul>{old.slice().reverse().slice(0, 5).map((m) => <li key={m.id}><span class="t">{cut(m.addr)}</span><span>{m.stolen ? `Lost ${usd(m.stolen)} to a scam` : m.spent ? `Spent ${usd(m.spent)}` : "Not used"}</span></li>)}</ul></section>}
      </div></main></div>;
}
render(<App />, document.getElementById("root")!);
