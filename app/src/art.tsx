import { h } from "preact";
/** One match. Origin is the head. `burnt` 0 to 1 is how far the flame has travelled down the stick. */
export function MatchArt({ burnt = 0, used = false, id }: { burnt?: number; used?: boolean; id?: string }) {
  const L = 300, b = burnt * L;
  return <svg id={id} class="match" viewBox="-40 -40 80 360" aria-hidden="true">
    <path d="M-7 8 L7 8 L6 302 L-6 302Z" fill="#f6d9a6" /><path d="M2 8 L7 8 L6 302 L2.4 302Z" fill="#dcb173" />
    <g class="char" style={{ opacity: b > 2 || used ? 1 : 0 }}><path class="ash" d={`M-5 0 C ${-9 - b * 0.03} ${b * 0.35}, ${7 + b * 0.02} ${b * 0.6}, -6 ${b + 6} L6 ${b + 6} C ${15 + b * 0.02} ${b * 0.6}, ${-1 - b * 0.03} ${b * 0.35}, 5 0Z`} fill="#211a2b" /></g>
    {b > 2 && <rect x="-8" y="8" width="16" height={Math.max(0, b - 2)} fill="none" />}
    <ellipse class="tip" cx="0" cy="0" rx="13" ry="19" fill={used ? "#2a2233" : "#e4321b"} />{!used && <ellipse cx="-4.5" cy="-6" rx="3.4" ry="6" fill="#ff8d75" />}
  </svg>;
}
/** The label on the box: our own print, three flat inks. */
export function Label() {
  const rays = Array.from({ length: 28 }, (_, i) => i);
  return <svg class="label" viewBox="0 0 760 420" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect width="760" height="420" fill="#e4321b" /><g transform="translate(380 250)">{rays.map((i) => <path d="M0 0 L-24 -620 L24 -620Z" fill="#ffd23d" opacity={i % 2 ? 0 : 1} transform={`rotate(${(i * 360) / 28})`} />)}<circle r="142" fill="#1c3ee0" /><circle r="126" fill="none" stroke="#fff" stroke-width="5" />
      <path d="M0 -98 C 44 -46 60 -14 46 26 C 38 58 16 72 0 72 C -18 72 -42 56 -46 22 C -50 -8 -28 -24 -20 -52 C -8 -44 -4 -34 -4 -22 C 8 -42 10 -70 0 -98Z" fill="#ffd23d" /><path d="M2 -16 C 20 8 26 24 18 44 C 12 58 -12 58 -18 42 C -24 24 -6 14 2 -16Z" fill="#e4321b" /></g>
    <rect x="16" y="16" width="728" height="500" fill="none" stroke="#fff" stroke-width="8" /></svg>;
}
