// node build-assets.mjs <folder with unpacked ambientCG assets> <old textures.js> <out assets.js>   (needs ffmpeg)
import { execFileSync as X } from 'child_process'; import fs from 'fs'; import os from 'os'; import path from 'path';
const [src, old, out] = process.argv.slice(2), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'uni-'));
const ff = a => X('ffmpeg', ['-v', 'error', '-y', ...a], { maxBuffer: 1 << 28 }), T = {};
const jpg = (k, args, f = [], qv = '4') => { const o = path.join(tmp, k + '.jpg'); ff([...args, ...f, '-q:v', qv, '-frames:v', '1', o]); T[k] = 'data:image/jpeg;base64,' + fs.readFileSync(o).toString('base64'); console.log(k, (T[k].length / 1024 | 0) + ' KB') };
const sky = path.join(src, 'DaySkyHDRI027B_4K', 'DaySkyHDRI027B_4K'), W = 512, H = 256;
const raw = ff(['-i', sky + '_HDR.exr', '-vf', `scale=${W}:${H}:flags=area,format=gbrpf32le`, '-f', 'rawvideo', '-']), f = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length)), n = W * H, px = (i, c) => f[[2, 0, 1][c] * n + i];
let best = 0, bi = 0; for (let i = 0; i < n * .55; i++) { const l = px(i, 0) + px(i, 1) + px(i, 2); if (l > best) { best = l; bi = i } }
const su = (bi % W + .5) / W, sv = 1 - ((bi / W | 0) + .5) / H, want = Math.atan2(.72, .62) / (2 * Math.PI) + .5, el = Math.max(32, Math.min(58, (sv - .5) * 180)) * Math.PI / 180;
console.log('sun in photo: u', su.toFixed(3), 'elevation', ((sv - .5) * 180).toFixed(1), 'brightness', best.toFixed(1));
const roll = ((want - su) % 1 + 1) % 1, cut = Math.round((1 - roll) * 4096) & ~1; // turn the sky so the sun stands in the south-east
jpg('sky', ['-i', sky + '_TONEMAPPED.jpg'], ['-filter_complex', cut > 0 && cut < 4096 ? `[0]scale=4096:2048,split[a][b];[a]crop=${4096 - cut}:2048:${cut}:0[r];[b]crop=${cut}:2048:0:0[l];[r][l]hstack,crop=4096:1088:0:0` : 'scale=4096:2048,crop=4096:1088:0:0'], '3');
/* small light map of the sky: sun removed (the game adds its own sun), brightness set to a known level */
const w = 128, h = 64, E = new Float32Array(w * h * 3); let sum = 0, wt = 0;
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let c = 0; c < 3; c++) { let s = 0; const sx = (x - Math.round(roll * w) + 2 * w) % w; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) s += px((y * 4 + j) * W + sx * 4 + i, c); E[(y * w + x) * 3 + c] = s / 16 }
const med = [...Array(w * h / 2).keys()].map(i => E[i * 3 + 1]).sort((a, b) => a - b)[w * h / 4 | 0], cap = med * 5;
for (let y = 0; y < h / 2; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 3, m = Math.max(E[i], E[i + 1], E[i + 2]); if (m > cap) for (let c = 0; c < 3; c++) E[i + c] *= cap / m; const a = Math.cos((.5 - (y + .5) / h) * Math.PI) * Math.sin((.5 - (y + .5) / h) * Math.PI); sum += (E[i] + E[i + 1] + E[i + 2]) / 3 * a; wt += a }
const k = .42 / (sum / wt), half = v => { const F = new Float32Array([v]), b = new Uint32Array(F.buffer)[0], e = (b >> 23 & 255) - 112; return e <= 0 ? 0 : e > 30 ? 0x7bff : e << 10 | b >> 13 & 1023 };
const o = new Uint16Array(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, t = (h - 1 - y) * w + x; for (let c = 0; c < 3; c++) o[t * 4 + c] = half(y >= h / 2 + 1 ? [.15, .15, .115][c] : E[i * 3 + c] * k); o[t * 4 + 3] = half(1) }
const env = { w, h, sun: [Math.cos(el) * Math.cos((want - .5) * 2 * Math.PI), Math.sin(el), Math.cos(el) * Math.sin((want - .5) * 2 * Math.PI)], data: Buffer.from(o.buffer).toString('base64') };
const S = 'scale=1024:1024'; const A = (d, t) => ['-i', path.join(src, d, d + '_' + t + '.jpg')];
jpg('asphalt', A('Asphalt031_1K-JPG', 'Color'), ['-vf', S]); jpg('asphaltN', A('Asphalt031_1K-JPG', 'NormalGL'), ['-vf', S], '6'); jpg('grass', A('Grass004_1K-JPG', 'Color'), ['-vf', S]); jpg('grassN', A('Grass004_1K-JPG', 'NormalGL'), ['-vf', S], '6');
globalThis.window = {}; (0, eval)(fs.readFileSync(old, 'utf8')); for (const q of ['soil', 'soilN', 'rock']) T[q] = window.TEX[q];
fs.writeFileSync(out, '/* Photo textures and sky from ambientCG.com (CC0, free to use), prepared for this game. */\nwindow.TEX=' + JSON.stringify(T) + ';\nwindow.ENV=' + JSON.stringify(env) + ';\n'); fs.rmSync(tmp, { recursive: true }); console.log('total MB', (fs.statSync(out).size / 1048576).toFixed(1), 'sun', env.sun.map(v => v.toFixed(2)).join());
