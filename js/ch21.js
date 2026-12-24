// 士師記第二十一章：四幕。缺了一支派 → 雅比 → 示羅 → 沒有王
import { Actor, bg, enter, fade, field, figure, fly, G, later, look, onUpdate, P2, people, petals, plant, play, S, setMood, toMarker, tweenEnv, until, wait, work } from './kit.js';
import { faceEveryone, israelites, walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, LANE, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { heaven, holding } from './actors.js';
import { army, farLights, smokeColumn, troopSize } from './battle.js';
import { assembly, stoneAltar } from './gathering.js';
import { bonfire, farTown } from './town.js';
import { vineyard } from './land.js';
import { reachEach, stones } from './deeds.js';

async function oneTribeMissing() {
  field({ ...SKY.dusk, place: 'bethel' }, { x0: -36, w: 130, hill: 1.4, n: 420, fl: 0.03, cr: 0 }); setMood('grief'); const crowd = assembly(troopSize(9, 16), 11, { inner: 1.4, rows: 3, adultsOnly: true }), light = heaven(11, { rest: 0.16 }); faceEveryone(crowd, 'bow'); const lamps = farLights(20); await arrive(10.4, '走到坐在地上痛哭的人當中');
  await tell(1, 3, { '曾起誓': 'low', '放聲痛哭': () => { crowd.slice(0, 7).forEach(person => weep(person, 8)); play('breath'); }, '為何以色列中': () => { for (let i = 0; i < 12; i++) if (i !== 7) lamps.add(11 + (i - 5.5) * (P2() ? 0.86 : 1.3), 5.6, -4, '#ffd890', G.time + i * 0.12, 0.42); play('star'); }, '缺了一支派': () => { lamps.add(11 + 1.5 * (P2() ? 0.86 : 1.3), 5.6, -4, '#4c4458', G.time, 0.3); play('low'); light.pulse(0.9); } }, { endHold: 1.8 }); await close(1);
  await changeScene(() => { field({ ...SKY.dawn, place: 'bethel' }, { x0: -36, w: 130, hill: 1.4, n: 480, fl: 0.06, cr: 0, sun: [0.13, 0.09] }); setMood('sky'); }, { dark: 0.1 }); enter(3, LANE, -4, 24); const altar = stoneAltar(11, -2.4, { built: false }), rocks = stones([[7, 2.7], [9.4, 1], [12.2, 2.6], [14.4, 1.1]]), folk = israelites(troopSize(5, 9), P2() ? 6.4 : 4.6, { spacing: P2() ? 1.7 : 1.5, z: -3.6, adultsOnly: true }); let laid = 0; folk.forEach(person => person.face('down'));
  bg(tell(4, 4, { '清早': 'bird', '獻燔祭': 'harp' }, { endHold: 0.6 })); await reachEach(rocks, '清早起來，一起築壇', stone => { laid++; bg(fly(stone, () => [11, 1.4, -2.3], 0.8, 1.6).then(() => { stone.remove(); play('clang'); if (laid === 4) altar.build(1).then?.(() => altar.burn(1)); })); }, 1.3); look(10.6, [6.1, 10, 8.2], { turn: 'up' }); await wait(1); altar.burn(1); play('fire'); await until(() => !S.showing);
  await tell(5, 7, { '誰沒有同會眾': () => { folk.forEach((person, index) => person.face('side', index % 2 === 0)); play('low'); }, '起過大誓': 'thud', '便雅憫後悔': () => { faceEveryone(folk, 'glum'); play('breath'); }, '絕了一個支派': () => { folk.slice(0, 3).forEach(person => weep(person, 5)); }, '怎樣辦理': 'low' }, { endHold: 1.6 }); await close();
}

async function peaceToRimmon() {
  field({ ...SKY.dust, place: 'bethel' }, { x0: -36, w: 130, hill: 1.3, n: 380, fl: 0.02, cr: 0, sun: null }); setMood('grief'); const crowd = israelites(troopSize(7, 12), P2() ? 6 : 4.4, { spacing: 1, z: -1, adultsOnly: true }); await arrive(10, '走到正在數點人數的會眾那裡');
  await tell(8, 9, { '基列‧雅比沒有': () => { crowd.forEach((person, index) => person.face('side', index % 2 === 0)); play('low'); }, '9:沒有一個': 'thud' }, { endHold: 0.6 }); await close(1);
  // 雅比：只畫遠遠的城和煙
  const jabesh = await changeScene(() => { field({ ...SKY.ember, place: 'gilead' }, { x0: -36, w: 126, hill: 0.9, n: 240, fl: 0, cr: 0, sun: [0.12, 0.05], sat: 0.66 }); setMood('grief'); return { town: farTown(12.4, -9.6, { scale: 0.72, wings: 1, houses: 5, seed: 14 }), plume: smokeColumn(12.4, -10, { strength: 0 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(10, 12, { '一萬二千': 'drum', '擊殺了': () => { bg(tweenEnv({ ...SKY.ash }, 3)); bg(jabesh.plume.to(0.8, 3)); play('wind'); }, '盡行殺戮': 'low', '四百個': () => { const women = people(Array.from({ length: P2() ? 5 : 8 }, (_, index) => [['girl', 'woman', 'dancer'][index % 3], 1 - index * 1, -0.8 - (index % 2) * 0.5, ['teal', 'rose', 'ash', 'lilac'][index % 4]]), { sp: 1.4 }); women.forEach(person => bg(walkTo(person, person.p.x + 12, person.p.z).then(() => person.face('glum')))); play('breath'); }, '示羅營裡': 'step' }, { endHold: 1.6 }); await close(1.2);
  const rock = await changeScene(() => { field({ ...SKY.mist, place: 'rimmon' }, { x0: -36, w: 130, hill: 1.4, n: 260, fl: 0.01, cr: 0, sun: null }); setMood('sky'); new Actor('cave', 14, -4.8, { scale: 0.94, shadow: false }); const men = army('benjamin', troopSize(4, 7), 11, { weapon: null, faceLeft: true, spacing: 1 }); men.forEach(person => person.face('sit')); return { men, envoys: people([['levi', 1, -0.8, 'linen'], ['elder', -0.2, -1.1, 'wool'], ['man', -1.4, -0.8, 'ochre']], { sp: 1.8 }) }; }, { dark: 0.1 }); standBy(10);
  await tell(13, 15, { '打發人到': () => { rock.envoys.forEach((person, index) => bg(walkTo(person, 8.6 - index * 1.1, person.p.z))); play('step'); }, '和睦的話': () => { rock.men.forEach((person, index) => later(index * 0.3, () => person.face('side', true))); bg(tweenEnv({ ...SKY.morning }, 5)); play('harp'); }, '便雅憫人回來': () => { rock.men.forEach((person, index) => bg(walkTo(person, person.p.x - 1.2, person.p.z, true))); play('flute'); }, '還是不夠': 'low', '缺了一個支派': () => { rock.men.forEach(person => person.face('glum')); play('breath'); } }, { endHold: 2 }); await close();
}

async function dancersOfShiloh() {
  field({ ...SKY.dusk, place: 'bethel' }, { x0: -36, w: 130, hill: 1.3, n: 380, fl: 0.02, cr: 0 }); setMood('grief'); const elders = people([['elder', 7.6, -1.2, 'wool'], ['father', 9, -0.9, 'ochre'], ['elder', 10.4, -1.2, 'ash'], ['elder', 11.8, -0.9, 'clay'], ['father', 13.2, -1.2, 'moss']]); bonfire(10.4, 0, 0.7); elders.forEach((person, index) => person.face(index < 2 ? 'side' : index > 2 ? 'side' : 'down', index > 2)); await arrive(10.4, '走到圍著火商議的長老那裡');
  await tell(16, 19, { '怎樣辦理': 'low', '塗抹了': 'breath', '必受咒詛': () => { elders.forEach(person => person.face('glum')); play('thud'); }, '東的示羅': 'chime', '耶和華的節期': () => { elders.forEach(person => person.face('down')); play('low'); } }, { endHold: 0.8 }); await close(1);
  const feast = await changeScene(() => { vineyard({ ...SKY.gold, place: 'vineland' }, { start: 0 }); const dancers = people(Array.from({ length: P2() ? 6 : 9 }, (_, index) => ['dancer', 6.6 + index * (P2() ? 1.4 : 1.25), -0.5 - (index % 2) * 0.7, ['rose', 'sun', 'teal', 'lilac', 'sky', 'clay'][index % 6]])), state = { dancing: true }; dancers.forEach(person => { person.face('down'); person.drum = holding(person, 'timbrel', { dx: 0.44, dy: 1.1, scale: 0.7 }); }); onUpdate(() => { if (state.dancing) dancers.forEach((person, index) => { person.a.mesh.rotation.z = Math.sin(G.time * 4.6 + index) * 0.1; person.a.flip = Math.sin(G.time * 1.2 + index) > 0; }); }); return { dancers, state }; }, { dark: 0.1 }); standBy(10.4); play('flute'); play('drum');
  await tell(20, 22, { '埋伏': () => { play('low'); }, '跳舞，': () => { petals(30, 10, 12); play('drum'); play('flute'); }, '各搶一個': () => { bg(tweenEnv({ ...SKY.dusk }, 4)); play('low'); }, '若來與我們爭競': 'breath', '算有罪': 'low' }, { endHold: 1 });
  // 搶去的事不畫：鼓聲停了，地上只剩下鼓
  await tell(23, 23, { '便雅憫人照樣而行': () => { feast.state.dancing = false; bg(fade(1, 1).then(() => { feast.dancers.forEach(person => { const { x, z } = person.p; person.drum.drop(); person.a.remove(); new Actor('timbrel', x, z, { scale: 0.62 }); }); bg(tweenEnv({ ...SKY.night }, 0.4)); return fade(0, 1.6); })); play('thud'); }, '自己的地業去': 'wind', '重修城邑': () => { bg(changeScene(() => { field({ ...SKY.dawn, place: 'judea' }, { x0: -36, w: 126, hill: 1.1, n: 460, fl: 0.05, cr: 0, sun: [0.13, 0.08] }); setMood('rest'); farTown(14, -8.4, { scale: 0.76, wings: 0, houses: 5, seed: 12 }); const builders = people([['benjaminite', 7.6, -1, 'moss'], ['woman', 9, -1.3, 'teal'], ['benjamin', 11.4, -1, 'clay'], ['benjaminite', 13, -1.3, 'ochre']]); work(builders[0], 'smith', 5); work(builders[2], 'dig', 5); [[8.4, -2.4], [12.2, -2.2]].forEach(([x, z]) => new Actor('cairn', x, z, { scale: 0.7 })); standBy(10.4); play('clang'); }, { dark: 0.8 })); } }, { endHold: 4 }); await close();
}

async function noKing() {
  field({ ...SKY.ember, place: 'ephraimhills' }, { x0: -46, w: 190, hill: 1.2, n: 760, fl: 0.12, cr: 0.02, path: 0.8, sun: [0.12, 0.06] }); setMood('sky'); plant([[-6, -5.4, 'olive'], [9, -5.6, 'fig'], [24, -5.4, 'olive'], [38, -5.6, 'fig']]); const kin = [['judah', 'royal'], ['simeon', 'rose'], ['dan', 'teal'], ['naph', 'moss'], ['gad', 'clay'], ['asher', 'sun'], ['issa', 'lilac'], ['zebu', 'sky'], ['ephraim', 'ochre'], ['manasseh', 'wool'], ['reubenm', 'ash'], ['benjamin', 'moss']], folk = people(kin.map(([kind, garb], index) => [kind, 4 + index * 1.5, -0.4 - (index % 3) * 0.8, garb]), { sp: 1.5 }); folk.forEach((person, index) => person.face('side', index % 2 === 0)); await setOut(-2);
  await walkAndListen([[9, '和各支派的人道別', 24, 24, { '離開那裡': () => { folk.forEach((person, index) => { person.rest = ['side', index % 2 === 0]; later(index * 0.2, () => bg(person.go(person.p.x + (index % 2 ? 40 : -40), person.p.z))); }); play('step'); }, '本地業去了': 'wind' }]]);
  bg(tweenEnv({ ...SKY.night }, 6)); const far = farTown(P2() ? 28.2 : 32, -10, { scale: 0.56, wings: 0, houses: 5, seed: 4 }), throne = figure('throne', 25, P2() ? 6.4 : 5, -4, { k: 0.9, color: '#c8b8d8' }); far.light?.(); await toMarker(20, LANE, '一個人繼續往前走'); look(24.6, [6.1, 10, 8.2], { turn: 'up' });
  await tell(25, 25, { '沒有王': () => { bg(throne.form(1.8)); play('low'); play('harp'); }, '任意而行': () => { bg(throne.fade(3)); play('wind'); } }, { endHold: 2 });
  // 夜裡，遠處的伯利恆還亮著燈
  bg(tweenEnv({ ...SKY.dawn, stars: 0.4 }, 7)); play('rise'); await wait(5); await close(2.4);
}

export const SCENES = [oneTribeMissing, peaceToRimmon, dancersOfShiloh, noKing];
