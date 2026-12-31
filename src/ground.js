// Ground: every area is painted once, turned into distance maps, and then roads, kerbs, paving and lawns get crisp edges from them.
import * as THREE from 'three';
import * as L from './layout.js';
import { NX as HX, NZ as HZ, CELL as HC } from './terrain.js';
import { hook, photo, canvasTex, clamp, lerp, ss, rr } from './gfx.js';
const CELL = .35, { x0, z0, w, d } = L.BOUNDS, NX = Math.round(w / CELL), NZ = Math.round(d / CELL), N = NX * NZ, INF = 1e6;
function paint(draw) { // -> coverage 0..1
  const c = document.createElement('canvas'); c.width = NX; c.height = NZ; const q = c.getContext('2d', { willReadFrequently: true }); q.scale(1 / CELL, 1 / CELL); q.translate(-x0, -z0); q.fillStyle = q.strokeStyle = '#fff'; q.lineJoin = q.lineCap = 'round';
  draw({ q, poly: (p, erase) => { q.globalCompositeOperation = erase ? 'destination-out' : 'source-over'; q.beginPath(); p.forEach((a, i) => i ? q.lineTo(a[0], a[1]) : q.moveTo(a[0], a[1])); q.closePath(); q.fill(); q.globalCompositeOperation = 'source-over' }, line: (p, wd, cap) => { q.lineWidth = wd; q.lineCap = cap || 'butt'; q.beginPath(); p.forEach((a, i) => i ? q.lineTo(a[0], a[1]) : q.moveTo(a[0], a[1])); q.stroke() } });
  const a = q.getImageData(0, 0, NX, NZ).data; c.width = c.height = 1; const o = new Float32Array(N); for (let i = 0; i < N; i++) o[i] = a[i * 4 + 3] / 255; return o;
}
function edt(f) { // squared distance to the nearest zero cell
  const m = Math.max(NX, NZ), v = new Int32Array(m), z = new Float64Array(m + 1), g = new Float64Array(m), B = INF * INF;
  const pass = (n, lines, step, next) => { for (let l = 0; l < lines; l++) { const o = l * next; let any = false; for (let i = 0; i < n; i++) if ((g[i] = f[o + i * step]) < INF) any = true; if (!any) continue; let k = 0; v[0] = 0; z[0] = -B; z[1] = B;
    for (let q = 1; q < n; q++) { const gq = g[q] + q * q; let r = v[k], s = (gq - g[r] - r * r) / (2 * q - 2 * r); while (s <= z[k] && k > 0) { k--; r = v[k]; s = (gq - g[r] - r * r) / (2 * q - 2 * r) } k++; v[k] = q; z[k] = s; z[k + 1] = B }
    k = 0; for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; const d = q - v[k]; f[o + q * step] = d * d + g[v[k]] } } };
  pass(NZ, NX, NX, 1); pass(NX, NZ, 1, NX); return f;
}
function blur(a) { const b = new Float32Array(N); for (let k = 0; k < 2; k++) { for (let i = 1; i < N - 1; i++) b[i] = (a[i - 1] + 2 * a[i] + a[i + 1]) / 4; for (let i = NX; i < N - NX; i++) a[i] = (b[i - NX] + 2 * b[i] + b[i + NX]) / 4 } return a }
function sdf(cov) { // metres, negative inside
  const a = new Float32Array(N), b = new Float32Array(N); for (let i = 0; i < N; i++) { const c = cov[i], e = .5 - c; /* half covered squares tell where inside them the edge runs */ a[i] = c >= .99 ? 0 : c <= .01 ? INF : e > 0 ? e * e : 0; b[i] = c >= .99 ? INF : c <= .01 ? 0 : e < 0 ? e * e : 0 } edt(a); edt(b);
  for (let i = 0; i < N; i++) a[i] = clamp((Math.sqrt(a[i]) - Math.sqrt(b[i])) * CELL, -30, 30); return blur(blur(a));
}
const bil = f => { const a = Int16Array.from(f, v => v * 1000); /* whole millimetres: half the memory */ return (x, z) => { const fx = clamp((x - x0) / CELL - .5, 0, NX - 1.01), fz = clamp((z - z0) / CELL - .5, 0, NZ - 1.01), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * NX + i; return lerp(lerp(a[k], a[k + 1], u), lerp(a[k + NX], a[k + NX + 1], u), v) / 1000 } };

export function buildGround(scene, noise) {
  let roadA = sdf(paint(p => { L.ROADS.forEach(r => p.line(r.p, r.w)); L.ASPHALT.forEach(a => p.poly(a)); L.ISLANDS.forEach(a => p.poly(a, true)) }));
  let creamA = sdf(paint(p => { L.ROADS.forEach(r => r.walk && p.line(r.p, r.w + r.walk * 2)); L.CREAM.forEach(c => c.poly ? p.poly(c.poly) : p.line(c.p, c.w)); const s = L.ASPHALT[0]; p.q.lineWidth = 5; p.q.beginPath(); s.forEach((a, i) => i ? p.q.lineTo(...a) : p.q.moveTo(...a)); p.q.closePath(); p.q.stroke(); [L.KIDNEY, L.OVAL, L.GATE_ISLE].forEach(a => p.poly(a, true)) }));
  let cobA = sdf(paint(p => L.COBBLE.forEach(c => c.poly ? p.poly(c.poly) : p.line(c.p, c.w)))), fieldA = sdf(paint(p => p.poly(L.FIELD)));
  const open = new Set(['PORCH', 'SAIL', 'SH1', 'SH2', 'SH3', 'CAN2']); let bldA = sdf(paint(p => { for (const k in L.B) if (!open.has(k)) p.poly(L.B[k].p) }));
  let edgeC = paint(p => { L.ROADS.forEach(r => r.edge && p.line(r.p, r.w + 3)); p.poly(L.ASPHALT[0]); p.q.lineWidth = 3; for (const a of [L.KIDNEY, L.ASPHALT[0]]) { p.q.beginPath(); a.forEach((c, i) => i ? p.q.lineTo(...c) : p.q.moveTo(...c)); p.q.closePath(); p.q.stroke() } p.poly(L.arc(0, 0, 29, 0, 360, 48), true); });
  let wildC = paint(p => { p.q.fillRect(x0, z0, w, d); p.poly(L.smooth([...L.ROADS[1].p.filter((_, i) => i % 12 === 0), L.W(1300, 640), L.W(1640, 720), L.W(1660, 1080), L.W(1730, 1790), L.W(200, 1810), L.W(160, 1500), L.W(100, 1200), L.W(70, 1000)], true, 6), true) });
  blur(wildC); blur(wildC);
  const enc = v => clamp(v / 12 + .5, 0, 1) * 255, pack = (...c) => { const t = new Uint8Array(N * 4); for (let i = 0; i < N; i++) for (let k = 0; k < 4; k++) t[i * 4 + k] = c[k](i); const x = new THREE.DataTexture(t, NX, NZ); x.magFilter = x.minFilter = THREE.LinearFilter; x.needsUpdate = true; x.onUpdate = () => x.image = null; return x };
  const fine = (...c) => { const t = new Uint16Array(N * 4), h = THREE.DataUtils.toHalfFloat; for (let i = 0; i < N; i++) for (let k = 0; k < 4; k++) t[i * 4 + k] = h(c[k](i) / 255); const x = new THREE.DataTexture(t, NX, NZ, THREE.RGBAFormat, THREE.HalfFloatType); x.magFilter = x.minFilter = THREE.LinearFilter; x.needsUpdate = true; x.onUpdate = () => x.image = null; return x }; /* smooth enough for thin painted lines */
  const T1 = fine(i => enc(roadA[i]), i => enc(creamA[i]), i => enc(cobA[i]), i => enc(fieldA[i])), T2 = pack(i => enc(bldA[i]), i => edgeC[i] * 255, i => wildC[i] * 255, () => 255);
  const U = { uT1: { value: T1 }, uT2: { value: T2 }, uB0: { value: new THREE.Vector2(x0, z0) }, uBS: { value: new THREE.Vector2(w, d) } };
  const S = { road: bil(roadA), cream: bil(creamA), cob: bil(cobA), field: bil(fieldA), bld: bil(bldA), wild: bil(wildC), U, levels: [] };
  S.up = (x, z) => { let h = 0; for (const f of S.levels) { const v = f(x, z); if (v > h) h = v } return h }; // steps, terraces and banks above the flat ground

  /* ---- materials ---- */
  const cream = photo('pave', 1), creamN = photo('paveN'), asp2 = photo('asphalt2', 1), asp2N = photo('asphalt2N'), moss = photo('moss', 1), grass = photo('grass', 1), grassN = photo('grassN'), asp = photo('asphalt', 1), aspN = photo('asphaltN'), soil = photo('soil', 1), pars = `uniform sampler2D uT1; uniform sampler2D uT2; uniform vec2 uB0; uniform vec2 uBS;
    vec4 sd( sampler2D t, vec2 p ) { return texture2D( t, ( p - uB0 ) / uBS ); }
    vec3 two( sampler2D t, vec2 u, float n ) { return mix( texture2D( t, u ).rgb, texture2D( t, mat2( 0.8, 0.6, -0.6, 0.8 ) * u * 0.73 + 0.37 ).rgb, smoothstep( 0.35, 0.65, n ) ); }
    vec3 slabs( sampler2D t, vec2 p ) { return texture2D( t, p / 2.4 ).rgb; }\n`;
  const flatN = `{ vec2 hp = vWPos.xz; vec2 hs = vec2( hill( hp + vec2( 1.5, 0.0 ) ) - hill( hp - vec2( 1.5, 0.0 ) ), hill( hp + vec2( 0.0, 1.5 ) ) - hill( hp - vec2( 0.0, 1.5 ) ) ) / 3.0; vec3 nw = normalize( vec3( gN.x * gK - hs.x, 1.0, - gN.y * gK - hs.y ) ); normal = normalize( ( viewMatrix * vec4( nw, 0.0 ) ).xyz ); }`;
  const roadM = hook(new THREE.MeshStandardMaterial({ roughness: .9 }), 'road', {
    uniforms: { ...U, tA: { value: asp }, tAN: { value: aspN }, tP: { value: cream }, tA2: { value: asp2 }, tA2N: { value: asp2N } }, fragPars: pars + 'uniform sampler2D tA2; uniform sampler2D tA2N; uniform sampler2D tA; uniform sampler2D tAN; uniform sampler2D tP; float gR; vec2 gN; float gK;',
    frag: [['map_fragment', `vec2 p = vWPos.xz; vec4 a = sd( uT1, p ) * 12.0 - 6.0, b = sd( uT2, p ); vec4 n = texture2D( tN, p / 23.0 ), n2 = texture2D( tN, p / 5.0 );
      vec3 c = two( tA, p / 2.6, n.r ); c = mix( c, vec3( dot( c, vec3( 0.333 ) ) ), 0.6 ) * vec3( 0.50, 0.485, 0.485 ) * ( 0.8 + 0.4 * n.b ) ; c *= 0.93 + 0.14 * smoothstep( 0.3, 0.7, n.g );
      float rd = - a.r; mat2 rq = mat2( 0.94, 0.34, -0.34, 0.94 ); vec2 q2 = rq * p / 7.5; float ck = texture2D( tA2, q2 ).g / 0.031, ck2 = texture2D( tA2, p.yx / 3.1 + 0.4 ).g / 0.031, wear = smoothstep( 0.38, 0.66, n.b );
      c *= mix( 1.0, ck, 0.35 + 0.65 * wear ) * mix( 1.0, ck2, 0.45 );
      /* repaired patches, wheel tracks, drips of oil */
      vec2 pc_ = p / vec2( 13.0, 17.0 ), pi_ = floor( pc_ ), pf_ = ( fract( pc_ ) - 0.5 ) * vec2( 13.0, 17.0 ); float h1 = zh3( vec3( pi_, 1.3 ) ), h2 = zh3( vec3( pi_, 5.1 ) ), h3 = zh3( vec3( pi_, 8.7 ) ); vec2 ph = abs( pf_ - ( vec2( h2, h3 ) - 0.5 ) * 6.0 ) - vec2( 0.5 + 1.1 * h3, 0.6 + 1.6 * h2 ); float pd = max( ph.x, ph.y ) + ( n2.g - 0.5 ) * 0.12, patchy = step( 0.66, h1 ) * step( 0.7, rd );
      c *= 1.0 - patchy * ( 0.30 * smoothstep( 0.02, -0.02, pd ) + 0.45 * smoothstep( 0.05, 0.0, abs( pd ) ) );
      c *= 1.0 - 0.13 * ( exp( - pow( ( rd - 1.15 ) * 2.4, 2.0 ) ) + exp( - pow( ( rd - 2.75 ) * 2.4, 2.0 ) ) ) * ( 0.5 + n2.r ); c *= 1.0 - 0.4 * smoothstep( 0.70, 0.86, n2.b ) * smoothstep( 0.4, 0.7, n.r );
      c *= 1.0 - 0.28 * smoothstep( 0.7, 0.0, rd ) * ( 0.5 + n2.g );
      float ew = fwidth( rd ) + 0.004, ln = smoothstep( 0.42 - ew, 0.42 + ew, rd ) * smoothstep( 0.55 + ew, 0.55 - ew, rd ) * step( 0.5, b.g ) * smoothstep( 0.18, 0.42, n2.r + 0.12 );
      float ct = 0.0; vec3 pv = slabs( tP, p ) * vec3( 0.40, 0.385, 0.385 ); c = mix( c, pv, ct ); ln *= 1.0 - ct;
      gN = texture2D( tAN, p / 2.6 ).xy * 2.0 - 1.0; vec2 cn = texture2D( tA2N, q2 ).xy * 2.0 - 1.0; gN += ( cn * rq ) * 1.3 * ( 1.0 - ct ); gK = 0.95 * ( 1.0 - ln * 0.6 ) * ( 1.0 - smoothstep( 15.0, 60.0, length( vViewPosition ) ) ); gR = 0.92 - 0.12 * n.g - 0.2 * ln;
      diffuseColor.rgb = mix( c, vec3( 0.78 ), ln * 0.86 );`], ['roughnessmap_fragment', '@\nroughnessFactor = gR;'], ['normal_fragment_maps', flatN]],
  });
  S.pave = [cream, creamN]; const landM = hook(new THREE.MeshStandardMaterial({ roughness: .95 }), 'land', {
    uniforms: { ...U, tMo: { value: moss }, tG: { value: grass }, tGN: { value: grassN }, tP: { value: cream }, tPN: { value: creamN }, tS: { value: soil } }, fragPars: pars + 'uniform sampler2D tMo; uniform sampler2D tG; uniform sampler2D tGN; uniform sampler2D tP; uniform sampler2D tPN; uniform sampler2D tS; float gO; float gR; vec2 gN; float gK;',
    frag: [['map_fragment', `vec2 p = vWPos.xz; vec4 a = sd( uT1, p ) * 12.0 - 6.0, b = sd( uT2, p ); bool inB = all( greaterThan( p, uB0 + 0.5 ) ) && all( lessThan( p, uB0 + uBS - 0.5 ) );
      if ( inB && a.r < 0.0 ) discard; gO = inB ? 0.0 : 1.0; if ( ! inB ) { a = vec4( 9.0 ); b = vec4( 1.0, 0.0, 1.0, 1.0 ); } float bd = b.r * 12.0 - 6.0;
      vec4 n = texture2D( tN, p / 31.0 ), n2 = texture2D( tN, p / 3.7 ), n3 = texture2D( tN, p / 140.0 ); float far = smoothstep( 25.0, 90.0, length( vViewPosition ) );
      vec3 g = two( tG, p / 1.9, n.r ); float gl = dot( g, vec3( 0.3, 0.6, 0.1 ) ); vec3 lawn = mix( vec3( 0.17, 0.235, 0.05 ), vec3( 0.30, 0.255, 0.105 ), smoothstep( 0.44, 0.74, n.b * 0.6 + n3.b * 0.35 + n2.g * 0.16 ) ) * ( 0.35 + mix( gl * 3.4, 0.62, far * 0.75 ) );
      vec3 so = two( tS, p / 2.8, n.g ); vec3 fieldC = mix( lawn * vec3( 1.25, 0.95, 0.9 ), so * vec3( 0.95, 0.78, 0.62 ) + 0.02, 0.42 + 0.5 * smoothstep( 0.4, 0.66, n.b * 0.5 + n3.r * 0.4 + n2.b * 0.2 ) );
      vec3 wild = mix( lawn * vec3( 0.85, 0.95, 0.8 ), vec3( 0.36, 0.27, 0.10 ) * ( 0.6 + gl * 1.6 ), smoothstep( 0.45, 0.62, n3.b ) );
      vec2 cell = abs( fract( p / vec2( 34.0, 26.0 ) + 0.03 * n3.rg ) - 0.5 ); float bund = smoothstep( 0.485, 0.47, max( cell.x, cell.y ) ); wild = mix( wild, wild * vec3( 0.55, 0.8, 0.4 ), ( 1.0 - bund ) * smoothstep( 0.45, 0.6, n3.b ) );
      vec3 mo = texture2D( tMo, p / 4.3 ).rgb; float ml = dot( mo, vec3( 0.3, 0.6, 0.1 ) ); mo = mix( vec3( ml ), mo, 0.72 ) * vec3( 0.62, 0.60, 0.72 ); lawn = mix( lawn, mo * 0.85, ( 0.16 + 0.55 * smoothstep( 0.55, 0.75, n.r * 0.6 + n2.b * 0.4 ) ) * ( 1.0 - 0.6 * far ) ); wild = mix( wild, mo * vec3( 0.95, 0.9, 0.8 ), 0.5 * ( 1.0 - far ) );
      vec3 c = mix( lawn, wild, b.b ); float e = ( n2.g - 0.5 ) * 0.28, fw = fwidth( p.x ) + 0.02;
      c = mix( c, fieldC, smoothstep( 0.6, -0.6, a.a + e * 5.0 ) );
      c = mix( so * 0.55, c, smoothstep( 0.02, 0.38 + e, bd ) );
      float kc = smoothstep( fw, - fw, a.g + e * 0.35 ), kd = smoothstep( fw, - fw, a.b + e * 0.3 ) * ( 1.0 - kc ), pave = max( kc, kd );
      vec3 pc = slabs( tP, p ); pc = mix( pc, vec3( 0.55, 0.49, 0.42 ), far * 0.7 ); pc *= ( 0.74 + 0.4 * n.g ) * ( 0.85 + 0.25 * n3.g ); vec3 dk = mix( slabs( tP, p * 2.0 ) * ( 0.74 + 0.4 * n.g ), vec3( 0.55, 0.49, 0.42 ), far * 0.7 ) * vec3( 0.46, 0.435, 0.42 );
      c = mix( c, pc * 0.86, kc ); c = mix( c, dk, kd );
      float edge = smoothstep( 0.16 + fw, 0.16, abs( a.g - 0.08 ) ) * step( 0.6, a.b ) + 0.0; c = mix( c, vec3( 0.42, 0.40, 0.37 ) * ( 0.8 + 0.4 * n2.r ), edge * 0.8 * ( 1.0 - b.b ) );
      c *= 0.62 + 0.38 * smoothstep( 0.0, 1.3, bd );
      gN = mix( texture2D( tGN, p / 1.9 ).xy, texture2D( tPN, p * ( kd > 0.5 ? 2.0 : 1.0 ) / 2.4 ).xy, pave ) * 2.0 - 1.0; gK = mix( 1.1, 1.0, pave ) * ( 1.0 - far ); gR = mix( 0.97, 0.8 + 0.12 * n2.r, pave ); diffuseColor.rgb = c;`], ['roughnessmap_fragment', '@\nroughnessFactor = gR;'], ['normal_fragment_maps', 'if ( gO < 0.5 ) ' + flatN]],
  });
  const plane = (m, y, W, D, cx, cz) => { /* drawn after the buildings, so hidden ground costs nothing */ const g = new THREE.PlaneGeometry(W, D); g.rotateX(-Math.PI / 2); g.translate(cx, y, cz); const o = new THREE.Mesh(g, m); o.receiveShadow = true; o.renderOrder = 2; scene.add(o); return o };
  const cx = x0 + w / 2, cz = z0 + d / 2;
  /* one net of small squares, so the ground can bend; each part only keeps the squares it needs */
  const net = (m, y, need) => { const o = plane(m, y, w, d, cx, cz), g = new THREE.PlaneGeometry(w, d, HX - 1, HZ - 1), ix = []; g.rotateX(-Math.PI / 2); g.translate(cx, y, cz); for (let j = 0; j < HZ - 1; j++) for (let i = 0; i < HX - 1; i++) if (need(S.road(x0 + (i + .5) * HC, z0 + (j + .5) * HC))) { const a = j * HX + i, b = a + 1, c = a + HX, e = c + 1; ix.push(a, c, b, c, e, b) } g.setIndex(ix); o.geometry.dispose(); o.geometry = g };
  net(roadM, 0, r => r < 2); net(landM, .15, r => r > -2);
  /* land beyond the campus, rising to low hills */
  { /* its net has a hole exactly where the campus is, and fine squares along that edge */
    const lines = (c, half) => { const o = []; for (let v = -1300; v < -half - 1; v += 26) o.push(c + v); const n = Math.round(half * 2 / 4); for (let k = 0; k <= n; k++) o.push(c - half + half * 2 * k / n); for (let v = half + 26; v <= 1326; v += 26) o.push(c + v); return o }, X = lines(cx, w / 2 - .25), Z = lines(cz, d / 2 - .25), p = [], ix = [];
    for (const z of Z) for (const x of X) { const t = Math.max(Math.abs(x - cx) - w / 2, Math.abs(z - cz) - d / 2, 0), far = ss(180, 1200, t); p.push(x, .13 + far * (26 + 34 * Math.sin(x * .0041 + 1) * Math.cos(z * .0037) + 16 * Math.sin(x * .011 + z * .009)), z) }
    for (let b = 0; b < Z.length - 1; b++) for (let a = 0; a < X.length - 1; a++) { if (Math.abs((X[a] + X[a + 1]) / 2 - cx) < w / 2 - .3 && Math.abs((Z[b] + Z[b + 1]) / 2 - cz) < d / 2 - .3) continue; const k = b * X.length + a, q = k + X.length; ix.push(k, q, k + 1, q, q + 1, k + 1) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); const o = new THREE.Mesh(g, landM); o.receiveShadow = true; scene.add(o); }
  for (const s of [-1, 1]) { const m = new THREE.MeshStandardMaterial({ color: 0x55524f, roughness: .95 }); plane(m, .19, 600, 14, s < 0 ? x0 - 300 : x0 + w + 300, 214.5) }

  /* ---- kerbs follow the road outline ---- */
  let A = roadA; const next = new Map(), pt = new Map(), key = (i, j, h) => (j * NX + i) * 2 + h, P = (i, j, h) => { const k = key(i, j, h); if (!pt.has(k)) { const a = A[j * NX + i], b = h ? A[(j + 1) * NX + i] : A[j * NX + i + 1], t = a / (a - b); pt.set(k, [x0 + (i + .5 + (h ? 0 : t)) * CELL, z0 + (j + .5 + (h ? t : 0)) * CELL]) } return k };
  for (let j = 2; j < NZ - 3; j++) for (let i = 2; i < NX - 3; i++) {
    const k = j * NX + i, a = A[k] < 0, b = A[k + 1] < 0, c = A[k + NX + 1] < 0, e = A[k + NX] < 0; if (a === b && b === c && c === e) continue;
    const Tp = () => P(i, j, 0), R = () => P(i + 1, j, 1), Bt = () => P(i, j + 1, 0), Lf = () => P(i, j, 1), seg = (p, q) => next.set(p, q), code = a * 8 + b * 4 + c * 2 + e * 1; // land kept on the left
    ({ 1: () => seg(Lf(), Bt()), 2: () => seg(Bt(), R()), 3: () => seg(Lf(), R()), 4: () => seg(R(), Tp()), 5: () => { seg(R(), Tp()); seg(Lf(), Bt()) }, 6: () => seg(Bt(), Tp()), 7: () => seg(Lf(), Tp()), 8: () => seg(Tp(), Lf()), 9: () => seg(Tp(), Bt()), 10: () => { seg(Tp(), Lf()); seg(Bt(), R()) }, 11: () => seg(Tp(), R()), 12: () => seg(R(), Lf()), 13: () => seg(R(), Bt()), 14: () => seg(Bt(), Lf()) })[code]();
  }
  const pos = [], nrm = [], uv = [], idx = [], starts = new Set(next.keys()), ends = new Set(next.values()); const order = [...[...starts].filter(k => !ends.has(k)), ...starts];
  for (const s of order) {
    if (!next.has(s)) continue; let k = s; const line = [pt.get(k)]; while (next.has(k)) { const n = next.get(k); next.delete(k); k = n; line.push(pt.get(k)) } if (line.length < 8) continue; const closed = k === s;
    let l = []; for (let i = 0; i < line.length; i += 2) l.push(line[i]); if (l[l.length - 1] !== line[line.length - 1]) l.push(line[line.length - 1]);
    for (let r = 0; r < 2; r++) l = l.map((p, i) => i && i < l.length - 1 ? [(l[i - 1][0] + 2 * p[0] + l[i + 1][0]) / 4, (l[i - 1][1] + 2 * p[1] + l[i + 1][1]) / 4] : p); if (closed) l[l.length - 1] = l[0];
    let len = 0; for (let i = 0; i < l.length; i++) {
      const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], q = Math.hypot(dx, dz) || 1; let nx = dz / q, nz = -dx / q; const p = l[i]; if (S.road(p[0] + nx * .4, p[1] + nz * .4) < S.road(p[0] - nx * .4, p[1] - nz * .4)) { nx = -nx; nz = -nz } // n points to the land
      if (i) len += Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]); const o = pos.length / 3; // profile: road foot, top front edge, top back edge, back foot
      for (const [d, y, na, ny] of [[-.05, -.02, -1, 0], [-.03, .15, -1, .2], [-.02, .165, -.4, 1], [.16, .165, 0, 1], [.17, .1, 1, .3]]) { pos.push(p[0] + nx * d, y, p[1] + nz * d); const m = Math.hypot(na, ny); nrm.push(nx * na / m, ny / m, nz * na / m); uv.push(len, edgeC[clamp(Math.round((p[1] - z0) / CELL), 0, NZ - 1) * NX + clamp(Math.round((p[0] - x0) / CELL), 0, NX - 1)]) }
      if (i) for (let m = 0; m < 4; m++) { const u = o + m, v = u - 5; idx.push(v, v + 1, u, u, v + 1, u + 1) }
    }
  }
  const kg = new THREE.BufferGeometry(); kg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); kg.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3)); kg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); kg.setIndex(idx);
  const kerb = new THREE.Mesh(kg, hook(new THREE.MeshStandardMaterial({ roughness: .85, side: THREE.DoubleSide }), 'kerb', { uniforms: { tC: { value: photo('conc', 1) } }, fragPars: 'uniform sampler2D tC;', vars: 'varying vec2 vK;', vert: [['begin_vertex', 'vK = uv;']], frag: [['map_fragment', `float n = zT( vWPos * 9.0 ), q = fract( vK.x / 1.2 ), w = fwidth( vK.x ) + 0.01; float bw = smoothstep( 0.0, w, q ) * smoothstep( 0.5 + w, 0.5, q ); vec3 c = mix( vec3( 0.42, 0.40, 0.38 ), mix( vec3( 0.045 ), vec3( 0.74 ), bw ), step( 0.5, vK.y ) ); vec3 cc = texture2D( tC, vec2( vK.x * 0.45, ( vWPos.y + vWPos.x * 0.2 ) * 0.45 ) ).rgb / vec3( 0.315, 0.296, 0.248 ); float chip = smoothstep( 0.60, 0.72, zT( vWPos * 5.0 + 9.0 ) ) * step( 0.5, vK.y ); c = mix( c, vec3( 0.36, 0.34, 0.31 ), chip * 0.7 ); diffuseColor.rgb = c * mix( vec3( 1.0 ), cc, 0.8 ) * ( 0.72 + 0.4 * n ) + 0.008;`], ['normal_fragment_begin', '@\nnormal = normalize( vNormal );']] }));
  kerb.receiveShadow = true; scene.add(kerb);

  /* ---- centre dashes ---- */
  { const p = [], ix = []; for (const r of L.ROADS) { if (!r.dash) continue; let acc = 0; for (let i = 1; i < r.p.length; i++) { const a = r.p[i - 1], b = r.p[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.ceil(l / .75), ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l; for (let k = 0; k < m; k++) { const s = l * k / m, e = l * (k + 1) / m; if ((acc + s) % 6 < 2.6 || Math.hypot(a[0], a[1]) < 72) { const o = p.length / 3; for (const [t, q] of [[s, -.07], [s, .07], [e + .01, .07], [e + .01, -.07]]) p.push(a[0] + ux * t - uz * q, .02, a[1] + uz * t + ux * q); ix.push(o, o + 1, o + 2, o, o + 2, o + 3) } } acc += l } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(p.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setIndex(ix); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xc9c7c2, roughness: .75, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.receiveShadow = true; scene.add(m) }
  roadA = creamA = cobA = fieldA = bldA = edgeC = wildC = A = null; next.clear(); pt.clear(); /* only the small copies stay */
  return S;
}
