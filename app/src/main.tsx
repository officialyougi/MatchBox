import { h, render, Fragment } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { Box, BoxError, SIZES, type Match } from "./box";
import { MatchArt } from "./art";
import { Bits, Flame } from "./fire";
import { Landing } from "./landing";
const usd = (c: number) => "$" + (c / 100).toLocaleString("en-US", { minimumFractionDigits: c % 100 ? 2 : 0 }), cut = (a: string) => a.slice(0, 6) + "…" + a.slice(-4);
const MAIN = { total: "$48,210", count: "1,204" }; // example of what an ordinary wallet would show
let box = new Box(24000);

function App() {
  const [view, setView] = useState<"land" | "box">("land"), [lit, setLit] = useState(false);
  useEffect(() => { scrollTo(0, 0); document.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true }); }, [view]);
  return view === "land" ? <Landing wasLit={lit} open={() => { setLit(true); setView("box"); }} /> : <Inside leave={() => setView("land")} />;
}

/** A match with a live flame. It stays lit exactly as long as the wallet is usable. */
function LiveMatch({ m, burning, done }: { m: Match; burning: boolean; done: () => void }) {
  const host = useRef<HTMLDivElement>(null), [b, setB] = useState(0), go = useRef(false), fin = useRef(done); go.current = burning; fin.current = done;
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion:reduce)").matches, f = new Flame(), s = new Bits(), H = host.current!; H.append(f.el); document.body.append(s.el); s.el.classList.add("over"); s.dark = false; f.flare(); let raf = 0, prev = performance.now(), p = 0, end = 0, alive = true;
    const TOP = () => (innerWidth < 820 ? 176 : 262), at = () => { const r = H.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + TOP() + p * 250 }; }; if (!still) { const q = at(); s.sparks(q.x, q.y, 60); }
    const loop = (now: number) => { if (!alive) return; const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
      if (go.current && !end) { p = still ? 1 : Math.min(1, p + dt / 1.15); setB(p); if (p >= 1) { f.target = 0; end = now; } } if (end) { const q = at(); if (now - end < 900 && !still) s.smoke(q.x, q.y, 1); if (now - end > (still ? 60 : 1100)) { alive = false; fin.current(); return; } }
      f.place(H.clientWidth / 2, TOP() + p * 250, innerWidth < 820 ? 0.85 : 1.15); f.draw(still ? 3 : now / 1000, dt); s.draw(dt); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop); const size = () => s.size(); addEventListener("resize", size); return () => { alive = false; cancelAnimationFrame(raf); removeEventListener("resize", size); f.el.remove(); s.el.remove(); };
  }, [m.id]);
  return <div class="live" ref={host}><div class="holder"><MatchArt burnt={b} used={b > 0} /></div></div>;
}

type Stage = "pick" | "held" | "site" | "after" | "ash";
interface Site { name: string; line: string; does: string; scam: boolean; cost: number }
const SITES: Site[] = [{ name: "Picnic Swap", line: "Swap some coins", does: "Swap $12", scam: false, cost: 1200 }, { name: "Free Mint Party", line: "Claim a free picture", does: "Claim it for free", scam: true, cost: 0 }];

function Inside({ leave }: { leave: () => void }) {
  const [size, setSize] = useState<number>(2000), [stage, setStage] = useState<Stage>(box.live ? "held" : "pick"), [site, setSite] = useState<Site>(SITES[0]), [took, setTook] = useState(0), [back, setBack] = useState(0), [burning, setBurning] = useState(false), [err, setErr] = useState(""), [holding, setHolding] = useState<Match | null>(box.live);
  useEffect(() => { document.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true }); if (innerWidth < 900 && stage !== "pick") scrollTo(0, 0); }, [stage]);
  const act = (f: () => void) => { try { setErr(""); f(); } catch (e) { if (!(e instanceof BoxError)) throw e; setErr(e.message); } };
  const strike = () => act(() => { setHolding(box.strike(size)); setStage("held"); });
  const use = () => act(() => { const m = holding!; if (site.scam) setTook(box.drain(m.id)); else { box.spend(m.id, site.cost); setTook(site.cost); } setStage("after"); });
  const burn = () => { if (!burning) setBurning(true); };
  const burnt = () => act(() => { setBack(box.burn(holding!.id)); setBurning(false); setHolding(null); setStage("ash"); });
  const n = Math.min(12, Math.floor(box.inside / size)), old = box.matches.filter((m) => !m.lit);
  return <div class="inside"><header class="wrap top"><button class="brand" onClick={leave} aria-label="Matchbox, home">Matchbox</button><span class="soft small">Practice money</span></header>
    <main class="wrap room">
      <div class="pic-side">{holding ? <LiveMatch key={holding.id} m={holding} burning={burning} done={burnt} /> : <div class="tray" role="img" aria-label={`${n} matches in the box`}><div class="heads">{Array.from({ length: n }, (_, i) => <span class={i === n - 1 ? "next" : ""} key={i + "-" + size}><MatchArt /></span>)}{n === 0 && <p>No {usd(size)} matches left</p>}</div><div class="lip" /></div>}</div>
      <div class="talk">
        {stage === "pick" && <><h1 tabIndex={-1}>{usd(box.inside)} in your box</h1><p class="soft">Nobody can see this but you. Pick how much a site is allowed to touch.</p>
          <div role="radiogroup" aria-label="Match size" class="sizes">{SIZES.map((s) => <label key={s}><input type="radio" name="size" checked={size === s} onChange={() => setSize(s)} /><span>{usd(s)}</span></label>)}</div>
          {err && <p class="err" role="alert">{err}</p>}<div><button class="btn red" onClick={strike}>Strike a {usd(size)} match</button></div><p class="small soft">Everyone uses the same three sizes, so yours doesn't stand out.</p></>}
        {stage === "held" && holding && <><h1 tabIndex={-1}>Your match is lit</h1><p class="soft">A brand new wallet with {usd(holding.left)} in it. It has no past.</p><p class="addr">{cut(holding.addr)}</p><h2>Where are you going?</h2><div class="sites">{SITES.map((s) => <button key={s.name} onClick={() => { setSite(s); setStage("site"); }}><b>{s.name}</b><span>{s.line}</span></button>)}</div><p class="small soft">Two made-up sites to practise on. One of them isn't honest.</p><div><button class="link" onClick={burn} aria-disabled={burning}>{burning ? "Burning…" : "Burn it without using it"}</button></div></>}
        {stage === "site" && holding && <><h1 tabIndex={-1}>{site.name} wants to connect</h1><p class="soft">Here's everything it can learn about you.</p><table><thead><tr><td /><th scope="col">Your match</th><th scope="col">Your main wallet</th></tr></thead><tbody><tr><th scope="row">Money</th><td>{usd(holding.left)}</td><td class="hot">{MAIN.total}</td></tr><tr><th scope="row">Past payments</th><td>None</td><td class="hot">{MAIN.count}</td></tr><tr><th scope="row">Most it can take</th><td>{usd(holding.left)}</td><td class="hot">{MAIN.total}</td></tr></tbody></table>{err && <p class="err" role="alert">{err}</p>}<div class="row"><button class="btn red" onClick={use}>{site.does}</button><button class="link" onClick={() => setStage("held")}>Go back</button></div><p class="small soft">The main wallet is an example.</p></>}
        {stage === "after" && holding && <>{site.scam ? <><h1 tabIndex={-1}>It was a scam. It got {usd(took)}, not {MAIN.total}</h1><p class="soft">{site.name} took everything it could reach. All it could reach was one match. Your box still has {usd(box.inside)}.</p></> : <><h1 tabIndex={-1}>Done. You spent {usd(took)}</h1><p class="soft">{site.name} saw a new wallet, and that's all. {usd(holding.left)} is left in the match.</p></>}<div class="row"><button class="btn red" onClick={burn} aria-disabled={burning}>{burning ? "Burning…" : "Burn the match"}</button>{!site.scam && !burning && <button class="link" onClick={() => setStage("held")}>Use it somewhere else</button>}</div></>}
        {stage === "ash" && <><h1 tabIndex={-1}>{back ? `${usd(back)} went back in your box` : "Gone, and so is the danger"}</h1><p class="soft">That wallet is finished. If the site tries it again, there's nothing there.</p><div class="row"><button class="btn red" onClick={() => setStage("pick")}>Strike another</button><button class="link" onClick={leave}>How it works</button></div></>}
        {old.length > 0 && <section class="ashes"><h2>Burnt</h2><ul>{old.slice().reverse().slice(0, 5).map((m) => <li key={m.id}><span class="t">{cut(m.addr)}</span><span>{m.stolen ? `Lost ${usd(m.stolen)} to a scam` : m.spent ? `Spent ${usd(m.spent)}` : "Not used"}</span></li>)}</ul></section>}
      </div></main></div>;
}
render(<App />, document.getElementById("root")!);
