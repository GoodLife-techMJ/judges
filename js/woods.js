// 約坦的寓言：會走路、會說話的樹
import { Actor, G, R, bg, onUpdate, play, tween, wait } from './kit.js';

// 一棵樹：說話的時候一伸一縮，走路的時候一跳一跳
function lively(actor, seed = 0) {
  const tree = { actor, p: actor.p, talking: 0, homeY: actor.p.y, lean: 0 };
  onUpdate(dt => { tree.talking = Math.max(0, tree.talking - dt); const beat = tree.talking > 0 ? Math.sin(G.time * 11 + seed) * 0.045 * Math.min(1, tree.talking * 2) : 0; actor.mesh.scale.set(1 - beat, 1 + beat, 1); actor.mesh.rotation.z = tree.lean + Math.sin(G.time * 1.3 + seed) * 0.018; });
  tree.speak = (seconds = 3) => { tree.talking = seconds; play('creak'); };
  tree.bow = async (angle = -0.2, seconds = 1.6) => { await tween(0.5, t => { tree.lean = angle * t; }); await wait(seconds); await tween(0.6, t => { tree.lean = angle * (1 - t); }); };
  tree.hopTo = async (x, { hop = 1.1, height = 0.6 } = {}) => { const start = actor.p.x, steps = Math.max(1, Math.round(Math.abs(x - start) / hop)); for (let step = 0; step < steps; step++) { const from = start + (x - start) * step / steps, to = start + (x - start) * (step + 1) / steps; if (step % 2 === 0) play('step'); await tween(0.42 + R() * 0.06, t => { actor.p.x = from + (to - from) * t; actor.p.y = tree.homeY + Math.sin(t * Math.PI) * height; }); } };
  return tree;
}
export const talkingTree = (kind, x, { z = -3, scale = 1, hidden = false } = {}) => { const tree = lively(new Actor('talktree:' + kind, x, z, { scale, birth: hidden ? 0.001 : 1, edge: '#ffe2a0' }), x); tree.appear = (seconds = 1.2) => { play('rise'); return bg(tree.actor.birth(seconds)); }; return tree; };
// 一群要找王的樹
export function treeCrowd(kinds, x, { z = -1.9, spacing = 1.7, scale = 0.42 } = {}) {
  const crowd = kinds.map((kind, index) => lively(new Actor(kind, x + index * spacing, z - (index % 2) * 0.9, { scale: scale * (1 + (index % 3) * 0.12) }), index * 1.7));
  crowd.moveTo = (start, gap = 0.16) => Promise.all(crowd.map(async (tree, index) => { await wait(index * gap); return tree.hopTo(start + index * spacing); })); crowd.bow = (angle = -0.24) => crowd.forEach(tree => bg(tree.bow(angle))); crowd.speak = seconds => crowd.forEach(tree => tree.speak(seconds)); return crowd;
}
