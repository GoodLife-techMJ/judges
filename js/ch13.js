// 士師記第十三章：四幕。瑣拉 → 瑪挪亞 → 火焰 → 瑪哈尼但
import { Actor, Beast, bg, field, fire, glow, later, look, onUpdate, petals, plant, play, setMood, tally, toMarker, tween, tweenEnv, vanish, wind } from './kit.js';
import { israelites, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, LANE, setOut, standBy, tell } from './narrate.js';
import { pictureHeight, pictureRow } from './visions.js';
import { angel, cast, heaven, holding, sparkle } from './actors.js';
import { advance, army, troopSize } from './battle.js';
import { tentsBehind } from './gathering.js';
import { village } from './town.js';
import { grainField } from './land.js';
import { lead } from './deeds.js';

async function aChildIsPromised() {
  field({ ...SKY.ash, place: 'shephelah' }, { x0: -36, w: 126, hill: 0.9, n: 420, fl: 0.03, cr: 0.01, sun: null }); setMood('grief'); const folk = israelites(troopSize(4, 7), 6, { spacing: 1, z: -1.2 }), foes = army('philistine', troopSize(4, 7), 12, { faceLeft: true }); folk.forEach(person => person.face('glum')); await arrive(10, '走到低著頭的人那裡');
  await tell(1, 1, { '看為惡': 'low', '四十年': () => { bg(tally('非利士人轄制', 0, 40, '年', 3)); advance(foes, -1.4); tremble(folk); play('rumble'); } }, { endHold: 1 }); await close(1);
  const town = await changeScene(() => { village({ ...SKY.morning, place: 'shephelah' }, { start: 0, houses: 6, well: null }); return { husband: cast('瑪挪亞', 13.4, { z: -1.4, face: 'down' }), wife: cast('瑪挪亞的妻', 9.4, { z: -1 }), guest: angel(12, { z: -1.5, hidden: true, flip: true }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(2, 2, { '名叫瑪挪亞': () => town.husband.named(3), '不懷孕': () => { town.wife.face('glum'); play('low'); bg(walkTo(town.husband, 26, -1.6)); } }, { endHold: 0.8 });
  await tell(3, 5, { '3:顯現': () => { town.guest.come(1.8); town.guest.face('side', true); town.wife.face('side'); play('light'); bg(tweenEnv({ ...SKY.gold }, 3)); }, '生一個兒子': () => { play('harp'); sparkle(town.wife, '#fff0c0', 26, 1.6); }, '清酒濃酒': () => { const jars = pictureRow(['wineskin', 'jar'], 10.4, pictureHeight() + 0.6, { size: 1.9 }); jars.show(); later(3.4, () => jars.hide()); play('low'); }, '剃頭刀': () => { const razor = pictureRow(['razor'], 10.4, pictureHeight() + 0.6, { size: 2 }); razor.show(); later(3.4, () => razor.hide()); play('clang'); }, '起首拯救': () => { bg(town.guest.light.to(1.8, 1.4)); play('rise'); town.wife.face('pray'); } }, { endHold: 2.2 }); await close();
}

async function sendHimAgain() {
  village({ ...SKY.gold, place: 'shephelah' }, { start: 0, houses: 6, well: null }); const husband = cast('瑪挪亞', 11.6, { flip: true }), wife = cast('瑪挪亞的妻', 4, { speed: 3 }), light = heaven(11.6, { rest: 0 }); await arrive(10, '跟著婦人跑回家'); bg(walkTo(wife, 9.8));
  await tell(6, 8, { '回去對丈夫': () => { wife.named(2.6); play('step'); }, '神使者的相貌': () => { bg(light.to(0.5, 1.4)); play('light'); }, '沒有問他': 'breath', '你要懷孕': 'harp', '一直到死': 'low', '祈求耶和華': () => { husband.named(2.4); husband.face('pray'); light.pulse(1.6); play('chime'); }, '指教我們': () => wife.face('pray') }, { endHold: 1.4 }); await close(1);
  const farm = await changeScene(() => { grainField({ ...SKY.noon, place: 'wheat' }, { start: 0, wheat: [[-6, 6], [16, 28]] }); return { wife: cast('瑪挪亞的妻', 10, { face: 'sit', speed: 4 }), guest: angel(12.6, { z: -1.4, hidden: true }), husband: cast('瑪挪亞', -9, { speed: 4 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(9, 10, { '應允': 'light', '正坐在田間': 'wind', '又到她那裡': () => { farm.guest.come(1.6); farm.guest.face('side', true); farm.wife.face('side'); }, '急忙跑去': () => { bg(walkTo(farm.wife, -9, 0.2, true)); play('step'); }, '又向我顯現': 'chime' }, { endHold: 0.6 });
  bg(walkTo(farm.wife, 8.2, -1.4)); bg(walkTo(farm.husband, 9.6, -1)); await tell(11, 14, { '來到那人面前': 'step', '是我': () => { bg(farm.guest.light.to(1.6, 1)); play('light'); }, '你的話應驗': () => farm.husband.face('bow'), '當怎樣待': () => farm.husband.face('side'), '她都當謹慎': 'chime', '葡萄樹所結': () => { const signs = pictureRow(['cluster', 'wineskin'], 10.4, pictureHeight(), { size: 1.9 }); signs.show(); later(3.6, () => signs.hide()); }, '她都當遵守': () => { farm.wife.face('pray'); play('harp'); } }, { endHold: 2 }); await close();
}

async function upInTheFlame() {
  field({ ...SKY.gold, place: 'shephelah' }, { x0: -36, w: 126, hill: 1.1, n: 700, fl: 0.2, cr: 0.02, sun: [0.13, 0.16] }); setMood('sky'); plant([[-8, -5.4, 'olive'], [23, -5.6, 'fig']]); const rock = new Actor('slab', 11.6, -1.9, { scale: 1.1 }), guest = angel(14, { z: -1.5, face: 'side', flip: true }), husband = cast('瑪挪亞', 9, { z: -1.2 }), wife = cast('瑪挪亞的妻', 7.8, { z: -1.5 }), kid = new Beast('goat', 1.6, 1.2, { sp: 2.4 }); await setOut(-3); await toMarker(1.2, LANE, '牽著山羊羔'); const goat = lead([kid]); await toMarker(6.4, LANE, '帶到磐石那裡'); goat.leave(8, 0.2); look(11, [6.1, 10, 8.2], { turn: 'side' });
  await tell(15, 18, { '款留你': () => { husband.face('bow'); play('chime'); }, '山羊羔。': 'sheep', '獻與耶和華': () => { bg(guest.light.to(1.3, 1.2)); play('light'); }, '不知道他是': 'breath', '你的名告訴': () => husband.face('side'), '我名是奇妙的': () => { bg(guest.light.to(2, 1)); play('star'); petals(30, 12, 10, ['#fff0c0', '#ffffff']); } }, { endHold: 1.2 }); bg(vanish({ a: kid.a, p: kid.p }, 0.8)); const flame = fire(11.6, -1.7, rock.p.y + 1.5, 1.9, 0), rising = { up: 0 };
  onUpdate(() => { if (rising.up) guest.p.y = 0.75 + rising.up; }); glow(11.6, 5, 0.6, () => flame.k, { c: '#ffb060', dist: 22, k: 44 }); await tell(19, 20, { '在磐石上獻': () => { [husband, wife].forEach(person => person.face('pray')); bg(tween(1.2, t => { flame.k = 0.7 * t; })); play('fire'); }, '行奇妙的事': () => { bg(walkTo(guest, 11.9, -1.75, true)); play('rise'); }, '往上升': () => { bg(tween(1.6, t => { flame.k = 0.7 + 1.3 * t; })); bg(tweenEnv({ ...SKY.dusk, stars: 0 }, 3)); play('fire'); }, '也升上去了': () => { guest.face('down'); bg(guest.light.to(1.9, 1.2)); play('light'); play('rise'); bg(tween(4.4, t => { rising.up = 0.01 + 13 * t * t; }).then(() => { guest.a.remove(); bg(guest.light.to(0, 2.4)); })); }, '俯伏於地': () => { [husband, wife].forEach(person => person.face('bow')); play('harp'); } }, { endHold: 2.4 }); bg(tween(2, t => { flame.k = 2 * (1 - t); })); bg(tweenEnv({ ...SKY.gold }, 4));
  await tell(21, 23, { '不再向': 'wind', '才知道': () => { husband.named(2.4); play('chime'); }, '必要死': () => { husband.face('bow'); tremble([husband], 0.12); play('low'); }, '他的妻卻': () => { wife.named(2.6); wife.face('side'); play('harp'); }, '收納燔祭': 'chime', '這些話告訴': () => { husband.face('up'); wife.face('up'); petals(24, 10, 12); } }, { endHold: 2.2 }); await close();
}

async function theBoyGrows() {
  village({ ...SKY.dawn, place: 'shephelah' }, { start: 0, houses: 6, well: null, mood: 'rest' }); const wife = cast('瑪挪亞的妻', 10, { face: 'down' }), husband = cast('瑪挪亞', 11.2, { flip: true }), baby = holding(wife, 'baby', { dx: 0.3, dy: 0.7, scale: 0.6 }), light = heaven(10.6, { rest: 0.3 }); await arrive(10, '走到剛生下孩子的家');
  await tell(24, 24, { '生了一個兒子': () => { sparkle(wife, '#fff0c0', 20, 1.4); play('chime'); }, '起名叫參孫': 'harp', '孩子長大': () => { baby.drop(); const small = cast('少年參孫', 8.4, { scale: 0.62, hidden: true, label: '參孫' }); small.appear(1); later(2.2, () => { small.leave(0.7); const grown = cast('少年參孫', 8.6, { scale: 0.92, hidden: true, label: '參孫' }); grown.appear(1); grown.named(3); }); play('rise'); }, '賜福與他': () => { light.pulse(1.6); petals(30, 10, 12); } }, { endHold: 1.8 }); await close(1);
  const camp = await changeScene(() => { field({ ...SKY.morning, place: 'shephelah' }, { x0: -36, w: 126, hill: 1.3, n: 680, fl: 0.18, cr: 0.01, sun: [0.13, 0.2] }); setMood('sky'); tentsBehind(9, { count: 5, z: -7, spread: 4.8 }); return { samson: cast('參孫', 10.6, { scale: 1.12, face: 'down' }), light: heaven(10.6, { rest: 0.2 }) }; }, { dark: 0.1 }); standBy(10); await tell(25, 25, { '瑪哈尼': 'step', '靈才感動': () => { camp.samson.named(3); camp.light.pulse(1.8); sparkle(camp.samson, '#fff0c0', 50, 2); wind(40); camp.samson.face('up'); play('rise'); play('drum'); } }, { endHold: 2.8 }); await close();
}

export const SCENES = [aChildIsPromised, sendHimAgain, upInTheFlame, theBoyGrows];
