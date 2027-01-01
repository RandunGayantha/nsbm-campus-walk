// What students do besides standing and walking: come to the player, step back, run away, fight, fall, get up and go home again. Also the player's punches and health.
import { act } from './people.js';
const PI = Math.PI, D = a => Math.atan2(Math.sin(a), Math.cos(a)), R = Math.random, near = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export function makeBrawl({ npcs, P, hero, me, talk, collide, sfx, respawn, ui }) {
  let cool = 0, left = false, hits = [], since = 9, visit = 9 + R() * 9, shake = 0; P.hp = 100; P.ko = 0; P.stun = 0; const tmp = { x: 0, z: 0 }, pp = P.p;
  const face = (o, a, dt, k = 7) => o.a += D(a - o.a) * Math.min(1, dt * k), toP = o => Math.atan2(pp.x - o.x, pp.z - o.z);
  /* a step on foot: turns, walks, does not go through walls; returns the real speed */
  function walk(o, a, v, dt) { face(o, a, dt); const x = o.x, z = o.z; tmp.x = x + Math.sin(o.a) * v * dt + (o.kx || 0) * dt; tmp.z = z + Math.cos(o.a) * v * dt + (o.kz || 0) * dt; collide(tmp, .27); o.x = tmp.x; o.z = tmp.z; const r = Math.hypot(o.x - x, o.z - z) / Math.max(dt, .001); o.jam = v > .5 && r < v * .35 ? (o.jam || 0) + dt : Math.max(0, (o.jam || 0) - dt); if (o.jam > .7) { o.jam = 0; o.det = 1.1; o.da = (R() < .5 ? -1 : 1) * (1.1 + R() * .8) } return Math.min(r, v + .3) }
  const way = (o, a, dt) => { if (o.det > 0) { o.det -= dt; return a + o.da } return a };
  function start(o, st, t) { if (!o.st) o.back = { x: o.x, z: o.z, a: o.a }; o.st = st; o.t = t; o.busy = 0; o.h.pon = 0; o.h.id = o.h.up; if (o.lap) o.lap.visible = false; if (st !== 'fight') o.h.guard = 0 }
  function calm(o) { o.st = null; o.h.pon = 1; o.h.guard = 0; o.h.id = o.h.id0; if (o.lap) o.lap.visible = true; if (o.back) { o.x = o.back.x; o.z = o.back.z; if (!o.path) o.a = o.a0 ?? o.a } o.back = null; o.hp = 3; o.cool = Math.max(o.cool || 0, 12) }
  const home = o => { if (o.st && o.st !== 'down') { o.st = 'home'; o.t = 0; o.h.guard = 0 } };
  const flee = (o, t = 6 + R() * 3) => start(o, 'flee', t);
  function fight(o, words = true) { if (npcs.filter(x => x.st === 'fight').length > 2) return flee(o); start(o, 'fight', 26); o.h.guard = 1; o.ft = .7 + R() * .6; if (words) talk.shout(o, 'ANGRY', 'n') }
  function fall(o) { start(o, 'down', 4.2 + R() * 1.6); o.kx = Math.sin(P.ry) * 1.6; o.kz = Math.cos(P.ry) * 1.6; o.hp = 3; o.beat = 1; sfx.thud(1.3) }
  /* everybody around reacts */
  function alarm(o) { let n = 0; for (const x of npcs) { if (x === o || x.st || near(x, pp) > 12) continue; if (x.mate === o || near(x, o) < 3 && x.sex === 'm' && R() < .3) { x.sex === 'm' ? fight(x, false) : flee(x); continue } if (R() < (x.sex === 'f' ? .65 : .3)) { flee(x, 4 + R() * 3); if (n++ < 1) talk.shout(x, x.sex === 'f' ? 'FEAR' : 'CROWD', 'n') } else { x.busy = 5; x.cool = 14; if (n++ < 2) talk.shout(x, 'CROWD', 't') } } }
  function strike(o) { since = 0; talk.calm(9);
    /* girls are never hit: they jump back, shout and run */
    if (o.sex === 'f') { if (o.st !== 'flee') { flee(o); o.kx = Math.sin(P.ry) * 2.4; o.kz = Math.cos(P.ry) * 2.4; act(o.h, 'hit', .55); talk.shout(o, 'FEAR', 'n'); alarm(o) } return }
    if (o.st === 'down') return; const first = !o.st || o.st === 'come' || o.st === 'wait' || o.st === 'home'; o.hp = (o.hp ?? 3) - 1; sfx.thud(1); shake = .16; act(o.h, 'hit', .62); if (!o.st) start(o, 'flee', 6); o.kx = Math.sin(P.ry) * 2.2; o.kz = Math.cos(P.ry) * 2.2; o.stun = .5; if (o.hp <= 0) { fall(o); if (first) alarm(o); return } if (first) { o.role === 'love' || !o.beat && R() < .68 ? fight(o) : (flee(o), talk.shout(o, 'FEAR', 'n')); alarm(o) } }
  function hurt(o) { since = 0; if (P.ko > 0) return; P.hp -= 8 + R() * 6; P.stun = .32; act(hero, 'hit', .5); P.v.x += Math.sin(o.a) * 2.6; P.v.z += Math.cos(o.a) * 2.6; sfx.thud(.9); shake = .22; ui.hurt(); if (P.hp <= 0) { P.hp = 0; P.ko = 3.4; P.v.set(0, 0, 0); ui.ko(true); talk.shout(o, 'WIN', 't'); for (const x of npcs) if (x.st === 'fight') home(x) } }
  return {
    get shake() { return shake }, start, home,
    /** the mouse button: a quick punch towards the camera direction or the nearest person there */
    punch(yaw) { if (cool > 0 || P.ko > 0 || P.stun > 0 || P.air) return; cool = .36; left = !left; let b = null, bd = 2.1; for (const o of npcs) { const d = near(o, pp); if (d < bd && o.st !== 'down' && Math.abs(D(Math.atan2(o.x - pp.x, o.z - pp.z) - yaw)) < 1.25) { bd = d; b = o } } P.ry = b ? Math.atan2(b.x - pp.x, b.z - pp.z) : yaw; act(hero, left ? 'punchL' : 'punchR', .46); hero.guard = 1; hero.gt = 2.2; if (bd > .75) { P.v.x += Math.sin(P.ry) * 1.7; P.v.z += Math.cos(P.ry) * 1.7 } sfx.swing(); hits.push({ t: .17 }) },
    /** people are solid: the player is pushed out of them */
    solid() { for (const o of npcs) { if (o.pd > 3 || o.st === 'down') continue; const dx = pp.x - o.x, dz = pp.z - o.z, d = Math.hypot(dx, dz), m = o.sit && !o.st ? .46 : .5; if (d < m) { const l = d || 1; pp.x = o.x + (d ? dx : 1) / l * m; pp.z = o.z + dz / l * m } } },
    /** a student who came to ask something got an answer */
    answered(o) { if (o.st !== 'wait') return false; o.t = 3; o.said = 1; return true },
    /** one step for a student who is not simply standing or walking; returns the speed for the legs */
    move(o, dt) { o.t -= dt; o.stun = Math.max(0, (o.stun || 0) - dt); const k = Math.exp(-dt * 6); o.kx = (o.kx || 0) * k; o.kz = (o.kz || 0) * k; const d = near(o, pp), T = o.st === 'down' ? 1 : 0; o.tilt = (o.tilt || 0) + (T - (o.tilt || 0)) * Math.min(1, dt * (T ? 7 : 3)); if (o.stun > 0) return walk(o, o.a, 0, dt);
      if (o.st === 'down') { if (o.t < 0) { o.st = 'up'; o.t = 1 } walk(o, o.a, 0, dt); return 0 } if (o.st === 'up') { if (o.t < 0) { flee(o, 5) } return 0 }
      if (o.st === 'flee') { if (o.t < 0 && d > 7 || o.t < -8) { home(o); return 0 } return walk(o, way(o, toP(o) + PI + (o.seed % 5 - 2) * .16, dt), 3.7, dt) }
      if (o.st === 'fight') { if (o.t < 0 || d > 17 || P.ko > 0) { home(o); return 0 } if (d > 1.12) return walk(o, way(o, toP(o), dt), d > 3 ? 3.3 : 1.7, dt); face(o, toP(o), dt, 10); o.ft -= dt; if (o.ft < 0) { o.ft = .85 + R() * 1.0; o.hand = !o.hand; act(o.h, o.hand ? 'punchR' : 'punchL', .46); sfx.swing(.6); hits.push({ t: .18, o }) } return d < .7 ? (walk(o, o.a, 0, dt), 0) : 0 }
      if (o.st === 'come') { if (o.t < 0 || d > 20) { home(o); return 0 } if (d > 1.5) return walk(o, way(o, toP(o), dt), 1.5, dt); o.st = 'wait'; o.t = 9; o.said = 0; talk.shout(o, 'COME', 't'); return 0 }
      if (o.st === 'wait') { face(o, toP(o), dt); if (o.t < 0 || d > 5) { if (!o.said) talk.shout(o, 'NOANS', 'n'); home(o) } return 0 }
      if (o.st === 'home') { const h = o.back, r = Math.hypot(h.x - o.x, h.z - o.z); o.far = (o.far || 0) + dt; if (r < .3 || o.far > 5 && !o.h.g.visible) { o.far = 0; calm(o); return 0 } return walk(o, way(o, Math.atan2(h.x - o.x, h.z - o.z), dt), r > 8 ? 2.2 : 1.35, dt) }
      return 0 },
    update(dt, playing) { cool -= dt; since += dt; P.stun = Math.max(0, P.stun - dt); shake = Math.max(0, shake - dt); hero.gt = (hero.gt || 0) - dt; if (hero.gt < 0) hero.guard = 0; if (since > 4 && P.hp < 100 && P.ko <= 0) P.hp = Math.min(100, P.hp + dt * 9); ui.hp(P.hp);
      for (let i = hits.length - 1; i >= 0; i--) { const h = hits[i]; if ((h.t -= dt) > 0) continue; hits.splice(i, 1); if (h.o) { if (h.o.st === 'fight' && h.o.stun <= 0 && near(h.o, pp) < 1.45) hurt(h.o); continue } let b = null, bd = 1.5; for (const o of npcs) { const d = near(o, pp); if (d < bd && o.st !== 'down' && Math.abs(D(Math.atan2(o.x - pp.x, o.z - pp.z) - P.ry)) < .95) { bd = d; b = o } } if (b) strike(b) }
      if (P.ko > 0) { P.ko -= dt; if (P.ko < 1 && !P.moved) { P.moved = 1; ui.fade(true) } if (P.ko <= 0) { P.moved = 0; P.hp = 100; respawn(); ui.ko(false); ui.fade(false) } }
      /* now and then somebody walks up to the player */
      if (playing && since > 12 && (visit -= dt) < 0) { visit = 16 + R() * 16; const L = npcs.filter(o => !o.st && !o.role && !o.sit && !(o.busy > 0) && o.h.g.visible && o.pd > 4 && o.pd < 15); if (L.length && !npcs.some(o => o.st === 'come' || o.st === 'wait')) start(L[Math.floor(R() * L.length)], 'come', 14) } }
  };
}
