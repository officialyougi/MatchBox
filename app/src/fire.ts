// A real-time flame drawn on the graphics card, plus sparks and smoke. One canvas each, shared by every screen.
const FRAG = `precision highp float;uniform vec2 r;uniform float t,power,wind;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+vec2(3.1,1.7);a*=.5;}return v;}
void main(){vec2 p=gl_FragCoord.xy/r;p.x=(p.x-.5)*2.*(r.x/r.y)*1.9;p.y=(p.y-.13)/.8;
float grow=max(power,.001);p/=mix(.35,1.,min(grow,1.))*(1.+max(grow-1.,0.)*.35);
float y=clamp(p.y,0.,1.);float x=p.x-(fb(vec2(p.y*1.4-t*1.1,4.))-.47)*.75*y-wind*y*y;
float e=fb(vec2(x*2.6,p.y*2.1-t*2.1));
float w=.36*pow(clamp(p.y+.13,.0005,1.),.5)*pow(clamp(1.02-p.y,.0005,1.),.85)*1.55;w*=.72+.62*e;
float d=min(abs(x)/max(w,.001),4.);float body=(1.-smoothstep(.62,1.,d))*step(-.13,p.y)*step(p.y,1.02);
float core=(1.-smoothstep(.0,.78,d+p.y*.62));float inner=(1.-smoothstep(.0,.5,length(vec2(x*1.9,(p.y-.02)*2.6))));
vec3 c=mix(vec3(1.,.27,.05),vec3(1.,.62,.12),smoothstep(.95,.3,d));c=mix(c,vec3(1.,.9,.48),core*.95);c=mix(c,vec3(1.,.99,.9),pow(core,2.2));
c=mix(c,vec3(.32,.5,1.),inner*.55*(1.-smoothstep(.0,.16,p.y)));
float a=body*(.9+.1*e)*smoothstep(0.,.12,power)*smoothstep(0.,.1,1.-gl_FragCoord.y/r.y);a*=1.-inner*.35*(1.-smoothstep(.0,.12,p.y));
vec2 q=gl_FragCoord.xy/r;float edge=smoothstep(0.,.22,q.x)*smoothstep(0.,.22,1.-q.x)*smoothstep(0.,.13,q.y)*smoothstep(0.,.2,1.-q.y);float g=edge*exp(-3.2*length(vec2(x*1.15,(p.y-.36)*.95)))*.42*min(power,1.4);
gl_FragColor=vec4(clamp(c,0.,1.)*a+vec3(1.,.55,.18)*g*(1.-a),a+g*(1.-a)*.55);}`;
export class Flame {
  el = document.createElement("canvas"); ok = false; power = 0; target = 0; wind = 0; private gl: WebGLRenderingContext | null; private u: Record<string, WebGLUniformLocation | null> = {};
  constructor() {
    this.el.className = "flame"; this.el.setAttribute("aria-hidden", "true"); this.el.width = 300; this.el.height = 440;
    const g = (this.gl = this.el.getContext("webgl", { premultipliedAlpha: true, alpha: true })); if (!g) return;
    const s = (k: number, src: string) => { const x = g.createShader(k)!; g.shaderSource(x, src); g.compileShader(x); return x; }, p = g.createProgram()!;
    g.attachShader(p, s(g.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}")); g.attachShader(p, s(g.FRAGMENT_SHADER, FRAG)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) return;
    g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, "a"); g.vertexAttribPointer(g.getAttribLocation(p, "a"), 2, g.FLOAT, false, 0, 0);
    for (const k of ["r", "t", "power", "wind"]) this.u[k] = g.getUniformLocation(p, k); this.ok = true;
  }
  flare() { this.power = 1.9; this.target = 1; }
  draw(t: number, dt: number) {
    this.power += (this.target - this.power) * Math.min(1, dt * (this.power > 1 ? 2.2 : 7)); if (!this.ok || !this.gl) return; const g = this.gl;
    if (this.power < 0.01 && this.target === 0) { g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); return; }
    g.viewport(0, 0, this.el.width, this.el.height); g.uniform2f(this.u.r, this.el.width, this.el.height); g.uniform1f(this.u.t, t); g.uniform1f(this.u.power, this.power); g.uniform1f(this.u.wind, this.wind); g.drawArrays(g.TRIANGLES, 0, 3);
  }
  /** Put the base of the flame at x, y. */
  place(x: number, y: number, s: number) { this.el.style.transform = `translate(${x - 75 * s}px, ${y - 188 * s}px) scale(${s})`; }
}
interface Bit { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; smoke: boolean }
export class Bits {
  el = document.createElement("canvas"); private c = this.el.getContext("2d")!; private list: Bit[] = []; dark = true;
  constructor() { this.el.className = "bits"; this.el.setAttribute("aria-hidden", "true"); this.size(); }
  size() { const d = Math.min(devicePixelRatio || 1, 2); this.el.width = innerWidth * d; this.el.height = innerHeight * d; this.c.setTransform(d, 0, 0, d, 0, 0); }
  sparks(x: number, y: number, n: number, dir = 0) { for (let i = 0; i < n && this.list.length < 260; i++) { const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.6 + dir * 0.5, v = 120 + Math.random() * 520, m = 0.25 + Math.random() * 0.6; this.list.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: m, max: m, size: 1 + Math.random() * 2.2, smoke: false }); } }
  smoke(x: number, y: number, n: number) { for (let i = 0; i < n && this.list.length < 260; i++) { const m = 1.2 + Math.random() * 1.4; this.list.push({ x: x + (Math.random() - 0.5) * 8, y, vx: (Math.random() - 0.5) * 26, vy: -46 - Math.random() * 50, life: m, max: m, size: 5 + Math.random() * 8, smoke: true }); } }
  draw(dt: number) {
    const c = this.c; c.clearRect(0, 0, innerWidth, innerHeight); if (!this.list.length) return;
    this.list = this.list.filter((b) => (b.life -= dt) > 0);
    for (const b of this.list) { const k = b.life / b.max; if (b.smoke) { b.x += (b.vx + Math.sin(b.life * 5 + b.size) * 16) * dt; b.y += b.vy * dt; c.fillStyle = `rgba(${this.dark ? "200,205,235" : "60,62,80"},${0.16 * k})`; c.beginPath(); c.arc(b.x, b.y, b.size * (2.6 - k * 1.6), 0, 7); c.fill(); }
      else { b.vy += 900 * dt; const px = b.x, py = b.y; b.x += b.vx * dt; b.y += b.vy * dt; c.strokeStyle = `rgba(255,${(150 + 100 * k) | 0},${(60 + 140 * k) | 0},${k})`; c.lineWidth = b.size; c.beginPath(); c.moveTo(px, py); c.lineTo(b.x + b.vx * 0.012, b.y + b.vy * 0.012); c.stroke(); } }
  }
}
/** The scrape and catch of a match, made from noise. Only plays if the visitor turned sound on. */
export function strikeSound() { try { const A = new AudioContext(), n = A.sampleRate * 1.3, b = A.createBuffer(1, n, A.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) { const t = i / A.sampleRate; d[i] = (Math.random() * 2 - 1) * (t < 0.16 ? 0.5 * (0.6 + 0.4 * Math.sin(t * 900)) : 0.55 * Math.exp(-(t - 0.16) * 4.2)); } const s = A.createBufferSource(), f = A.createBiquadFilter(); s.buffer = b; f.type = "bandpass"; f.frequency.setValueAtTime(4200, A.currentTime); f.frequency.exponentialRampToValueAtTime(700, A.currentTime + 1); f.Q.value = 0.6; s.connect(f).connect(A.destination); s.start(); s.onended = () => A.close(); } catch { /* sound is a bonus */ } }
