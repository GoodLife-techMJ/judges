// 士師記第十九章：五幕。伯利恆 → 日頭落了 → 老年人 → 黑夜 → 四境
import { Actor, Beast, bg, field, glow, later, look, P2, play, setMood, tally, title, toMarker, tween, tweenEnv, vanish } from './kit.js';
import { sky } from './stagecraft.js';
import { faceEveryone, israelites, walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, LANE, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { cast, holding } from './actors.js';
import { mounted, torchFor, troopSize } from './battle.js';
import { farTown, home, village } from './town.js';
import { mapOfCanaan } from './landmap.js';
// 這一章記載殘暴的事。經文照原樣呈現，畫面只有路、關上的門、熄掉的燈和天亮，沒有互動，也沒有殺傷的聲音

async function inBethlehem() {
  village({ ...SKY.morning, place: 'ephrath' }, { start: 0, houses: 7, well: null }); setMood('rest'); const levite = cast('利未人', 2, { speed: 1.8 }), servant = cast('僕人', 0.6, { speed: 1.8 }), donkeys = [-1.4, -3].map((x, index) => new Beast('donkey', x, -0.4 - index * 0.5, { sp: 1.8 })), woman = cast('婦人', 11, { flip: true }), father = cast('岳父', 12.6, { flip: true, z: -1.4 }); await arrive(10, '走到伯利恆的一戶人家');
  await tell(1, 3, { '沒有王的時候': 'low', '一個利未人': () => levite.named(2.6), '離開丈夫': () => { woman.face('glum'); play('breath'); }, '四個月': () => bg(tally('住了', 0, 4, '個月', 2)), '去見她': () => { bg(walkTo(levite, 9)); bg(walkTo(servant, 7.6)); donkeys.forEach((mount, index) => bg(mount.go(5.6 - index * 1.6, mount.p.z))); play('step'); }, '勸她回來': () => woman.face('side', true), '歡歡喜喜': () => { father.named(2.6); bg(walkTo(father, 10.6, -1.3, true)); play('flute'); } }, { endHold: 0.8 }); await close(1);
  const table = await changeScene(() => { home({ hemiI: 0.98 }, { centre: 10.6, family: false, mood: 'rest', door: 21, lamps: [3, 16] }); return { father: cast('岳父', 10.6, { z: -2, face: 'down' }), levite: cast('利未人', 8.4, { face: 'sit' }), woman: cast('婦人', 13, { face: 'sit', z: -1.5 }) }; }, { dark: 0.1 }); standBy(10.4); const days = (count, sky) => () => { bg(tally('第', count - 1, count, '天', 1)); play('bird'); bg(tweenEnv({ hemiI: sky }, 1)); };
  await tell(4, 9, { '住了三天': () => { bg(tally('留下', 0, 3, '天', 2)); play('flute'); }, '到第四天': days(4, 1), '加添心力，然後': 'chime', '暢快你的心。」': 'flute', '他又住了': () => { table.levite.face('sit'); }, '到第五天': days(5, 1), '日頭偏西再走': 'low', '起來要走，他岳父，': () => { table.levite.face('side'); table.woman.face('down'); play('step'); }, '日頭偏西了': () => { bg(tweenEnv({ hemiI: 0.76, keyI: 0.6 }, 4)); play('low'); }, '回家去': 'wind' }, { endHold: 1.4 }); await close();
}

async function theSunWentDown() {
  field({ ...SKY.dusk, place: 'salem' }, { x0: -40, w: 160, hill: 1.2, n: 380, fl: 0.03, cr: 0, path: 0.8, sun: [0.12, 0.08] }); setMood('grief'); farTown(24, -10, { scale: 0.7, wings: 1, houses: 5, seed: 8 }); const levite = cast('利未人', 4, { speed: 2.4 }), servant = cast('僕人', 1, { speed: 2.4 }), donkey = mounted('concubine', 'linen', 2.6, -0.8, { sp: 2.4 }), second = new Beast('donkey', -0.6, -0.8, { sp: 2.4 }); await setOut(-3); const party = [levite, servant, donkey, second], walkOn = distance => party.forEach(walker => bg(walker.go(walker.p.x + distance, walker.p.z)));
  walkOn(9); await walkAndListen([[5, '和他們走同一條路', 10, 11, { '起身走了': 'step', '耶路撒冷': 'wind', '日頭快要落': () => { bg(tweenEnv({ ...SKY.ember }, 4)); play('low'); } }], [13, '繼續往前走', 12, 13, { '不可進': () => { walkOn(10); play('step'); }, '或住在拉瑪': 'wind' }]]); await close(1);
  const street = await changeScene(() => { const homes = village({ ...SKY.night, place: 'salem' }, { start: 0, houses: 8, well: null, mood: 'night' }); homes.light(0.1); return { homes, people: [cast('利未人', 9.4, { face: 'sit' }), cast('婦人', 10.8, { face: 'sit' }), cast('僕人', 12.2, { face: 'sit' })], mounts: [14, 15.8].map(x => new Beast('donkey', x, -1.4, { flip: true })) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(14, 15, { '已經落了': 'low', '城裡的街上': 'wind', '無人接他們': () => { street.homes.forEach((house, index) => later(index * 0.5, () => { house.u.uFrame.value = 0; play('creak'); })); street.people.forEach(person => person.face('glum')); } }, { endHold: 2.6 }); await close();
}

async function theOldMan() {
  const homes = village({ ...SKY.night, place: 'salem' }, { start: 0, houses: 8, well: null, mood: 'night' }); homes.dark(); const guests = [cast('利未人', 10, { face: 'sit' }), cast('婦人', 11.4, { face: 'sit' }), cast('僕人', 12.8, { face: 'sit' })], old = cast('老年人', 0, { speed: 1.4 }); holding(old, 'staff', { dx: 0.5, dy: 0.05, scale: 0.7 }); torchFor(old, { dx: -0.4 }); await setOut(-2.4); old.lead(7.8, -0.8, 5); await toMarker(5.6, LANE, '和做工回來的老年人一起走'); look(10, [6.1, 10, 8.2], { turn: 'side' }); old.stay(); bg(walkTo(old, 7.8, -0.8));
  await tell(16, 19, { '有一個老年人': () => old.named(3), '便雅憫人': 'low', '從哪裡來': () => { guests[0].face('side', true); play('chime'); }, '無人接我': () => { guests[0].face('glum'); play('breath'); }, '不缺少甚麼': 'wind' }, { endHold: 0.8 }); await tell(20, 21, { '願你平安': () => { play('harp'); guests.forEach(person => person.face('side', true)); }, '不可在街上': () => { old.face('up'); play('low'); }, '領他們到家裡': () => { [old, ...guests].forEach((person, index) => later(index * 0.4, () => bg(walkTo(person, 11.4, -4).then(() => vanish(person, 0.5))))); play('step'); }, '洗腳吃喝': () => { homes[3].u.uFrame.value = 1; play('chime'); } }, { endHold: 2 }); await close();
}

async function theLongNight() {
  field({ ...SKY.deepnight, place: 'salem' }, { x0: -34, w: 116, hill: 1.1, n: 180, fl: 0, cr: 0 }); setMood('grief'); const door = new Actor('threshold:shut', 11, -3.6, { scale: 1.24 }), lamp = { k: 1 }; glow(11, 3, -1.4, () => lamp.k, { c: '#ffb868', dist: 12, k: 16 }); await arrive(10.4, '走到關上的門前');
  await tell(22, 22, { '歡暢': 'chime', '圍住房子': () => { play('thud'); later(0.5, () => play('thud')); later(1, () => play('thud')); }, '把那進你家的': () => { bg(tween(2, t => { lamp.k = 1 - 0.5 * t; })); play('low'); } }, { endHold: 1 });
  await tell(23, 25, { '這樣作惡': 'low', '24:我有個女兒': () => { bg(tween(3, t => { lamp.k = 0.5 * (1 - t); })); door.setArt('threshold:dark'); }, '25:那些人': () => { bg(tweenEnv({ hemiI: 0.3, keyI: 0.24, stars: 0.4 }, 3)); play('wind'); }, '終夜': () => { bg(tweenEnv({ hemiI: 0.12, keyI: 0.08, stars: 0.12 }, 3)); }, '天色快亮': 'wind' }, { endHold: 2.4 });
  // 天亮了。門前沒有人回答
  await tell(26, 28, { '天快亮的時候': () => { bg(tweenEnv({ ...SKY.dawn, stars: 0.3, hemiI: 0.7, keyI: 0.6 }, 8)); play('wind'); }, '27:早晨': () => { bg(tweenEnv({ ...SKY.dawn, stars: 0, sat: 0.7 }, 5)); door.setArt('threshold:open'); play('creak'); }, '門檻上': () => { door.setArt('threshold:shut'); play('low'); }, '婦人卻不回答': () => { play('breath'); }, '馱在驢上': () => { const donkey = new Beast('donkey', 4, -1, { sp: 1.2 }), man = cast('利未人', 5.8, { z: -0.8, speed: 1.2 }); bg(donkey.go(30, -1)); bg(walkTo(man, 32, -0.8)); play('step'); }, '回本處去': 'wind' }, { endHold: 3.4 }); await close(1.8);
}

async function toEveryBorder() {
  const map = mapOfCanaan([[35.2, 32.05], [35.2, 32.06]], { travellers: 0, sky: { ...SKY.dusk, sat: 0.72 }, reach: P2() ? 9 : 14, mood: 'grief' }); await title(5); map.following = false; bg(map.lookAt(35.3, 32.1, 0.2)); const tribes = [[35.65, 33.2], [35.4, 32.9], [35.15, 32.8], [35.3, 32.6], [35.25, 32.4], [35.9, 32.5], [35.75, 32.1], [35.8, 31.7], [35.2, 32.05], [35.2, 31.8], [35.05, 31.5], [34.85, 31.25]];
  await tell(29, 29, { '到了家裡': 'low', '以色列的四境': () => { tribes.forEach((spot, index) => later(index * 0.3, () => { map.shine([spot], '#e8b8a0'); if (index % 3 === 0) play('low'); })); } }, { endHold: 1.4 }); await close(1.2);
  const crowd = await changeScene(() => { field({ ...SKY.ash, place: 'judea' }, { x0: -34, w: 116, hill: 1.2, n: 260, fl: 0, cr: 0, sun: null }); setMood('grief'); return israelites(troopSize(8, 14), P2() ? 6 : 4, { spacing: P2() ? 1.05 : 1, z: -1 }); }, { dark: 0.2 }); standBy(10.4); faceEveryone(crowd, 'down');
  await tell(30, 30, { '出埃及地': 'low', '沒有行過': () => { faceEveryone(crowd, 'glum'); play('wind'); }, '現在應當思想': () => { crowd.slice(0, 4).forEach(person => weep(person, 6)); play('breath'); }, '怎樣辦理': () => { faceEveryone(crowd, 'bow'); play('low'); } }, { endHold: 3.4 }); await close(1.8);
}

export const SCENES = [inBethlehem, theSunWentDown, theOldMan, theLongNight, toEveryBorder];
