// Makes the small data files for phones (mobile/1.js, 2.js, 3.js) from assets.js, surfaces.js, wardrobe.js and people.js. Needs ffmpeg.
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), root = path.join(__dirname, '..'), out = path.join(root, 'mobile'); global.window = {};
for (const f of ['assets', 'surfaces', 'greens', 'wardrobe', 'people']) (0, eval)(fs.readFileSync(path.join(root, f + '.js'), 'utf8'));
const W = window, tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mob')), SKIP = new Set(['m3', 'm4']), used = k => new RegExp(`(photo|tx)\\('${k}'`).test(SRC), SRC = fs.readdirSync(path.join(root, 'src')).map(f => fs.readFileSync(path.join(root, 'src', f), 'utf8')).join('\n');
let n = 0; const small = (u, w, h) => new Promise((ok, no) => { const webp = u.startsWith('data:image/webp'), a = path.join(tmp, 'i' + n + (webp ? '.webp' : '.jpg')), b = path.join(tmp, 'o' + n++ + (webp ? '.webp' : '.jpg')); fs.writeFileSync(a, Buffer.from(u.split(',')[1], 'base64'));
  cp.execFile('ffmpeg', ['-v', 'error', '-y', '-i', a, '-vf', `scale='min(iw,${w})':'min(ih,${h})':flags=area`, ...(webp ? ['-c:v', 'libwebp', '-q:v', '82'] : ['-q:v', '4']), b], e => e ? no(e) : ok(`data:image/${webp ? 'webp' : 'jpeg'};base64,` + fs.readFileSync(b).toString('base64'))) });
(async () => {
  const people = W.PEOPLE.filter(p => !SKIP.has(p.name)), wear = new Set(['skin_m', 'skin_f']); for (const p of people) for (const q of p.parts) if (q.tex) { wear.add(q.tex); wear.add((q.tex === 'mine' ? 'male_casualsuit03' : q.tex) + 'N') }
  const T = {}, C = {}, jobs = []; for (const k in W.TEX) if (used(k)) jobs.push([T, k, W.TEX[k], ...(k === 'sky' ? [2048, 544] : [512, 512])]); for (const k in W.WARD) if (wear.has(k)) jobs.push([C, k, W.WARD[k], ...(k.startsWith('skin') || k === 'mine' ? [1024, 1024] : k.endsWith('N') ? [256, 256] : [512, 512])]);
  const go = async () => { for (let j; j = jobs.shift();) j[0][j[1]] = await small(j[2], j[3], j[4]) }; await Promise.all([go(), go(), go(), go()]);
  fs.mkdirSync(out, { recursive: true }); const put = (f, o) => { const s = Object.entries(o).map(([k, v]) => `window.${k}=${JSON.stringify(v)};`).join('\n'); fs.writeFileSync(path.join(out, f), s); console.log(f, s.length >> 10, 'KB') };
  put('1.js', { ENV: W.ENV, TEX: T }); put('2.js', { WARDM: W.WARDM, WARD: C }); put('3.js', { BODY: W.BODY, PEOPLE: people }); fs.rmSync(tmp, { recursive: true });
})();
