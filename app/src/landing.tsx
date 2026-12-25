import { h, Fragment } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { MatchArt, Label } from "./art";
import { Bits, Flame, strikeSound } from "./fire";
const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export function Landing({ open, wasLit }: { open: () => void; wasLit: boolean }) {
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
    {dark && <main class="night" aria-hidden={lit}><div class="nightcopy"><h1 tabIndex={-1}>Right now, every site you connect to can see your whole wallet</h1><p class="hint">Drag the match across the strip.</p><div class="row"><button class="btn ghost" onClick={() => api.current.auto()}>Strike it for me</button><button class="btn ghost" aria-pressed={sound} onClick={() => setSound(!sound)}>{sound ? "Sound is on" : "Turn sound on"}</button></div></div>
      <div class="bigbox"><div class="strip" ref={strip} /><Label /></div></main>}
    <div class="day" ref={day} aria-hidden={!lit}>{lit && <Day open={open} />}</div>
    <div class="stage" ref={stage} aria-hidden="true"><div class="stick" ref={stick}><MatchArt burnt={burnt} used={lit && burnt > 0} /></div></div>
  </div>;
}

function Day({ open }: { open: () => void }) {
  return <>
    <header class="wrap top"><span class="brand">Matchbox</span><button class="btn small yellow" onClick={open}>Open the box</button></header>
    <main>
      <section class="wrap hero"><h1 tabIndex={-1}>A wallet you use once</h1><p>Strike a fresh wallet with a little money in it. Use it on any crypto site. Then burn it. The site never sees your main wallet.</p><div class="row"><button class="btn yellow" onClick={open}>Open the box</button></div></section>
      <Trace />
      <section class="yellowband"><div class="wrap"><h2 class="huge">Strike it, use it, burn it</h2><ol class="three">
        <li><div class="pic"><MatchArt /></div><h3>Strike</h3><p>Pick a $10, $20 or $50 match. You get a brand new wallet, paid from your private box.</p></li>
        <li><div class="pic lift"><MatchArt /></div><h3>Use</h3><p>Connect it to the site. If the site is a scam, it can only reach what's in the match.</p></li>
        <li><div class="pic"><MatchArt burnt={0.62} used /></div><h3>Burn</h3><p>What's left goes back in your box. The wallet is finished, and never used again.</p></li></ol></div></section>
      <section class="wrap limits"><h2>What a match can't hide</h2><ul><li>If you sign in with your name or email, the site knows who you are.</li><li>Your internet address still shows, unless you hide it another way.</li><li>Privacy comes from the crowd. When few people use AnomaPay, a match is easier to guess, and moving money in and out quickly makes it easier still.</li><li>AnomaPay's proving service can see the details of a transfer while it works on it.</li></ul><p class="small">This is a practice version. It uses example money and hasn't been audited.</p></section>
      <section class="redband"><div class="wrap end"><h2 class="huge">Your savings don't need to meet every website</h2><button class="btn yellow" onClick={open}>Open the box</button></div></section>
    </main></>;
}

/** The argument, made by pressing one button twice. */
function Trace() {
  const [a, setA] = useState(false), [b, setB] = useState(false);
  return <section class="whiteband"><div class="wrap"><h2 class="huge">Follow the money</h2><p class="lead">Two throwaway wallets. Someone looks up where each one got its money.</p>
    <div class="traces">
      <div class={"trace bad" + (a ? " go" : "")}><h3>A normal throwaway</h3><div class="nodes"><div class="node"><b>Throwaway</b><span>$20</span></div><i class="line" /><div class="node far"><b>Your main wallet</b><span class="sum">$48,210</span><span>Every payment you've made</span></div></div>{a ? <p role="status">Found you in one step. You paid the throwaway from your own wallet, so they're linked for good.</p> : <button class="btn blue" onClick={() => setA(true)}>Look it up</button>}</div>
      <div class={"trace good" + (b ? " go" : "")}><h3>A match</h3><div class="nodes"><div class="node"><b>Match</b><span>$20</span></div><i class="line" /><div class="node far"><b>AnomaPay</b><span class="sum">?</span><span>Everyone's private money</span></div></div>{b ? <p role="status">The trail stops at AnomaPay. It could have come from anyone who keeps money there.</p> : <button class="btn blue" onClick={() => setB(true)}>Look it up</button>}</div>
    </div><p class="small soft">Example wallets and amounts.</p></div></section>;
}
