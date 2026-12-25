// Practice engine. The rules a real Matchbox must keep, in memory. Amounts are whole cents.
export const SIZES = [1000, 2000, 5000] as const;
export interface Match { id: number; addr: string; size: number; left: number; lit: boolean; spent: number; stolen: number }
export class BoxError extends Error {}
const need = (ok: unknown, m: string) => { if (!ok) throw new BoxError(m); };
const hex = () => "0x" + [...crypto.getRandomValues(new Uint8Array(20))].map((b) => b.toString(16).padStart(2, "0")).join("");
export class Box {
  inside: number; matches: Match[] = [];
  constructor(inside: number) { this.inside = inside; }
  /** Set sizes only. An odd amount would be a fingerprint. Every match gets a fresh address, never derived from another. */
  strike(size: number): Match {
    need((SIZES as readonly number[]).includes(size), "Matches come in $10, $20 and $50.");
    need(size <= this.inside, "There isn't enough in your box for that match.");
    need(!this.live, "Burn the match you're holding first.");
    this.inside -= size;
    const m = { id: this.matches.length + 1, addr: hex(), size, left: size, lit: true, spent: 0, stolen: 0 };
    this.matches.push(m); return m;
  }
  get live() { return this.matches.find((m) => m.lit) ?? null; }
  private held(id: number) { const m = this.matches.find((x) => x.id === id); need(m, "No such match."); need(m!.lit, "That match is burnt. It can't be used again."); return m!; }
  spend(id: number, n: number) { const m = this.held(id); need(Number.isSafeInteger(n) && n > 0, "Enter a valid amount."); need(n <= m.left, "This match doesn't hold that much."); m.left -= n; m.spent += n; }
  /** A hostile site takes everything it can reach. It can only reach the match. */
  drain(id: number) { const m = this.held(id), n = m.left; m.left = 0; m.stolen += n; return n; }
  burn(id: number) { const m = this.held(id), back = m.left; m.left = 0; m.lit = false; this.inside += back; return back; }
}
