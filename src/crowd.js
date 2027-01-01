// More people on the campus: couples, students with laptops, bigger groups and more walkers. Fills the list `looks` that main.js turns into people.
import * as THREE from 'three';
import { pick, LITE } from './device.js';
import { canvasTex, rr, rnd } from './gfx.js';
const PI = Math.PI;
export function crowd(looks, { ground, hits, addHit, pol, life, height, who, near }) {
  let pair = 0; const stand = (g, x, z, a, o = {}) => looks.push({ ...who(g), at: [x, z, a], ...o }), seat = ([x, , z, a], u, o) => looks.push({ sit: 1, at: [x + Math.cos(a) * u + Math.sin(a) * .02, z - Math.sin(a) * u + Math.cos(a) * .02, a], ...o });
  /* benches: spread over the whole campus; couples, laptop workers, friends in turn */
  const B = life.bench.slice(); for (let i = B.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1));[B[i], B[j]] = [B[j], B[i]] } B.slice(0, pick(19, 7, 2)).forEach((b, i) => { const k = i % 4;
    if (k === 0) { pair++; seat(b, .19, { ...who(false), bag: null, role: 'love', pair, pose: 'arm' }); seat(b, -.20, { ...who(true), bag: null, role: 'love', pair, pose: 'lean' }) }
    else if (k === 1 || k === 3 && i % 8 === 3) seat(b, rr(-.3, .3), { ...who(rnd() < .5), bag: null, role: 'work', pose: 'type', lap: 1 }); else for (const u of i % 3 ? [-.42, .42] : [.1]) seat(b, u, who(rnd() < .6)) });
  /* couples who stand in each other's arms, a little away from the paths */
  for (const [x, z] of [[18, 46], [-96, 14], [66, -30], [-30, 160], [30, 118]].slice(0, pick(5, 2, 0))) { const p = near(x, z); if (!p) continue; const a = rr(0, 6.28), d = .155; pair++; stand(false, p[0] - Math.sin(a) * d, p[1] - Math.cos(a) * d, a, { bag: null, tag: 0, role: 'love', pair, pose: 'hugM' }); stand(true, p[0] + Math.sin(a) * d, p[1] + Math.cos(a) * d, a + PI, { bag: null, tag: 0, role: 'love', pair, pose: 'hugF' }) }
  /* and couples walking hand in hand: she follows his steps exactly, one arm's length to the side */
  for (const [k, at, off] of [[0, .72, 6.5], [1, .62, -6.5], [2, .30, 6.6], [0, .25, -6.6]].slice(0, pick(4, 2, 0))) { pair++; looks.push({ ...who(false), bag: null, walk: [k, at, off], role: 'love', pair, hand: 1, v: 1.02 }, { ...who(true), walk: [k, at, off], role: 'love', pair, hand: -1, v: 1.02 }) }
  /* study tables of concrete, as in the university's own pictures, with laptops */
  const T = []; for (const [x, z] of [[-12, 52], [24, 56], [-92, 34], [82, -30], [-70, 98]].slice(0, pick(5, 2, 1))) { const p = near(x, z, 1.7); if (!p) continue; const a = Math.round(rnd() * 4) * PI / 4, y = height(p[0], p[1]); T.push([p[0], y, p[1], a]); const at = (u, v) => [p[0] + Math.cos(a) * u + Math.sin(a) * v, p[1] - Math.sin(a) * u + Math.cos(a) * v]; for (const u of [-.55, 0, .55]) for (const v of [-.62, 0, .62]) addHit(...at(u, v), .22);
    for (const [u, v] of [[-.36, -1], [.38, -1], [.05, 1]].slice(0, pick(3, 2, 1))) { const q = at(u, v * .66); looks.push({ ...who(rnd() < .5), bag: null, sit: 1, at: [...q, a + (v < 0 ? 0 : PI)], role: 'work', pose: 'type', lap: 2 }) } }
  { const { bx, merge, inst, conc } = life, legs = [-.55, .55].map(x => bx(.16, .66, .6, x, .33, 0)), seats = [-.66, .66].flatMap(z => [bx(1.5, .09, .36, 0, .44, z), bx(.14, .4, .3, -.55, .2, z), bx(.14, .4, .3, .55, .2, z)]); inst(merge([bx(1.6, .08, .74, 0, .70, 0), ...legs, ...seats]), conc, T) }
  /* bigger and more groups */
  for (const [x, z, g] of [[...pol(22, 300), 'mfm'], [10, 176, 'fmf'], [-40, 148, 'mmf'], [...pol(70, -34), 'fmf'], [...pol(70, 24), 'mfm'], [-92, 60, 'mm'], [48, 128, 'ffm'], [72, 24, 'mfm'], [-20, 120, 'ff'], [...pol(22.5, 160), 'mm']].slice(0, pick(10, 4, 1))) { const p = near(x, z); if (!p) continue; const a0 = rr(0, 6); [...g].forEach((s, i) => { const a = a0 + i / g.length * 2 * PI, X = p[0] + Math.cos(a) * .72, Z = p[1] + Math.sin(a) * .72; stand(s === 'f', X, Z, Math.atan2(p[0] - X, p[1] - Z) + rr(-.3, .3)) }) }
  /* single walkers all round the ring road, on both sides */
  for (let i = 0; i < pick(20, 8, 3); i++) looks.push({ ...who(i % 2 === 0), walk: [i % 3, (i * .381 + .07) % 1, (i % 4 < 2 ? 1 : -1) * rr(6.1, 7.1)], v: rr(1.08, 1.42), wd: i % 5 < 2 ? 1 : -1 });
}
/** an open laptop on the knees (1) or on the table (2) */
let LG = null; export function laptop(kind) {
  if (!LG) { const std = (c, r, m, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...o }), t = canvasTex(256, 160, q => { q.fillStyle = '#10151c'; q.fillRect(0, 0, 256, 160); const C = ['#7cc242', '#5fb3e6', '#e6b35f', '#d9dee4', '#c678dd']; for (let i = 0; i < 15; i++) { let x = 14 + (i * 7 % 4) * 11; for (let k = 0; k < 4; k++) { const w = 10 + (i * 37 + k * 53) % 38; q.fillStyle = C[(i + k * 3) % 5]; q.fillRect(x, 10 + i * 9.6, w, 4); x += w + 6 } } }, { repeat: false }); LG = [new THREE.BoxGeometry(.33, .016, .225), new THREE.BoxGeometry(.33, .21, .008), new THREE.PlaneGeometry(.305, .185), std(0x9ea3a8, .38, .7), std(0xffffff, .3, 0, { map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .45 }), std(0x1b1d20, .7, 0), new THREE.PlaneGeometry(.28, .1)] }
  const g = new THREE.Group(), add = (geo, m, x, y, z, rx = 0, ry = 0) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); q.rotation.set(rx, ry, 0); q.userData.move = true; q.castShadow = false; q.receiveShadow = true; g.add(q); return q }; add(LG[0], LG[3], 0, 0, 0); const lid = new THREE.Group(); lid.position.set(0, .008, .112); lid.rotation.x = .28; g.add(lid); const a = add(LG[1], LG[3], 0, .105, 0), s = add(LG[2], LG[4], 0, .105, -.0055, 0, PI); lid.add(a, s); add(LG[6], LG[5], 0, .0095, .03, -PI / 2);
  g.position.set(0, kind === 2 ? .755 : .665, kind === 2 ? .47 : .40); return g }
