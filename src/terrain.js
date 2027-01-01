// The shape of the land. The campus stands on a hill: high at the gate and the main hall, lower at the pond, and about 15 m lower at the hostels and the paddy fields.
// Heights come from public satellite height data (SRTM) and from the user's photos. Everything else in the game is laid out flat; hill(x, z) lifts it.
import * as L from './layout.js';
const D = Math.PI / 180, { x0, z0, w, d } = L.BOUNDS;
export const CELL = 2, NX = w / CELL + 1, NZ = d / CELL + 1;
/** level of each building's ground floor, in metres; the gate is 0 */
export const LV = { A1: -1, AH: -1, PORCH: -1, AN: -3, B1: -3, B2: -3, BN: -3, B3: -3, B1P: -3, C2B: -6.2, C2C: -6.2, C2FL: -6.2, C2FR: -6.2, C2T: -6.2, C2A: -11, C2D: -8.6, C1E: -4.99, C1F: -4.99, C1T: -4.99, BNT: -3, C1A: -10.5, C1B: -7.5, C1C: -10.5, C1D: -8, C3A: -7.5, C3B: -7.8, C3C: -5.7, C3M: -7, D1A: -11.7, D1B: -11.7, D1R: -11.7, D1C: -11.7, SAIL: -11.7, CANT: -7, CAN2: -5.9, E1W: -2.6, E1G: -2.6, E1T: -2.6, E1S: -2.6, D2N: -3.4, D2W: -3.4, D2E: -3.4, D2F: -3.4, GL: 0, GR: 0, GO: 0, SH1: -.1, SM1: -7.6, SM2: -4.6, SM3: -3.9, SH2: -1.6, SH3: -.8, NT: -8 };
export const RING = -3, FIELD = -2.6, C1ROAD = -5.95, STREET = .2, PLAZA = -2.95, GARDEN = .42, STAIR = { x0: -62.4, x1: -57.4, z0: 59.4, z1: 64, lo: -4.9, hi: -3, n: 12 };
/* known heights: along the roads, and round the edge */
const P = [[-85, 131, -1.2], [-83, 108, -2.4], [-81, 86, -3.6], [-71, 62, -4.9], [-63, 43, -5.6], [-66, 18, -6.1], [-70, -5, -6.2], [-62, -29, -6.3], [-49, -47, -6.2], [-26, -59, -6], [-3, -62, -5.9], [20, -59, -5.8], [43, -46, -5.5], [58, -25, -5.2], [63, -3, -4.6], [55, 20, -3.8], [44, 40, -3.1], [46, 64, -2.7], [52, 86, -2.2], [58, 110, -1.5], [62, 133, -.8],
  [-60, 155, -.5], [40, 160, -.3], [-12, 137, -.8], [-12, 166, -.2], [-12, 190, 0], [-70, 172, -.2], [55, 180, -.1], [-121, 45, -7], [-100, 62, -5.4], [-145, -5, -9.5], [-152, -59, -11.5], [-130, -109, -12.5], [-87, -146, -13], [-32, -161, -13], [23, -159, -12.5], [72, -138, -11.8], [119, -108, -10.2], [144, -59, -8],
  [-133, 40, -7.5], [-131, 77, -4.9], [-117, 111, -2.6], [-104, 143, -1.2], [-89, 177, -.1], [-120, 105, -3], [94, 3, -4.3], [125, 22, -3.5], [73, 38, -2.8], [84, -61, -6.9], [-100, 10, -7.2],
  [-188, -238, -10], [-188, -120, -14], [-188, 0, -10], [-188, 80, -4.5], [-188, 150, -.4], [-60, -238, -14.4], [30, -238, -14.6], [130, -238, -14], [228, -238, -12], [228, -120, -10], [228, -40, -6.5], [228, 50, -4.6], [228, 130, -3.6], [180, -10, -5], [190, 170, -2.4], [228, 200, -.4], [-188, 200, STREET], [-90, 205, STREET], [30, 205, STREET], [120, 203, -.6]];
/* thin sheet bent through the known heights */
const base = (() => {
  const S = 100, n = P.length, N = n + 3, U = r2 => r2 ? r2 * Math.log(r2) : 0, A = Array.from({ length: N }, () => new Float64Array(N + 1));
  for (let i = 0; i < n; i++) { const [a, b, h] = P[i]; for (let j = 0; j < n; j++) A[i][j] = U(((a - P[j][0]) ** 2 + (b - P[j][1]) ** 2) / S / S); A[i][i] += .0006; A[i][n] = A[n][i] = 1; A[i][n + 1] = A[n + 1][i] = a / S; A[i][n + 2] = A[n + 2][i] = b / S; A[i][N] = h }
  for (let c = 0; c < N; c++) { let p = c; for (let r = c + 1; r < N; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;[A[c], A[p]] = [A[p], A[c]]; for (let r = 0; r < N; r++) { if (r === c) continue; const f = A[r][c] / A[c][c]; if (f) for (let k = c; k <= N; k++) A[r][k] -= f * A[c][k] } }
  const k = A.map((r, i) => r[N] / r[i]); return (x, z) => { let s = k[n] + k[n + 1] * x / S + k[n + 2] * z / S; for (let i = 0; i < n; i++) s += k[i] * U(((x - P[i][0]) ** 2 + (z - P[i][1]) ** 2) / S / S); return s };
})();
const H = new Float32Array(NX * NZ), F = new Uint8Array(NX * NZ); // F: 0 free, 1 road, 2 level place
const each = (a, b, c, e, f) => { for (let j = Math.max(0, Math.ceil((b - z0) / CELL)); j <= Math.min(NZ - 1, Math.floor((e - z0) / CELL)); j++) for (let i = Math.max(0, Math.ceil((a - x0) / CELL)); i <= Math.min(NX - 1, Math.floor((c - x0) / CELL)); i++) f(x0 + i * CELL, z0 + j * CELL, j * NX + i) };
const inside = (p, x, z) => { let r = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) r = !r; return r };
const away = (p, x, z) => { let m = 1e9; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[j], b = p[i], u = b[0] - a[0], v = b[1] - a[1], t = Math.min(1, Math.max(0, ((x - a[0]) * u + (z - a[1]) * v) / (u * u + v * v || 1))); m = Math.min(m, Math.hypot(a[0] + u * t - x, a[1] + v * t - z)) } return m };
const area = (p, m, f) => { const X = p.map(q => q[0]), Z = p.map(q => q[1]); each(Math.min(...X) - m, Math.min(...Z) - m, Math.max(...X) + m, Math.max(...Z) + m, (x, z, k) => { if (inside(p, x, z)) f(k, 0, x, z); else if (m) { const e = away(p, x, z); if (e <= m) f(k, e, x, z) } }) };
{
  each(x0, z0, x0 + w, z0 + d, (x, z, k) => { H[k] = base(x, z); const o = Math.min(x - x0, x0 + w - x, z - z0, z0 + d - z); if (o < 5) F[k] = 1 });
  L.ASPHALT.forEach((p, i) => i !== 1 && area(p, 1, k => F[k] = 1));
  /* roads are level from side to side */
  const near = new Float32Array(NX * NZ).fill(1e9); for (const r of L.ROADS) { if (r.name === 'street') continue; const R = r.w / 2 + (r.walk || .5) + 1; let q = r.p; if (q.length < 9) { const o = []; for (let i = 1; i < q.length; i++) for (let t = 0; t < 1; t += .05) o.push([q[i - 1][0] + (q[i][0] - q[i - 1][0]) * t, q[i - 1][1] + (q[i][1] - q[i - 1][1]) * t]); o.push(q[q.length - 1]); q = o } let hs = q.map(p => base(...p)); for (let n = 0; n < 6; n++) hs = hs.map((v, i) => (hs[Math.max(0, i - 3)] + v + hs[Math.min(hs.length - 1, i + 3)]) / 3); q.forEach((p, i) => each(p[0] - R, p[1] - R, p[0] + R, p[1] + R, (x, z, k) => { const e = Math.hypot(x - p[0], z - p[1]) + (r.name === 'loop' ? 0 : 2.5); if (e < R + (r.name === 'loop' ? 0 : 2.5) && e < near[k]) { near[k] = e; H[k] = hs[i]; F[k] = 1 } })) }
  const flat = (p, h, m = 1.3, soft) => area(p, m, (k, e) => { if ((e || soft) && F[k]) return; F[k] = 2; H[k] = h });
  const rect = (a, b, c, e) => [[a, b], [c, b], [c, e], [a, e]];
  flat(L.FIELD, FIELD); flat(L.arc(0, 0, 50.4, 0, 360, 72), RING, 0); flat(rect(-49, 0, -20, 60), RING); flat(rect(-56.5, 58.4, 34, 67.5), RING, 0);
  flat(L.arc(...L.STAGE.c, 19.6, 0, 360, 48), -1, 0); flat([[-22, 77], [-6, 80], [6, 113], [-26, 113]], -1, 0); flat(rect(-34, 184, 12, 199), 0); flat(rect(74, 40, 176, 104), FIELD - .1, 0, 1);
  for (const k in L.B) if (LV[k] != null && !'E1 D2'.includes(k.slice(0, 2))) flat(L.B[k].p, LV[k]); for (const k in L.B) if ('E1 D2'.includes(k.slice(0, 2))) flat(L.B[k].p, LV[k]);
  flat(L.arc(0, 0, 79.6, -78, -39, 20).concat(L.arc(0, 0, 70, -39, -78, 20)), -6.3, 0); // the forecourt of the computing faculty
  each(-62, -90, 40, -60, (x, z, k) => { const r = Math.hypot(x, z), a = Math.atan2(x, -z) / D; if (r > 70 && r < 74.9 && a > -30 && a < 16) { F[k] = 2; H[k] = C1ROAD + Math.max(0, r - 71.4) / 3.5 * .9 - (r > 71.4 ? .06 : 0) } }); // under the entrance steps
  /* the plaza west of the restaurant is level; a stone wall holds it above the road */
  { const r = L.ROADS[0].p, e = []; for (let i = 18; i < 50; i += 3) { const a = r[i - 1], b = r[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); e.push([r[i][0] - (b[1] - a[1]) / l * 9.6, r[i][1] + (b[0] - a[0]) / l * 9.6]) } flat([...e, [-57, 66.5], [-54, 108]], PLAZA, 0) }
  /* the globe garden is a raised bed */
  flat(L.OVAL.map(p => [-12.3 + (p[0] + 12.3) * .9, 168.7 + (p[1] - 168.7) * .78]), GARDEN, 0);
  /* under the steps from the ring road up to the court behind the pond */
  each(20, -54, 44, -30, (x, z, k) => { const r = Math.hypot(x, z), a = Math.atan2(x, -z) / D; if (r > 50.3 && r < 54.6 && a > 36.5 && a < 42.5) { F[k] = 2; H[k] = RING - .35 - Math.max(0, r - 50.6) / 3.3 * 2.5 } });
  each(STAIR.x0 - 2, STAIR.z0 - 2, STAIR.x1, STAIR.z1 + 2, (x, z, k) => { F[k] = 2; H[k] = STAIR.lo + Math.max(0, (x - STAIR.x0) / (STAIR.x1 - STAIR.x0)) * (STAIR.hi - STAIR.lo) - (x > STAIR.x0 + .5 ? .2 : 0) });
  each(x0, 201, x0 + w, z0 + d, (x, z, k) => { F[k] = 2; H[k] = STREET });
  /* everything in between: an even slope from one to the other */
  for (let n = 0; n < 260; n++) for (let j = 1; j < NZ - 1; j++) for (let i = 1 + ((j + n) & 1); i < NX - 1; i += 2) { const k = j * NX + i; if (!F[k]) H[k] += ((H[k - 1] + H[k + 1] + H[k - NX] + H[k + NX]) / 4 - H[k]) * 1.75 }
}
export const heights = H;
/** height of the land at a place, exactly as the graphics chip reads it */
export function hill(x, z) { const u = Math.min(NX - 1.001, Math.max(0, (x - x0) / CELL)), v = Math.min(NZ - 1.001, Math.max(0, (z - z0) / CELL)), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * NX + i; return (H[k] * (1 - a) + H[k + 1] * a) * (1 - b) + (H[k + NX] * (1 - a) + H[k + NX + 1] * a) * b }
/** while something is being built, LIFT.v is the level it stands on (null = follow the land) */
export const LIFT = { v: null }; export const at = (v, f) => { const o = LIFT.v; LIFT.v = v; try { return f() } finally { LIFT.v = o } };
/** list that remembers on which level each thing was put */
export const tagged = () => { const a = []; a.push = (...q) => { for (const v of q) { v.l = LIFT.v; Array.prototype.push.call(a, v) } return a.length }; return a };
