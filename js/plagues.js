// 十災的畫面：青蛙、飛蟲、冰雹、蝗蟲。都用 .to(強度, 秒) 開始和停下
import { Actor, P, R, bg, groundAt, later, lerp, onUpdate, rig, tween } from './kit.js';

const dial = effect => { effect.k = 0; effect.to = (value, seconds = 1.5) => { const from = effect.k; return tween(seconds, t => { effect.k = lerp(from, value, t); }); }; return effect; };
// 河水變作血

// ── 青蛙：一隻一隻跳上來 ──
// ── 飛蟲：蒼蠅、虱子；around 決定在哪裡飛 ──
export function insects({ colour = '#1c1612', size = 0.06, rate = 160, around = () => [rig.x, 2.2, -1, 18, 3.4, 3] } = {}) {
  const swarm = dial({}); onUpdate(dt => { for (let n = rate * swarm.k * dt; n > 0; n--) if (R() < n) { const [x, y, z, w, h, d] = around(); P().emit({ x: x + (R() - 0.5) * w, y: Math.max(0.8, y + (R() - 0.5) * h), z: z + (R() - 0.5) * d, vx: (R() - 0.5) * 5, vy: (R() - 0.5) * 2.4, vz: (R() - 0.5) * 1.6, drag: 0.5, life: 0.9 + R() * 0.8, size: size * (0.7 + R() * 0.6), color: colour, bright: 0.5, solid: 1, sw: 1.6 }); } }); return swarm;
}
// ── 冰雹：雷、火、下雹 ──
// ── 蝗蟲：遮滿天空，也落在地上 ──
export function locusts({ width = 34, wind = 3.4 } = {}) {
  const cloud = dial({ wind }), settled = Array.from({ length: 26 }, () => { const locust = new Actor('locust', rig.x + (R() - 0.5) * width * 0.8, -3.4 + R() * 4.4, { scale: 0.5 + R() * 0.3, shadow: false, birth: 0.001 }); locust.flip = R() < 0.5; locust.mesh.visible = false; locust.timer = R(); return locust; });
  onUpdate(dt => { for (let n = 420 * cloud.k * dt; n > 0; n--) if (R() < n) P().emit({ x: rig.x + (R() - 0.5) * width, y: 1.4 + R() * 9, z: -7 + R() * 8, vx: cloud.wind * (0.6 + R() * 0.8), vy: (R() - 0.5) * 1.6, life: 1.4 + R(), size: 0.06 + R() * 0.07, color: R() < 0.5 ? '#3c2e14' : '#5c4820', bright: 0.6, solid: 1, sw: 0.9 });
    settled.forEach(locust => { if (!locust.mesh.visible) return; locust.frame(0); locust.timer -= dt; if (locust.timer < 0) { locust.timer = 0.6 + R() * 1.6; const from = locust.p.x, to = from + (R() - 0.5) * 1.6; locust.flip = to < from; const ground = groundAt(from, locust.p.z); bg(tween(0.4, t => { locust.p.x = lerp(from, to, t); locust.p.y = ground + Math.sin(t * Math.PI) * 0.5; })); } }); });
  cloud.land = () => settled.forEach((locust, index) => later(index * 0.06, () => { locust.mesh.visible = true; bg(locust.birth(0.4)); }));
  cloud.lift = direction => settled.forEach((locust, index) => later(index * 0.05, () => { locust.timer = 99; const { x, y } = locust.p; bg(tween(1.4, t => { locust.p.x = x + direction * t * 14; locust.p.y = y + t * 5; }).then(() => locust.remove())); })); return cloud;
}
// 天黑下來，只剩旅人身邊看得見
