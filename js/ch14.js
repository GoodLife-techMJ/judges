// 士師記第十四章：四幕。亭拿 → 葡萄園 → 謎語 → 猜出來
import { Actor, Beast, bg, dustUp, input, later, look, onUpdate, P, P2, people, petals, play, R, tally, toMarker, tweenEnv, vanish } from './kit.js';
import { tremble, walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, LANE, setOut, standBy, tell } from './narrate.js';
import { picture, pictureHeight, pictureRow } from './visions.js';
import { cast, heaven, holding, sparkle } from './actors.js';
import { army, quake, troopSize } from './battle.js';
import { home, passersBy, village } from './town.js';
import { spreadOut, vineyard } from './land.js';
import { approach, hold } from './deeds.js';

async function atTimnah() {
  village({ ...SKY.noon, place: 'philistia' }, { start: 0, houses: 7, well: 13 }); const samson = cast('參孫', 6.6, { scale: 1.12 }), girl = cast('亭拿女子', 12.4, { flip: true, z: -1.4 }); holding(girl, 'jar', { dx: -0.1, dy: 1.7, scale: 0.6 }); passersBy([['philistine', 16, -2.4, 'clay'], ['philistineB', 3, -2.6, 'teal']]); await arrive(10, '跟著參孫走下亭拿');
  await tell(1, 1, { '下到亭拿': () => samson.named(2.6), '一個女子': () => { girl.named(3); play('chime'); petals(16, 11, 8); } }, { endHold: 1 }); await close(1);
  const family = await changeScene(() => { village({ ...SKY.gold, place: 'shephelah' }, { start: 0, houses: 6, well: null }); return { samson: cast('參孫', 8.8, { scale: 1.12 }), father: cast('瑪挪亞', 11.2, { flip: true }), mother: cast('瑪挪亞的妻', 12.4, { flip: true }), light: heaven(10, { rest: 0 }) }; }, { dark: 0.1 }); standBy(10);
  await tell(2, 4, { '稟告他父母': 'step', '娶來為妻': 'chime', '豈沒有一個': () => { family.father.face('glum'); family.mother.face('glum'); play('low'); }, '因我喜悅': () => { family.samson.face('down'); play('thud'); }, '出於耶和華': () => { family.light.pulse(1.8); bg(tweenEnv({ ...SKY.dusk }, 4)); }, '找機會': 'low', '轄制以色列人': () => { play('rumble'); family.samson.face('side', true); } }, { endHold: 1.8 }); await close();
}

async function lionInTheVineyard() {
  vineyard({ ...SKY.gold, place: 'vineland' }, { start: 0 }); const samson = cast('參孫', 1, { scale: 1.12, speed: 3 }), lion = new Beast('lion', 15.4, -0.8, { flip: true, s: 1.1, sp: 3 }), light = heaven(8.6, { rest: 0 }); await setOut(-2); samson.lead(8.6, -0.8, 5); await toMarker(5.4, LANE, '走進亭拿的葡萄園'); look(10, [6.1, 10, 8.2], { turn: 'side' }); samson.stay(); bg(walkTo(samson, 8.6, -0.8));
  await tell(5, 6, { '少壯獅子': () => { bg(lion.go(12.4, -0.8, true)); play('low'); }, '吼叫': () => { play('roar'); quake(0.24, 1.4); lion.jump(); }, '靈大大感動': () => { samson.named(2.6); light.pulse(2.4); sparkle(samson, '#fff0c0', 40, 2); }, '手無器械': 'heart', '獅子撕裂': () => { bg(tweenEnv({ ...SKY.storm }, 1)); play('roar'); dustUp(11, 5, 80); later(0.6, () => bg(vanish(lion, 1.2))); play('crash'); quake(0.2, 1); }, '沒有告訴父母': () => { bg(tweenEnv({ ...SKY.gold }, 2)); samson.face('side', true); play('wind'); } }, { endHold: 1.2 }); await close(1);
  const later8 = await changeScene(() => { vineyard({ ...SKY.morning, place: 'vineland' }, { start: 0 }); const ribs = new Actor('honeyribs', 11.4, -1, { scale: 0.8 }), swarm = { k: 1 }; onUpdate(dt => { if (R() < dt * 26 * swarm.k) P().emit({ x: 11.4 + (R() - 0.5) * 2.4, y: 1.6 + R() * 1.4, z: -0.6 + R() * 0.6, vx: (R() - 0.5) * 2.6, vy: (R() - 0.5) * 1.6, life: 1.4, size: 0.055, color: R() < 0.5 ? '#2c2018' : '#ffc030', bright: 1, solid: 1, sw: 4 }); }); return { ribs, swarm, samson: cast('參孫', 8.2, { scale: 1.12 }), girl: cast('亭拿女子', 13.8, { flip: true, z: -1.6 }) }; }, { dark: 0.1 }); standBy(10);
  await tell(7, 8, { '就喜悅她': () => { later8.girl.named(2.4); play('chime'); }, '要看死獅': () => { bg(walkTo(later8.girl, 26)); bg(walkTo(later8.samson, 13.2, -1.2, true)); play('step'); }, '一群蜂子': () => { play('bees'); sparkle(later8.ribs, '#ffd060', 26, 1); } }, { endHold: 0.6 }); input.lock = false; await approach(later8.ribs, '走過去看蜂蜜', 1.9); look(10, [6.1, 10, 8.2], { turn: 'side' }); hold('honeycomb', { dx: 0.4, dy: 0.8, scale: 0.5 }); holding(later8.samson, 'honeycomb', { dx: 0.44, dy: 0.8, scale: 0.6 }); play('chime');
  const parents = [cast('瑪挪亞', -8, { speed: 3 }), cast('瑪挪亞的妻', -9.2, { speed: 3 })]; await tell(9, 9, { '且吃且走': () => { later8.samson.face('side', true); play('step'); }, '給他父母': () => { parents.forEach((person, index) => bg(walkTo(person, 7.8 - index * 1.1).then(() => holding(person, 'honeycomb', { dx: 0.4, dy: 0.8, scale: 0.5 })))); play('chime'); }, '沒有告訴': () => { later8.samson.face('down'); play('bees'); play('low'); } }, { endHold: 2 }); await close();
}

async function theRiddle() {
  home({ hemiI: 0.98 }, { centre: 10.4, family: false, mood: 'city', door: 21, lamps: [3, 16] }); const samson = cast('參孫', 10.4, { scale: 1.12, z: -2, face: 'down' }), bride = cast('亭拿女子', 12.2, { z: -2.2, face: 'down' }), guests = people(Array.from({ length: troopSize(7, 12) }, (_, index) => [index % 2 ? 'philistine' : 'philistineB', index % 2 ? 14 + Math.floor(index / 2) * 0.95 : 8.6 - Math.floor(index / 2) * 0.95, -0.7 - (Math.floor(index / 2) % 2) * 0.6, ['clay', 'teal', 'ochre', 'plum'][index % 4]])); guests.forEach((person, index) => person.face('side', index % 2 === 1)); await arrive(10.4, '走進筵席');
  await tell(10, 11, { '設擺筵宴': () => { samson.named(2.6); bride.named(2.6); play('flute'); play('drum'); petals(20, 10.4, 10); }, '三十個人陪伴': () => { bg(tally('陪伴的人', 0, 30, '人', 3)); guests.forEach(person => person.face('down')); } }, { endHold: 0.8 }); const prize = pictureRow(['linenrobes', 'plunder'], 10.4, pictureHeight(), { size: 2 });
  await tell(12, 13, { '出一個謎語': () => { samson.face('down'); play('chime'); }, '七日筵宴': 'harp', '三十套衣裳；': () => { prize.show(); play('pop'); }, '13:三十套衣裳': () => prize.hide(), '說給我們聽': () => { tremble(guests, 0.08); play('drum'); } }, { endHold: 0.8 });
  const signs = [picture('beast:lion', 8.9, pictureHeight(), { size: 2.3 }), picture('honeycomb', 12, pictureHeight(), { size: 1.8 })]; await tell(14, 14, { '吃的從': () => { bg(signs[0].form(1)); play('low'); }, '甜的從': () => { bg(signs[1].form(1)); play('bees'); }, '三日不能': () => { signs.forEach(sign => bg(sign.fade(1))); guests.forEach((person, index) => person.face(index % 2 ? 'glum' : 'down')); bg(tally('過了', 0, 3, '日', 2)); play('low'); } }, { endHold: 2 }); await close();
}

async function theAnswer() {
  home({ hemiI: 0.84 }, { centre: 10.4, family: false, table: false, mood: 'grief', door: 21, lamps: [3, 16] }); const wife = cast('亭拿女子', 10.6, { flip: true, z: -1.4 }), men = people([['philistine', 7.4, -1.1, 'clay'], ['philistineB', 8.6, -1.5, 'teal'], ['philistine', 6.4, -1.5, 'ochre']], { sp: 3 }), samson = cast('參孫', 17, { scale: 1.12, speed: 3 }); await arrive(10, '聽見屋裡的低聲');
  await tell(15, 15, { '參孫的妻說': () => wife.named(2.4), '用火燒你': () => { men.forEach(person => bg(walkTo(person, person.p.x + 0.7, person.p.z))); tremble([wife], 0.12); play('fire'); play('low'); }, '奪我們所有': 'thud' }, { endHold: 0.6 }); men.forEach((person, index) => bg(walkTo(person, -8 - index, 0.4, true))); bg(walkTo(samson, 12.4, -1.4, true));
  await tell(16, 17, { '啼哭說': () => { wife.face('glum'); weep(wife, 8); play('breath'); }, '我父母我都': () => samson.face('down'), '七日筵宴': () => { bg(tally('啼哭', 0, 7, '日', 3)); weep(wife, 8); }, '告訴他妻': () => { samson.face('side', true); play('low'); }, '本國的人': () => { bg(walkTo(wife, 5.4, -1, true)); play('step'); } }, { endHold: 1 }); await close(1);
  const sunset = await changeScene(() => { village({ ...SKY.ember, place: 'philistia' }, { start: 0, houses: 7, well: null, mood: 'dust' }); return { samson: cast('參孫', 12, { scale: 1.12, flip: true, speed: 3.4 }), men: army('philistine', troopSize(5, 8), P2() ? 5.4 : 3.6, { weapon: null }), light: heaven(12, { rest: 0 }) }; }, { dark: 0.1 }); standBy(10); const signs = pictureRow(['honeycomb', 'beast:lion'], 10, pictureHeight() + 0.6, { size: 2 });
  await tell(18, 18, { '比蜜還甜': () => { signs.show(); play('bees'); }, '比獅子還強': () => { play('roar'); tremble(sunset.men, 0.1); }, '母牛犢': () => { signs.hide(); sunset.samson.named(2.6); play('thud'); } }, { endHold: 0.8 });
  await tell(19, 20, { '靈大大感動': () => { sunset.light.pulse(2.2); sparkle(sunset.samson, '#fff0c0', 40, 2); }, '下到亞實基倫': () => { bg(walkTo(sunset.samson, 30)); bg(tweenEnv({ ...SKY.night }, 3)); play('wind'); }, '擊殺了': 'low', '衣裳給了': () => { spreadOut([['linenrobes', 8, 0.2, 0.7], ['plunder', 10, 0.4, 0.7], ['linenrobes', 12, 0.2, 0.7]]); play('thud'); }, '上父家去': 'step', '歸了參孫的陪伴': () => { const bride = cast('亭拿女子', 14.6, { z: -2, flip: true }), friend = people([['philistineB', 16, -2, 'plum']])[0]; friend.face('side', true); bride.face('glum'); bride.named(2.6); play('low'); } }, { endHold: 2.2 }); await close();
}

export const SCENES = [atTimnah, lionInTheVineyard, theRiddle, theAnswer];
