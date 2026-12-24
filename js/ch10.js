// 士師記第十章：四幕。三十匹驢駒 → 甚覺窘迫 → 哀求 → 米斯巴
import { Actor, bg, dustUp, field, later, look, P2, people, petals, plant, play, setMood, tally, tween, tweenEnv, veil } from './kit.js';
import { faceEveryone, israelites, tremble, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { pictureHeight, pictureRow } from './visions.js';
import { cast, heaven } from './actors.js';
import { advance, army, farLights, lightAt, mounted, quake, smokeColumn, troopSize } from './battle.js';
import { assembly, tentsBehind } from './gathering.js';
import { farTown, village } from './town.js';
import { reachEach } from './deeds.js';

async function thirtyDonkeys() {
  field({ ...SKY.mist, place: 'ephraimhills' }, { x0: -36, w: 126, hill: 1.4, n: 520, fl: 0.12, cr: 0.02, sun: null }); setMood('rest'); plant([[6, -5.2, 'olive'], [19, -5.6, 'fig']]); const tola = cast('陀拉', 11, { face: 'sit', z: -1.4 }), crowd = assembly(troopSize(6, 10), 11, { inner: 2 });
  await arrive(10, '走進以法蓮山地的沙密'); await tell(1, 2, { '陀拉興起': () => { tola.named(3); bg(tweenEnv({ ...SKY.morning }, 4)); play('harp'); }, '拯救以色列人': () => crowd.respond('up', 3), '二十三年': () => { bg(tally('陀拉作士師', 0, 23, '年', 3)); play('chime'); }, '葬在沙密': () => { bg(tweenEnv({ ...SKY.dusk }, 3)); faceEveryone(crowd, 'glum'); play('breath'); } }, { endHold: 1.4 }); await close(1);
  // 睚珥：三十個兒子騎著三十匹驢駒
  const ride = await changeScene(() => { field({ ...SKY.gold, place: 'gilead' }, { x0: -46, w: 170, hill: 0.9, n: 720, fl: 0.24, cr: 0.03, sun: [0.13, 0.2] }); setMood('light'); farTown(20, -10, { scale: 0.52, wings: 1, houses: 5, seed: 11 }); const garbs = ['sky', 'rose', 'sun', 'moss', 'clay', 'lilac', 'teal', 'ochre'], riders = Array.from({ length: P2() ? 12 : 18 }, (_, index) => mounted(['youth', 'man', 'youth', 'father'][index % 4], garbs[index % 8], -3 - index * 2, -1.1 - (index % 3) * 0.9, { sp: 2.4, s: 0.9 })); return { riders, jair: cast('睚珥', 11, { face: 'down', z: -2.4 }) }; }, { dark: 0.1 }); standBy(10);
  await tell(3, 5, { '睚珥興起': () => { ride.jair.named(3); play('chime'); }, '二十二年': () => bg(tally('睚珥作士師', 0, 22, '年', 2.4)), '三十匹驢駒': () => { ride.riders.forEach(mount => bg(mount.go(mount.p.x + 60, mount.p.z))); play('step'); play('flute'); bg(tally('兒子和驢駒', 0, 30, '', 3)); }, '三十座城邑': () => { play('harp'); petals(20, 10, 14); }, '葬在加們': () => { bg(tweenEnv({ ...SKY.dusk }, 3)); play('breath'); } }, { endHold: 2 }); await close();
}

async function hardPressed() {
  field({ ...SKY.dusk, place: 'gilead' }, { x0: -36, w: 126, hill: 1, n: 420, fl: 0.04, cr: 0 }); setMood('grief'); const idols = [['baal', 7.4, 0.7], ['asherah', 9.6, 0.86], ['carvedimage:silver', 11.6, 1], ['baal', 13.4, 0.8], ['dagon', 15.2, 0.5]].map(([art, x, scale]) => new Actor(art, x, -3, { scale, birth: 0.001 })), folk = israelites(troopSize(6, 10), 6.4, { spacing: 1.1, z: -0.9 }); faceEveryone(folk, 'up'); await arrive(10, '走到低頭的人群後面');
  await tell(6, 7, { '諸巴力': () => { idols.forEach((idol, index) => later(index * 0.9, () => { bg(idol.birth(0.8)); play('low'); })); play('drum'); }, '亞蘭的神': () => faceEveryone(folk, 'bow'), '離棄耶和華，不': () => { play('wind'); bg(tweenEnv({ ...SKY.storm }, 3)); }, '怒氣': () => { play('thunder'); quake(0.18, 1.6); }, '手中': () => { faceEveryone(folk, 'glum'); tremble(folk); } }, { endHold: 1.4 }); await close(1);
  const raid = await changeScene(() => { village({ ...SKY.ash, place: 'gilead' }, { start: 0, houses: 7, well: null, mood: 'grief' }); return { folk: israelites(troopSize(5, 8), 5.6, { spacing: 1, z: -1.4 }), foes: army('ammon', troopSize(5, 8), 13, { faceLeft: true }), smoke: smokeColumn(16, -9, { strength: 0.3 }) }; }, { dark: 0.1 }); faceEveryone(raid.folk, 'glum'); standBy(10);
  await tell(8, 9, { '擾害欺壓': () => { advance(raid.foes, -2.4); tremble(raid.folk, 0.12); play('clang'); }, '十八年': () => { bg(tally('欺壓', 0, 18, '年', 3)); bg(raid.smoke.to(0.9, 3)); }, '又渡過約旦河': () => { play('bigsplash'); play('rumble'); }, '甚覺窘迫': () => { faceEveryone(raid.folk, 'bow'); raid.folk.slice(0, 3).forEach(person => weep(person, 4)); play('low'); } }, { endHold: 2 }); await close();
}

async function putAwayTheIdols() {
  field({ ...SKY.night, place: 'gilead' }, { x0: -36, w: 126, hill: 1.1, n: 420, fl: 0.05, cr: 0 }); setMood('grief'); const crowd = assembly(troopSize(8, 14), 10.6, { standing: true, inner: 1.4, rows: 3 }), light = heaven(10.6, { rest: 0.16 }); await arrive(10.4, '走進哀求的人群'); crowd.respond('pray', 40);
  await tell(10, 14, { '得罪了你': () => { crowd.slice(0, 4).forEach(person => weep(person, 5)); play('breath'); }, '諸巴力。': 'low', '我豈沒有': () => { light.pulse(1.6); play('light'); }, '脫離埃及人': () => { const past = pictureRow(['pyramid', 'swordblade', 'shield'], 10.6, pictureHeight(), { size: 1.9 }); past.show(); later(5, () => past.hide()); }, '12:拯救你們': 'harp', '離棄我': () => { faceEveryone(crowd, 'bow'); play('low'); }, '不再救你們': () => { bg(light.to(0, 1)); play('thunder'); }, '讓他救你們': 'wind' }, { endHold: 1 });
  const idols = [[6.6, 2.7, 'baal', 0.66], [9.4, 1, 'asherah', 0.6], [12, 2.6, 'carvedimage:wood', 0.8], [14.4, 1, 'baal', 0.6]].map(([x, z, art, scale]) => new Actor(art, x, z, { scale })); await tell(15, 15, { '我們犯罪了': () => { faceEveryone(crowd, 'bow'); play('breath'); }, '今日拯救': () => { faceEveryone(crowd, 'pray'); play('harp'); } }, { endHold: 0.4 }); let gone = 0;
  await reachEach(idols, '把外邦神像搬走', idol => { gone++; play('thud'); dustUp(idol.p.x, 2, 24); bg(tween(0.9, t => { idol.mesh.rotation.z = -1.4 * t * t; }).then(() => veil(idol, 0.001, 0.8))); if (gone === 4) play('rise'); }, 1.4); look(10.4, [6.1, 10, 8.2], { turn: 'up' }); bg(tweenEnv({ ...SKY.dawn, stars: 0 }, 6));
  await tell(16, 16, { '事奉耶和華': () => { faceEveryone(crowd, 'pray'); light.pulse(1.4); }, '心中擔憂': () => { light.pulse(2.2); petals(24, 10.6, 12, ['#fff0c8', '#ffe2a0']); const heartSign = pictureRow(['heart'], 10.6, pictureHeight(), { size: 2 }); heartSign.show(); play('heart'); play('harp'); } }, { endHold: 2.6 }); await close();
}

async function whoWillGoFirst() {
  field({ ...SKY.dust, place: 'gilead' }, { x0: -36, w: 130, hill: 1, n: 420, fl: 0.03, cr: 0.01, sun: null }); setMood('dust'); tentsBehind(7, { count: 4, z: -7, spread: 4.6 }); const folk = israelites(troopSize(5, 9), 5.2, { spacing: 1, z: -1.4, adultsOnly: true }), chiefs = people([['elder', 10.6, -0.9, 'wool'], ['gad', 11.8, -1.2, 'moss'], ['father', 13, -0.9, 'ochre'], ['elder', 14.2, -1.2, 'ash']]), foes = farLights(60); for (let i = 0; i < 24; i++) lightAt(foes, 14 + i * 0.8, -12 - (i * 5) % 8, { colour: '#ff9040', size: 1.1, delay: i * 0.05 });
  await arrive(10.4, '走到米斯巴的營'); await tell(17, 18, { '安營在基列': () => { play('rumble'); play('drum'); }, '安營在米斯巴': 'step', '彼此商議': () => { chiefs.forEach((person, index) => person.face('side', index % 2 === 1)); }, '誰能先去': () => { chiefs.forEach((person, index) => later(index * 0.4, () => person.face('down'))); play('low'); }, '領袖': () => { faceEveryone([...chiefs, ...folk], 'glum'); play('wind'); } }, { endHold: 2.4 }); await close();
}

export const SCENES = [thirtyDonkeys, hardPressed, putAwayTheIdols, whoWillGoFirst];
