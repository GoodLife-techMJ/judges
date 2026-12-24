// 開場畫面：半夜，基甸和旅人站在山崖上，下面是米甸營。點一下，瓶子打破，三百支火把圍著營亮起來，書名也被火光照亮；章節清單出現時，書名移到上方
import { T, rig, camera, view, tween, tweenEnv, wait, bg, onUpdate, lerp, flash, lampA, abortAll, NOISE } from './engine.js';
import { stage, shared, GLYPH, refs, groundAt } from './world.js';
import { newCanvas } from './art.js';
import { wipeUI, measure } from './story.js';
import { spawn, face, input } from './hero.js';
import { R, P, sky } from './stagecraft.js';
import { play, setMood } from './audio.js';
import { BOOK } from './book.js';
import { Actor } from './kit.js';
import { cast } from './actors.js';
import { torchFor } from './battle.js';
import { midianCamp } from './valley.js';

const TITLE = BOOK.name, { uTime } = shared, MIDDLE = 9; // 山崖的中間
// ── 鏡頭：場景不動，用畫面平移把書名擺到想要的位置 ──
const lens = { x: 0, y: 0 };
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
function cam(o) { const u = o.up ?? 0; rig.target = null; Object.assign(rig, { x: MIDDLE, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...o, up: view.portrait ? (u - 2) / 0.75 : u }); lens.x = o.lx || 0; lens.y = o.ly || 0; onUpdate(() => { rig.reserve = rig.res = -4000; camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h); }); } // 開場沒有字幕，不必替字幕留位置
const move = (o, d = 1.5) => { const a = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, b = { ...a, ...o }; return tween(d, t => { lens.x = lerp(a.x, b.x, t); lens.y = lerp(a.y, b.y, t); rig.half = lerp(a.half, b.half, t); rig.dist = lerp(a.dist, b.dist, t); }); };
// 量出畫面上的空位：字級、瀏海、螢幕大小每支手機都不同，所以書名和人物的位置用算的
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), V = new T.Vector3();
function spot(y, z, half = rig.half, dist = rig.dist) { // 世界上 (0,y,z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素
  const t = Math.tan(camera.fov * Math.PI / 360), d = Math.max(dist, half / (t * camera.aspect)), a = rig.pitch * Math.PI / 180, ty = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, ty + Math.sin(a) * d, Math.cos(a) * d); eye.lookAt(0, ty + up, 0); eye.updateMatrixWorld(); V.set(0, y, z).project(eye); const py = (1 - V.y) / 2 * view.h; V.set(1, y, z).project(eye); return { py, u: V.x * view.w / 2 };
}
function dock(b, d = 1.5) { // 章節頁：書名縮放、移動到清單以外的空位。b = 書名中心的高度、深度、寬、高
  const H = $('home'), first = [...H.children].find(e => e.offsetHeight > 4 && getComputedStyle(e).display !== 'none'), r = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(H).paddingTop) || 20; let half = rig.half, box = view.portrait ? { x: view.w / 2, y: (top + r.top - 14) / 2, w: view.w * 0.86, h: r.top - 14 - top } : { x: r.left / 2 + 6, y: view.h * 0.46, w: r.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(box.w, box.h * b.w / b.h)); for (let i = 0; i < 9; i++) half *= b.w * spot(b.y, b.z, half, 6).u / want; return move({ half, dist: 6, x: box.x / view.w - 0.5, y: (box.y - spot(b.y, b.z, half, 6).py) / view.h }, d);
}
const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
const dawn = (d = 1) => bg(tween(d, t => flash.black = 1 - t));

// ── 書名的格子：每一格知道自己上下左右有沒有鄰居 ──
function cells({ gap = 1.7, vertical = false } = {}) {
  const gs = [...TITLE].map(c => GLYPH[c]), W = 11, H = 11, m = gs.length - 1, out = [];
  gs.forEach((g, n) => { const ox = vertical ? 0 : (n - m / 2) * (W + gap), oy = vertical ? (m / 2 - n) * (H + gap) : 0, has = (i, j) => g[j]?.[i] === '#';
    g.forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') out.push({ n, i, j, x: ox + i - (W - 1) / 2, y: oy + (H - 1) / 2 - j, l: has(i - 1, j), r: has(i + 1, j), u: has(i, j - 1), d: has(i, j + 1), dr: has(i + 1, j + 1) && !has(i + 1, j) && !has(i, j + 1), dl: has(i - 1, j + 1) && !has(i - 1, j) && !has(i, j + 1) }); })); });
  const count = gs.length, span = (size) => size * count + gap * (count - 1); out.w = vertical ? W : span(W); out.h = vertical ? span(H) : H; return out;
}
// ═════════ 夜裡的山崖：書名是一塊一塊的瓦片，火把亮了才照亮 ═════════
const TEXEL = 7; // 書名每一格畫成幾個像素
function titleTexture() { // 每一格是一塊瓦片；紅＝有瓦片，綠＝明暗，藍＝從左右兩邊往中間被火光照到的次序
  const grid = cells({ gap: 1.6 }), pad = 3, w = Math.ceil((grid.w + pad * 2) * TEXEL), h = Math.ceil((grid.h + pad * 2) * TEXEL), canvas = newCanvas(w, h), pen = canvas.getContext('2d');
  for (const cell of grid) { const x = Math.round((cell.x + grid.w / 2 + pad) * TEXEL - TEXEL / 2), y = Math.round((grid.h / 2 - cell.y + pad) * TEXEL - TEXEL / 2), order = Math.round(Math.abs(cell.x) / (grid.w / 2) * -190 + 215), tone = (cell.i * 37 + cell.j * 61 + cell.n * 23) % 34;
    for (let j = 0; j < TEXEL; j++) for (let i = 0; i < TEXEL; i++) { const edge = (j === 0 || i === TEXEL - 1 ? 238 : j === TEXEL - 1 || i === 0 ? 96 : 168) - tone + ((i * 5 + j * 3 + cell.i) % 11 === 0 ? -34 : 0); pen.fillStyle = `rgb(255,${edge},${order})`; pen.fillRect(x + i, y + j, 1, 1); } }
  const texture = new T.CanvasTexture(canvas); texture.magFilter = texture.minFilter = T.NearestFilter; texture.generateMipmaps = false; return { texture, w, h };
}
const MIDNIGHT = { stars: 1.5, hemiI: 0.74, keyI: 0.8, vig: 0.56, spark: 0.3 };
const TORCHLIGHT = { top: '#0c1238', mid: '#261c4a', bot: '#8c4632', fog: '#4c2c44', hemi: '#d8a4a0', ground: '#4c2c2c', key: '#ffb070', hemiI: 0.98, keyI: 1.15, stars: 1, bloom: 0.62 };
let titleArt;
export function openingScene() {
  start(); const tall = view.portrait; titleArt ||= titleTexture(); const camp = midianCamp(MIDNIGHT, { mood: 'night' }); setMood('night');
  Object.assign(sky, { ma: -0.36, me: 0.3 }); refs.sky.u.moonOn.value = 0.8; refs.sky.u.sunOn.value = 0;
  const gideon = cast('基甸', MIDDLE + (tall ? 0.7 : 1.1), { z: -1.5, face: 'up' }); spawn(MIDDLE - (tall ? 1.1 : 1), -0.9, { bounds: [0, 18, -3, 4] }); face('up'); input.lock = true; const base = groundAt(MIDDLE, -1) - 0.75; cam({ y: base, half: tall ? 5.4 : 10, dist: 11, pitch: 12, up: tall ? 5.4 : 3.4 });
  const torch = torchFor(gideon, { dx: 0.62, dy: 0.86, scale: 0.66, lit: false }), jar = new Actor('torchjar:lit', MIDDLE + (tall ? 1.5 : 2), -1.3, { scale: 0.6 }); let flame = 0;
  // 書名：擺在平原上空，大小跟著畫面算
  const width = 13, height = width * titleArt.h / titleArt.w, depth = -15, y0 = base + (tall ? 8.6 : 6.4), uniforms = { map: { value: titleArt.texture }, uTime, shown: { value: 0 }, sun: { value: 0 }, texels: { value: new T.Vector2(titleArt.w, titleArt.h) } };
  const title = new T.Mesh(new T.PlaneGeometry(width, height), new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, depthTest: false, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vUv;uniform sampler2D map;uniform float uTime,shown,sun;uniform vec2 texels;${NOISE}
    void main(){vec2 cell=(floor(vUv*texels)+.5)/texels;vec4 brick=texture2D(map,cell);if(brick.a<.5){float rim=0.;for(int i=0;i<8;i++){float a=float(i)*.785;rim=max(rim,texture2D(map,cell+vec2(cos(a),sin(a))*4.6/texels).a);}if(rim<.5||shown<.95)discard;gl_FragColor=vec4(mix(vec3(.02,.03,.10),vec3(.07,.02,.05),sun),.94);return;}
    float turn=clamp(shown*1.5-(1.-brick.b)*.62,0.,1.);if(turn<=0.)discard;float day=clamp(sun*1.7-brick.b*.75,0.,1.);vec3 night=mix(vec3(.28,.30,.50),vec3(.70,.74,.92),brick.g);vec3 gold=mix(vec3(.78,.26,.06),vec3(1.,.86,.44),clamp(brick.g*.85+.18*sin(uTime*5.+cell.x*22.)*.4+(1.-cell.y)*.3-.1,0.,1.));vec3 c=mix(night*(.5+.6*brick.g),gold*(.55+.62*brick.g),day);c+=vec3(1.,.82,.5)*smoothstep(0.,.5,day)*(1.-smoothstep(.5,1.,day))*.55;gl_FragColor=vec4(c,turn);}` }));
  title.position.set(MIDDLE, y0, depth); title.renderOrder = 6; stage.add(title);
  const top = parseFloat(getComputedStyle($('cover')).paddingTop) || 20, want = view.w * (tall ? 0.86 : 0.5); for (let i = 0; i < 9; i++) rig.half *= spot(y0, depth).u * width / want; lens.y = (top + (tall ? view.h * 0.17 : height * want / width / 2 + 6) - spot(y0, depth).py) / view.h;
  onUpdate(dt => { lampA.position.set(gideon.p.x + 0.4, gideon.p.y + 2.4, 0.4); lampA.color.set('#ffac58'); lampA.distance = 14; lampA.intensity = 26 * flame * (0.92 + 0.08 * Math.sin(uTime.value * 11)); if (R() < dt * (2 + flame * 10)) P().emit({ x: MIDDLE + (R() - 0.5) * 14, y: groundAt(MIDDLE, 0) + R() * 3, z: -3 + R() * 4, vx: (R() - 0.5) * 0.4, vy: 0.3 + flame * 0.7, life: 3.6, size: 0.045, color: flame > 0.3 ? '#ffb85c' : '#8ca0e0', bright: 1.2, sw: 0.4 }); });
  dawn(1.6); bg((async () => { await wait(0.8); play('star'); await tween(2.2, t => { uniforms.shown.value = t; }, t => t); })());
  let lit = false;
  const reveal = () => { if (lit) return; lit = true; play('crash'); play('horn'); jar.setArt('brokenjar'); torch.ignite(); camp.surround(2.6); bg(tweenEnv(TORCHLIGHT, 3.4)); bg(tween(3.2, t => { flame = Math.min(1, t * 3); uniforms.sun.value = t; })); };
  return { reveal, enter: () => {
    if (uniforms.shown.value < 1) bg(tween(0.6, t => { uniforms.shown.value = Math.max(uniforms.shown.value, t); }));
    reveal(); return dock({ y: y0, z: depth, w: width, h: tall ? height * 1.5 : height * 2.6 }, 1.8);
  } };
}
