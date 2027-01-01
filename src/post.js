// Finishing passes, like a camera: smooth edges in high range, contact shade in corners, soft glow, light sharpening, tone and grain.
import * as THREE from 'three';
import { LITE } from './device.js';
const VS = 'varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4( position.xy, 0.0, 1.0 ); }';
const AO = `varying vec2 vUv; uniform highp sampler2D tD; uniform vec2 uPx; uniform vec2 uTan; uniform vec2 uNF;
float vz( float d ) { return uNF.x * uNF.y / ( uNF.y - d * ( uNF.y - uNF.x ) ); }
vec3 at( vec2 u ) { float z = vz( texture2D( tD, u ).x ); return vec3( ( u * 2.0 - 1.0 ) * uTan * z, - z ); }
void main() { float d0 = texture2D( tD, vUv ).x; if ( d0 > 0.999999 ) { gl_FragColor = vec4( 1.0, 4000.0, 0.0, 1.0 ); return; }
  vec3 p = at( vUv ), r = at( vUv + vec2( uPx.x, 0.0 ) ), l = at( vUv - vec2( uPx.x, 0.0 ) ), t = at( vUv + vec2( 0.0, uPx.y ) ), b = at( vUv - vec2( 0.0, uPx.y ) );
  vec3 dx = abs( r.z - p.z ) < abs( p.z - l.z ) ? r - p : p - l, dy = abs( t.z - p.z ) < abs( p.z - b.z ) ? t - p : p - b, n = normalize( cross( dx, dy ) );
  float dist = - p.z, R = 0.35 + 0.02 * min( dist, 30.0 ), rad = clamp( R / ( 2.0 * uTan.y * dist ), uPx.y * 4.0, 0.16 ), rot = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) * 6.2831853, sum = 0.0;
  for ( int i = 0; i < 10; i ++ ) { float a = ( float( i ) + 0.5 ) / 10.0, an = float( i ) * 2.39996 + rot; vec2 o = vec2( cos( an ) * uTan.y / uTan.x, sin( an ) ) * rad * a; vec3 v = at( vUv + o ) - p; float vv = dot( v, v ), f = max( R * R - vv, 0.0 ) / ( R * R ); sum += f * f * f * max( ( dot( v, n ) - 0.008 - 0.0025 * dist ) / ( 0.004 + vv ), 0.0 ); }
  float ao = max( 0.0, 1.0 - sum * R * 0.42 ); gl_FragColor = vec4( mix( ao, 1.0, smoothstep( 60.0, 130.0, dist ) ), dist, 0.0, 1.0 ); }`;
const BLUR = `varying vec2 vUv; uniform sampler2D tA; uniform vec2 uPx; void main() { vec2 c = texture2D( tA, vUv ).rg; float s = 0.0, w = 0.0; for ( int y = 0; y < 4; y ++ ) for ( int x = 0; x < 4; x ++ ) { vec2 q = texture2D( tA, vUv + ( vec2( float( x ), float( y ) ) - 1.5 ) * uPx ).rg; float k = max( 0.0, 1.0 - abs( q.g - c.g ) / ( 0.15 + 0.03 * c.g ) ) + 1e-3; s += q.r * k; w += k; } gl_FragColor = vec4( s / w, c.g, 0.0, 1.0 ); }`;
const DOWN = `varying vec2 vUv; uniform sampler2D tA; uniform vec2 uPx; void main() { vec3 c = vec3( 0.0 ); for ( int i = 0; i < 4; i ++ ) { vec2 o = vec2( i == 0 || i == 2 ? -1.0 : 1.0, i < 2 ? -1.0 : 1.0 ); c += min( max( texture2D( tA, vUv + o * uPx ).rgb, vec3( 0.0 ) ), vec3( 9.0 ) ); } gl_FragColor = vec4( c * 0.25, 1.0 ); }`;
const UP = `varying vec2 vUv; uniform sampler2D tA; uniform sampler2D tB; uniform vec2 uPx; void main() { vec3 c = texture2D( tA, vUv ).rgb * 0.25; for ( int i = 0; i < 4; i ++ ) { vec2 o = vec2( i == 0 || i == 2 ? -1.0 : 1.0, i < 2 ? -1.0 : 1.0 ); c += texture2D( tA, vUv + o * uPx ).rgb * 0.1875; } gl_FragColor = vec4( mix( texture2D( tB, vUv ).rgb, c, 0.55 ), 1.0 ); }`;
/* alpha of the scene picture says how much of a pixel is campus (1) or photographed sky (0); the sky is already a finished photo and skips the film curve */
const LAST = `varying vec2 vUv; uniform sampler2D tC; uniform sampler2D tAO; uniform sampler2D tG; uniform vec2 uPx; uniform float uAO; uniform float uSeed;
/* smooth but crisp enlarging (Catmull-Rom), so a smaller scene picture still fills the screen sharply */
vec4 big( vec2 uv ) { vec2 sz = 1.0 / uPx, p = uv * sz, c = floor( p - 0.5 ) + 0.5, f = p - c, w0 = f * ( -0.5 + f * ( 1.0 - 0.5 * f ) ), w1 = 1.0 + f * f * ( -2.5 + 1.5 * f ), w2 = f * ( 0.5 + f * ( 2.0 - 1.5 * f ) ), w3 = f * f * ( -0.5 + 0.5 * f ), w = w1 + w2, m = ( c + w2 / w ) * uPx, l = ( c - 1.0 ) * uPx, h = ( c + 2.0 ) * uPx;
  vec4 r = texture2D( tC, m ) * w.x * w.y + texture2D( tC, vec2( m.x, l.y ) ) * w.x * w0.y + texture2D( tC, vec2( l.x, m.y ) ) * w0.x * w.y + texture2D( tC, vec2( h.x, m.y ) ) * w3.x * w.y + texture2D( tC, vec2( m.x, h.y ) ) * w.x * w3.y; return r / ( w.x * w.y + w.x * w0.y + w0.x * w.y + w3.x * w.y + w.x * w3.y ); }
void main() { vec4 s = big( vUv ); vec3 a = texture2D( tC, vUv + vec2( uPx.x, 0.0 ) ).rgb, b = texture2D( tC, vUv - vec2( uPx.x, 0.0 ) ).rgb, c = texture2D( tC, vUv + vec2( 0.0, uPx.y ) ).rgb, d = texture2D( tC, vUv - vec2( 0.0, uPx.y ) ).rgb;
  vec3 lo = min( s.rgb, min( min( a, b ), min( c, d ) ) ), hi = max( s.rgb, max( max( a, b ), max( c, d ) ) ), col = clamp( s.rgb + ( s.rgb - ( a + b + c + d ) * 0.25 ) * 0.8, lo, hi ); float land = clamp( s.a * 2.0, 0.0, 1.0 );
  float l = dot( col, vec3( 0.2126, 0.7152, 0.0722 ) ), ao = mix( 1.0, texture2D( tAO, vUv ).r, uAO * land ); ao = mix( ao, 1.0, 0.4 * smoothstep( 0.4, 2.0, l ) ); col *= mix( vec3( ao ), vec3( 1.0 ), ( 1.0 - ao ) * vec3( 0.22, 0.14, 0.10 ) );
  col = mix( col, texture2D( tG, vUv ).rgb, 0.055 ); vec3 film = col;
#ifdef TONE_MAPPING
  film = toneMapping( col );
#endif
  col = mix( clamp( col, 0.0, 1.0 ), film, land ); vec2 q = vUv - 0.5; col *= 1.0 - 0.38 * dot( q, q ); gl_FragColor = vec4( col, 1.0 );
#include <colorspace_fragment>
  gl_FragColor.rgb += ( fract( sin( dot( gl_FragCoord.xy + uSeed, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - 0.5 ) * 0.014; }`;

export function makePost(R, scene, cam) {
  const V2 = THREE.Vector2, ok = R.capabilities.isWebGL2 && R.extensions.has('EXT_color_buffer_float'), o = { level: ok && !LITE ? 2 : 0, ok, keep: !LITE }; /* keep: computers draw the fast picture through the same passes, so no graphics program has to be made again (that froze the game) */
  if (!ok) { o.setSize = () => { }; o.render = () => R.render(scene, cam); return o }
  const half = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }, rt = () => new THREE.WebGLRenderTarget(4, 4, half);
  const main = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); main.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
  const aoA = rt(), aoB = rt(), dn = [0, 1, 2, 3, 4].map(rt), up = [0, 1, 2, 3].map(rt), white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); white.needsUpdate = true;
  const mat = (f, u) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: f, depthTest: false, depthWrite: false, uniforms: Object.fromEntries(Object.entries(u).map(([k, v]) => [k, { value: v }])) });
  const mAO = mat(AO, { tD: main.depthTexture, uPx: new V2(), uTan: new V2(), uNF: new V2() }), mB = mat(BLUR, { tA: aoA.texture, uPx: new V2() }), mD = mat(DOWN, { tA: null, uPx: new V2() }), mU = mat(UP, { tA: null, tB: null, uPx: new V2() }), mL = mat(LAST, { tC: main.texture, tAO: white, tG: null, uPx: new V2(), uAO: 1, uSeed: 0 });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); const tri = new THREE.Mesh(g, mL), sc = new THREE.Scene(), oc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); tri.frustumCulled = false; sc.add(tri);
  const pass = (m, to) => { tri.material = m; R.setRenderTarget(to); R.render(sc, oc) };
  o.setSize = (w, h) => { if (!o.level && !o.keep) return; w = Math.max(8, Math.floor(w)); h = Math.max(8, Math.floor(h)); main.samples = !o.level ? 2 : w * h > 2.3e6 ? 2 : 4; main.setSize(w, h); const a = Math.ceil(w / 2), b = Math.ceil(h / 2); aoA.setSize(a, b); aoB.setSize(a, b); dn.forEach((t, i) => t.setSize(Math.max(2, w >> (i + 2)), Math.max(2, h >> (i + 2)))); up.forEach((t, i) => t.setSize(Math.max(2, w >> (i + 2)), Math.max(2, h >> (i + 2)))); mAO.uniforms.uPx.value.set(1 / w, 1 / h); mB.uniforms.uPx.value.set(1 / a, 1 / b); mL.uniforms.uPx.value.set(1 / w, 1 / h) };
  o.render = () => {
    if (!o.level && !o.keep) { R.setRenderTarget(null); R.render(scene, cam); return }
    R.setRenderTarget(main); R.render(scene, cam);
    if (o.level > 1) { const t = Math.tan(cam.fov * Math.PI / 360); mAO.uniforms.uTan.value.set(t * cam.aspect, t); mAO.uniforms.uNF.value.set(cam.near, cam.far); pass(mAO, aoA); pass(mB, aoB) }
    let src = main; if (o.level) { dn.forEach((t, i) => { mD.uniforms.tA.value = src.texture; mD.uniforms.uPx.value.set(1 / src.width, 1 / src.height); pass(mD, t); src = t });
    for (let i = 3; i >= 0; i--) { mU.uniforms.tA.value = src.texture; mU.uniforms.tB.value = dn[i].texture; mU.uniforms.uPx.value.set(1 / src.width, 1 / src.height); pass(mU, up[i]); src = up[i] } }
    const u = mL.uniforms; u.tG.value = o.level ? src.texture : main.texture; u.tAO.value = o.level > 1 ? aoB.texture : white; u.uSeed.value = (u.uSeed.value + 7.13) % 61; pass(mL, null) };
  return o;
}
