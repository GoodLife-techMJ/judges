// 士師記第十七章：二幕。一千一百 → 利未人
import { Actor, bg, field, figure, later, P2, people, plant, play, room, S, setMood, tally, toMarker, tweenEnv, until, vanish, work } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, LANE, setOut, standBy, tell } from './narrate.js';
import { pictureHeight, pictureRow } from './visions.js';
import { cast, holding, sparkle } from './actors.js';
import { village } from './town.js';

async function silverForAnIdol() {
  village({ ...SKY.gold, place: 'ephraimhills' }, { start: 0, houses: 6, well: null }); const son = cast('米迦', 8.8), mother = cast('米迦的母親', 11.6, { flip: true }), pouch = holding(son, 'sack:1', { dx: 0.4, dy: 0.5, scale: 0.6 }); await arrive(10, '走進以法蓮山地的一戶人家');
  await tell(1, 3, { '名叫米迦': () => son.named(3), '被人拿去': () => { son.face('glum'); play('low'); }, '是我拿去了': () => { sparkle(pouch, '#e8f0ff', 20, 0.6); play('clang'); bg(tally('銀子', 0, 1100, '舍客勒', 3)); }, '賜福與你': () => { mother.named(2.6); mother.face('pray'); play('chime'); }, '還他母親': () => { pouch.drop(); holding(mother, 'sack:1', { dx: -0.4, dy: 0.5, scale: 0.6 }); play('pop'); }, '鑄成一個像': 'low', '還是交給你': () => { mother.face('side', true); play('breath'); } }, { endHold: 1 }); await close(1);
  const house = await changeScene(() => { room({ hemiI: 0.9 }, { door: 21, x1: 28, lampsAt: [4, 16], warmK: 36 }); setMood('grief'); const shrine = new Actor('houseshrine:empty', 11.6, -2.9, { scale: 0.9 }); return { shrine, smith: people([['metalsmith', 8.6, -1.2, 'ash']])[0], son: cast('米迦', 14.6, { flip: true, z: -1.4 }) }; }, { dark: 0.1 }); standBy(10.8); work(house.smith, 'smith', 5);
  await tell(4, 5, { '二百舍客勒': () => { play('clang'); }, '交給銀匠': () => { for (let i = 0; i < 5; i++) later(i * 0.6, () => play('clang')); }, '安置在米迦的屋內': () => { house.shrine.setArt('houseshrine'); sparkle(house.shrine, '#e8f0ff', 30, 2); play('thud'); house.smith.face('down'); }, '有了神堂': () => house.son.face('down'), '以弗得': () => { const robe = new Actor('goldephod', 14.4, -2.7, { scale: 0.62, birth: 0.001 }); bg(robe.birth(0.8)); play('low'); }, '兒子作祭司': () => { const boy = people([['youth', 9.6, -1.2, 'linen']])[0]; boy.face('up'); house.son.face('up'); play('drum'); } }, { endHold: 1.2 }); await close(1);
  // 那時以色列中沒有王
  await changeScene(() => { village({ ...SKY.dusk, place: 'ephraimhills' }, { start: 0, houses: 8, well: null }); setMood('grief'); const folk = people([['man', 7.4, -1, 'ochre'], ['woman', 8.6, -1.4, 'teal'], ['father', 10, -0.8, 'clay'], ['youth', 12, -1.5, 'moss'], ['mother', 14, -1, 'rose'], ['elder', 16, -1.4, 'wool']], { sp: 1.4 }); folk.forEach((person, index) => { person.face(['side', 'up', 'side', 'down', 'side', 'up'][index], index % 3 === 0); later(3 + index * 0.3, () => bg(person.go(index % 2 ? 40 : -20, person.p.z + (index % 3) - 1))); }); }, { dark: 0.1 }); standBy(10.4); const throne = figure('throne', 10.4, P2() ? 5.8 : 4.8, -4, { k: 0.8, color: '#c8b8d8' });
  await tell(6, 6, { '沒有王': () => { bg(throne.form(1.4)); play('low'); play('wind'); }, '任意而行': () => { bg(throne.fade(2.4)); bg(tweenEnv({ ...SKY.night }, 4)); } }, { endHold: 2.6 }); await close();
}

async function aPriestForHire() {
  field({ ...SKY.morning, place: 'ephraimhills' }, { x0: -36, w: 130, hill: 1.4, n: 620, fl: 0.16, cr: 0.02, sun: [0.13, 0.2] }); setMood('sky'); plant([[-6, -5.4, 'olive'], [8, -5.6, 'fig'], [21, -5.4, 'olive']]); const levite = cast('利未人', 3, { speed: 2.6 }); holding(levite, 'staff', { dx: 0.5, dy: 0.05, scale: 0.7 }); await setOut(-1); levite.lead(16, -0.9, 5); bg(tell(7, 7, { '少年人': () => levite.named(3) }, { endHold: 0.4 })); await toMarker(11, LANE, '和這個少年人一起走'); await until(() => !S.showing); levite.stay(); await close(1);
  const home17 = await changeScene(() => { village({ ...SKY.gold, place: 'ephraimhills' }, { start: 0, houses: 6, well: null }); return { micah: cast('米迦', 12, { flip: true }), levite: cast('利未人', 2, { speed: 2.4 }) }; }, { dark: 0.1 }); standBy(10); bg(walkTo(home17.levite, 9));
  await tell(8, 11, { '可住的地方': 'step', '走到米迦的家': () => home17.micah.named(2.4), '從哪裡來': 'chime', '從猶大的': () => home17.levite.face('side'), '為父、為祭司': () => { home17.micah.face('bow'); play('low'); }, '十舍客勒': () => { const pay = pictureRow(['ingots:silver', 'linenrobes', 'bread'], 10, pictureHeight() + 0.6, { size: 1.8 }); pay.show(); later(4.6, () => pay.hide()); play('clang'); }, '進了他的家': () => { [home17.levite, home17.micah].forEach(person => bg(walkTo(person, 12, -2.4).then(() => vanish(person, 0.6)))); play('step'); }, '自己的兒子': 'breath' }, { endHold: 1 }); await close(1);
  const shrine = await changeScene(() => { room({ hemiI: 0.86 }, { door: 21, x1: 28, lampsAt: [4, 16], warmK: 34 }); setMood('grief'); new Actor('houseshrine', 11.6, -2.9, { scale: 0.9 }); new Actor('goldephod', 14.4, -2.7, { scale: 0.62 }); return { levite: cast('利未人', 11.6, { z: -1.6, face: 'up' }), micah: cast('米迦', 8.8, { z: -1.1, face: 'side' }) }; }, { dark: 0.1 }); standBy(10.8);
  await tell(12, 13, { '作祭司，': () => { shrine.levite.face('down'); play('drum'); }, '現在我知道': () => { shrine.micah.named(2.6); shrine.micah.face('pray'); play('chime'); }, '一個利未人': () => { bg(tweenEnv({ hemiI: 0.6, keyI: 0.5 }, 3)); shrine.levite.face('up'); play('low'); } }, { endHold: 2.8 }); await close();
}

export const SCENES = [silverForAnIdol, aPriestForHire];
