// 兩軍：兵丁、火把、號角、塵土、遠方的煙。爭戰只畫出發、奔跑和離去，不畫殺傷
import { Actor, Beast, G, Glows, P, P2, R, bg, carry, dustUp, fire, glow, groundAt, later, onUpdate, people, play, rig, tween } from './kit.js';
import { exit, holding } from './actors.js';

const ARMIES = { // 人物、衣服、手裡拿的
  israel: [['man', 'youth', 'father', 'gad', 'naph', 'zebu'], ['ochre', 'moss', 'sky', 'clay', 'teal']], canaan: [['soldier', 'enemy'], ['ash', 'plum', 'clay']], moab: [['soldier', 'enemy', 'soldier'], ['clay', 'plum']], midian: [['midianite', 'merchant', 'midianite', 'merchantb'], ['plum', 'sun', 'clay', 'lilac']],
  ammon: [['enemy', 'soldier'], ['lilac', 'ash']], philistine: [['philistine', 'philistineB', 'philistine'], ['clay', 'teal', 'ochre']], benjamin: [['benjaminite', 'benjamin', 'youth'], ['moss', 'teal']], ephraim: [['ephraim', 'man', 'manasseh'], ['sky', 'lilac', 'ash']], shechem: [['shechem', 'enemy', 'man'], ['teal', 'ash', 'clay']], dan: [['danite', 'dan', 'man'], ['ash', 'teal', 'clay']], rogues: [['enemy', 'merchantb', 'orphan'], ['dim', 'ash']],
};
export function army(side, count, x, { faceLeft = false, spacing = 1, z = -0.9, rows = 2, weapon = 'spear', speed = 2.6, hidden = false, garb, scale = 1 } = {}) {
  const [kinds, garbs] = ARMIES[side], group = people(Array.from({ length: count }, (_, index) => [kinds[index % kinds.length], x + index * spacing, z - (index % rows) * 0.62, garb || garbs[(index * 2 + 1) % garbs.length], scale]), { sp: speed, ...(hidden ? { birth: 0.001 } : {}) });
  group.forEach(person => { if (weapon) { const item = person.weapon = holding(person, weapon, { dx: 0.42, dy: 0.12, scale: 0.84 * scale }); if (hidden) onUpdate(() => { item.mesh.visible = person.a.u.uBirth.value > 0.6; }); } person.face('side', faceLeft); }); group.side = side; return group;
}
export const troopSize = (portrait, landscape) => P2() ? portrait : landscape;
export const advance = (group, distance, options) => { play('step'); exit(group, distance, options); };
export const retreat = (group, distance, { speed = 4.6, gap = 0.07 } = {}) => { play('wind'); exit(group, distance, { speed, gap }); };
export const lowerWeapons = group => group.forEach(person => person.weapon?.drop());
// 兩軍相遇：聲音、塵土、畫面一震
export function clash(x, { width = 9, power = 0.22 } = {}) { play('clang'); later(0.35, () => play('clang')); later(0.8, () => play('thud')); dustUp(x, width, 80); bg(tween(1.6, t => { rig.shake = power * (1 - t); })); }
export const quake = (power = 0.2, seconds = 1.8) => { play('rumble'); return bg(tween(seconds, t => { rig.shake = power * Math.sin(t * Math.PI); })); };
// 吹角：手裡舉起號角，聲音像波紋傳出去
export function blowHorn(person, seconds = 2.6) { const horn = holding(person, 'shofar', { dx: 0.62, dy: 1.15, scale: 0.56 }); play('horn'); P().burst(18, (index, random) => ({ x: person.p.x + (person.a.flip ? -1 : 1), y: person.p.y + 1.6, z: person.p.z + 0.2, vx: (person.a.flip ? -1 : 1) * (2 + random() * 3), vy: (random() - 0.3) * 1.6, drag: 1.2, life: 1.3, size: 0.06, color: '#ffe9b0', bright: 1.5 })); later(seconds, () => horn.drop()); return horn; }
// 遠方的煙
export function smokeColumn(x, z, { y, rate = 22, colour = '#6c6468', height = 1, size = 0.12, strength = 0 } = {}) { const plume = { k: strength, x }; const base = y ?? groundAt(x, z) + 0.6; onUpdate(dt => { for (let n = rate * plume.k * dt; n > 0; n--) if (R() < n) P().emit({ x: plume.x + (R() - 0.5) * 0.9, y: base, z, vx: 0.16 + R() * 0.12, vy: (1.5 + R() * 0.9) * height, life: 5.4, size: size * (0.8 + R() * 0.6), color: colour, bright: 0.8, solid: 0.7, sw: 0.5 }); }); plume.to = (value, seconds = 2) => { const from = plume.k; return bg(tween(seconds, t => { plume.k = from + (value - from) * t; })); }; return plume; }
// 著火的地方：一排火和一道煙
export function blaze(spots, { smoke = true, lamp = true } = {}) { const flames = spots.map(([x, z, y = groundAt(x, z), size = 1]) => fire(x, z, y, size, 0)), plume = smoke ? smokeColumn(spots[0][0], spots[0][1] - 0.3, { y: (spots[0][2] ?? groundAt(...spots[0])) + 1.4 }) : null, state = { k: 0, flames, plume }; if (lamp) glow(spots[Math.floor(spots.length / 2)][0], 3.6, spots[0][1] + 2, () => state.k, { c: '#ff9a48', dist: 18, k: 26 }); state.to = (value, seconds = 1.4) => { const from = state.k; if (value > from) play('fire'); plume?.to(value * 1.2, seconds + 1); return bg(tween(seconds, t => { state.k = from + (value - from) * t; flames.forEach((flame, index) => { flame.k = Math.max(0, Math.min(1.1, state.k * 1.4 - index * 0.1)); }); })); }; return state; }
// 舉火把的人
export function torchFor(person, { dx = 0.5, dy = 0.95, scale = 0.62, lit = true } = {}) { const torch = carry('torch', person, dx, dy, { scale, sink: 0, anim: true, fps: 9 }); torch.mesh.visible = lit; onUpdate(dt => torch.frame(dt)); torch.ignite = () => { torch.mesh.visible = true; }; return torch; }
// 遠處一點一點的火光
export const farLights = max => new Glows(max);
export const lightAt = (lights, x, z, { colour = '#ffb050', size = 1.7, lift = 0.6, delay = 0 } = {}) => lights.add(x, Math.max(0, groundAt(x, z)) + lift, z, colour, G.time + delay, size);
// 地上散落的東西
export const scatter = (art, spots, options = {}) => spots.map(([x, z, scale = 0.7]) => new Actor(art, x, z, { scale, shadow: false, ...options }));
// 騎著牲口的人：駱駝、驢子
const SEATS = { camel: 1.7, donkey: 0.95, horse: 1.3 };
export function mounted(kind, garb, x, z = -1, { beast = 'donkey', sp = 1.4, flip = false, scale = 0.84, s = 1 } = {}) { const mount = new Beast(beast, x, z, { sp, flip, s }), rider = new Actor(`human:${kind}:side:${garb}`, x, z, { shadow: false, scale: scale * s, sink: 0 }); onUpdate(() => { rider.p.set(mount.p.x - 0.05, mount.p.y + SEATS[beast] * s, mount.p.z - 0.04); rider.flip = mount.a.flip; rider.frame(0); }); mount.rider = rider; return mount; }
