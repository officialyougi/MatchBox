import { Logo } from "./logo";
import { h, Fragment } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { MatchArt, Label } from "./art";
import { Bits, Flame, strikeSound } from "./fire";
const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export function Landing({ open, example, wasLit }: { open: () => void; example: () => void; wasLit: boolean }) {
  const [lit, setLit] = useState(wasLit), [dark, setDark] = useState(!wasLit), [sound, setSound] = useState(false), [burnt, setBurnt] = useState(0);
  const root = useRef<HTMLDivElement>(null), stage = useRef<HTMLDivElement>(null), stick = useRef<HTMLDivElement>(null), strip = useRef<HTMLDivElement>(null), day = useRef<HTMLDivElement>(null);
  const api = useRef<{ ignite(): void; auto(): void }>({ ignite() {}, auto() {} }), wantSound = useRef(false); wantSound.current = sound;

  useEffect(() => {
    const flame = new Flame(), bits = new Bits(), still = calm(); stage.current!.append(flame.el, bits.el);
    const m = { x: innerWidth * 0.5, y: innerHeight * 0.3, r: 24, s: 1 }, ptr = { x: 0, y: 0, on: false, seen: false }, last = { x: 0, y: 0, scrape: 0 };
    let on = wasLit, raf = 0, before = performance.now(), auto = 0, smoked = false, shown = -1, alive = true;
    if (on) { flame.target = 1; bits.dark = false; }
    const ignite = () => {
      if (on) return; on = true; flame.flare(); if (wantSound.current) strikeSound(); if (!still) bits.sparks(m.x, m.y, 90);
      const d = day.current!, R = Math.hypot(innerWidth, innerHeight) * 1.1; d.classList.add("rising"); setLit(true); setTimeout(() => (bits.dark = false), 500);
      const finish = () => { d.classList.remove("rising"); if (alive) setDark(false); };
      if (still) return finish();
      const a = d.animate([{ clipPath: `circle(0px at ${m.x}px ${m.y + scrollY}px)`, easing: "cubic-bezier(.23,1,.32,1)" }, { clipPath: `circle(${R * 0.16}px at ${m.x}px ${m.y + scrollY}px)`, offset: 0.32, easing: "cubic-bezier(.77,0,.175,1)" }, { clipPath: `circle(${R}px at ${m.x}px ${m.y + scrollY}px)` }], { duration: 1500, easing: "linear" }); a.onfinish = finish; a.oncancel = finish;
    };
    api.current = { ignite, auto: () => { if (on) return; if (still) return ignite(); auto = performance.now(); } };
    const move = (e: PointerEvent) => { ptr.x = e.clientX; ptr.y = e.clientY; ptr.seen = true; if (e.pointerType === "mouse") ptr.on = true; };
    const down = (e: PointerEvent) => { if (on || (e.target as HTMLElement).closest("button,a")) return; ptr.on = true; move(e); }, up = (e: PointerEvent) => { if (e.pointerType !== "mouse") ptr.on = false; };
    const wheel = () => { if (!on && scrollY > 60) ignite(); }, size = () => bits.size();
    addEventListener("pointermove", move, { passive: true }); addEventListener("pointerdown", down); addEventListener("pointerup", up); addEventListener("pointercancel", up); addEventListener("scroll", wheel, { passive: true }); addEventListener("resize", size);
    const frame = (now: number) => {
      if (!alive) return; const dt = Math.min(0.05, (now - before) / 1000), W = innerWidth, H = innerHeight, small = W < 820; before = now; const t = now / 1000;
      const box = strip.current?.getBoundingClientRect(); let tx = m.x, ty = m.y, tr = 24, ts = small ? 0.62 : 0.95, k = 12;
      if (!on && box) {
        const sy = box.top + box.height * 0.5;
        if (auto) { const p = clamp((now - auto - 350) / 420); tx = box.left + box.width * (0.16 + 0.66 * p); ty = p > 0 ? sy : box.top - 40; tr = p > 0 ? 62 : 40; k = 26; if (p >= 1) { m.x = tx; m.y = ty; auto = 0; ignite(); } else if (p > 0.05 && Math.random() < 0.7) bits.sparks(m.x, m.y, 3, -1); }
        else if (ptr.on && ptr.seen) { tx = ptr.x; ty = ptr.y; k = 30; const near = clamp(1 - Math.abs(ptr.y - sy) / 160); tr = 24 + 36 * near; if (Math.abs(ptr.y - sy) < box.height * 0.7) ty = sy; }
        else { tx = box.left + box.width * 0.24; ty = box.top - (small ? 190 : 150) + Math.sin(t * 1.6) * 8; tr = 26 + Math.sin(t * 1.1) * 3; }
        const v = Math.hypot(m.x - last.x, m.y - last.y) / Math.max(dt, 0.001), touching = m.x > box.left && m.x < box.right && Math.abs(m.y - sy) < box.height * 0.62;
        if (touching && v > 340 && !auto) { last.scrape += v * dt; bits.sparks(m.x, m.y, 2, m.x > last.x ? -1 : 1); if (last.scrape > Math.min(230, box.width * 0.4)) ignite(); } else if (!touching) last.scrape = Math.max(0, last.scrape - 300 * dt);
      }
      let head = 0;
      if (on) {
        const max = Math.max(1, document.documentElement.scrollHeight - H), sc = scrollY / max, h0 = clamp(scrollY / (H * 0.7)); head = still ? 0 : clamp((sc - 0.05) / 0.86);
        tx = small ? W * (0.82 + 0.1 * h0) : W * 0.83 * (1 - h0) + (W - 74) * h0; ty = small ? H * (0.69 - 0.23 * h0) : H * (0.47 - 0.17 * h0); tr = 16 - 10 * h0 + (ptr.seen && !small ? (ptr.x / W - 0.5) * 10 * (1 - h0) : 0); ts = (small ? 0.7 : 1.35) * (1 - h0) + (small ? 0.42 : 0.86) * h0; k = 5.5;
        const q = Math.round(head * 60) / 60; if (q !== shown) { shown = q; setBurnt(q); }
        const dead = head >= 0.999; flame.target = dead ? 0 : 1; if (dead && !smoked) { smoked = true; } if (!dead) smoked = false; if (dead && Math.random() < 0.35) bits.smoke(m.x, m.y + 300 * m.s * 0.94, 1);
      }
      last.x = m.x; last.y = m.y; const g = 1 - Math.exp(-k * dt); if (still) { m.x = tx; m.y = ty; m.r = tr; m.s = ts; } else { m.x += (tx - m.x) * g; m.y += (ty - m.y) * g; m.r += (tr - m.r) * Math.min(1, g * 0.8); m.s += (ts - m.s) * g; }
      stick.current!.style.transform = `translate(${m.x}px, ${m.y}px) rotate(${m.r}deg) scale(${m.s})`;
      const a = (m.r * Math.PI) / 180, along = head * 300 * m.s; flame.wind += (clamp((last.x - m.x) / Math.max(dt, 0.001) / 900, -0.8, 0.8) - flame.wind) * 0.14;
      flame.place(m.x - Math.sin(a) * along, m.y + Math.cos(a) * along, m.s * (small ? 1 : 1.12)); if (!still || flame.power < 0.98) flame.draw(still ? 3 : t, dt); bits.draw(dt); raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { alive = false; cancelAnimationFrame(raf); removeEventListener("pointermove", move); removeEventListener("pointerdown", down); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); removeEventListener("scroll", wheel); removeEventListener("resize", size); flame.el.remove(); bits.el.remove(); };
  }, []);

  return <div class={"land" + (lit ? " lit" : "") + (dark ? " dark" : "")} ref={root}>
    {dark && <main class="night" aria-hidden={lit}><div class="nightcopy"><h1 tabIndex={-1}>Would you hand a stranger your whole wallet?</h1><p class="hint">Connect to a crypto site and it gets a good look inside. Strike the match to fix that.</p><div class="row"><button class="btn ghost" onClick={() => api.current.auto()}>Strike it for me</button><button class="btn ghost" aria-pressed={sound} onClick={() => setSound(!sound)}>{sound ? "Sound is on" : "Turn sound on"}</button></div></div>
      <div class="bigbox"><div class="strip" ref={strip} /><Label /></div></main>}
    <div class="day" ref={day} aria-hidden={!lit}>{lit && <Day open={open} example={example} />}</div>
    <div class="stage" ref={stage} aria-hidden="true"><div class="stick" ref={stick}><MatchArt burnt={burnt} used={lit && burnt > 0} /></div></div>
  </div>;
}

function Day({ open, example }: { open: () => void; example: () => void }) {
  return <>
    <header class="wrap top"><span class="brand"><Logo /></span><button class="btn small yellow" onClick={open}>Open my box</button></header>
    <main>
      <section class="wrap hero"><h1 tabIndex={-1}>Use it once. Burn it.</h1><p>Dodgy crypto site? Keep your real wallet in your pocket. Use a match instead: a tiny wallet with $5, $20 or $50 in it. If it's a scam, that's all they get.</p><div class="row"><button class="btn yellow" onClick={open}>Open my box</button><button class="btn ghost" onClick={example}>Let me play</button></div></section>
      <BadClick open={open} />
      <Trace />
      <section class="yellowband"><div class="wrap"><h2 class="huge">Three moves</h2><ol class="three">
        <li><div class="pic"><MatchArt /></div><h3>Strike</h3><p>Pick $5, $20 or $50. Out comes a brand new wallet with that much in it.</p></li>
        <li><div class="pic lift"><MatchArt /></div><h3>Use</h3><p>Take it anywhere. It has no name, no past, and nothing worth stealing.</p></li>
        <li><div class="pic"><MatchArt burnt={0.62} used /></div><h3>Burn</h3><p>Leftovers go back in your box. The wallet is ash. Bye.</p></li></ol></div></section>
      <section class="moments"><div class="wrap"><h2 class="huge">Light one when</h2><ul>{MOMENTS.map(([a, b]) => <li><b>{a}</b><span>{b}</span></li>)}</ul></div></section>
      <section class="wrap asks"><h2 class="huge">Yes, but</h2><div>{ASKS.map(([q, t]) => <details><summary>{q}</summary><p>{t}</p></details>)}</div></section>
      <section class="redband"><div class="wrap end"><h2 class="huge">Your savings are shy. Don't make them meet everyone.</h2><button class="btn yellow" onClick={open}>Open my box</button></div></section>
    </main></>;
}

/** The argument, made by pressing one button twice. */
function Trace() {
  const [a, setA] = useState(false), [b, setB] = useState(false);
  return <section class="whiteband"><div class="wrap"><h2 class="huge">Can they trace it back to me?</h2><p class="lead">Be the nosy one. Look up who paid for each wallet.</p>
    <div class="traces">
      <div class={"trace bad" + (a ? " go" : "")}><h3>A spare wallet you made</h3><div class="nodes"><div class="node"><b>Spare wallet</b><span>$20</span></div><i class="line" /><div class="node far"><b>Your main wallet</b><span class="sum">$48,210</span><span>Every payment you've made</span></div></div>{a ? <p role="status">Found you. You filled it from your real wallet, so everyone can follow it home.</p> : <button class="btn blue" onClick={() => setA(true)}>Snoop</button>}</div>
      <div class={"trace good" + (b ? " go" : "")}><h3>A match</h3><div class="nodes"><div class="node"><b>Match</b><span>$20</span></div><i class="line" /><div class="node far"><b>AnomaPay</b><span class="sum">?</span><span>Everyone's private money</span></div></div>{b ? <p role="status">And the trail goes cold. The money came out of a big shared pot. It could be anyone's.</p> : <button class="btn blue" onClick={() => setB(true)}>Snoop</button>}</div>
    </div><p class="small soft">Example wallets and amounts.</p></div></section>;
}

const MOMENTS = [["it says FREE in capital letters", "It is never free. Bring a match."], ["your cousin sends a link", "You trust your cousin. Your cousin trusts everyone."], ["everybody's buying it right now", "Join in with $20, not your rent."], ["it's nobody's business", "Your wallet is a diary strangers can read. A match has blank pages."]];
const ASKS = [
  ["Can't I just make a spare wallet?", "You can. But you have to put money in it, and that payment points straight back to you. A match gets paid from a shared pot, so it doesn't."],
  ["What does it cost?", "About 15 cents to light a match. Filling your box is free, apart from one tiny network fee. We don't take a cut."],
  ["Do I need a crypto wallet?", "No. Sign in with your email, then send a little BNB from Binance or any app. To use a match on another site, you'll add that one match to a wallet app."],
  ["How much can I put in?", "Up to $60. Matchbox is new, so the limit keeps any mistake small. Only put in what you could afford to lose."],
  ["Who's holding my money?", "Not us. Your box opens with your sign-in, and we don't have a server or a spare key. If you use email, the key sits with Privy, the sign-in service. The private pot is run by AnomaPay."],
  ["What if I lose my phone?", "Sign in with the same email or wallet on a new one and your box is there. Lose that email or wallet and the box goes with it, so look after it."],
  ["Where can I use it?", "Any site that takes BNB Smart Chain wallets. Pop the match into MetaMask and connect it like normal."],
  ["So I'm invisible?", "Not quite. Type in your name and the site knows your name. Your internet address still shows. And the pot is young, so matching amounts and times can give you away. Fill your box a day early and it gets harder to spot you. AnomaPay itself can see the payments it handles for you."]];
const FULL = 48210;
/** The reason for the product, felt rather than read. Example wallet, example site. */
function BadClick({ open }: { open: () => void }) {
  const [who, setWho] = useState<"" | "main" | "match">(""), [n, setN] = useState(FULL), [over, setOver] = useState(false), raf = useRef(0);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const go = (w: "main" | "match") => { cancelAnimationFrame(raf.current); setWho(w); setOver(false); const from = w === "main" ? FULL : 20, t0 = performance.now(), T = calm() ? 1 : w === "main" ? 1500 : 500; const f = (t: number) => { const p = clamp((t - t0) / T), e = 1 - (1 - p) ** 3; setN(Math.round(from * (1 - e))); if (p < 1) raf.current = requestAnimationFrame(f); else setOver(true); }; setN(from); raf.current = requestAnimationFrame(f); };
  const m = who === "match";
  return <section class={"bad-click " + who}><div class="wrap"><div class="shop"><h2 class="huge">One bad click</h2><p class="lead">Free pictures! (There are no free pictures.) Go on, connect a wallet.</p>
      <div class="popup"><b>Free Mint Party</b><span>Connect a wallet to claim</span><div class="row"><button class="btn red" onClick={() => go("main")}>Connect my savings</button><button class="btn yellow" onClick={() => go("match")}>Connect a match</button></div></div></div>
    <div class="till" role="status"><span>{m ? "In the match" : "Your savings"}</span><b class="cash">${n.toLocaleString("en-US")}</b>{over ? (m ? <p>Ha. It got $20. Your <strong>$48,210</strong> never even came up.</p> : <p>Gone. One click, and nobody can undo it. Now try it with a match.</p>) : <p>{who ? "Uh oh…" : "Pretend savings. Real feeling."}</p>}{over && m && <button class="btn blue" onClick={open}>Open my box</button>}</div></div></section>;
}
