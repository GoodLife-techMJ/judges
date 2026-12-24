// 聚在一起的人：坐著聽的、圍成一圈的、站著的會眾；約櫃和獻祭的壇
import { Actor, P2, R, bg, fire, groundAt, later, onUpdate, people, presence, tween, play } from './kit.js';

const LISTENERS = [['man', 'ochre'], ['woman', 'rose'], ['elder', 'wool'], ['girl', 'sun', 0.74], ['man', 'clay'], ['mother', 'teal'], ['youth', 'moss'], ['boy', 'sky', 0.7], ['crone', 'plum'], ['man', 'sky'], ['wife', 'clay'], ['youth', 'ochre'], ['elder', 'moss'], ['woman', 'moss'], ['boy', 'clay', 0.7], ['father', 'plum'], ['woman', 'sun'], ['man', 'ash']];
// 坐著（或站著）的人：分在左右兩邊，中間留一條路給旅人
export function assembly(count, centre, { inner = 2.2, spacing = 0.98, z = 0.3, rows = 3, depth = 0.95, offset = 0, standing = false, sides = [-1, 1], adultsOnly = false } = {}) {
  const pool = adultsOnly ? LISTENERS.filter(entry => !entry[2]) : LISTENERS, spots = []; for (let index = 0; index < count; index++) { const side = sides[index % sides.length], order = Math.floor(index / sides.length), row = order % rows, column = Math.floor(order / rows); spots.push([side, centre + side * (inner + column * spacing + row * 0.32), z - row * depth]); }
  const crowd = people(spots.map(([, x, depthAt], index) => { const [kind, garb, scale = 1] = pool[(index * 5 + offset) % pool.length]; return [kind, x, depthAt, garb, scale]; }), { sp: 2.2 });
  crowd.home = spots.map(([side]) => side); crowd.rest = standing ? 'side' : 'sit'; crowd.settle = () => crowd.forEach((person, index) => standing ? person.face('side', crowd.home[index] > 0) : person.face('sit')); crowd.settle();
  // 大家一起做一個動作，過一會兒再回到原來的樣子
  crowd.respond = (pose = 'up', seconds = 2.6, share = 1) => crowd.forEach((person, index) => { if (R() > share) return; later(index * 0.05 + R() * 0.2, () => person.face(pose, crowd.home[index] > 0)); if (seconds) later(seconds + R() * 0.6, () => { if (!person.to) person.face(crowd.rest, crowd.home[index] > 0); }); }); return crowd;
}
export function tentsBehind(centre, { count = 6, z = -7.4, spread = 5.2, scale = 0.84 } = {}) { return Array.from({ length: count }, (_, index) => new Actor('tent:' + (1 + index % 4), centre + (index - (count - 1) / 2) * spread, z - (index % 3) * 1.7, { scale: scale - (index % 3) * 0.05 })); }
export function covenantArk(x, z = -1.8, { scale = 0.86 } = {}) { const ark = new Actor('covenantark', x, z, { scale, edge: '#ffe2a0' }), light = presence(x, z - 0.4, 0.34, 6); bg(light.to(0.6, 0.1)); return { ark, light, p: ark.p }; }
// 石頭堆的壇，上面的火可以點起來
export function stoneAltar(x, z = -2, { scale = 1, built = true, burning = 0 } = {}) { const block = new Actor('altar:1', x, z, { scale, birth: built ? 1 : 0.001, edge: '#ffe9b0' }), flame = fire(x, z + 0.1, groundAt(x, z) + 1.62 * scale, 0.9 * scale, burning), altar = { block, flame, p: block.p }; block.mesh.visible = built; altar.build = (seconds = 1.4) => { block.mesh.visible = true; play('clang'); return bg(block.birth(seconds)); }; altar.burn = (value = 1, seconds = 1.4) => { const from = flame.k; if (value > from) play('fire'); flame.smoke = value > 0; return bg(tween(seconds, t => { flame.k = from + (value - from) * t; })); }; return altar; }
export const halfOf = count => P2() ? Math.ceil(count * 0.62) : count;
