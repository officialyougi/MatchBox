import { h } from "preact"; import { useEffect, useRef, useState } from "preact/hooks"; import { MatchArt } from "./art"; import { Bits, Flame } from "./fire";
/** A match with a live flame. It stays lit exactly as long as the wallet is usable. */
export function LiveMatch({ m, burning, done }: { m: { id: number }; burning: boolean; done: () => void }) {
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

