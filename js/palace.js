// 石造的大廳：摩押王的廳、西西拉母親的宮、非利士人的大袞廟
import { Actor, begin, glow, makeTerrain, setMood, DARK } from './kit.js';

export function stoneHall(sky = {}, { x1 = 30, mood = 'city', pillars = [-4, 5, 22, 31], lamp = 12, warmth = 34, height = 1 } = {}) {
  begin({ ...DARK, top: '#1c1218', mid: '#30201c', bot: '#4c3024', fog: '#3c281e', hemi: '#f0d0a8', ground: '#5c3c28', key: '#ffdca0', hemiI: 1.02, keyI: 1.05, stars: 0, refl: 0, spark: 0.1, fogN: 32, fogF: 130, vig: 0.56, dof: 0.2, ...sky }, { pitch: 9, up: 2.4, half: 5.2 }, true); setMood(mood);
  makeTerrain({ x0: -18, w: x1 + 26, z0: -8, d: 36, h: () => 0.75, green: 0, sandTo: 2.2 }); const walls = [], columns = []; for (let i = 0; i < Math.ceil((x1 + 24) / 12); i++) for (let level = 0; level < 2 + height; level++) walls.push(new Actor('templewall', -12 + i * 11.94, -5.2 - level * 0.02, { y: 0.7 + level * 9.3, sink: 0, shadow: false }));
  pillars.forEach(x => columns.push(new Actor('templepillar', x, -3.9, { sink: 0, scale: 0.94 }))); const light = { k: 1 }; glow(lamp, 4.8, 1.2, () => light.k, { c: '#ffb868', dist: 28, k: warmth }); return { walls, columns, light };
}
