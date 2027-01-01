// Buildings: every wall is cut into floors and bays with real window recesses, frames, ledges, balconies and planters.
import * as THREE from 'three';
import * as L from './layout.js';
import { hook, photo, canvasTex, rr, rnd, lerp } from './gfx.js';
import { hill, LIFT, at, tagged, LV } from './terrain.js';
const V = (x, y, z) => [x, y, z], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const COL = { white: [.80, .795, .775], cream: [.66, .625, .57], grey: [.36, .345, .33], dark: [.105, .10, .105], mid: [.22, .212, .212], lime: [.012, .36, .045], stone: [.27, .255, .235], conc: [.47, .45, .42], frame: [.72, .72, .71], black: [.02, .02, .022], teal: [.05, .16, .15], wood: [.20, .105, .05], blue: [.02, .10, .55], green: [.16, .26, .215], roofw: [.74, .745, .74], slate: [.27, .32, .36], step: [.115, .115, .12], royal: [.010, .040, .20], limeb: [.40, .60, .010], aqua: [.004, .33, .32], awn: [.004, .16, .075], tile: [.055, .25, .135], brick: [.27, .075, .045], blueg: [.03, .075, .17], block: [.37, .355, .335], cap: [.64, .61, .55], rubble: Object.assign([1, 1, 1], { mat: 'stone' }) };
class Acc { // collects quads for one material
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; this.l = [] }
  quad(a, b, c, d, n, uv, col) { const o = this.p.length / 3, f = dot(cross(sub(b, a), sub(c, a)), n) > 0; for (const q of [a, b, c, d]) { const l = LIFT.v ?? hill(q[0], q[2]); this.p.push(q[0], q[1] + l, q[2]); this.l.push(l) } for (let k = 0; k < 4; k++) { this.n.push(...n); this.c.push(...(col || COL.white)) } this.u.push(...(uv || [0, 0, 1, 0, 1, 1, 0, 1])); f ? this.i.push(o, o + 1, o + 2, o, o + 2, o + 3) : this.i.push(o, o + 2, o + 1, o, o + 3, o + 2) }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('aL', new THREE.Float32BufferAttribute(this.l, 1)); g.setIndex(this.i); return g }
}
export class Zone { constructor() { this.wall = new Acc(); this.glass = new Acc(); this.lawn = new Acc(); this.metal = new Acc(); this.stone = new Acc() } }
export const zones = {}, zone = k => zones[k] || (zones[k] = new Zone());
export const vines = tagged(), roofBush = tagged(); // places for hanging plants and roof hedges, planted later

/* ---- basic solids ---- */
export function box(z, cx, cy, cz, w, h, d, col, ry = 0, mat = (col && col.mat) || 'wall') { // cy = bottom
  if (LIFT.v == null && w <= 7 && d <= 7) return at(hill(cx, cz), () => box(z, cx, cy, cz, w, h, d, col, ry, mat)); // small things stay upright on a slope
  const c = Math.cos(ry), s = Math.sin(ry), P = (x, y, q) => V(cx + x * c + q * s, cy + y, cz - x * s + q * c), N = (x, y, q) => V(x * c + q * s, y, -x * s + q * c), a = w / 2, b = d / 2, A = z[mat];
  A.quad(P(-a, 0, b), P(a, 0, b), P(a, h, b), P(-a, h, b), N(0, 0, 1), [0, 0, w, 0, w, h, 0, h], col); A.quad(P(-a, 0, -b), P(a, 0, -b), P(a, h, -b), P(-a, h, -b), N(0, 0, -1), [0, 0, w, 0, w, h, 0, h], col);
  A.quad(P(a, 0, -b), P(a, 0, b), P(a, h, b), P(a, h, -b), N(1, 0, 0), [0, 0, d, 0, d, h, 0, h], col); A.quad(P(-a, 0, -b), P(-a, 0, b), P(-a, h, b), P(-a, h, -b), N(-1, 0, 0), [0, 0, d, 0, d, h, 0, h], col);
  A.quad(P(-a, h, -b), P(a, h, -b), P(a, h, b), P(-a, h, b), N(0, 1, 0), [0, 0, w, 0, w, d, 0, d], col); if (cy > .3) A.quad(P(-a, 0, -b), P(a, 0, -b), P(a, 0, b), P(-a, 0, b), N(0, -1, 0), [0, 0, w, 0, w, d, 0, d], col);
}
/** flat polygon at height y; y may be a function of (x,z) for sloped roofs */
export function flat(z, poly, y, col, mat = 'wall', up = 1) {
  const f = typeof y === 'function' ? y : () => y, tri = THREE.ShapeUtils.triangulateShape(poly.map(p => new THREE.Vector2(p[0], p[1])), []), A = z[mat];
  for (const t of tri) { const [a, b, c] = t.map(i => V(poly[i][0], f(poly[i][0], poly[i][1]), poly[i][1])); let n = cross(sub(b, a), sub(c, a)); const l = Math.hypot(...n) || 1; n = n.map(v => v / l); if (n[1] * up < 0) n = n.map(v => -v); A.quad(a, b, c, c, n, [a[0], a[2], b[0], b[2], c[0], c[2], c[0], c[2]], col) }
}
/** curved wall, step or bench around the point c: radius r0..r1, angles in degrees (0 = north, 90 = east) */
export function arcBar(z, c, r0, r1, a0, a1, y0, y1, col, topMat) {
  const D = Math.PI / 180, n = Math.max(1, Math.ceil((a1 - a0) / 4)), A = z[(col && col.mat) || 'wall'], T = topMat ? z[topMat] : A, P = (r, a, y) => V(c[0] + Math.sin(a * D) * r, y, c[1] - Math.cos(a * D) * r);
  for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n, m = (a + b) / 2 * D, N = V(Math.sin(m), 0, -Math.cos(m)), I = V(-N[0], 0, -N[2]), s0 = a * D * r0, s1 = b * D * r0, q0 = a * D * r1, q1 = b * D * r1;
    A.quad(P(r0, a, y0), P(r0, b, y0), P(r0, b, y1), P(r0, a, y1), I, [s0, y0, s1, y0, s1, y1, s0, y1], col); A.quad(P(r1, a, y0), P(r1, b, y0), P(r1, b, y1), P(r1, a, y1), N, [q0, y0, q1, y0, q1, y1, q0, y1], col);
    T.quad(P(r0, a, y1), P(r0, b, y1), P(r1, b, y1), P(r1, a, y1), V(0, 1, 0), [s0, 0, s1, 0, q1, r1 - r0, q0, r1 - r0], col); if (y0 > .3) A.quad(P(r0, a, y0), P(r0, b, y0), P(r1, b, y0), P(r1, a, y0), V(0, -1, 0), [s0, 0, s1, 0, q1, r1 - r0, q0, r1 - r0], col) }
  for (const [a, s] of [[a0, -1], [a1, 1]]) A.quad(P(r0, a, y0), P(r1, a, y0), P(r1, a, y1), P(r0, a, y1), V(Math.cos(a * D) * s, 0, Math.sin(a * D) * s), [r0, y0, r1, y0, r1, y1, r0, y1], col);
}
/** a wall edge: coordinates along it (u), height (y) and distance outwards (o) */
export function edge(a, b, z) { const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz), d = [dx / len, dz / len], n = [d[1], -d[0]]; return { a, b, len, d, n, z, m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], P: (u, y, o = 0) => V(a[0] + d[0] * u + n[0] * o, y, a[1] + d[1] * u + n[1] * o) } }
export const face = (e, u0, u1, y0, y1, o, col, mat = (col && col.mat) || 'wall') => u1 - u0 > .005 && y1 - y0 > .005 && e.z[mat].quad(e.P(u0, y0, o), e.P(u1, y0, o), e.P(u1, y1, o), e.P(u0, y1, o), V(e.n[0], 0, e.n[1]), [u0, y0, u1, y0, u1, y1, u0, y1], col);
export function bar(e, u0, u1, y0, y1, o0, o1, col) { // box in wall coordinates
  const W = e.z[(col && col.mat) || 'wall'], N = V(e.n[0], 0, e.n[1]), D = V(e.d[0], 0, e.d[1]), M = D.map(v => -v), w = u1 - u0, h = y1 - y0, t = o1 - o0; face(e, u0, u1, y0, y1, o1, col);
  if (o0 < -.01) W.quad(e.P(u0, y0, o0), e.P(u1, y0, o0), e.P(u1, y1, o0), e.P(u0, y1, o0), V(-e.n[0], 0, -e.n[1]), [u0, y0, u1, y0, u1, y1, u0, y1], col); // free standing walls have a back too
  W.quad(e.P(u0, y1, o0), e.P(u1, y1, o0), e.P(u1, y1, o1), e.P(u0, y1, o1), V(0, 1, 0), [0, 0, w, 0, w, t, 0, t], col); W.quad(e.P(u0, y0, o0), e.P(u1, y0, o0), e.P(u1, y0, o1), e.P(u0, y0, o1), V(0, -1, 0), [0, 0, w, 0, w, t, 0, t], col);
  W.quad(e.P(u0, y0, o0), e.P(u0, y0, o1), e.P(u0, y1, o1), e.P(u0, y1, o0), M, [0, y0, t, y0, t, y1, 0, y1], col); W.quad(e.P(u1, y0, o0), e.P(u1, y0, o1), e.P(u1, y1, o1), e.P(u1, y1, o0), D, [0, y0, t, y0, t, y1, 0, y1], col);
}
function opening(e, u0, u1, y0, y1, dep, o) { // recess + glass + frame
  const W = e.z.wall, D = V(e.d[0], 0, e.d[1]), M = D.map(v => -v), c = o.rev || o.col, w = u1 - u0;
  W.quad(e.P(u0, y0, 0), e.P(u0, y0, -dep), e.P(u0, y1, -dep), e.P(u0, y1, 0), D, [0, y0, dep, y0, dep, y1, 0, y1], c); W.quad(e.P(u1, y0, 0), e.P(u1, y0, -dep), e.P(u1, y1, -dep), e.P(u1, y1, 0), M, [0, y0, dep, y0, dep, y1, 0, y1], c);
  W.quad(e.P(u0, y0, 0), e.P(u1, y0, 0), e.P(u1, y0, -dep), e.P(u0, y0, -dep), V(0, 1, 0), [0, 0, w, 0, w, dep, 0, dep], o.sill || c); W.quad(e.P(u0, y1, 0), e.P(u1, y1, 0), e.P(u1, y1, -dep), e.P(u0, y1, -dep), V(0, -1, 0), [0, 0, w, 0, w, dep, 0, dep], c);
  if (o.solid) return face(e, u0, u1, y0, y1, -dep, o.solid);
  face(e, u0, u1, y0, y1, -dep, COL.teal, 'glass'); const fr = o.fr || COL.frame, t = .05, s = o.mull || 9, n = Math.max(1, Math.round(w / s)); if (w < .7) return;
  for (let i = 0; i <= n; i++) { const u = u0 + w * i / n; face(e, Math.max(u0, u - t), Math.min(u1, u + t), y0, y1, -dep + .05, fr) } face(e, u0, u1, y0, y0 + .08, -dep + .05, fr); face(e, u0, u1, y1 - .08, y1, -dep + .05, fr); if (o.trans) face(e, u0, u1, y0 + o.trans - .04, y0 + o.trans + .04, -dep + .05, fr);
}
/* what one floor of a wall looks like: list of openings [u0,u1,v0,v1] and extras */
const S = {
  blank: () => [], grooves: (e, f, y, fh) => { for (const k of [.32, .4, .48]) face(e, 0, e.len, y + fh * k, y + fh * k + .05, .006, [.45, .44, .43]); return [] },
  slots: (e, f, y, fh) => { const o = [], g = Math.max(1, Math.floor((e.len - .8) / 5.2)), pit = e.len / g; for (let i = 0; i < g; i++) { const m = Math.min(4, Math.max(1, Math.floor((pit - .7) / .95))); for (let k = 0; k < m; k++) { const u = pit * (i + .5) + (k - (m - 1) / 2) * .95; o.push([u - .26, u + .26, 1.05, 2.45]) } } return o },
  small: (e, f, y, fh) => { const g = Math.floor((e.len - .5) / 2.9), p = e.len / Math.max(1, g), o = []; for (let i = 0; i < g; i++) { const u = p * (i + .5); o.push([u - .42, u + .42, 1.05, 2.3]) } return o },
  hostel: (e, f, y, fh) => { const g = Math.max(1, Math.floor(e.len / 3.4)), p = e.len / g, o = []; for (let i = 0; i < g; i++) { const u = p * (i + .5); o.push([u - .95, u + .25, .9, 2.3], [u + .55, u + .95, 1.35, 2.3]); bar(e, u - 1.15, u + 1.2, y + 2.42, y + 2.52, 0, .55, COL.white) } return o },
  ribbon: (e, f, y, fh) => { bar(e, 0, e.len, y + fh * .74, y + fh * .74 + .14, 0, .75, COL.white); return [[0, e.len, 1.0, fh * .74]] },
  curtain: (e, f, y, fh) => { bar(e, 0, e.len, y - .14, y + .16, -.05, .1, COL.white); return [[.02, e.len - .02, .16, fh - .14]] },
  balcony: (e, f, y, fh) => { if (f === 0) return e.len > 1.6 ? [[.5, e.len - .5, .1, 2.7]] : []; bar(e, 0, e.len, y - .22, y, -.1, 1.25, COL.white); bar(e, 0, e.len, y, y + .62, 1.02, 1.3, COL.white); e.z.lawn.quad(e.P(0, y + .6, .75), e.P(e.len, y + .6, .75), e.P(e.len, y + .6, 1.05), e.P(0, y + .6, 1.05), V(0, 1, 0), null, [.1, .13, .04]);
    for (let u = .4; u < e.len; u += .62) vines.push({ p: e.P(u, y + .72, 1.33), n: e.n, s: rr(.8, 1.25) }); return [[Math.min(.3, e.len * .1), e.len - Math.min(.3, e.len * .1), .02, fh - .5]] },
  fins: (e, f, y, fh) => { if (e.len > 2) bar(e, e.len * .12, e.len * .88, y + 2.55, y + 2.72, 0, .95, COL.white); return S.small(e, f, y, fh) },
  arcade: (e, f, y, fh) => [[.02, e.len - .02, 0, fh - .55]],
  /* added from the aerial photo taken from the north: the back sides */
  sq: (e, f, y, fh) => { bar(e, 0, e.len, y - .1, y + .12, 0, .42, COL.white); const g = Math.max(1, Math.round(e.len / 3.1)), p = e.len / g, o = []; for (let i = 0; i < g; i++) { const u = p * (i + .5), k = (i * 5 + f * 3) % 4, w = k === 0 ? .95 : k === 3 ? .42 : .62; if (p > 2 * w + .2) o.push([u - w, u + w, 1.05, 2.45]) } return o },
  bays: (e, f, y, fh) => { S.grooves(e, f, y, fh); const g = Math.max(1, Math.round(e.len / 6.4)), p = e.len / g, o = []; for (let i = 0; i < g; i++) { const a = p * i + .5, b = p * (i + 1) - .5; if (i % 3 === 0 && g > 1) { o.push([a + .6, a + 1.2, 1.1, 2.4]); continue } for (const u of [a, (a + b) / 2, b]) bar(e, u - .12, u + .12, y, y + fh, 0, .75, COL.grey); bar(e, a, b, y - .12, y + .14, 0, .8, COL.grey); if (f) for (let u = a + .3; u < b; u += .5) vines.push({ p: e.P(u, y + rr(.7, 1.1), .82), n: e.n, s: rr(.8, 1.25) }); o.push([a + .15, b - .15, .5, fh - .5]) } return o },
  flats: (e, f, y, fh) => { const g = Math.max(1, Math.round(e.len / 4.9)), p = e.len / g, o = []; for (let i = 0; i < g; i++) { const m = p * i, a = m + .35, b = a + Math.min(2.5, p * .55); bar(e, a - .1, b + .1, y - .1, y + .08, 0, 1.0, COL.white); if (f) { bar(e, a - .1, b + .1, y + .95, y + 1.02, .93, 1.0, COL.grey); bar(e, a - .1, b + .1, y + .5, y + .54, .95, .99, COL.grey) } o.push([a, b, .1, 2.45]); if (p > 4) o.push([b + .6, b + 1.25, 1.3, 2.2]) } return o },
  tints: (e, f, y, fh) => { const g = Math.max(1, Math.floor(e.len / 3.4)), p = e.len / g, o = [], C = [[.62, .23, .06], [.60, .19, .15], [.66, .42, .08], COL.white]; for (let i = 0; i < g; i++) { const u = p * (i + .5); o.push([u - .95, u + .25, .9, 2.3], [u + .55, u + .95, 1.35, 2.3]); bar(e, u - 1.3, u + 1.3, y + 2.42, y + 2.62, 0, .8, C[(Math.floor(i / 3) * 2 + f * 3 + (i % 3 ? 0 : 1)) % 4]) } return o },
  /* added from the ground-level photos */
  punched: (e, f, y, fh) => { S.grooves(e, f, y, fh); const g = Math.max(1, Math.floor(e.len / 2.4)), p = e.len / g, o = []; for (let i = 0; i < g; i++) { const u = p * (i + .5); o.push([u - .3, u + .3, 1.35, 2.55]) } return o },
  stack: (e, f, y, fh) => { for (let k = 0; k < 6; k++) bar(e, .7, e.len - .7, y + 1.0 + k * .32, y + 1.06 + k * .32, -.12, -.05, COL.frame); return e.len > 2.4 ? [[.7, e.len - .7, .95, 2.9]] : [] },
  framed: (e, f, y, fh) => { const g = Math.max(1, Math.round(e.len / 3.6)), p = e.len / g; bar(e, 0, e.len, y - .3, y + .12, 0, 1.3, COL.white); for (let i = 0; i <= g; i++) { const u = Math.min(e.len - .2, Math.max(.2, p * i)); bar(e, u - .2, u + .2, y, y + fh, .85, 1.3, COL.block) } bar(e, 0, e.len, y + fh - .42, y + fh, .85, 1.3, COL.block); if (f) for (const h of [.5, .95]) bar(e, 0, e.len, y + h, y + h + .05, 1.05, 1.1, COL.grey); return Array.from({ length: g }, (_, i) => [p * i + .35, p * (i + 1) - .35, .15, fh - .7]) },
  planted: (e, f, y, fh) => { if (!f) return S.wide(e, f, y, fh); for (let u = .3; u < e.len; u += .5) { vines.push({ p: e.P(u, y + .78, 1.38), n: e.n, s: rr(.95, 1.4) }); if (rnd() < .5) vines.push({ p: e.P(u, y + .95, 1.3), n: e.n, s: rr(.8, 1.1) }) } bar(e, 0, e.len, y, y + .6, 1.02, 1.32, COL.white); return S.framed(e, f, y, fh) },
  slats: (e, f, y, fh) => { if (!f) return S.wide(e, f, y, fh); for (const h of [-.25, .32, .9]) bar(e, 0, e.len, y + h, y + h + .3, 0, 1.35, COL.white); bar(e, 0, e.len, y + 1.5, y + 1.55, 1.25, 1.3, COL.grey); if (f % 2 || f > 2) for (let u = .3; u < e.len; u += .55) vines.push({ p: e.P(u, y + 1.15, 1.42), n: e.n, s: rr(.75, 1.05) }); return e.len > 3 ? [[.8, e.len * .45, 1.3, 3.1], [e.len * .6, e.len - .6, 1.3, 3.1]] : [] },
  ledge: (e, f, y, fh) => { const g = Math.max(1, Math.round(e.len / 3.6)), p = e.len / g, o = []; for (let i = 0; i < g; i++) { const u = p * (i + .5); bar(e, u - 1.45, u + 1.45, y + 3.0, y + 3.16, 0, .75, COL.cap); o.push([u - 1.15, u - .1, .95, 2.75], [u + .1, u + 1.15, .95, 2.75]) } return o },
  base: (e, f, y, fh) => { const g = Math.max(1, Math.round(e.len / 2.6)), p = e.len / g; return Array.from({ length: g }, (_, i) => [p * (i + .5) - .42, p * (i + .5) + .42, 1.1, 2.7]) },
  wide: (e, f, y, fh) => e.len > 2 ? [[.5, e.len - .5, .5, fh - .9]] : [],
  doors: (e, f, y, fh) => [[.15, e.len - .15, 1.05, fh - .55]], doorsH: (e, f, y, fh) => [[.15, e.len - .15, 1.5, fh - .3]], lobby: (e, f, y, fh) => [[2.2, e.len - 2.2, .12, 3.6]],
  panels: (e, f, y, fh) => { const g = Math.max(1, Math.round(e.len / 5.2)), p = e.len / g; return Array.from({ length: g }, (_, i) => [p * i + .7, p * (i + 1) - .7, f ? .5 : .15, fh - .35]) },
  shopwin: e => [[.5, e.len - .4, .35, 2.95]], cube: e => [[.9, e.len - .9, .15, 3.3]], door1: e => [[e.len * .3, e.len * .3 + 1.5, .15, 2.6]],
};
/* read from the videos */
Object.assign(S, {
  tabs: (e, f, y, fh) => { if (!f) return []; const out = Math.hypot(...e.a) > Math.hypot(...e.b), w = Math.min(4.2, e.len * .3); bar(e, out ? 0 : e.len - w, out ? w : e.len, y + .1, y + .3, 0, 1.5, COL.cap); return [] }, // blank end wall with short ledges at its outer corner
  long: (e, f, y, fh) => { if (!f) return S.base(e, f, y, fh); bar(e, 0, e.len, y + 2.75, y + 2.95, 0, .95, COL.cap); const g = Math.max(1, Math.round(e.len / 3.9)), p = e.len / g, o = []; for (let i = 0; i < g; i++) { const u = p * (i + .5); if ((i + f) % 3 === 2) o.push([u - .5, u + .5, 1.15, 2.4]); else o.push([u - 1.05, u - .1, 1.15, 2.4], [u + .1, u + 1.05, 1.15, 2.4]) } return o },
  slit: (e, f, y, fh) => e.len > 3 ? [[.7, e.len - .7, 1.5, 2.9]] : [],
  hall: (e, f, y, fh) => { const r = e.d[0] > 0, at = x => r ? x - e.a[0] : e.a[0] - x, o = []; for (const [a, b, h0, h1] of [[-41, -22.4, .9, 4.9], [-1.6, 3.4, .15, 5.1], [3.9, 8.9, .15, 5.1], [9.4, 14.2, .15, 5.1], [14.7, 19.4, .15, 5.1], [19.9, 24.2, .15, 5.1]]) { const u = [at(a), at(b)].sort((x, z) => x - z); o.push([...u, h0, h1]); if (a > 3) for (let x = a + .4; x < b; x += .6) vines.push({ p: e.P(at(x), 4.5, -1.0), n: e.n, s: rr(1.1, 1.5) }) } bar(e, 0, e.len, 5.3, 5.5, 0, .9, COL.white); return o },
});
const DEPTH = { hall: 1.9, slit: .9, long: .22, balcony: 1.1, curtain: .16, arcade: 2.6, ribbon: .22, stack: .22, framed: .25, planted: .25, slats: .3, doors: .3, doorsH: .3, lobby: 1.2, panels: .3, shopwin: .8, cube: 1.5, wide: .35, base: .28, bays: .35, flats: .9 }, MULL = { hall: 1.6, slit: 2.2, long: .9, bays: 1.3, flats: 1.25, curtain: 1.5, ribbon: 1.25, balcony: 1.4, arcade: 1.4, framed: 1.3, planted: 1.3, doors: 1.4, doorsH: 1.4, lobby: 3.4, shopwin: 3.4, cube: 1.1, wide: 1.3, panels: 2.4, door1: .75 };
function wall(e, H, floors, style, col, y0 = 0) { // style: name or f => name
  const fh = H / floors; for (let f = 0; f < floors; f++) {
    const st = typeof style === 'function' ? style(f, e) : style, y = f * fh, c = typeof col === 'function' ? col(f, e) : col; let u = 0; const O = S[st](e, f, y, fh).sort((a, b) => a[0] - b[0]), b0 = f ? y : y0;
    for (const [a, b, v0, v1] of O) { face(e, u, a, b0, y + fh, 0, c); face(e, a, b, b0, y + v0, 0, c); face(e, a, b, y + v1, y + fh, 0, c); opening(e, a, b, y + v0, y + v1, DEPTH[st] || .2, { col: c, rev: st === 'cube' || st === 'base' ? COL.white : c.mat ? COL.cap : c, mull: MULL[st] || 9, trans: st === 'curtain' ? fh * .62 : st === 'cube' ? 1.6 : 0, fr: st === 'arcade' || st === 'lobby' ? COL.black : COL.frame }); u = b }
    face(e, u, e.len, b0, y + fh, 0, c);
  }
}
const ccw = p => { let a = 0; p.forEach((q, i) => { const r = p[(i + 1) % p.length]; a += q[0] * r[1] - r[0] * q[1] }); return a > 0 ? p : p.slice().reverse() };
/** full building: o = {zone, floors, style(e) , col(e), roof, bush, para} */
export const level = id => LV[id] ?? hill(...L.B[id].p.reduce((a, q, i, p) => [a[0] + q[0] / p.length, a[1] + q[1] / p.length], [0, 0]));
export const building = (id, o) => at(level(id), () => raise(id, o));
function raise(id, o) {
  const b = L.B[id], z = zone(o.zone), p = ccw(b.p), H = b.h, para = o.para ?? .95, es = p.map((q, i) => edge(q, p[(i + 1) % p.length], z)).filter(e => e.len > .05);
  for (const e of es) { const st = o.style ? o.style(e) : 'small', col = o.col ? o.col(e) : COL.white; wall(e, H, o.floors, st || 'grooves', col, -.1);
    const pc = typeof col === 'function' ? COL.white : col; face(e, 0, e.len, H, H + para, 0, pc); bar(e, -.02, e.len + .02, H + para, H + para + .1, -.32, .07, COL.white); { const n = V(-e.n[0], 0, -e.n[1]); z.wall.quad(e.P(0, H, -.3), e.P(e.len, H, -.3), e.P(e.len, H + para, -.3), e.P(0, H + para, -.3), n, [0, 0, e.len, 0, e.len, para, 0, para], pc) }
    /* where the land drops away, the wall goes on down as a stone base */
    { let m = 0; for (let k = 0; k <= 8; k++) for (const out of [.1, 1.2]) { const q = e.P(e.len * k / 8, 0, out); m = Math.min(m, hill(q[0], q[2]) - LIFT.v) } if (m < -.1) face(e, 0, e.len, m - .5, -.1, 0, COL.rubble) }
    if (o.plinth) bar(e, -.05, e.len + .05, -.1, o.plinth, 0, .12, COL.rubble);
    if (o.bush && o.bush(e)) for (let u = .4; u < e.len; u += .7) { roofBush.push({ p: e.P(u, H + para + .05, -.1), s: rr(.45, .75) }); if (rnd() < .55) vines.push({ p: e.P(u, H + para + .12, .12), n: e.n, s: rr(.5, .85) }) } }
  const r = o.roof || 'conc'; flat(z, p, H, r === 'conc' ? COL.conc : r === 'white' ? COL.roofw : r === 'green' ? COL.green : undefined, r === 'lawn' ? 'lawn' : r === 'white' || r === 'green' ? 'metal' : 'wall');
  for (const [x, y, w, d, h, ry] of o.tops || []) { box(z, x, H, y, w, h, d, COL.white, ry); box(z, x, H + h, y, w + .3, .12, d + .3, COL.white, ry) } return { b, es, z };
}
/** thin roof slab on posts */
export const shed = (id, o) => at(level(id), () => roofed(id, o));
function roofed(id, o) { const b = L.B[id], z = zone(o.zone), p = ccw(b.p), y = o.y || (() => b.h), c = o.col || COL.green; flat(z, p, y, c, 'metal'); flat(z, p, (a, q) => y(a, q) - .22, COL.white, 'wall', -1); p.forEach((q, i) => { const r = p[(i + 1) % p.length], e = edge(q, r, z), A = y(...q), B = y(...r); z.wall.quad(e.P(0, A - .22, 0), e.P(e.len, B - .22, 0), e.P(e.len, B, 0), e.P(0, A, 0), V(e.n[0], 0, e.n[1]), null, COL.white); const n = Math.max(1, Math.round(e.len / (o.post || 6))); for (let k = 0; k < n; k++) { const [x, , zz] = e.P(e.len * k / n + .35, 0, -.45); posts.push([x, zz, .22]); box(z, x, 0, zz, .24, y(x, zz) - .15, .24, COL.white) } }) }
export const posts = []; // round things to bump into: x, z, radius

/** raised letters on a wall */
export function sign(scene, text, x, y, z, ry, h, color = '#e9e4d8', sub) {
  const px = 128, c = document.createElement('canvas').getContext('2d'); c.font = '600 ' + px + 'px "Segoe UI",Arial'; const w = Math.ceil(c.measureText(text).width) + 30, H = sub ? 330 : 170;
  const t = canvasTex(w, H, q => { q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = '600 ' + px + 'px "Segoe UI",Arial'; q.fillStyle = 'rgba(0,0,0,.5)'; q.fillText(text, w / 2 + 5, 92); q.fillStyle = color; q.fillText(text, w / 2, 86); if (sub) { q.fillStyle = 'rgba(0,0,0,.5)'; q.fillText(sub, w / 2 + 5, 246); q.fillStyle = color; q.fillText(sub, w / 2, 240) } }, { repeat: false });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(h * w / 170, h * H / 170), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); m.material.defines.NOBEND = 1; m.position.set(x, y + (LIFT.v ?? hill(x, z)), z); m.rotation.y = ry; scene.add(m); return m;
}

export function materials(rough) {
  const wallM = hook(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .86 }), 'wall', { lift: 1, uniforms: { tPl: { value: photo('plaster', 1) }, tPlN: { value: photo('plasterN') }, tCo: { value: photo('conc', 1) }, tC2: { value: photo('conc2', 1) } },
    fragPars: 'uniform sampler2D tPl; uniform sampler2D tPlN; uniform sampler2D tCo; uniform sampler2D tC2; float gH; float gW; vec3 gT; vec3 gB; vec2 gTN;', frag: [['color_fragment', `vec3 wp = vWPos; float up = inverseTransformDirection( normalize( vNormal ), viewMatrix ).y; float s = zT( vec3( wp.x * 1.7, wp.y * 0.16, wp.z * 1.7 ) ), g = zT( wp * 0.55 ), fine = zN( wp * 28.0 ), nr = 1.0 - smoothstep( 6.0, 30.0, length( vViewPosition ) );
      float drt = smoothstep( 0.42, 0.9, s ) * 0.17 + smoothstep( 0.5, 0.9, g ) * 0.10; drt += 0.30 * exp( - max( wp.y - 0.1, 0.0 ) * 2.6 ) * ( 0.4 + s ); if ( up > 0.6 ) drt = 0.10 + 0.34 * smoothstep( 0.35, 0.75, zT( wp * 0.35 + 7.0 ) );
      diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.50, 0.45, 0.37 ), clamp( drt, 0.0, 0.75 ) ) * ( 1.0 + ( fine - 0.5 ) * 0.07 * nr ); float cs = zF( wp * 6.5 ), hair = smoothstep( 0.035, 0.0, abs( zF( vec3( wp.xz * 0.9, wp.y * 0.7 ) + 11.0 ) - 0.5 ) ) * smoothstep( 0.55, 0.75, g ) * nr; diffuseColor.rgb *= ( 0.955 + 0.09 * cs ) * ( 1.0 - 0.22 * hair );
      /* photographed plaster on walls, weathered concrete on roofs, ledges and floors */
      vec3 nW = inverseTransformDirection( normalize( vNormal ), viewMatrix ); bool fl = abs( up ) > 0.6; gT = fl ? vec3( 1.0, 0.0, 0.0 ) : normalize( vec3( nW.z, 0.0, - nW.x ) ); gB = fl ? vec3( 0.0, 0.0, -1.0 ) : vec3( 0.0, 1.0, 0.0 ); vec2 u1 = vec2( dot( wp, gT ), dot( wp, gB ) ); float br = smoothstep( 0.4, 0.6, zT( wp * 0.33 + 2.0 ) );
      vec3 pl = texture2D( tPl, u1 / 2.7 ).rgb / vec3( 0.514, 0.519, 0.497 ), co = texture2D( tCo, u1 / 3.3 ).rgb / vec3( 0.315, 0.296, 0.248 ), c2 = texture2D( tC2, u1 / 6.1 + 0.3 ).rgb / 0.481; float dk = 1.0 - smoothstep( 0.10, 0.5, dot( vColor, vec3( 0.333 ) ) );
      vec3 wt = mix( vec3( 1.0 ), pl, 0.95 ) * mix( vec3( 1.0 ), c2, 0.55 + 0.35 * br ); wt = mix( wt, co, fl ? 0.62 : 0.30 * dk + 0.30 * smoothstep( 0.55, 0.85, s ) ); wt = pow( max( wt, vec3( 0.02 ) ), vec3( 1.25 ) ); diffuseColor.rgb *= clamp( wt, 0.25, 1.6 );
      gTN = ( texture2D( tPlN, u1 / 2.7 ).xy * 2.0 - 1.0 ) * ( 1.0 - smoothstep( 25.0, 90.0, length( vViewPosition ) ) ); gW = clamp( 0.84 + ( cs - 0.5 ) * 0.22 + drt * 0.25, 0.5, 1.0 ); gH = ( fine + cs * 2.2 - hair * 1.5 ) * nr;`], ['roughnessmap_fragment', '@\nroughnessFactor = gW;'],
    ['normal_fragment_maps', `normal = normalize( normal + ( viewMatrix * vec4( gT * gTN.x + gB * gTN.y, 0.0 ) ).xyz * 0.95 ); vec3 px = dFdx( - vViewPosition ), py = dFdy( - vViewPosition ), r1 = cross( py, normal ), r2 = cross( normal, px ); float dt = dot( px, r1 ); vec3 gr = sign( dt ) * ( dFdx( gH ) * r1 + dFdy( gH ) * r2 ) * 0.0016; vec3 q = abs( dt ) * normal - gr; if ( dot( q, q ) > 1e-18 ) normal = normalize( q );`]],
  });
  const glassM = hook(new THREE.MeshStandardMaterial({ color: 0x0b1413, roughness: .05, metalness: 0, envMapIntensity: 1.5 }), 'glass', { lift: 1,
    vars: 'varying vec2 vM; varying vec3 vNw;', vert: [['begin_vertex', 'vM = uv; vNw = normalize( mat3( modelMatrix ) * objectNormal );']],
    frag: [['emissivemap_fragment', `vec3 Vw = - inverseTransformDirection( normalize( vViewPosition ), viewMatrix ), Nw = normalize( vNw ), Tw = normalize( cross( Nw, vec3( 0.0, 1.0, 0.0 ) ) ); vec3 d = vec3( dot( Vw, Tw ), Vw.y, max( - dot( Vw, Nw ), 0.02 ) );
      vec3 rm = vec3( 4.4, 3.6, 5.5 ); vec2 cl = vM / rm.xy, id = floor( cl ), f = cl - id; vec3 o = vec3( f * rm.xy, 0.0 ); float tx = ( d.x > 0.0 ? rm.x - o.x : - o.x ) / ( abs( d.x ) < 1e-4 ? 1e-4 : d.x ), ty = ( d.y > 0.0 ? rm.y - o.y : - o.y ) / ( abs( d.y ) < 1e-4 ? 1e-4 : d.y ), tz = rm.z / d.z; float t = min( min( tx, ty ), tz ); vec3 h = o + d * t;
      float r = zh3( vec3( id, 3.7 ) ), r2 = zh3( vec3( id, 9.1 ) ); vec3 c = t == tz ? vec3( 0.30, 0.29, 0.26 ) : ( t == ty ? ( d.y > 0.0 ? vec3( 0.36 ) : vec3( 0.17, 0.14, 0.11 ) ) : vec3( 0.25, 0.25, 0.235 ) );
      if ( t == ty && d.y > 0.0 ) { vec2 q = abs( fract( h.xz / vec2( 2.2, 1.8 ) ) - 0.5 ); c += vec3( 1.5, 1.45, 1.3 ) * step( q.x, 0.30 ) * step( q.y, 0.09 ) * step( 0.45, r ); }
      if ( t == tz ) c *= 0.75 + 0.5 * step( 0.5, fract( h.x * 0.6 + r ) ) * step( h.y, 2.1 ); c *= ( 0.35 + 0.65 * exp( - h.z * 0.32 ) ) * mix( 0.35, 1.0, r );
      float bl = step( 1.0 - r2 * 0.75 * step( 0.45, r2 ), f.y + 0.02 ); c = mix( c, vec3( 0.42, 0.41, 0.38 ) * ( 0.85 + 0.15 * step( 0.5, fract( vM.y * 9.0 ) ) ), bl );
      float fr = pow( clamp( 1.0 - dot( - Vw, Nw ), 0.0, 1.0 ), 4.0 ); totalEmissiveRadiance += c * vec3( 0.62, 0.86, 0.80 ) * 0.42 * ( 1.0 - fr ) * ( 0.4 + 0.6 * skyVis( vWPos, Nw ) );`]],
  });
  const lawnM = hook(new THREE.MeshStandardMaterial({ roughness: 1, color: 0xffffff }), 'rooflawn', { lift: 1, uniforms: { tG: { value: photo('grass', 1) } }, fragPars: 'uniform sampler2D tG;', frag: [['map_fragment', `vec2 p = vWPos.xz; vec3 g = texture2D( tG, p / 1.7 ).rgb; float l = dot( g, vec3( 0.3, 0.6, 0.1 ) ), n = zT( vWPos * 0.4 ); diffuseColor.rgb = mix( vec3( 0.19, 0.25, 0.055 ), vec3( 0.32, 0.25, 0.11 ), smoothstep( 0.35, 0.7, n ) ) * ( 0.35 + l * 3.0 );`]] });
  const metalM = hook(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .48, metalness: .25, side: THREE.DoubleSide }), 'metal', { lift: 1, uniforms: { tC2: { value: photo('conc2', 1) } }, fragPars: 'uniform sampler2D tC2;', frag: [['color_fragment', 'vec3 mt = texture2D( tC2, vec2( vWPos.x + vWPos.y, vWPos.z ) / 4.7 ).rgb / 0.481; diffuseColor.rgb *= ( 0.86 + 0.2 * zT( vWPos * 0.5 ) ) * pow( mt, vec3( 1.6 ) ); float rs = smoothstep( 0.62, 0.8, zF( vec3( vWPos.x * 1.3, vWPos.y * 0.3, vWPos.z * 1.3 ) + 5.0 ) ); diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * vec3( 0.62, 0.45, 0.32 ), rs * 0.5 );'], ['normal_fragment_maps', 'float k = cos( ( vWPos.x * 0.96 + vWPos.z * 0.28 ) * 21.0 ) * 0.22 * ( 1.0 - smoothstep( 20.0, 80.0, length( vViewPosition ) ) ); normal = normalize( normal + ( viewMatrix * vec4( k * 0.96, 0.0, k * 0.28, 0.0 ) ).xyz );']] });
  const st = photo('stone', 1), stN = photo('stoneN'); st.repeat.set(1 / 2.5, 1 / 2.5); stN.repeat.set(1 / 2.5, 1 / 2.5); const stoneM = hook(new THREE.MeshStandardMaterial({ map: st, normalMap: stN, normalScale: new THREE.Vector2(1.5, 1.5), vertexColors: true, roughness: .92 }), 'stone', { lift: 1, frag: [['color_fragment', 'float n = zT( vWPos * 0.8 ), l = dot( diffuseColor.rgb, vec3( 0.3, 0.6, 0.1 ) ); diffuseColor.rgb = mix( vec3( l ), diffuseColor.rgb, 0.5 ) * vec3( 1.02, 1.0, 1.0 ); diffuseColor.rgb *= ( 0.78 + 0.42 * n ) * ( 1.0 - 0.28 * exp( - max( vWPos.y - 0.1, 0.0 ) * 3.0 ) );']] });
  return { wall: wallM, glass: glassM, lawn: lawnM, metal: metalM, stone: stoneM };
}
export function flush(scene) { const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); dm.defines = { NOBEND: 1 }; const M = materials(), out = { M, meshes: [] }; for (const k in zones) for (const m of ['wall', 'glass', 'lawn', 'metal', 'stone']) if (zones[k][m].i.length) { const o = new THREE.Mesh(zones[k][m].geo(), M[m]); o.castShadow = true; /* glass too, or the sun shines right through a building */ o.receiveShadow = true; o.userData.m = m; o.userData.lifted = true; o.customDepthMaterial = dm; scene.add(o); out.meshes.push(o) } for (const k in zones) delete zones[k]; /* the lists are on the graphics chip now */ return out }
