// 夜裡的平原：從山崖往下看米甸營。帳棚、駱駝、一點一點的營火，還有三百支火把圍成的圈。封面和第七章都用這裡
import { Actor, G, P, P2, R, brink, field, groundAt, later, onUpdate, play, setMood } from './kit.js';
import { farLights } from './battle.js';
import { SKY } from './skies.js';

const CAMP = { x: 9, z: -29 };
export function midianCamp(sky = {}, { mood = 'night', cam = {}, density = 1, fires = true, camels = 9 } = {}) {
  brink({ ...SKY.deepnight, place: 'jezreel', ...sky }, { wild: 0.8, gr: 0.5, cam: { pitch: 15, up: 3, ...cam } }); setMood(mood); const embers = farLights(260), torches = farLights(420), tents = [];
  for (let z = -16, row = 0; z > -44; z -= 3.5, row++) for (let x = -22 + (row % 2) * 2; x < 42; x += 4.1 / density) { const across = (x - CAMP.x) / 25, along = (z - CAMP.z) / 14; if (across * across + along * along > 1) continue; const tent = new Actor('tent:' + (1 + Math.abs(Math.round(x * 2 + row)) % 3), x + Math.sin(x * 7 + row) * 0.7, z + Math.sin(x * 3) * 0.7, { scale: 0.44, shadow: false }); tents.push(tent); if (fires && (row + Math.round(x)) % 2 === 0) embers.add(x + 1, groundAt(x, z) + 0.4, z + 0.7, '#ff8a3c', G.time + R() * 2, 1.1); }
  for (let i = 0; i < camels; i++) new Actor('beast:camel', -8 + i * 4.2, -15.6 - (i % 3) * 5.2, { scale: 0.4, shadow: false, flip: i % 2 === 0 });
  const ring = Array.from({ length: P2() ? 84 : 120 }, (_, index, total = P2() ? 84 : 120) => { const angle = index / total * Math.PI * 2, wobble = 1 + Math.sin(index * 2.4) * 0.05; return [CAMP.x + Math.cos(angle) * 27 * wobble, CAMP.z + Math.sin(angle) * 15.5 * wobble]; });
  const camp = { ...CAMP, tents, embers, torches, lit: 0,
    // 火把從三個方向一支一支亮起來
    surround(seconds = 2.4) { ring.forEach(([x, z], index) => { const third = ring.length / 3, delay = (index % third) / third * seconds, at = Math.max(0.6, groundAt(x, z)); torches.add(x, at + 1.1, z, index % 4 ? '#ffb040' : '#ffe08c', G.time + delay, 2.3 + (index % 5) * 0.16); }); camp.lit = 1; onUpdate(dt => { if (R() < dt * 26) { const [x, z] = ring[Math.floor(R() * ring.length)]; P().emit({ x, y: Math.max(0.6, groundAt(x, z)) + 1.4, z, vx: (R() - 0.5) * 0.4, vy: 1 + R(), life: 2.4, size: 0.09, color: '#ffc060', bright: 1.6, sw: 0.3 }); } }); },
    // 全營亂竄：帳棚倒下、營火熄掉
    panic(seconds = 3) { tents.forEach((tent, index) => later(R() * seconds, () => { if (index % 3) return; const fall = R() < 0.5 ? -1 : 1; let t = 0; const off = onUpdate(dt => { t = Math.min(1, t + dt * 1.6); tent.mesh.rotation.z = fall * t * 1.1; if (t === 1) off(); }); })); play('rumble'); } };
  return camp;
}
// 在營旁邊走：近處是帳棚的背面，人都睡著了
export function besideTheTents(sky = {}, { start = 0, mood = 'night', tents = 9, spacing = 5.4, w = 124 } = {}) {
  field({ ...SKY.deepnight, place: 'jezreel', ...sky }, { x0: start - 36, w, hill: 0.3, n: 420, fl: 0.03, cr: 0.03 }); setMood(mood); const embers = farLights(120);
  const row = Array.from({ length: tents }, (_, index) => new Actor('tent:' + (1 + index % 4), start - 9 + index * spacing, -4.6 - (index % 2) * 1.6, { scale: 0.86 })); for (let i = 0; i < 22; i++) { const x = start - 26 + i * 4.6, z = -11 - (i * 7) % 13; new Actor('tent:' + (1 + i % 3), x, z, { scale: 0.6, shadow: false }); if (i % 2) embers.add(x + 1.4, groundAt(x, z) + 0.5, z + 0.8, '#ff9040', G.time, 1.5); }
  [6.8, 19, 33].forEach((x, index) => new Actor('beast:camel', start + x, -3.1 - (index % 2) * 0.6, { scale: 0.86, flip: index % 2 === 1 })); return { row, embers };
}
