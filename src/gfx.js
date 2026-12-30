// Lighting model shared by every material: stored sun shadow + moving shadow, sky occlusion volume, sunlight bounce, haze.
import * as THREE from 'three';
import { LITE, pick } from './device.js';
import * as L from './layout.js';
import { heights, NX as HX, NZ as HZ, CELL as HC } from './terrain.js';
const C = THREE.ShaderChunk;
export const sunDir = new THREE.Vector3(.55, .62, .6).normalize();
export const G = { uVis: { value: null }, uV0: { value: new THREE.Vector3() }, uV1: { value: new THREE.Vector3(1, 1, 1) }, uSunDir: { value: sunDir }, uFogSun: { value: new THREE.Vector3(.98, .94, .86) }, uBounce: { value: new THREE.Vector3(.17, .155, .125) }, uTime: { value: 0 }, tN: { value: null }, tN3: { value: null }, tHill: { value: null }, uHill: { value: new THREE.Vector4(L.BOUNDS.x0 - HC / 2, L.BOUNDS.z0 - HC / 2, 1 / (HX * HC), 1 / (HZ * HC)) } };
{ const t = G.tHill.value = new THREE.DataTexture(Uint16Array.from(heights, THREE.DataUtils.toHalfFloat), HX, HZ, THREE.RedFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 2; t.needsUpdate = true }
const base = function (s) { Object.assign(s.uniforms, G) };
THREE.Material.prototype.onBeforeCompile = base;

/* the whole campus is laid out flat; vWPos keeps that flat place (for dirt, shade and patterns) and the vertex is lifted onto the land */
C.common += `\nvarying vec3 vWPos; uniform highp sampler2D tHill; uniform highp vec4 uHill; float hill( vec2 p ) { return texture2D( tHill, ( p - uHill.xy ) * uHill.zw ).r; }\n`;
C.worldpos_vertex = '\nvec4 worldPosition = wp_;\n';
C.project_vertex = `
vec4 wp_ = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  mat4 im_ = instanceMatrix; float il_ = im_[ 0 ][ 3 ]; im_[ 0 ][ 3 ] = 0.0; wp_ = im_ * wp_; /* plants carry the level they stand on in an unused place of their matrix */
#endif
wp_ = modelMatrix * wp_; vWPos = wp_.xyz;
#if defined( LIFT_A )
  vWPos.y -= aL;
#elif ! defined( NOBEND )
#ifdef USE_INSTANCING
  wp_.y += il_ != 0.0 ? il_ - 1000.0 : hill( wp_.xz );
#else
  wp_.y += hill( wp_.xz );
#endif
#endif
vec4 mvPosition = viewMatrix * wp_; gl_Position = projectionMatrix * mvPosition;
`;
C.fog_pars_fragment += `
uniform highp sampler3D uVis; uniform vec3 uV0; uniform vec3 uV1; uniform vec3 uSunDir; uniform vec3 uFogSun; uniform vec3 uBounce;
float skyVis( vec3 p, vec3 n ) { vec3 q = ( p + n * 1.7 - uV0 ) / uV1; q.y = clamp( q.y, 0.04, 0.96 );
  if ( q.x < 0.0 || q.z < 0.0 || q.x > 1.0 || q.z > 1.0 ) return 1.0; return texture( uVis, vec3( q.x, q.z, q.y ) ).r; }
`;
C.fog_fragment = `
#ifdef USE_FOG
{ vec3 fd = vWPos - cameraPosition; float fl = length( fd ); fd /= max( fl, 0.001 );
  float ff = 1.0 - exp( - max( fl - 25.0, 0.0 ) * fogDensity );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, mix( fogColor, uFogSun, pow( max( dot( fd, uSunDir ), 0.0 ), 6.0 ) * 0.55 ), ff ); }
#endif
`;
C.aomap_fragment += `
#ifdef STANDARD
{ vec3 nW_ = inverseTransformDirection( geometryNormal, viewMatrix ); float sv = skyVis( vWPos, nW_ );
  reflectedLight.indirectDiffuse *= mix( 0.14, 1.0, sv );
  reflectedLight.indirectDiffuse += diffuseColor.rgb * uBounce * ( 0.55 - 0.45 * nW_.y ) * ( 0.35 + 0.65 * sv );
  reflectedLight.indirectSpecular *= 0.12 + 0.88 * smoothstep( 0.05, 0.85, sv ); }
#endif
`;
C.shadowmap_pars_fragment = C.shadowmap_pars_fragment.replace('float texture2DCompare(', `
${ LITE ? '#define SOFT4' : '' }
float sunPcf( sampler2D m, vec2 sz, float bias, vec4 c ) { vec3 q = c.xyz / c.w; q.z += bias;
  if ( q.x <= 0.0 || q.y <= 0.0 || q.x >= 1.0 || q.y >= 1.0 || q.z > 1.0 ) return 1.0;
#ifdef SOFT4
  /* phones: four reads instead of nine */
  vec2 p = q.xy * sz - 0.5, i = floor( p ), f = p - i;
  vec4 d = vec4( unpackRGBAToDepth( textureLod( m, ( i + 0.5 ) / sz, 0.0 ) ), unpackRGBAToDepth( textureLod( m, ( i + vec2( 1.5, 0.5 ) ) / sz, 0.0 ) ), unpackRGBAToDepth( textureLod( m, ( i + vec2( 0.5, 1.5 ) ) / sz, 0.0 ) ), unpackRGBAToDepth( textureLod( m, ( i + 1.5 ) / sz, 0.0 ) ) ); d = step( vec4( q.z ), d );
  return mix( mix( d.x, d.y, f.x ), mix( d.z, d.w, f.x ), f.y );
#else
  vec2 p = q.xy * sz, i = floor( p ), f = p - i; float s = 0.0;
  for ( int y = -1; y <= 1; y ++ ) for ( int x = -1; x <= 1; x ++ ) {
    float w = ( x < 0 ? 1.0 - f.x : ( x > 0 ? f.x : 1.0 ) ) * ( y < 0 ? 1.0 - f.y : ( y > 0 ? f.y : 1.0 ) );
    s += w * step( q.z, unpackRGBAToDepth( textureLod( m, ( i + vec2( float( x ), float( y ) ) + 0.5 ) / sz, 0.0 ) ) ); }
  return s * 0.25;
#endif
}
float texture2DCompare(`);
{ // one sun, two shadow pictures: [0] everything that stands still, [1] people near the player
  const s = C.lights_fragment_begin, a = s.indexOf('#pragma unroll_loop_start', s.indexOf('DirectionalLightShadow directionalLightShadow;')), e = '#pragma unroll_loop_end', b = s.indexOf(e, a) + e.length;
  C.lights_fragment_begin = s.slice(0, a) + `
	directionalLight = directionalLights[ 0 ];
	getDirectionalLightInfo( directionalLight, directLight );
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1
	if ( receiveShadow && dot( geometryNormal, directLight.direction ) > 0.0 ) {
		float sh_ = 1.0;
		#if NUM_DIR_LIGHT_SHADOWS > 2
		vec3 mq_ = vDirectionalShadowCoord[ 2 ].xyz / vDirectionalShadowCoord[ 2 ].w; float mw_ = smoothstep( 0.495, 0.43, max( abs( mq_.x - 0.5 ), abs( mq_.y - 0.5 ) ) );
		if ( mw_ < 1.0 ) sh_ = sunPcf( directionalShadowMap[ 0 ], directionalLightShadows[ 0 ].shadowMapSize, directionalLightShadows[ 0 ].shadowBias, vDirectionalShadowCoord[ 0 ] );
		if ( mw_ > 0.0 ) sh_ = mix( sh_, sunPcf( directionalShadowMap[ 2 ], directionalLightShadows[ 2 ].shadowMapSize, directionalLightShadows[ 2 ].shadowBias, vDirectionalShadowCoord[ 2 ] ), mw_ );
		#else
		sh_ = sunPcf( directionalShadowMap[ 0 ], directionalLightShadows[ 0 ].shadowMapSize, directionalLightShadows[ 0 ].shadowBias, vDirectionalShadowCoord[ 0 ] );
		#endif
		sh_ = min( sh_, sunPcf( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, directionalLightShadows[ 1 ].shadowBias, vDirectionalShadowCoord[ 1 ] ) );
		directLight.color *= sh_;
	}
	#endif
	RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
` + s.slice(b);
}
C.tonemapping_pars_fragment = C.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', `
vec3 CustomToneMapping( vec3 color ) { color = max( AgXToneMapping( color ), vec3( 0.0 ) );
  float l = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) ); color = max( mix( vec3( l ), color, 1.32 ), vec3( 0.0 ) );
  return clamp( pow( color, vec3( 1.16 ) ) * 1.12, 0.0, 1.0 ); }`);

/** noise helpers usable in any hooked material */
export const NOISE = `
uniform sampler2D tN; uniform highp sampler3D tN3; uniform float uTime;
/* zT: same look as zF but read from a small stored cube, much cheaper; use zF where bumps are made from it */
float zS( vec3 x ) { vec3 i = floor( x ), f = x - i; f = f * f * ( 3.0 - 2.0 * f ); return texture( tN3, ( i + f + 0.5 ) / 32.0 ).r; }
float zT( vec3 p ) { return 0.6 * zS( p ) + 0.4 * zS( p * 2.17 + 3.1 ); }
float zh3( vec3 p ) { p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
${ LITE ? 'float zN( vec3 x ) { return zS( x ); }\nfloat zNslow' : 'float zN' }( vec3 x ) { vec3 i = floor( x ), f = fract( x ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( mix( zh3( i ), zh3( i + vec3( 1, 0, 0 ) ), f.x ), mix( zh3( i + vec3( 0, 1, 0 ) ), zh3( i + vec3( 1, 1, 0 ) ), f.x ), f.y ),
    mix( mix( zh3( i + vec3( 0, 0, 1 ) ), zh3( i + vec3( 1, 0, 1 ) ), f.x ), mix( zh3( i + vec3( 0, 1, 1 ) ), zh3( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z ); }
float zF( vec3 p ) { return 0.6 * zN( p ) + 0.4 * zN( p * 2.17 + 3.1 ); }
`;
/** hook(material, key, {uniforms, vars, vert:[[from,to]], frag:[[from,to]]}) : small shader edits */
export function hook(m, key, o = {}) {
  m.onBeforeCompile = s => {
    base(s); Object.assign(s.uniforms, o.uniforms || {});
    const vars = (o.vars || '');
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + (o.lift ? '#define LIFT_A\nattribute float aL;\n' : '') + vars + (o.vertPars || ''));
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + NOISE + vars + (o.fragPars || ''));
    const inc = x => '#include <' + x + '>';
    for (const [n, c] of o.vert || []) s.vertexShader = s.vertexShader.replace(inc(n), () => c.includes('@') ? c.replace('@', inc(n)) : inc(n) + '\n{\n' + c + '\n}\n');
    for (const [n, c] of o.frag || []) s.fragmentShader = s.fragmentShader.replace(inc(n), () => c.includes('@') ? c.replace('@', inc(n)) : inc(n) + '\n{\n' + c + '\n}\n');
  };
  m.customProgramCacheKey = () => key; return m;
}
/* ---------- small deterministic random ---------- */
let seed = 7; export const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646 }; export const rr = (a, b) => a + (b - a) * rnd(); export const reseed = s => seed = s;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) };

/* ---------- textures ---------- */
export function canvasTex(w, h, draw, o = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d', { willReadFrequently: !!o.read }), w, h, c);
  const t = new THREE.CanvasTexture(c); if (!o.linear) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = pick(o.aniso ?? 8, 2); t.onUpdate = () => { t.image = null; c.width = c.height = 1 }; /* the graphics chip has it now */ if (o.repeat !== false) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function tileNoise(n, cells) { // smooth noise that repeats
  const g = Float32Array.from({ length: cells * cells }, rnd), o = new Float32Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const fx = x / n * cells, fy = y / n * cells, ix = fx | 0, iy = fy | 0; let a = fx - ix, b = fy - iy; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
    const v = (i, j) => g[((iy + j) % cells) * cells + (ix + i) % cells]; o[y * n + x] = lerp(lerp(v(0, 0), v(1, 0), a), lerp(v(0, 1), v(1, 1), a), b);
  } return o;
}
export function makeNoise() {
  const n = 256, d = new Uint8Array(n * n * 4), mixN = (...c) => { const L = c.map(q => tileNoise(n, q)), W = c.map((_, i) => .55 ** i), s = W.reduce((a, b) => a + b); return i => L.reduce((a, l, k) => a + l[i] * W[k], 0) / s };
  const f = [mixN(32, 64, 128), mixN(16, 32, 64, 128), mixN(6, 12, 24, 48), mixN(64, 128)];
  for (let i = 0; i < n * n; i++) for (let k = 0; k < 4; k++) d[i * 4 + k] = clamp((f[k](i) - .5) * 1.7 + .5, 0, 1) * 255;
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = pick(4, 1); t.needsUpdate = true; t.onUpdate = () => t.image = null; G.tN.value = t; const c = new Uint8Array(32768); for (let i = 0; i < 32768; i++) c[i] = rnd() * 255; const v = new THREE.Data3DTexture(c, 32, 32, 32); v.format = THREE.RedFormat; v.type = THREE.UnsignedByteType; v.minFilter = v.magFilter = THREE.LinearFilter; v.wrapS = v.wrapT = v.wrapR = THREE.RepeatWrapping; v.unpackAlignment = 1; v.needsUpdate = true; v.onUpdate = () => v.image = null; G.tN3.value = v; return t;
}
const SEEN = {}; /** a stored photo as a surface; asked for twice, it is loaded once. The picture is dropped from memory after it reaches the graphics chip. */
export function photo(k, srgb) {
  const id = k + !!srgb; if (SEEN[id]) return SEEN[id]; const t = SEEN[id] = new THREE.Texture(); t.onUpdate = () => t.image = null; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = pick(8, 2); if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.ready = new Promise(res => { const i = new Image(); i.onload = () => { t.image = i; t.needsUpdate = true; res(t) }; i.onerror = () => res(t); i.src = window.TEX[k] }); photo.all.push(t.ready); return t;
}
photo.all = [];
/** running-bond paving stones: colour + surface normal, like the walkways around the campus */
export function paving(tones, S = 1024) {
  const rows = 16, cols = 8, hgt = new Float32Array(S * S), n1 = tileNoise(S, 128), n2 = tileNoise(S, 24), bh = S / rows, bw = S / cols, tone = Array.from({ length: rows * cols }, () => [rnd(), rnd()]), px = new Uint8ClampedArray(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const r = y / bh | 0, ox = (x + (r % 2 ? bw / 2 : 0)) % S, c = ox / bw | 0, dx = Math.min(ox - c * bw, (c + 1) * bw - ox), dy = Math.min(y - r * bh, (r + 1) * bh - y), e = Math.min(dx, dy), i = y * S + x, [a, b] = tone[r * cols + c];
    const g = ss(1.2, 4.5, e + n1[i] * 1.6), v = (.86 + .16 * a) * (.86 + .28 * n1[i] * .6 + .16 * n2[i]) * (.42 + .58 * g), A = tones[0], B = tones[1];
    hgt[i] = g * (1 + a * .25) + n1[i] * .22; for (let k = 0; k < 3; k++) px[i * 4 + k] = lerp(A[k], B[k], b) * v; px[i * 4 + 3] = 255;
  }
  const nr = new Uint8ClampedArray(S * S * 4); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = y * S + x, dx = hgt[y * S + (x + 1) % S] - hgt[y * S + (x + S - 1) % S], dy = hgt[((y + 1) % S) * S + x] - hgt[((y + S - 1) % S) * S + x], l = 1 / Math.hypot(dx * .9, dy * .9, 1); nr[i * 4] = (-dx * .9 * l * .5 + .5) * 255; nr[i * 4 + 1] = (dy * .9 * l * .5 + .5) * 255; nr[i * 4 + 2] = (l * .5 + .5) * 255; nr[i * 4 + 3] = 255 }
  const put = (d, lin) => canvasTex(S, S, q => q.putImageData(new ImageData(d, S, S), 0, 0), { linear: lin }); return [put(px), put(nr, true)];
}
/** natural stone cladding (the walls and planters all over the campus): colour + surface normal */
export function rubble(S = 512) {
  const nx = 7, ny = 11, P = Array.from({ length: nx * ny }, () => [rr(.12, .88), rr(.12, .88), rnd(), rnd()]), n1 = tileNoise(S, 64), n2 = tileNoise(S, 16), hgt = new Float32Array(S * S), px = new Uint8ClampedArray(S * S * 4), nr = new Uint8ClampedArray(S * S * 4), T = [[122, 112, 96], [96, 90, 82], [146, 128, 100], [82, 80, 78], [134, 122, 108], [112, 92, 68]];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = y * S + x, u = x / S * nx + (n2[i] - .5) * .5, v = y / S * ny + (n1[i] - .5) * .35, a = Math.floor(u), b = Math.floor(v); let d1 = 9, d2 = 9, id = null; for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) { const q = P[((b + j + ny) % ny) * nx + (a + k + nx) % nx], d = Math.hypot((a + k + q[0] - u) * 1.25, b + j + q[1] - v); if (d < d1) { d2 = d1; d1 = d; id = q } else if (d < d2) d2 = d }
    const g = ss(.03, .17, d2 - d1), c = T[Math.floor(id[2] * 5.99)], l = (.78 + .34 * id[3]) * (.8 + .4 * n1[i]) * (.36 + .64 * g); hgt[i] = g * (1.4 + id[3]) + n1[i] * .7; for (let k = 0; k < 3; k++) px[i * 4 + k] = c[k] * l; px[i * 4 + 3] = 255 }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = y * S + x, dx = hgt[y * S + (x + 1) % S] - hgt[y * S + (x + S - 1) % S], dy = hgt[((y + 1) % S) * S + x] - hgt[((y + S - 1) % S) * S + x], l = 1 / Math.hypot(dx, dy, 1); nr[i * 4] = (-dx * l * .5 + .5) * 255; nr[i * 4 + 1] = (dy * l * .5 + .5) * 255; nr[i * 4 + 2] = (l * .5 + .5) * 255; nr[i * 4 + 3] = 255 }
  return [px, nr].map((d, k) => { const t = canvasTex(S, S, q => q.putImageData(new ImageData(d, S, S), 0, 0), { linear: !!k }); t.repeat.set(1 / 2.3, 1 / 2.3); return t });
}
/** leaf clusters for trees, hedges and hanging plants */
function leaf(q, x, y, l, w, a, col) {
  q.save(); q.translate(x, y); q.rotate(a); const g = q.createLinearGradient(0, -w, 0, w); g.addColorStop(0, col[0]); g.addColorStop(.48, col[1]); g.addColorStop(.52, col[2]); g.addColorStop(1, col[0]); q.fillStyle = g;
  q.beginPath(); q.moveTo(0, 0); q.bezierCurveTo(l * .25, -w, l * .7, -w * .85, l, 0); q.bezierCurveTo(l * .7, w * .85, l * .25, w, 0, 0); q.fill(); q.strokeStyle = 'rgba(225,235,160,.35)'; q.lineWidth = Math.max(1, w * .07); q.beginPath(); q.moveTo(0, 0); q.lineTo(l * .95, 0); q.stroke(); q.restore();
}
const shade = (h, s, l) => { const c = d => `hsl(${h + rr(-7, 7)},${s}%,${clamp(l + d, 4, 80)}%)`; return [c(-4), c(0), c(4)] };
export const leafTex = (h, s, l, n = 95, len = 74, wid = 19) => canvasTex(pick(512, 256), pick(512, 256), q => { if (LITE) q.scale(.5, .5);
  for (let i = 0; i < n; i++) { const t = i / n, a = rr(0, 6.28), r = Math.sqrt(rnd()) * 175; leaf(q, 256 + Math.cos(a) * r, 256 + Math.sin(a) * r, rr(.75, 1.1) * len, rr(.8, 1.15) * wid, a + rr(-1.1, 1.1), shade(h, s, l - 9 + t * 15)) }
}, { repeat: false });
export const vineTex = () => canvasTex(512, 512, q => {
  for (let i = 0; i < 26; i++) { let x = rr(20, 492), y = -5; const L = rr(200, 500); let k = 0; while (y < L) { const nx = x + rr(-5, 5), ny = y + rr(10, 17); q.strokeStyle = '#3c4a22'; q.lineWidth = 2; q.beginPath(); q.moveTo(x, y); q.lineTo(nx, ny); q.stroke(); x = nx; y = ny; leaf(q, x, y, rr(20, 34), rr(7, 11), (k++ % 2 ? .5 : 2.6) + rr(-.5, .5), shade(92, 44, 24 + rr(-7, 9))) } }
}, { repeat: false });
export const frondTex = () => canvasTex(256, 1024, q => { // half of a coconut frond
  for (let i = 0; i < 78; i++) { const t = i / 78, y = 1010 - t * 985, L = 235 * Math.sin(Math.PI * Math.min(1, .16 + t * .86)) ** .7 + 14, c = shade(82, 38, 25 + rr(-5, 8)); q.strokeStyle = c[1]; q.lineWidth = 6.5; q.lineCap = 'round'; q.beginPath(); q.moveTo(2, y); q.quadraticCurveTo(L * .55, y - 22, L, y - 6 + rr(-10, 26)); q.stroke() }
  q.fillStyle = '#8b8a4c'; q.fillRect(0, 0, 7, 1024);
}, { repeat: false });
