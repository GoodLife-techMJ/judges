// 士師記的人物表：叫名字就請他上場。每個人有固定的樣子和衣服顏色
import { Actor, P, R, above, bg, carry, glint, later, onUpdate, people, play, presence, talk, tween, vanish, wait } from './kit.js';
import { showName } from './troupe.js';

const ROLES = {
  約書亞: ['joshua', 'fine'], 迦勒: ['caleb', 'moss'], 押撒: ['achsah', 'rose'], 俄陀聶: ['othniel', 'clay'], '亞多尼‧比色': ['bezek', 'plum'], 以笏: ['ehud', 'moss'], 伊磯倫: ['eglon', 'royal'], '古珊‧利薩田': ['cushan', 'plum'], 珊迦: ['shamgar', 'ochre'],
  底波拉: ['deborah', 'royal'], 巴拉: ['barak', 'clay'], 雅億: ['jael', 'teal'], 西西拉: ['sisera', 'ash'], 耶賓: ['jabin', 'plum'], 西西拉的母親: ['siseramother', 'plum'],
  基甸: ['gideon', 'sky'], 普拉: ['purah', 'ochre'], 約阿施: ['joash', 'wool'], 益帖: ['jether', 'sun'], 西巴: ['zebah', 'plum'], 撒慕拿: ['zalmunna', 'plum'], 先知: ['prophet', 'fur'],
  亞比米勒: ['abimelech', 'royal'], 約坦: ['jotham', 'teal'], 迦勒兄弟: ['gaal', 'clay'], 以別的兒子迦勒: ['gaal', 'clay'], 西布勒: ['zebul', 'ash'],
  陀拉: ['tola', 'moss'], 睚珥: ['jair', 'plum'], 耶弗他: ['jephthah', 'clay'], 耶弗他的女兒: ['jephthahgirl', 'rose'], 亞捫人的王: ['ammonking', 'plum'], 以比讚: ['ibzan', 'ochre'], 以倫: ['elon', 'teal'], 押頓: ['abdon', 'sky'],
  瑪挪亞: ['manoah', 'ochre'], 瑪挪亞的妻: ['manoahwife', 'sky'], 耶和華的使者: ['angel', 'light'], 參孫: ['samson', 'moss'], 少年參孫: ['samsonyoung', 'moss'], 剃了髮的參孫: ['samsonshorn', 'dim'], 盲眼的參孫: ['samsonblind', 'dim'], 亭拿女子: ['timnite', 'rose'], 她父親: ['timnafather', 'clay'], 大利拉: ['delilah', 'lilac'], 首領: ['lord', 'royal'],
  米迦: ['micah', 'ochre'], 米迦的母親: ['micahmother', 'plum'], 利未人: ['levite', 'linen'], 岳父: ['hostfather', 'clay'], 婦人: ['concubine', 'linen'], 老年人: ['oldman', 'ochre'], 僕人: ['servant', 'dim'], 非尼哈: ['phinehas', 'linen'],
};
export function cast(name, x, { z = -1.1, face = 'side', flip = false, garb, scale = 1, speed = 2.2, label = name, height = 2.35, hidden = false } = {}) {
  const [kind, cloth] = ROLES[name] || ['man', 'ochre'], person = people([[kind, x, z, garb || cloth, scale]], { sp: speed, ...(hidden ? { birth: 0.001 } : {}) })[0]; person.face(face, flip);
  person.tag = talk(label, above(person.p, height * scale)); person.named = (seconds = 2.8) => { showName(person.tag, seconds); return person; }; person.appear = (seconds = 1) => bg(person.a.birth(seconds)); person.leave = (seconds = 1) => bg(vanish(person, seconds)); return person;
}
// 換一個樣子（剪了頭髮、換了衣服）
export function recast(person, name) { const [kind, garb] = ROLES[name]; person.kind = kind; person.garb = garb; person.look(person.d || 'down', person.a.flip); return person; }
// 耶和華的使者：身上有光。leave() 光往上收，人就不見了
export function angel(x, { z = -1.4, face = 'down', flip = false, hidden = false, strength = 0.8 } = {}) {
  const messenger = cast('耶和華的使者', x, { z, face, flip, hidden }), light = presence(x, z - 0.5, 0.42, 8); if (!hidden) bg(light.to(strength, 1.6)); onUpdate(() => { light.x = messenger.p.x; }); messenger.light = light;
  messenger.come = (seconds = 1.6) => { play('light'); messenger.appear(seconds); bg(light.to(strength, seconds)); };
  messenger.depart = (seconds = 1.8) => { play('rise'); bg(light.to(2.2, seconds * 0.5).then(() => light.to(0, seconds))); messenger.leave(seconds); }; return messenger;
}
// 耶和華說話的光：.pulse() 亮一下
export function heaven(x, { z = -3, width = 0.46, rest = 0.55, lamp = 7 } = {}) { const light = presence(x, z, width, lamp); bg(light.to(rest, 1.6)); light.pulse = (peak = 1.6) => { play('light'); bg(light.to(peak, 0.9).then(() => light.to(rest + 0.2, 1.8))); }; return light; }
export const sparkle = (target, colour = '#ffe2a0', amount = 18, up = 1.4) => { const spot = target.p || target; glint(spot.x, spot.y + up, spot.z + 0.2, colour, amount); };
export const holding = (person, art, { dx = 0.4, dy = 0.1, scale = 0.8, ...rest } = {}) => carry(art, person, dx, dy, { scale, sink: 0, ...rest });
// 一排人依次做一件事
export const oneByOne = (group, gap, action) => group.forEach((person, index) => later(index * gap, () => action(person, index)));
export const exit = (group, distance, { speed, gap = 0.08 } = {}) => oneByOne(group, gap, person => { if (speed) person.sp = speed; person.rest = ['side', distance < 0]; bg(person.go(person.p.x + distance, person.p.z)); });
export const nod = (thing, angle, seconds = 0.8) => { const from = thing.mesh.rotation.z; return bg(tween(seconds, t => { thing.mesh.rotation.z = from + (angle - from) * t; })); };
export { wait, Actor, P, R };
