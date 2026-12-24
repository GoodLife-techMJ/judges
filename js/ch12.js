// 士師記第十二章：三幕。以法蓮人 → 渡口 → 三位士師
import { Actor, bg, field, later, P2, people, petals, plant, play, river, setMood, tally, tweenEnv, vanish, word } from './kit.js';
import { faceEveryone, israelites, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast } from './actors.js';
import { advance, army, clash, mounted, torchFor, troopSize } from './battle.js';
import { farTown, village } from './town.js';
import { grainField, reapers } from './land.js';

async function angryAgain() {
  village({ ...SKY.dust, place: 'gilead' }, { start: 0, houses: 7, well: null, mood: 'dust' }); const jephthah = cast('耶弗他', 11.4, { flip: true }), men = army('ephraim', troopSize(5, 9), P2() ? 5.2 : 3, {}), torches = men.filter((_, index) => index % 2).map(person => torchFor(person, { dx: -0.4 })); await arrive(10, '走到拿著火把的人群那裡');
  await tell(1, 4, { '到了北方': 'step', '沒有招我們': () => { tremble(men, 0.12); play('low'); }, '火燒你': () => { advance(men, 0.8); play('fire'); }, '耶弗他對他們說': () => jephthah.named(3), '你們竟沒有來': 'low', '拚命前去': () => { jephthah.face('down'); play('drum'); }, '攻打我呢': () => jephthah.face('side', true), '招聚基列人': () => { const ours = army('israel', troopSize(4, 7), 20, { faceLeft: true }); advance(ours, -7); play('horn'); }, '爭戰。': () => { bg(tweenEnv({ ...SKY.ash }, 3)); clash(9); }, '逃亡的人': () => { play('low'); torches.forEach(torch => torch.drop?.()); } }, { endHold: 1.6 }); await close();
}

async function sayShibboleth() {
  river({ ...SKY.mist, place: 'jordanbank' }, {}); setMood('grief'); const guards = army('israel', troopSize(3, 5), 11.4, { faceLeft: true, z: -1.8, rows: 1, spacing: 1.2 }), asker = people([['gad', 10, -0.9, 'moss']])[0], runner = people([['ephraim', 1, -0.9, 'sky']], { sp: 2.4 })[0]; asker.face('side', true); await arrive(10, '走到約旦河的渡口');
  await tell(5, 5, { '不容以法蓮人': () => { guards.forEach(person => person.face('down')); play('clang'); }, '容我過去': () => { bg(walkTo(runner, 8.4, -0.9)); play('step'); }, '以法蓮人不是': () => { asker.face('side', true); play('low'); }, '他若說': () => { runner.face('glum'); play('heart'); } }, { endHold: 0.6 }); const high = P2() ? 6.2 : 5.2, size = P2() ? 0.15 : 0.18; let first, second;
  await tell(6, 6, { '示播列': () => { first = word('示播列', 10, high + 0.9, -4, { size }); first.form(1); play('chime'); }, '西播列': () => { first?.fade(0.8); second = word('西播列', 10, high + 0.9, -4, { size, color: '#ff9a78' }); second.form(0.8); play('thud'); tremble([runner], 0.12); }, '將他拿住': () => { second?.fade(1.4); bg(tweenEnv({ ...SKY.ash, hemiI: 0.6 }, 2)); play('low'); }, '殺在': () => { bg(vanish(runner, 2)); faceEveryone([asker, ...guards], 'up'); play('wind'); }, '四萬二千': () => { bg(tally('倒下的', 0, 42000, '人', 4)); play('low'); } }, { endHold: 2.2 }); await close(1.2);
  const grave = await changeScene(() => { field({ ...SKY.dusk, place: 'gilead' }, { x0: -34, w: 116, hill: 1.1, n: 420, fl: 0.04, cr: 0, sun: [0.12, 0.06] }); setMood('grief'); farTown(16, -9, { scale: 0.6, wings: 1, houses: 4, seed: 7 }); new Actor('cairn', 11, -2.4, { scale: 0.9 }); const folk = israelites(troopSize(5, 9), 6.6, { spacing: 1.1, z: -0.8 }); faceEveryone(folk, 'glum'); return { folk }; }, { dark: 0.1 }); standBy(10); await tell(7, 7, { '六年': () => bg(tally('耶弗他作士師', 0, 6, '年', 2)), '死了': () => { faceEveryone(grave.folk, 'bow'); play('breath'); }, '一座城裡': 'harp' }, { endHold: 2 }); await close();
}

async function threeJudges() {
  village({ ...SKY.morning, place: 'ephrath' }, { start: 0, houses: 8, well: null }); setMood('light'); const garbs = ['sky', 'rose', 'sun', 'moss', 'clay', 'lilac', 'teal', 'ochre'], ibzan = cast('以比讚', 10.6, { face: 'down', z: -2 }), out = people(Array.from({ length: P2() ? 6 : 10 }, (_, index) => [index % 2 ? 'wife' : 'girl', 8 - index * 0.9, -1 - (index % 2) * 0.5, garbs[index % 8]]), { sp: 1.8 }), brides = people(Array.from({ length: P2() ? 6 : 10 }, (_, index) => ['wife', -9 - index * 1.1, 0.2 - (index % 2) * 0.4, garbs[(index + 3) % 8]]), { sp: 2.2 }); await arrive(10, '走進伯利恆');
  await tell(8, 10, { '以比讚作': () => { ibzan.named(3); play('chime'); }, '三十個女兒；': () => { bg(tally('兒子和女兒', 0, 60, '人', 2.4)); }, '都嫁出去': () => { out.forEach((person, index) => { person.rest = ['side', false]; later(index * 0.1, () => bg(person.go(person.p.x + 26, person.p.z))); }); petals(40, 10, 12); play('flute'); }, '三十個媳婦': () => { brides.forEach((person, index) => bg(walkTo(person, 5.8 + index * (P2() ? 1.3 : 1), person.p.z))); petals(40, 10, 12); play('harp'); }, '七年': () => bg(tally('以比讚作士師', 0, 7, '年', 2)), '葬在伯利恆': () => { bg(tweenEnv({ ...SKY.dusk }, 3)); play('breath'); } }, { endHold: 1.2 }); await close(1);
  const north = await changeScene(() => { grainField({ ...SKY.harvest, place: 'fields' }, { start: 0, wheat: [[-4, 26]] }); return { elon: cast('以倫', 10.6, { face: 'down', z: -1 }), reapers: reapers([[6.6, -1.2], [14.6, -1.2], [8.6, -0.9]]) }; }, { dark: 0.1 }); standBy(10);
  await tell(11, 12, { '以倫，': () => { north.elon.named(3); play('chime'); }, '十年': () => bg(tally('以倫作士師', 0, 10, '年', 2)), '葬在西布倫': () => { bg(tweenEnv({ ...SKY.dusk }, 3)); play('breath'); } }, { endHold: 1.2 }); await close(1);
  const hills = await changeScene(() => { field({ ...SKY.gold, place: 'ephraimhills' }, { x0: -46, w: 170, hill: 1.3, n: 680, fl: 0.2, cr: 0.02, sun: [0.13, 0.18] }); setMood('light'); plant([[5, -5.4, 'olive'], [19, -5.6, 'fig']]); return { abdon: cast('押頓', 10.6, { face: 'down', z: -2.6 }), riders: Array.from({ length: P2() ? 14 : 20 }, (_, index) => mounted(index % 7 > 3 ? 'boy' : ['man', 'youth', 'father', 'youth'][index % 4], garbs[(index * 3) % 8], -3 - index * 2, -1.2 - (index % 3) * 0.8, { sp: 2.6, s: index % 7 > 3 ? 0.78 : 0.9 })) }; }, { dark: 0.1 }); standBy(10);
  await tell(13, 15, { '押頓作': () => { hills.abdon.named(3); play('chime'); }, '四十個兒子': 'step', '七十匹驢駒': () => { hills.riders.forEach(mount => bg(mount.go(mount.p.x + 64, mount.p.z))); bg(tally('驢駒', 0, 70, '匹', 3)); play('step'); play('flute'); }, '八年': () => petals(20, 10, 14), '死了': () => { bg(tweenEnv({ ...SKY.dusk }, 4)); play('breath'); }, '亞瑪力人的山地': 'harp' }, { endHold: 2.4 }); await close();
}

export const SCENES = [angryAgain, sayShibboleth, threeJudges];
