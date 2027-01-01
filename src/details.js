// Close-up things copied from the ground-level photos: entrances, steps, stone walls, the pond terrace, gate water wall, shop, theatre.
import * as THREE from 'three';
import * as L from './layout.js';
import { building, box, bar, face, edge, flat, arcBar, sign, posts, zones, vines, roofBush, COL, Zone } from './buildings.js';
import { hook, canvasTex, rr, rnd, clamp } from './gfx.js';
import { hill, at, tagged, LV, RING, STAIR } from './terrain.js';
import { LAND } from './land.js';
const W = L.W, PI = Math.PI, D = PI / 180, O = [0, 0], pol = (r, a) => [Math.sin(a * D) * r, -Math.cos(a * D) * r], Zo = k => zones[k] || (zones[k] = new Zone());
const std = (c, r = .85, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, ...o });
export const hedges = tagged(), planters = tagged(); // plants that stand on walls and in stone boxes: [x, z, y, size]
export const ang = e => Math.atan2(e.m[0], -e.m[1]) / D;
const hit = (x, z, r) => posts.push([x, z, r]), hitArc = (r, a0, a1, w) => { const n = Math.max(1, Math.ceil((a1 - a0) * D * r / (w * 1.2))); for (let i = 0; i <= n; i++) hit(...pol(r, a0 + (a1 - a0) * i / n), w) };
const vine = (r, a, y, s) => { const [x, z] = pol(r, a); vines.push({ p: [x, y, z], n: [-Math.sin(a * D), Math.cos(a * D)], s }) }, look = e => Math.atan2(e.n[0], e.n[1]);
/** height function for a ring sector around c */
const sector = (c, r0, r1, a0, a1, f) => (x, z) => { const dx = x - c[0], dz = z - c[1], r = Math.hypot(dx, dz); if (r < r0 || r > r1) return 0; let a = Math.atan2(dx, -dz) / D; while (a < a0) a += 360; while (a >= a0 + 360) a -= 360; return a <= a1 ? f(r, a) : 0 };
/** steps that climb away from the centre: n steps from radius r0, then a flat landing up to r1 */
function stairs(ground, z, r0, r1, a0, a1, n, tread, rise = .15) { for (let k = 0; k < n; k++) arcBar(z, O, r0 + k * tread, r1, a0, a1, .1, .15 + rise * (k + 1), COL.step); ground.levels.push(sector(O, r0, r1, a0, a1, r => .15 + rise * Math.min(n, Math.floor((r - r0) / tread) + 1))) }
const lampBox = (z, r, a, y) => { const [x, q] = pol(r, a); box(z, x, y, q, .16, .42, .16, COL.black, -a * D) };
const planter = (z, x, y, q, w, h, d, ry, n = 4) => { box(z, x, y, q, w, h, d, COL.rubble, ry); box(z, x, y + h, q, w + .24, .1, d + .24, COL.cap, ry); for (let i = 0; i < n; i++) { const u = (i / Math.max(1, n - 1) - .5) * (w - .7), v = rr(-.2, .2) * d; planters.push([x + Math.cos(ry) * u + Math.sin(ry) * v, q - Math.sin(ry) * u + Math.cos(ry) * v, y + h + .22]) } };

/* ---------- pond court ---------- */
/** dark wall with a wide opening, steps and a glass roof; o0..o1 is the opening */
function portal(ground, a0, o0, o1, a1, H, text, code, as) {
  const z = Zo('ring'); arcBar(z, O, 26.9, 27.5, a0, o0, 0, H, COL.mid); arcBar(z, O, 26.9, 27.5, o1, a1, 0, H, COL.mid); arcBar(z, O, 26.9, 27.5, o0, o1, 3.9, H, COL.mid); hitArc(27.2, a0, o0 - .6, .42); hitArc(27.2, o1 + .6, a1, .42);
  stairs(ground, z, 27.55, 31.2, o0, o1, 6, .29); glassRoof(z, a0, a1, 27.5, 31, 4.5); lampBox(z, 27.62, o0 + .8, 2.9); lampBox(z, 27.62, o1 - .8, 2.9);
  const s = pol(26.78, as); sign(z.scene, text, s[0], 3.25, s[1], -as * D, .58, '#f0eee8', code);
}
function glassRoof(z, a0, a1, r0, r1, H) { const n = Math.max(1, Math.round((a1 - a0) / 6)); for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n; for (let k = 0; k < 7; k++) { const P = (q, t) => pol(r0 + (r1 - r0) * t, q), c = [P(a, k / 7), P(b, k / 7), P(b, (k + .55) / 7), P(a, (k + .55) / 7)]; flat(z, c, H, [.55, .66, .66], 'metal'); flat(z, c, H - .06, [.4, .5, .5], 'metal', -1) } } }
function colonnade(z, a0, a1, H) { arcBar(z, O, 27.3, 27.75, a0, a1, H - .75, H, COL.mid); glassRoof(z, a0, a1, 27.75, 31, H - .1); const n = Math.max(1, Math.round((a1 - a0) / 7)); for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, [x, y] = pol(27.55, a); box(z, x, 0, y, .42, H - .7, .5, COL.mid, -a * D); hit(x, y, .36); const m = pol(29.3, a); box(z, m[0], H - .55, m[1], .16, .4, 3.1, COL.mid, -a * D) } }
function screen(z, a0, a1, H) { for (let a = a0; a <= a1 + .01; a += (a1 - a0) / 8) { const [x, y] = pol(28.3, a); box(z, x, .3, y, .05, H - .4, .05, COL.black, -a * D) } for (let h = .5; h < H - .2; h += .5) arcBar(z, O, 28.27, 28.32, a0, a1, h, h + .04, COL.black); for (let i = 0; i < (a1 - a0) * 7; i++) vine(28.2, rr(a0, a1), rr(1.3, H), rr(.7, 1)); hitArc(28.3, a0, a1, .3) }

export function court(scene, ground) {
  const z = Zo('ring'); z.scene = scene;
  portal(ground, -64, -58, -39, -27, 5.6, 'LIBRARY', 'B2', -32.5); portal(ground, 60, 65, 85, 97, 5.6, 'ADMINISTRATION', 'B3', 91);
  colonnade(z, -91, -64, 4.5); colonnade(z, -27, 19, 4.5); colonnade(z, 37, 60, 4.5); colonnade(z, 97, 128, 4.5); screen(z, -24, -16, 4); screen(z, 100, 107, 4); screen(z, 114, 121, 4);
  /* student center: dark curved front with the glass entrance */
  { const s = pol(26.55, -139.5); sign(scene, 'STUDENT CENTER', s[0], 4.42, s[1], 139.5 * D, .56, '#f0eee8', 'B1'); for (const a of [-150.2, -143, -136, -128.8]) { const [x, y] = pol(27.05, a); box(z, x, 0, y, .7, 3.4, .35, COL.white, -a * D); hit(x, y, .45); lampBox(z, 26.85, a, 2.4) } arcBar(z, O, 26.7, 27.4, -157, -122, 3.35, 5.35, COL.mid) }
  /* low stone boxes with hedges along the buildings */
  for (const [a, b] of [[-90, -66], [-15, 12], [38, 58], [122, 128]]) { arcBar(z, O, 26.75, 27.25, a, b, 0, .62, COL.rubble); arcBar(z, O, 26.68, 27.3, a, b, .62, .7, COL.cap); hitArc(27, a, b, .4); for (let q = a + 1; q < b; q += 1.9) hedges.push([...pol(27, q), .95, .8]) }

  /* the pond stands on a paved terrace; wide steps with two stone balls lead up to it from the student center */
  const top = .9, s0 = 194, s1 = 234, up = r => .15 + (top - .15) * clamp((18 - r) / 4.2, 0, 1);
  const g = new THREE.LatheGeometry([[18.05, .08], [17.95, .16], [13.8, top], [13.2, top]].map(p => new THREE.Vector2(...p)), 120, -14 * D, 320 * D), uv = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 2.4, p.getZ(i) / 2.4);
  const pave = new THREE.Mesh(g, std(0xb5aa9c, .88, { map: ground.pave[0], side: THREE.DoubleSide })); pave.castShadow = false; pave.receiveShadow = true; scene.add(pave); pave.material.color.setRGB(.9, .88, .86);
  for (let k = 0; k < 5; k++) arcBar(z, O, 13.2, 17.7 - k * .42, s0, s1, .1, .15 + .15 * (k + 1), k === 4 ? COL.conc : COL.step);
  ground.levels.push(sector(O, 12, 18, s0, s1, r => .15 + .15 * Math.min(5, Math.max(0, Math.floor((17.7 - r) / .42) + 1))), sector(O, 12, 18, s1 - 360, s0, up));
  const ballM = hook(std(0xffffff, .55), 'granite', { frag: [['color_fragment', 'float n = zF( vWPos * 2.3 ), m = zN( vWPos * 60.0 ); diffuseColor.rgb = mix( vec3( 0.36, 0.35, 0.34 ), vec3( 0.74, 0.73, 0.71 ), smoothstep( 0.28, 0.62, n ) ) * ( 0.86 + 0.2 * m );']] });
  for (const a of [189, 239]) { arcBar(z, O, 13.9, 17.9, a - 5, a + 5, 0, 1.35, COL.rubble); arcBar(z, O, 13.8, 18.0, a - 5.4, a + 5.4, 1.35, 1.47, COL.cap); const [x, y] = pol(15.9, a), b = new THREE.Mesh(new THREE.SphereGeometry(1.15, 48, 32), ballM); b.position.set(x, 2.55, y); b.castShadow = b.receiveShadow = true; scene.add(b); for (const r of [14.9, 16.9]) hit(...pol(r, a), 1.4) }
  for (const a of [18, 52, 86, 120, 152, 262, 296, 330]) { const [x, y] = pol(16.4, a); planter(z, x, .1, y, 2.6, 1.0, 1.5, -a * D); hit(x, y, 1.25); hit(...pol(16.4, a - 3), .8); hit(...pol(16.4, a + 3), .8) }
  for (const a of [35, 70, 104, 170, 278, 313]) { const [x, y] = pol(13.65, a); box(z, x, .9, y, .5, .08, .35, COL.cap, -a * D); box(z, x, .98, y, .16, .2, .2, COL.black, -a * D + .5) } // pond lights
}

/* ---------- faculty of computing ---------- */
const green = [.05, .08, .02];
export function computing(scene, ground) {
  const F = L.FOC, z = Zo('c2'), front = e => (e.n[0] * -e.m[0] + e.n[1] * -e.m[1]) / Math.hypot(...e.m) > .8, tealEnd = a => e => !front(e) && Math.abs(ang(e) - a) < 1.2 ? COL.aqua : COL.mid;
  building('C2FL', { zone: 'c2', floors: 1, roof: 'conc', para: .1, style: e => front(e) && ang(e) > -69 && ang(e) < -66.5 ? 'wide' : 'blank', col: tealEnd(F.d0) });
  building('C2FR', { zone: 'c2', floors: 1, roof: 'conc', para: .1, style: e => front(e) && ang(e) < -51 ? 'wide' : 'blank', col: tealEnd(F.d1) });
  arcBar(z, O, F.r, 84.15, F.d0, F.d1, 4.4, 6.4, COL.mid); arcBar(z, O, 84.1, 89, F.d0, F.d1, 6.0, 6.3, COL.white); stairs(ground, z, 78.98, 88.2, F.d0, F.d1, 9, .48);
  for (const a of [-61.2, -57]) { const [x, y] = pol(83.95, a); box(z, x, 0, y, .85, 4.45, .85, COL.white, -a * D); hit(x, y, .62) }
  for (const a of [-62.8, -59.1, -55.4]) { const [x, y] = pol(87.6, a), c = Math.cos(a * D), s = Math.sin(a * D); for (const u of [-1.15, 1.15]) box(z, x + c * u, 1.5, y + s * u, .4, 2.5, .5, COL.block, -a * D); box(z, x, 3.6, y, 2.7, .42, .5, COL.block, -a * D) }
  /* steps edged with stone, a planter with yellow bushes on the right */
  arcBar(z, O, 78.7, 83.4, F.d0 - .5, F.d0, 0, 1.75, COL.rubble); arcBar(z, O, 78.6, 83.4, F.d0 - .6, F.d0 + .1, 1.75, 1.87, COL.cap); arcBar(z, O, 79.4, 83.4, F.d1, F.d1 + 2.2, 0, 1.35, COL.rubble); arcBar(z, O, 79.3, 83.4, F.d1, F.d1 + 2.3, 1.35, 1.45, COL.cap);
  for (let r = 79; r < 83.4; r += .7) hit(...pol(r, F.d0 - .25), .4); for (const r of [80.4, 82.2]) for (const a of [.7, 1.6]) { hit(...pol(r, F.d1 + a), .95); planters.push([...pol(r, F.d1 + a), 1.7]) }
  for (const h of [1.75, 2.25]) arcBar(z, O, 80.6, 80.65, F.a0 + .5, F.d0 - .6, h - .75, h - .7, COL.frame); // hand rail of the ramp
  /* upper floors: planted wall on the left, long white terrace band, white tower with louvres and a climbing-plant frame */
  arcBar(z, O, 85.5, 85.8, -70, -63.4, 6.2, 9.6, green); for (let i = 0; i < 95; i++) vine(85.42, rr(-69.8, -63.6), rr(7.5, 9.9), rr(.9, 1.25));
  arcBar(z, O, 85.2, 88.6, -70.2, -52.3, 9.6, 11.3, COL.white); for (const h of [6.9, 7.3]) arcBar(z, O, 84.4, 84.45, -63.2, -52.4, h, h + .05, COL.frame);
  building('C2T', { zone: 'c2', floors: 5, roof: 'conc', style: e => front(e) ? 'blank' : 'punched', col: () => COL.white, para: .6 });
  arcBar(z, O, 84.02, 84.12, -52.2, -45.3, 17.2, 18.7, COL.grey); for (let h = 17.3; h < 18.65; h += .2) arcBar(z, O, 83.96, 84.06, -52.2, -45.3, h, h + .08, COL.block);
  for (const a of [-52.1, -49.7]) arcBar(z, O, 83, 84.2, a - .28, a + .28, 6.4, 15.6, COL.block); arcBar(z, O, 82.7, 84.3, -52.5, -48.6, 15.4, 15.9, COL.block); arcBar(z, O, 82.9, 84.2, -52.4, -48.6, 9.9, 10.4, COL.block); for (let k = 1; k < 6; k++) arcBar(z, O, 83.5, 83.54, -51.8 + k * .33, -51.77 + k * .33, 6.4, 15.4, COL.black); for (let i = 0; i < 46; i++) vine(83.45, rr(-51.7, -50.1), rr(7.2, 15.2), rr(.6, .95));
  arcBar(z, O, 84.05, 84.2, -48.3, -46.6, 11.2, 13.6, [.05, .07, .07]);
  { const s = pol(F.r - .14, -48.4); sign(scene, 'FACULTY OF COMPUTING', s[0], 3.35, s[1], 48.4 * D, .55, '#dcdad4') }
  for (const a of [-44.3, -42.6, -40.9]) { const [x, y] = pol(85.6, a); box(z, x, 0, y, .7, 4, .9, COL.mid, -a * D); hit(x, y, .55) }
  /* solar panels on the business faculty's hall */
  at(LV.C1D, () => { const c = Zo('c1'), P = [[764, 311.5], [840, 323], [831.5, 374], [757, 363]].map(q => W(q[0], q[1], 18)), at = (u, v) => [0, 1].map(k => (P[0][k] * (1 - u) + P[1][k] * u) * (1 - v) + (P[3][k] * (1 - u) + P[2][k] * u) * v), ry = -Math.atan2(P[1][1] - P[0][1], P[1][0] - P[0][0]); for (let i = 0; i < 6; i++) for (const u of [.23, .77]) { const [x, y] = at(u, (i + .5) / 6); box(c, x, L.B.C1D.h + .25, y, 9, .12, 2.3, [.015, .03, .10], ry) } })
}

/* ---------- open air theatre ---------- */
const TH = { a0: -14, a1: 113, s0: -38, r: 13.1, w: 1.15, h: .36, n: 5 };
export function theatre(scene, ground) {
  const c = L.STAGE.c, z = Zo('a'), R = L.STAGE.r, hi = .1 + TH.h * TH.n, r1 = TH.r + TH.w * TH.n, T = canvasTex(1024, 1024, q => {
    const m = 512, k = 512; q.fillStyle = '#cbb8a4'; q.fillRect(0, 0, 1024, 1024); const wedge = (a, col) => { q.fillStyle = col; q.beginPath(); q.moveTo(m + Math.cos(a) * k * .82, m + Math.sin(a) * k * .82); q.lineTo(m + Math.cos(a + .3) * k * .5, m + Math.sin(a + .3) * k * .5); q.lineTo(m + Math.cos(a - .3) * k * .5, m + Math.sin(a - .3) * k * .5); q.fill() };
    q.fillStyle = '#8f8a88'; q.beginPath(); q.arc(m, m, k * .84, 0, 7); q.fill(); for (let r = .5; r < .84; r += .022) { q.strokeStyle = 'rgba(50,45,45,.28)'; q.lineWidth = 2; q.beginPath(); q.arc(m, m, k * r, 0, 7); q.stroke(); const n = Math.round(r * 210); for (let i = 0; i < n; i++) { const a = (i + rnd() * .3) / n * 6.283; q.beginPath(); q.moveTo(m + Math.cos(a) * k * r, m + Math.sin(a) * k * r); q.lineTo(m + Math.cos(a) * k * (r + .022), m + Math.sin(a) * k * (r + .022)); q.stroke() } }
    for (let i = 0; i < 4; i++) { wedge(.15 + i * PI / 2, 'rgba(176,84,76,.8)'); wedge(.15 + PI / 4 + i * PI / 2, 'rgba(96,94,98,.75)') } q.fillStyle = '#d8c9b4'; q.beginPath(); q.arc(m, m, k * .52, 0, 7); q.fill(); q.strokeStyle = 'rgba(90,75,60,.45)'; q.lineWidth = 3; for (let i = 0; i < 8; i++) { const a = i * PI / 4 + .15; q.beginPath(); q.moveTo(m, m); q.lineTo(m + Math.cos(a) * k * .52, m + Math.sin(a) * k * .52); q.stroke() } q.beginPath(); q.arc(m, m, k * .52, 0, 7); q.stroke();
    for (let i = 0; i < 30000; i++) { q.fillStyle = `rgba(${i % 2 ? '40,30,20' : '255,250,240'},.08)`; q.fillRect(rnd() * 1024, rnd() * 1024, 3, 3) } });
  const d = new THREE.Mesh(new THREE.CircleGeometry(R, 64), std(0xffffff, .85, { map: T })); d.rotation.x = -PI / 2; d.position.set(c[0], .175, c[1]); d.receiveShadow = true; scene.add(d);
  for (let i = 0; i < TH.n; i++) { const r = TH.r + i * TH.w, h = .1 + TH.h * (i + 1); arcBar(z, c, r, r + .5, TH.a0, TH.a1, .1, h, COL.cap); arcBar(z, c, r + .5, r + TH.w, TH.a0, TH.a1, .1, h - .04, COL.conc, 'lawn'); arcBar(z, c, r, r1, TH.s0, TH.a0, .1, h, COL.cap); arcBar(z, c, r - TH.w / 2, r1, TH.s0, TH.a0, .1, h - TH.h / 2, COL.cap) }
  arcBar(z, c, TH.r - .5, r1 + .4, TH.s0 - 1.6, TH.s0, 0, hi + .35, COL.rubble); arcBar(z, c, r1, r1 + .4, TH.s0, TH.a1, 0, hi + .12, COL.cap);
  /* grass bank behind the top row */
  const w = 7, bank = (r, a) => { const e = clamp((a - TH.s0) / 9, 0, 1) * clamp((TH.a1 - a) / 12, 0, 1), t = clamp((r - r1 - .3) / w, 0, 1); return .12 + (hi - .16) * e * (1 - t * t * (3 - 2 * t)) }, P = (r, a) => { const s = pol(r, a); return [c[0] + s[0], bank(r, a), c[1] + s[1]] };
  for (let a = TH.s0; a < TH.a1 - .1; a += 3.02) for (let k = 0; k < 7; k++) { const r = r1 + .3 + k, A = P(r, a), B = P(r, a + 3.02), C = P(r + 1, a + 3.02), E = P(r + 1, a), s = (bank(r, a) - bank(r + 1, a)), m = pol(1, a + 1.5), l = Math.hypot(s, 1), pv = a > -25 && a < -9; z[pv ? 'wall' : 'lawn'].quad(A, B, C, E, [m[0] * s / l, 1 / l, m[1] * s / l], null, pv ? COL.block : undefined) }
  ground.levels.push(sector(c, TH.r, r1, TH.s0, TH.a1, r => .1 + TH.h * (Math.floor((r - TH.r) / TH.w) + 1)), sector(c, r1, r1 + .4, TH.s0, TH.a1, () => hi + .12), sector(c, r1 + .4, r1 + w, TH.s0, TH.a1, bank));
  for (let r = TH.r; r < r1 + .4; r += .8) { const s = pol(r, TH.s0 - .9); hit(c[0] + s[0], c[1] + s[1], .4) }

  /* curved arcade beside the hall, with a walkway on top */
  const q = L.smooth(L.Ws([[612.5, 1071], [611.6, 1108], [617, 1145], [633.6, 1177], [655, 1200], [680, 1221]], 4), false, 1.6); let acc = 9;
  for (let i = 1; i < q.length; i++) { const e0 = edge(q[i - 1], q[i], z), e = e0.n[0] < 0 ? e0 : edge(q[i], q[i - 1], z), H = 3.7; // e faces the hall
    bar(e, -.03, e.len + .03, 2.85, H + .1, -.5, 0, COL.cap); bar(e, -.03, e.len + .03, H - .25, H, -.05, 2.1, COL.cap); for (const y of [H + .5, H + .95]) bar(e, 0, e.len, y, y + .05, -.4, -.35, COL.frame); acc += e.len;
    if (acc > 3.1) { acc = 0; bar(e, 0, .55, 0, H, -.75, .15, COL.cap); const m = e.P(.28, 0, -.3); hit(m[0], m[2], .5); bar(e, .2, .36, 2.1, 2.55, -.88, -.75, COL.black); bar(e, 0, .06, H, H + 1, -.4, -.34, COL.frame); const b = e.P(.28, 0, 1.9); box(z, b[0], 0, b[2], .3, H - .2, .3, COL.cap); hit(b[0], b[2], .3) } }
}

/* ---------- main gate ---------- */
export function gate(scene, water) {
  const z = Zo('gate'), h = 4.4, X = p => W(p, 1746, h)[0], z0 = W(643, 1717, h)[1], z1 = W(643, 1775, h)[1], m = (z0 + z1) / 2, dep = z1 - z0;
  for (const k of ['GL', 'GR']) building(k, { zone: 'gate', floors: 1, roof: 'conc', style: e => e.n[1] < -.7 ? 'curtain' : 'blank', col: () => COL.block, para: 0 });
  for (const [a, b] of [[X(525), X(612)], [X(674), X(765)]]) { box(z, (a + b) / 2, h - .05, m, b - a + .8, .8, dep + .9, COL.cap); flat(z, [[a, z0], [b, z0], [b, z1], [a, z1]], h + .8, undefined, 'lawn'); for (let x = a; x < b; x += .75) for (const y of [z0 - .25, z1 + .25]) { roofBush.push({ p: [x, h + .85, y], s: rr(.4, .6) }); if (rnd() < .45) vines.push({ p: [x, h + .8, y + (y < m ? -.25 : .25)], n: [0, y < m ? -1 : 1], s: rr(.45, .75) }) } }
  const a = X(612), b = X(674), cx = (a + b) / 2, w = b - a; for (const x of [a, b]) { box(z, x, 0, m, .7, h, dep, COL.mid); for (let y = z0; y <= z1; y += .7) hit(x, y, .5) }
  box(z, cx, 0, m + .9, w, h, .7, COL.mid); for (let x = a; x < b; x += .8) hit(x, m + .9, .55); for (let i = 0; i < 4; i++) box(z, a + w * (i + .5) / 4, h + .75, m, .2, .3, dep + 1.6, COL.dark); for (let y = z0 - .4; y < z1 + .5; y += .95) box(z, cx, h + 1.02, y, w + 2, .16, .12, COL.dark);
  /* water runs down the dark wall over three black steps into a round basin */
  const wm = m + .55, pool = (g, x, y, q) => { const o = new THREE.Mesh(g, water); o.position.set(x, y, q); o.rotation.x = -PI / 2; o.receiveShadow = true; scene.add(o) }, R = 4.1; for (let k = 0; k < 3; k++) { const y = 1.35 - k * .4, d = 1.05; box(z, cx, 0, wm - d * (k + .5), w - 1, y, d, COL.step); pool(new THREE.PlaneGeometry(w - 1.3, d - .12), cx, y + .015, wm - d * (k + .5)) }
  const bz = wm - 3.15; arcBar(z, [cx, bz], R, R + .35, -90, 90, 0, .55, COL.step); pool(new THREE.CircleGeometry(R, 40, 0, PI), cx, .42, bz); hit(cx, bz, R + .3); hit(cx - 3, bz, 1.6); hit(cx + 3, bz, 1.6);
  const fall = new THREE.Mesh(new THREE.PlaneGeometry(w - 1.3, h - 1.75), hook(new THREE.MeshStandardMaterial({ transparent: true, color: 0xffffff, roughness: .15, depthWrite: false }), 'fall', { frag: [['color_fragment', 'float s = texture2D( tN, vec2( vWPos.x * 0.55, vWPos.y * 0.05 + uTime * 0.22 ) ).r, f = texture2D( tN, vec2( vWPos.x * 1.7, vWPos.y * 0.12 + uTime * 0.38 ) ).g; diffuseColor = vec4( vec3( 0.62, 0.70, 0.72 ), 0.06 + 0.5 * smoothstep( 0.45, 0.85, s * 0.6 + f * 0.5 ) );']] })); fall.position.set(cx, 1.4 + (h - 1.75) / 2, wm - .03); fall.rotation.y = PI; scene.add(fall);
  for (const s of [-1, 1]) { const x = s < 0 ? X(566) - .1 : X(720) + .1, q = z0 - .9; box(z, x, .1, q, .35, 1.1, .35, [.62, .40, .02]); for (let k = 0; k < 6; k++) box(z, x - s * .3, 1.0 + k * .55, q, .1, .55, .06, k % 2 ? [.7, .7, .7] : [.55, .02, .02]); hit(x, q, .4) }
  /* the name board on the street, in three languages, on a stone base with flowers */
  { const [x, y0] = W(400, 1806), y = y0 + .65, w = 8.4; box(z, x, 0, y, w + .8, .9, .9, COL.rubble); box(z, x, .9, y, w + 1, .1, 1.05, COL.cap); box(z, x, 1, y, w, 2.75, .22, [.075, .085, .10]); for (let i = 0; i < 9; i++) { planters.push([x - w / 2 + (i + .5) * w / 9, y + .95, .42]); hit(x - w / 2 + (i + .5) * w / 9, y + .3, .7) }
    const t = canvasTex(1536, 502, q => { q.fillStyle = '#3a4048'; q.fillRect(0, 0, 1536, 502); q.fillStyle = '#f4f4f1'; q.textBaseline = 'middle'; q.textAlign = 'left'; const L3 = [['NSBM හරිත සරසවිය', 104], ['NSBM பசுமைப் பல்கலைக்கழகம்', 251], ['NSBM GREEN UNIVERSITY', 398]]; for (const [s, v] of L3) { let k = 96; do q.font = '600 ' + k + 'px "Segoe UI","Nirmala UI","Iskoola Pota",Latha,Arial'; while (q.measureText(s).width > 1130 && --k > 40); q.fillText(s, 370, v) } q.fillStyle = '#7cc242'; q.beginPath(); q.moveTo(70, 150); q.quadraticCurveTo(70, 330, 180, 350); q.quadraticCurveTo(190, 190, 70, 150); q.fill(); q.fillStyle = '#2f9a57'; q.fillRect(188, 160, 110, 130); q.fillStyle = '#2b63ae'; q.beginPath(); q.moveTo(120, 130); q.quadraticCurveTo(190, 130, 186, 330); q.quadraticCurveTo(170, 190, 120, 130); q.fill() }, { repeat: false });
    const b = new THREE.Mesh(new THREE.PlaneGeometry(w - .1, 2.65), std(0xffffff, .55, { map: t })); b.position.set(x, 2.37, y + .125); b.receiveShadow = true; scene.add(b) }
}
/** the steel globe: a small earth inside tilted rings, with a long needle */
export function globe(scene, x, z) {
  const steel = std(0xaeb8c0, .3, { metalness: .8 }), blue = std(0x5f7482, .42, { metalness: .6 }), g = new THREE.Group(), R = 2.05, Q = new THREE.Quaternion(), M = new THREE.Matrix4(); g.position.set(x, 4.15, z); g.rotation.set(.1, -.5, -.41);
  /* continents cut out of steel sheet */
  const t = canvasTex(1024, 512, q => { q.clearRect(0, 0, 1024, 512); q.fillStyle = '#fff'; for (const p of LAND) { q.beginPath(); for (let i = 0; i < p.length; i += 2) q.lineTo((p[i] + 180) / 360 * 1024, (90 - p[i + 1]) / 180 * 512); q.fill() } }), land = new THREE.Mesh(new THREE.SphereGeometry(R, 72, 48), hook(std(0x8d9ca8, .36, { map: t, alphaTest: .5, metalness: .7, side: THREE.DoubleSide }), 'plate', { frag: [['color_fragment', 'diffuseColor.rgb *= 0.8 + 0.4 * zT( vWPos * 3.0 );']] })); g.add(land);
  const n = 11, m = 12, rings = new THREE.InstancedMesh(new THREE.TorusGeometry(1, .011, 6, 72), steel, n + m / 2); for (let i = 0; i < n; i++) { const a = ((i + 1) / (n + 1) - .5) * PI, r = R * Math.cos(a) * .995; M.compose(new THREE.Vector3(0, R * Math.sin(a), 0), Q.setFromEuler(new THREE.Euler(PI / 2, 0, 0)), new THREE.Vector3(r, r, 1)); rings.setMatrixAt(i, M) } for (let i = 0; i < m / 2; i++) { M.compose(new THREE.Vector3(), Q.setFromEuler(new THREE.Euler(0, i * 2 * PI / m, 0)), new THREE.Vector3(R, R, 1)); rings.setMatrixAt(n + i, M) } g.add(rings);
  /* flat bands that swirl round the upper half and lift off at the end */
  for (let b = 0; b < 6; b++) { const p = [], ix = [], N = 70, h0 = 1.5 - b * .27, a0 = b * .35, len = 4.6 - b * .25; for (let i = 0; i <= N; i++) { const s = i / N, y = h0 - s * .5, out = R + .07 + .62 * Math.pow(s, 5), r = Math.sqrt(Math.max(.05, R * R - y * y)) / R * out, a = a0 + s * len, wd = .085 * Math.min(1, (1 - s) * 5 + .15); for (const k of [-1, 1]) p.push(Math.cos(a) * r, y + k * wd, Math.sin(a) * r); if (i) { const o = i * 2; ix.push(o - 2, o - 1, o, o, o - 1, o + 1) } } const e = new THREE.BufferGeometry(); e.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); e.setIndex(ix); e.computeVertexNormals(); g.add(new THREE.Mesh(e, std(0xc6ccd1, .28, { metalness: .8, side: THREE.DoubleSide }))) }
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.13, .2, 2 * R + 1.1, 20), blue); pole.position.y = -.5; const needle = new THREE.Mesh(new THREE.CylinderGeometry(.012, .15, 2.5, 16), blue); needle.position.y = R + 1.25; g.add(pole, needle);
  scene.add(g); g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true });
}

/* ---------- the NSBM Shop ---------- */
export function shop(scene) {
  const isF = e => e.n[1] < -.7 && e.len > 10, isN = e => e.n[1] < -.7 && e.len <= 10, isE = e => e.n[0] > .7 && e.len < 10, { es, z } = building('GO', { zone: 'gate', floors: 1, roof: 'green', para: .5, style: e => isF(e) ? 'shopwin' : isN(e) ? 'cube' : isE(e) ? 'door1' : 'small', col: e => isN(e) || isE(e) ? COL.royal : COL.white });
  const f = es.find(isF), n = es.find(isN), s = es.find(isE); if (f) {
    const A = k => { const t = k / 7 * PI / 2; return [1.75 * Math.sin(t), 2.75 + 1.2 * Math.cos(t)] }, m = f.z.metal; for (let k = 0; k < 7; k++) { const [o0, y0] = A(k), [o1, y1] = A(k + 1), t = (k + .5) / 7 * PI / 2, N = [f.n[0] * Math.sin(t), Math.cos(t), f.n[1] * Math.sin(t)]; m.quad(f.P(.2, y0, o0), f.P(f.len - .1, y0, o0), f.P(f.len - .1, y1, o1), f.P(.2, y1, o1), N, null, COL.awn); for (const u of [.2, f.len - .1]) m.quad(f.P(u, 2.75, 0), f.P(u, y0, o0), f.P(u, y1, o1), f.P(u, 2.75, 0), [f.d[0], 0, f.d[1]], null, COL.awn) } bar(f, .2, f.len - .1, 2.5, 2.76, 1.7, 1.75, COL.awn);
    bar(f, 0, f.len, .1, .3, 0, 1.3, COL.conc); for (const u of [.25, f.len / 3, f.len * 2 / 3]) { bar(f, u - .2, u + .2, 0, 3.2, -.1, .1, COL.white) }
    const p = f.P(f.len / 2 + 1.3, 4.72, .04), q = f.P(f.len / 2 - 2.6, 4.72, .04); sign(scene, 'THE NSBM SHOP', ...p, look(f), .85, '#1c4f86'); sign(scene, 'GIFTS AND SOUVENIRS', ...q, look(f), .33, '#5b6670');
    const T = canvasTex(1536, 256, c => { c.clearRect(0, 0, 1536, 256); const C = ['#c1272d', '#1d8a52', '#1c4f86', '#e8e6e0', '#a4c639', '#23262d']; for (let i = 0; i < 15; i++) { const x = 60 + i * 98 + rr(-12, 12), y = 36 + rr(-6, 10), s = rr(.85, 1.05); c.fillStyle = C[Math.floor(rnd() * 6)]; c.beginPath(); for (const [a, b] of [[-14, 0], [14, 0], [42, 18], [34, 46], [23, 40], [24, 104], [-24, 104], [-23, 40], [-34, 46], [-42, 18]]) c.lineTo(x + a * s, y + b * s); c.fill(); c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(x + 4, y + 26 * s, 12, 9); if (i % 3 === 0) { c.fillStyle = '#c9a78c'; c.beginPath(); c.arc(x, y - 17, 13, 0, 7); c.fill(); c.fillStyle = '#23262d'; c.fillRect(x - 19 * s, y + 106 * s, 38 * s, 88) } } c.fillStyle = '#6b4a30'; c.fillRect(0, 214, 1536, 9); for (let i = 0; i < 70; i++) { c.fillStyle = C[i % 6]; c.fillRect(i * 22 + rr(0, 6), 196 + rr(0, 6), 14, 17) } }, { repeat: false });
    const w = new THREE.Mesh(new THREE.PlaneGeometry(f.len - 1.3, 2.2), std(0xffffff, .8, { map: T, transparent: true, depthWrite: false })); w.position.set(...f.P(f.len / 2, 1.55, -.7)); w.rotation.y = look(f); scene.add(w);
    const b = f.P(2.6, 0, 2.7); planter(z, b[0], .1, b[2], 3.4, .5, 1.1, look(f), 5); for (const u of [-1.2, 0, 1.2]) hit(b[0] + u, b[2], .75) }
  if (n) { const t = .13; bar(n, .3, .9, .1, 3.9, 0, t, COL.limeb); bar(n, n.len - .9, n.len - .3, .1, 3.9, 0, t, COL.limeb); bar(n, .3, n.len - .3, 3.3, 3.9, 0, t, COL.limeb); bar(n, .9, n.len - .9, .1, .3, -1.4, .5, COL.cap) }
  if (s) { const near = u => Math.hypot(s.P(u, 0)[0] - n.m[0], s.P(u, 0)[2] - n.m[1]), c = near(0) < near(s.len) ? 0 : s.len - .55; bar(s, 0, s.len, 4.85, 5.3, 0, .1, COL.limeb); bar(s, c, c + .55, 0, 4.9, 0, .1, COL.limeb) }
}

/* ---------- recreation center entrance ---------- */
export function recreation(scene, r) {
  const e = r.es.filter(q => q.n[0] < -.7).sort((a, b) => Math.abs(a.m[1] - 66) - Math.abs(b.m[1] - 66))[0]; if (!e) return; const l = e.len, c = l / 2;
  bar(e, 1.2, l - 1.2, 3.65, 5.5, 0, 3.9, COL.slate); bar(e, 1.2, 1.9, 0, 3.7, 0, 3.9, COL.slate); bar(e, l - 1.9, l - 1.2, 0, 3.7, 0, 3.9, COL.slate); for (const u of [1.55, l - 1.55]) for (const o of [.6, 1.8, 3.2]) { const p = e.P(u, 0, o); hit(p[0], p[2], .6) }
  const n = 4; for (let i = 0; i < n; i++) { const u = 2.6 + (l - 5.2) * i / (n - 1); bar(e, u - .38, u + .38, 0, 3.7, 2.3, 3.1, COL.white); bar(e, u - .1, u + .1, 2.2, 2.65, 3.1, 3.24, COL.black); const p = e.P(u, 0, 2.7); hit(p[0], p[2], .55) }
  bar(e, .6, l - .6, .1, .17, 0, 9, [.27, .275, .285]); sign(scene, 'RECREATION CENTER', ...e.P(c, 4.55, 3.98), look(e), .78, '#e6e2d6', 'E2');
  for (const u of [.9, l - .9]) { const p = e.P(u, 0, 6.5), ry = Math.atan2(e.n[0], e.n[1]); planter(Zo('e'), p[0], .1, p[2], 1.5, .8, 4.4, ry, 3); for (const o of [4.9, 6.5, 8.1]) { const h = e.P(u, 0, o); hit(h[0], h[2], .85) } }
}

/* ---------- hostel stair towers, roof tanks ---------- */
export function hostel(scene, res) {
  const tanks = []; for (const [k, r] of Object.entries(res)) { const e = r.es.filter(q => q.n[1] > .5).sort((a, b) => b.len - a.len)[0]; if (!e) continue; const H = L.B[k].h, w = Math.min(5.6, e.len * .42), a = k === 'D1A' ? .1 : e.len - w - .1, b = a + w, fh = H / 9, o = 1.5, z = e.z, N = [e.n[0], 0, e.n[1]];
    for (const u of [a, b - .3]) bar(e, u, u + .3, 0, H + 1.6, 0, o + .08, COL.white); bar(e, a, b, H + .9, H + 2.6, 0, o + .1, COL.white); face(e, a, b, 0, H + 1, o - .06, COL.teal, 'glass');
    for (const [u, s] of [[a - .01, -1], [b + .01, 1]]) z.glass.quad(e.P(u, 6.3, .1), e.P(u, 6.3, o), e.P(u, H + 1, o), e.P(u, H + 1, .1), [e.d[0] * s, 0, e.d[1] * s], [0, 6, 1.4, 6, 1.4, H, 0, H], COL.teal);
    for (let f = 0; f < 9; f++) { const y = f * fh; bar(e, a, b, y - .12, y + .12, o - .1, o + .03, COL.white); bar(e, (a + b) / 2 - .04, (a + b) / 2 + .04, y, y + fh, o - .1, o, COL.frame); for (const [u0, u1, y0] of [[a + .5, b - .5, y + .1], [b - .5, a + .5, y + fh / 2]]) z.wall.quad(e.P(u0, y0, o - .03), e.P(u1, y0 + fh / 2 - .15, o - .03), e.P(u1, y0 + fh / 2 + .1, o - .03), e.P(u0, y0 + .25, o - .03), N, null, COL.white) }
    const p = L.B[k].p, m = [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2], q = [(p[2][0] + p[3][0]) / 2, (p[2][1] + p[3][1]) / 2]; for (const t of [.12, .17, .22, .45, .5, .8]) for (const s of [-1, 1]) tanks.push([m[0] + (q[0] - m[0]) * t + s * 1.1, H, m[1] + (q[1] - m[1]) * t]) }
  const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(.75, .8, 1.9, 18), std(0xdfe2e2, .5), tanks.length), M = new THREE.Matrix4(); tanks.forEach((t, i) => im.setMatrixAt(i, M.makeTranslation(t[0], t[1] + .95, t[2]))); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; scene.add(im);
}
/** the entrance roof between the two hostels: white columns and wide dark steps */
export function hostelPorch(r) { const e = r.es.filter(q => q.n[1] > .4).sort((a, b) => b.len - a.len)[0]; if (!e) return; for (let k = 0; k < 3; k++) bar(e, .6, e.len - .6, .1, .2 + k * .12, 0, 2.2 - k * .45, COL.step); bar(e, -.1, e.len + .1, 4.9, 7, -.1, .9, COL.white); for (const t of [.02, .24, .76, .98]) { const u = t * e.len; bar(e, u - .45, u + .45, 0, 5, 0, .85, COL.white) } }

/* ---------- stone walls along the main road ---------- */
export function roadWalls(ground) {
  const p = L.ROADS[0].p, z = Zo('a'), az = (x, q) => Math.atan2(x, -q) / D, near = (x, q) => Math.hypot(x, q) < 80; const run = (off, ok, h0, plants) => { let last = null, h = h0; for (let i = 1; i < p.length - 1; i += 2) {
    const a = p[i - 1], b = p[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = p[i][0] - (b[1] - a[1]) / l * off, q = p[i][1] + (b[0] - a[0]) / l * off, k = (Math.abs(off) + 3) / Math.abs(off), bank = hill(p[i][0] + (x - p[i][0]) * k, p[i][1] + (q - p[i][1]) * k) - hill(x, q), plaza = x < -40 && q > 68 && q < 101 && off > 0, gap = (x < 0 && q > 56 && q < 68) || (near(x, q) && az(x, q) > 36 && az(x, q) < 43.5 && Math.hypot(x, q) < 56) || (near(x, q) && Math.hypot(x, q) > 66 && az(x, q) > -31 && az(x, q) < 5) || !plaza && ground.cob(x, q) < .5, good = !gap && (ok(x, q) || Math.abs(bank) > .7) && ground.bld(x, q) > .7 && ground.road(x, q) > 2.7; { const t = clamp(bank > 0 ? h0 + bank * .75 : bank < -.7 ? .85 : h0, .4, 3.2); h = plaza ? Math.max(.75, bank + .7) : last ? h + (t - h) * .22 : t } if (!good) { last = null; continue }
    if (last) { const e = edge(last, [x, q], z); if (e.len < 5 && e.len > .1) { bar(e, -.03, e.len + .03, 0, h, -.22, .22, COL.rubble); bar(e, -.03, e.len + .03, h, h + .1, -.3, .3, COL.cap); const n = Math.ceil(e.len / .55); for (let j = 0; j < n; j++) { const c = e.P(e.len * (j + .5) / n, 0); hit(c[0], c[2], .34) } if (plants) for (let j = 0; j < 3; j++) { const c = e.P(e.len * (j + .5) / 3, 0, .75 * (e.n[0] * (last[0] - p[i][0]) + e.n[1] * (last[1] - p[i][1]) > 0 ? 1 : -1)); hedges.push([c[0], c[2], h * .75, 1.15]) } } } last = [x, q] } };
  run(8.35, (x, q) => x < -10 && q > 63 && q < 99, .9, false); run(8.35, (x, q) => near(x, q) && az(x, q) > -78 && az(x, q) < -60, 1.0, true); run(8.35, (x, q) => near(x, q) && ((az(x, q) > -60 && az(x, q) < 12) || (az(x, q) > 26 && az(x, q) < 80)), .4, false); run(8.35, (x, q) => x > 10 && q > 70 && q < 92, .8, true);
  run(-8.35, (x, q) => near(x, q) && ((az(x, q) > -44.5 && az(x, q) < -30) || (az(x, q) > 14 && az(x, q) < 26)), .85, false); run(-8.35, (x, q) => x > 10 && q > 12 && q < 42, 1.0, true);
}

/* ---------- back sides, seen in the university's aerial photo from the north ---------- */
export function backs() {
  const z = Zo('ring'), H = L.B.BN.h; // roof terrace under a curved white canopy, green wall along the ground floor
  arcBar(z, O, 32, 42.6, -28, 9, H + 3.3, H + 3.6, COL.white); for (let a = -27; a <= 8.1; a += 5) for (const r of [33, 41.8]) { const [x, y] = pol(r, a); box(z, x, H, y, .35, 3.35, .35, COL.white, -a * D) } arcBar(z, O, 36, 36.3, -27, 8, H, H + 3.3, [.05, .07, .08]);
  for (const [r, a0, a1, h] of [[44.6, -30, 15, 4.3], [46.6, 42, 66, 2.1]]) { arcBar(z, O, r, r + .7, a0, a1, 0, h, green); hitArc(r + .35, a0, a1, .6); for (let a = a0; a < a1; a += 1.05) { for (let y = .55; y < h; y += .8) hedges.push([...pol(r + .55, a + rr(-.2, .2)), y, 1.15]); hedges.push([...pol(r + .35, a), h, 1.1]) } }
  /* pavilion on the student center roof */
  { const y = L.B.B1.h, [x, q] = [-33, 38]; box(z, x, y + 3.2, q, 9, .3, 8, COL.white); for (const u of [-4, -1.3, 1.3, 4]) for (const v of [-3.5, 3.5]) box(z, x + u, y, q + v, .28, 3.2, .28, COL.white); box(z, x, y + 3.5, q, 4, 1.6, 3.6, COL.white) }
}
/** e = front edge, k = 1 when its normal already points to the pond */
export function engineering(e, k) {
  const z = e.z, f = k > 0 ? e : edge(e.b, e.a, z), l = f.len, out = clamp(Math.hypot(...f.m) - 76.8, 2.2, 9), m = l / 2; bar(f, m - 2.7, m + 2.7, 3.7, 4.15, 0, out, COL.white); bar(f, m - 2.4, m + 2.4, .1, .2, 0, out, COL.step);
  for (const u of [-2.3, 2.3]) for (const o of [out - .4, out * .45]) { bar(f, m + u - .2, m + u + .2, 0, 3.7, o - .2, o + .2, COL.white); const p = f.P(m + u, 0, o); hit(p[0], p[2], .32) }
  at(LV.C3M, () => { building('C3M', { zone: 'c3', floors: 4, roof: 'conc', style: () => 'ribbon', col: () => COL.block }); const p = L.B.C3M.p, x = (p[0][0] + p[1][0]) / 2, y = (p[0][1] + p[1][1]) / 2, ry = -Math.atan2(p[1][1] - p[0][1], p[1][0] - p[0][0]);
  box(z, x, 0, y, 4.6, 14.6, 3, COL.blueg, ry, 'metal'); for (let h = 1.8; h < 14; h += 1.8) box(z, x, h, y, 4.7, .1, 3.1, COL.frame, ry); hit(x, y, 2.6) });
}
/** roof with a ridge along the long side; p = a, b, c, d with a-b and d-c the long sides */
function gable(z, p, h, rise, ov) {
  const c = [0, 1].map(k => (p[0][k] + p[1][k] + p[2][k] + p[3][k]) / 4), G = p.map(q => { const l = Math.hypot(q[0] - c[0], q[1] - c[1]); return [c[0] + (q[0] - c[0]) * (1 + ov / l), h, c[1] + (q[1] - c[1]) * (1 + ov / l)] }), mid = (a, b) => [(a[0] + b[0]) / 2, h + rise, (a[2] + b[2]) / 2], [a, b, d, e] = G, r0 = mid(a, e), r1 = mid(b, d);
  const side = (s, t) => { const v = [(s[0] + t[0]) / 2 - c[0], (s[2] + t[2]) / 2 - c[1]], l = Math.hypot(...v), n = Math.hypot(rise, l); z.metal.quad(s, t, r1, r0, [v[0] / l * rise / n, l / n, v[1] / l * rise / n], null, COL.tile) }; side(a, b); side(e, d);
  for (const [s, t, r] of [[a, e, r0], [b, d, r1]]) { const v = [r[0] - c[0], r[2] - c[1]], l = Math.hypot(...v), n = [v[0] / l, 0, v[1] / l], q = w => [w[0] - n[0] * ov * .8, w[1], w[2] - n[2] * ov * .8]; z.wall.quad(q(s), q(t), q(r), q(r), n, null, COL.white) }
}
/** canteen: white house on a stone base under a green tiled roof, with a tiled porch towards the road */
export function canteen() {
  const z = Zo('c3'); L.B.CANT.h = 7; building('CANT', { zone: 'c3', floors: 2, roof: 'conc', style: e => f => f ? 'sq' : e.len > 14 ? 'panels' : 'base', col: () => f => f ? COL.white : COL.rubble, para: 0 }); at(LV.CANT, () => gable(z, L.B.CANT.p, 7.05, 3, 1.3));
  at(LV.CAN2, () => { const p = L.B.CAN2.p; gable(z, p, 3.7, 1.9, .8); p.forEach((a, i) => { const b = p[(i + 1) % 4], n = i % 2 ? 1 : 3; for (let k = 0; k < n; k++) { const x = a[0] + (b[0] - a[0]) * k / n, y = a[1] + (b[1] - a[1]) * k / n; box(z, x, 0, y, .55, 3.75, .55, COL.white); hit(x, y, .42) } }) });
}
export function gymRoof() { const z = Zo('e'), p = L.B.E1G.p, n = 8, h = L.B.E1G.h + .95, at = (u, v) => { const a = [0, 1].map(k => (p[0][k] * (1 - u) + p[1][k] * u) * (1 - v) + (p[3][k] * (1 - u) + p[2][k] * u) * v); return [a[0], h + 2.1 * (1 - (2 * v - 1) ** 2), a[1]] }; for (let i = 0; i < n; i++) { const s = (2 * (i + .5) / n - 1); z.metal.quad(at(.01, i / n), at(.99, i / n), at(.99, (i + 1) / n), at(.01, (i + 1) / n), [0, .97, .24 * s], null, COL.roofw) } for (const [u, s] of [[.01, -1], [.99, 1]]) for (let i = 0; i < n; i++) { const a = at(u, i / n), b = at(u, (i + 1) / n); z.wall.quad([a[0], h - .1, a[2]], [b[0], h - .1, b[2]], b, a, [s, 0, 0], null, COL.white) } }

/* ---------- the street: planted middle strip, and the brick buildings on the other side ---------- */
export const streetTrees = [];
export function street() {
  const z = Zo('gate'), m = 214.5; for (const [a, b] of [[-185, -36], [12, 225]]) { box(z, (a + b) / 2, -.05, m, b - a, .23, 1.7, COL.conc); flat(z, [[a, m - .7], [b, m - .7], [b, m + .7], [a, m + .7]], .19, undefined, 'lawn'); for (let x = a + 3; x < b; x += 7.5) { streetTrees.push([x, m, .62]); hit(x, m, .3) } for (let x = a + 1; x < b; x += 2.5) hedges.push([x, m + rr(-.2, .2), .38, .7]) }
  const block = (x, y, ...r) => at(hill(x, y), () => block0(x, y, ...r)), block0 = (x, y, w, d, h, ry, fl, br) => { const c = Math.cos(ry), s = Math.sin(ry), at = (u, v) => [x + u * c + v * s, y - u * s + v * c]; box(z, x, 0, y, w, h, d, COL.white, ry); box(z, x, h, y, w + .5, .5, d + .5, COL.cap, ry);
    for (const [u, bw] of br) { const q = at(u * w, -.12); box(z, q[0], 0, q[1], bw, h + 1.2, d + .9, COL.brick, ry) }
    for (let f = 0; f < fl; f++) { const y0 = h / fl * f + 1.1, n = Math.round(w / 2.8), k = Math.round(d / 3.4); for (let i = 0; i < n; i++) { const u = ((i + .5) / n - .5) * w; if (br.some(([a, bw]) => Math.abs(u - a * w) < bw / 2 + .7)) continue; const q = at(u, -d / 2 - .03); box(z, q[0], y0, q[1], 1.3, 1.5, .1, [.035, .05, .055], ry) } for (const e of [-1, 1]) for (let i = 0; i < k; i++) { const q = at(e * (w / 2 + .03), ((i + .5) / k - .5) * d); box(z, q[0], y0, q[1], .1, 1.5, 1.5, [.035, .05, .055], ry) } } };
  block(82, 292, 36, 28, 9, .1, 2, []); block(36, 286, 30, 22, 15, .3, 4, [[.36, 6]]); block(40, 316, 24, 34, 17, -.35, 4, [[-.4, 5], [.4, 5]]); block(-13, 306, 24, 46, 18, -.12, 5, [[0, 13]]); block(-60, 314, 22, 50, 23, -.22, 6, [[.38, 6]]);
  for (let x = -100; x < 125; x += 6.5) if (Math.abs(x + 6) > 9) streetTrees.push([x + rr(-.6, .6), 231, rr(.85, 1.15)]); box(z, 60, 0, 228.6, 120, 1.1, .3, COL.cap); box(z, -62, 0, 228.6, 92, 1.1, .3, COL.cap);
}
