// 空中的圖畫：經文說到什麼，天上就亮起什麼。字典放在這裡，每一章都會用到
import { P2, bg, env, figure, later, onUpdate, tween } from './kit.js';
import { onPhrase } from './narrate.js';

const person = (kind, garb, pose = 'down') => `human:${kind}:${pose}:${garb}`;
const PICTURES = {
  '星宿': ['star', 'star', 'star'], '日頭出現': ['sun'], '日頭': ['sun'], '太陽': ['sun'], '露水': ['raincloud'], '落雨': ['raincloud'], '雲也': ['raincloud'],
  '牛、羊、驢': ['beast:ox', 'beast:sheep', 'beast:donkey'], '山羊羔': ['beast:goat'], '駱駝': ['beast:camel'], '驢駒': ['beast:donkey'], '獅子': ['beast:lion'], '狐狸': ['beast:fox'], '母牛犢': ['beast:cowfat'], '壯馬': ['beast:horse'], '鐵車': ['chariot'], '戰車': ['chariot'], '蝗蟲': ['locust', 'locust', 'locust'],
  '橄欖樹': ['tree:olive:1'], '無花果樹': ['tree:fig:1'], '葡萄園': ['wallvine'], '葡萄樹': ['cluster'], '香柏樹': ['veg:cedar:1'], '荊棘': ['thorn:1'], '禾捆': ['sheaf'], '麥子': ['sheaf'], '新酒': ['wineskin'], '清酒濃酒': ['wineskin', 'jar'], '奶子': ['milkbowl'], '奶油': ['milkbowl'], '比蜜': ['honeycomb'], '大麥餅': ['barleycake'], '無酵餅': ['bread'], '果子': ['figs'],
  '一千一百舍客勒': ['ingots:silver'], '十舍客勒銀子': ['ingots:silver'], '銀錢': ['ingots:silver'], '金耳環': ['goldrings'], '月牙圈': ['crescents'], '衣裳': ['linenrobes'], '彩衣': ['plunder'],
  '諸巴力': ['baal!'], '亞斯他錄': ['asherah!'], '亞舍拉': ['asherah!'], '別神': ['baal!'], '新神': ['baal!'], '外邦神': ['baal!'], '木偶': ['asherah!'], '大袞': ['dagon!'],
  '埃及': ['pyramid'], '摩西': [person('abraham', 'fine')], '火把': ['torch'], '空瓶': ['torchjar:whole'], '角聲': ['shofar'], '盾牌槍矛': ['shield', 'spear'], '剃頭刀': ['razor'], '新繩': ['rope'], '青繩子': ['rope'], '驢腮骨': ['jawbone'], '髮綹': ['locks'], '約櫃': ['covenantark'], '燔祭': ['altar:1'], '祭壇': ['altar:1'],
};
const ONCE = new Set(['諸巴力', '燔祭', '埃及', '火把', '日頭', '荊棘', '驢腮骨', '髮綹', '新繩', '獅子', '大袞']); // 常常出現的詞，一幕只畫一次
const WORDS = Object.keys(PICTURES).sort((a, b) => b.length - a.length);
const FALSE_GOD = { idol: 'carvedimage' }; // 名字後面加「!」的是偶像：灰色，亮一下就倒

function picturesIn(phrase, used, except) {
  const found = []; let rest = phrase.replace(/[，。；：！？、「」『』（）─]/g, '');
  for (const word of WORDS) { const at = rest.indexOf(word); if (at < 0) continue; rest = rest.replace(word, '＊'.repeat(word.length)); if (except.includes(word) || used.has(word)) continue; if (ONCE.has(word)) used.add(word); found.push([at, PICTURES[word]]); }
  return found.sort((a, b) => a[0] - b[0]).flatMap(([, pictures]) => pictures);
}
// 一張圖畫：太大的縮小，太小的放大一點，都差不多高
export function picture(name, x, y, { size = 1.8, colour = '#ffe2a0', depth = -3.1, flip = false } = {}) {
  const idol = name.endsWith('!'), art = idol ? name.slice(0, -1) : name, shape = figure(FALSE_GOD[art] || art, x, y, depth, { k: 1, color: idol ? '#8c94a8' : colour, flip }), biggest = Math.max(shape.shape.w, shape.shape.h), scale = Math.min(1.7, size / biggest); shape.shape.mesh.scale.setScalar(scale); shape.height = shape.shape.h * scale; shape.shape.u.uLit.value = env.hemiI > 1.15 ? 0.06 : 0.45; if (env.hemiI > 1.15 && !idol) shape.shape.mat.color.set('#fff8ec');
  if (idol) { const form = shape.form; shape.form = seconds => form(seconds).then(() => later(1.6, () => { const start = shape.shape.mesh.rotation; bg(tween(1.2, t => { start.z = 0.5 * t; })); bg(shape.fade(1.2)); })); } // 偶像站不住
  return shape;
}
// 亮一下就淡掉的圖畫
export function glimpse(name, x, y, { seconds = 3, ...options } = {}) { const shape = picture(name, x, y, options); bg(shape.form(0.8)); later(seconds + 0.8, () => bg(shape.fade(1))); return shape; }
// 一排圖畫，由程式排好位置
export function pictureRow(names, centre, height, { spacing, size, colour, gap = 0.16, depth } = {}) {
  const perRow = P2() ? 4 : 8, step = spacing ?? (P2() ? 2.55 : 2.5), shapes = names.map((name, index) => { const row = Math.floor(index / perRow), inRow = Math.min(perRow, names.length - row * perRow); return picture(name, centre + (index % perRow - (inRow - 1) / 2) * step, height + row * (P2() ? 2.3 : 2.1), { size: size ?? (P2() ? (names.length < 3 ? 2.6 : 2.15) : names.length < 4 ? 2.3 : 2), colour, depth }); });
  shapes.show = (seconds = 0.9) => shapes.forEach((shape, index) => later(index * gap, () => bg(shape.form(seconds)))); shapes.hide = (seconds = 0.9) => shapes.forEach(shape => bg(shape.fade(seconds))); return shapes;
}
// 跟著經文自動亮起的圖畫
export const pictureHeight = () => P2() ? 6.5 : 5;
export function skyPictures(centre, { height = pictureHeight(), except = [], colour, limit = P2() ? 6 : 8, depth } = {}) {
  let shown = [], plan = [], quiet = 0; const used = new Set(), sky = { on: true, centre, clear(seconds = 0.7) { shown.forEach(shape => bg(shape.fade(seconds))); shown = []; } };
  onPhrase((phrase, number, index, phrases) => {
    if (!sky.on) return;
    if (index === 0) { plan = phrases.flatMap((text, at) => picturesIn(text, used, except).map(name => ({ name, at }))).slice(0, limit); if (plan.length) { sky.clear(); quiet = 0; plan.row = pictureRow(plan.map(item => item.name), sky.centre, height, { colour, depth }); } else if (++quiet > 1) sky.clear(1.2); }
    plan.forEach((item, order) => { if (item.at === index && plan.row) { const shape = plan.row[order]; shown.push(shape); bg(shape.form(0.9)); } });
  });
  return sky;
}
// 大老鷹：翅膀一上一下
export function eagleFlight(x, y, z, { scale = 1, speed = 3.4 } = {}) {
  const eagle = figure('greateagle:level', x, y, z, { k: scale, color: '#fff0d0' }); let beat = 0; eagle.shape.mat.color.set('#ffffff'); eagle.shape.u.uLit.value = 0.25;
  onUpdate(dt => { beat += dt * speed; eagle.shape.setArt('greateagle:' + ['up', 'level', 'down', 'level'][Math.floor(beat) % 4]); }); eagle.move = (nextX, nextY, seconds) => { const startX = eagle.shape.p.x; return tween(seconds, t => { eagle.shape.p.x = startX + (nextX - startX) * t; }); }; return eagle;
}
