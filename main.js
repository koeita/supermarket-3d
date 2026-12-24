import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  DEPARTMENTS,
  DEPARTMENT_ORDER,
  PRODUCTS,
  ITEMS_PER_BOX,
  makeBoxSideTexture,
  makeEmptyBoxTexture,
} from './textures.js';
import {
  BOX_SIZE,
  FLAT_BOX_H,
  createProductMesh,
  createCartEntity,
  buildSupermarketWorld,
} from './environment.js';

/* =========================================================
 * 定数
 * ========================================================= */
const EYE_HEIGHT = 1.62;
const PLAYER_RADIUS = 0.34;
const CART_RADIUS = 0.48;
const INTERACT_RANGE = 3.4;
const MAX_CART_SLOTS = 6;

/* =========================================================
 * 軽量 Web Audio 効果音（控えめな物理音）
 * ========================================================= */
class SoundFX {
  constructor() {
    this.ctx = null;
  }

  ensure() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playTone(freq, endFreq, duration, type = 'triangle', gainPeak = 0.08) {
    try {
      this.ensure();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== freq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainPeak, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // ignore
    }
  }

  playNoise(duration = 0.07, filterFreq = 700, gainPeak = 0.06) {
    try {
      this.ensure();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const bufferSize = Math.floor(this.ctx.sampleRate * duration);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(filterFreq, now);
      filter.Q.setValueAtTime(1.2, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(gainPeak, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      src.start(now);
    } catch {
      // ignore
    }
  }

  pickup() {
    this.playNoise(0.06, 420, 0.07);
    this.playTone(170, 230, 0.07, 'sine', 0.05);
  }

  placeOnCart() {
    this.playNoise(0.07, 300, 0.08);
    this.playTone(135, 82, 0.09, 'triangle', 0.08);
  }

  stockItem(productId) {
    const dept = PRODUCTS[productId]?.dept || 'grocery';
    const baseMap = { grocery: 420, produce: 470, fresh: 380, deli: 510, dairy: 445 };
    const base = baseMap[dept] || 420;
    this.playTone(base, base * 1.28, 0.09, 'sine', 0.065);
  }

  boxEmpty() {
    this.playNoise(0.1, 1100, 0.05);
  }

  recycle() {
    this.playTone(260, 140, 0.11, 'triangle', 0.07);
    this.playTone(520, 660, 0.12, 'sine', 0.04);
  }

  cartToggle(on) {
    this.playTone(on ? 240 : 320, on ? 340 : 210, 0.08, 'square', 0.03);
  }

  footstep(pushingCart) {
    if (pushingCart) {
      this.playNoise(0.08, 220, 0.032);
    } else {
      this.playNoise(0.045, 340, 0.022);
    }
  }

  autoDoor(opening) {
    this.playNoise(0.18, opening ? 520 : 380, 0.024);
  }

  error() {
    this.playTone(165, 130, 0.14, 'sawtooth', 0.045);
  }

  complete() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, n, 0.24, 'sine', 0.06), idx * 110);
    });
  }
}

const sfx = new SoundFX();

/* =========================================================
 * DOM 要素
 * ========================================================= */
const canvasRoot = document.getElementById('canvas-root');
const hudEl = document.getElementById('hud');
const hudStocked = document.getElementById('hud-stocked');
const hudProgressBar = document.getElementById('hud-progress-bar');
const hudTimer = document.getElementById('hud-timer');
const hudDeptList = document.getElementById('hud-dept-list');
const hudCart = document.getElementById('hud-cart');
const hudHolding = document.getElementById('hud-holding');
const hudPushingBadge = document.getElementById('hud-pushing-badge');
const hudPrompt = document.getElementById('hud-prompt');
const hudNotice = document.getElementById('hud-notice');
const crosshairEl = document.getElementById('crosshair');

const startOverlay = document.getElementById('start-overlay');
const startBtn = document.getElementById('start-btn');
const resultOverlay = document.getElementById('result-overlay');
const restartBtn = document.getElementById('restart-btn');
const resultTime = document.getElementById('result-time');
const resultStocked = document.getElementById('result-stocked');
const resultRecycled = document.getElementById('result-recycled');

/* =========================================================
 * Three.js セットアップ ＋ RoomEnvironment IBL
 * ========================================================= */
const scene = new THREE.Scene();
scene.background = new THREE.Color('#cce2f5');
scene.fog = new THREE.Fog('#dbe8f4', 36, 88);

const camera = new THREE.PerspectiveCamera(
  66,
  window.innerWidth / window.innerHeight,
  0.08,
  110
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
canvasRoot.appendChild(renderer.domElement);

// IBL 環境反射（金属・ステンレス・ペットボトル・タイルの質感向上）
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.52;

const controls = new PointerLockControls(camera, renderer.domElement);
const playerObject = controls.object || controls.getObject();
scene.add(playerObject);

/* =========================================================
 * ダンボール箱テクスチャキャッシュ
 * ========================================================= */
const boxSideTextures = {};
const boxTopTextures = {};
for (const key of Object.keys(PRODUCTS)) {
  boxSideTextures[key] = makeBoxSideTexture(PRODUCTS[key], false);
  boxTopTextures[key] = makeBoxSideTexture(PRODUCTS[key], true);
}
const emptyBoxTexture = makeEmptyBoxTexture();

/* =========================================================
 * ワールド状態・ゲーム状態
 * ========================================================= */
const obstacles = [];
const curtainStrips = [];
const autoDoors = [];
const shelfZones = [];
const rackSlots = [];
let recycleHitMeshes = [];

const dynamicRoot = new THREE.Group();
scene.add(dynamicRoot);

const state = {
  started: false,
  completed: false,
  elapsedSec: 0,
  stockedCount: 0,
  totalSlots: 0,
  recycledCount: 0,
  holdingBox: null,
  pushingCart: false,
  boxes: [],
  cart: null,
  cartSlots: [],
  flyingItems: [],
  flyingRecycles: [],
  noticeTimer: 0,
  walkPhase: 0,
  stepAccum: 0,
  holdRecoil: 0,
  targetInfo: null,
  highlightedMeshes: [],
  isPrimaryHeld: false,
  autoStockCooldown: 0,
};

const keys = {
  forward: false,
  backward: false,
  left: false,
  right: false,
};

function addObstacle(minX, maxX, minZ, maxZ) {
  obstacles.push({ minX, maxX, minZ, maxZ });
}

/* =========================================================
 * ダンボール箱エンティティ
 * ========================================================= */
function createBoxEntity(productId, initialBasePos, rotY = 0) {
  const sideMat = new THREE.MeshStandardMaterial({ map: boxSideTextures[productId], roughness: 0.78 });
  const topMat = new THREE.MeshStandardMaterial({ map: boxTopTextures[productId], roughness: 0.72 });
  const bottomMat = new THREE.MeshStandardMaterial({ color: '#9c7448', roughness: 0.9 });

  const fullGeo = new THREE.BoxGeometry(BOX_SIZE.w, BOX_SIZE.h, BOX_SIZE.d);
  const fullMats = [sideMat, sideMat, topMat, bottomMat, sideMat, sideMat];

  const mesh = new THREE.Mesh(fullGeo, fullMats);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  const initQuat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
  const qty = PRODUCTS[productId]?.boxQty || ITEMS_PER_BOX;
  const box = {
    productId,
    remaining: qty,
    capacity: qty,
    isEmpty: false,
    location: 'rack',
    cartSlotIndex: -1,
    mesh,
    targetPos: new THREE.Vector3(initialBasePos.x, initialBasePos.y + BOX_SIZE.h / 2, initialBasePos.z),
    targetQuat: initQuat,
    snapInstant: true,
  };

  mesh.position.copy(box.targetPos);
  mesh.quaternion.copy(initQuat);
  mesh.userData = {
    interactType: 'box',
    box,
    highlightTarget: mesh,
  };

  dynamicRoot.add(mesh);
  state.boxes.push(box);
  return box;
}

function getBoxCurrentHeight(box) {
  return box.isEmpty ? FLAT_BOX_H : BOX_SIZE.h;
}

function convertBoxToEmpty(box) {
  if (box.isEmpty) return;
  box.isEmpty = true;
  box.remaining = 0;

  const flatMat = new THREE.MeshStandardMaterial({ map: emptyBoxTexture, roughness: 0.85 });
  const edgeMat = new THREE.MeshStandardMaterial({ color: '#8b6844', roughness: 0.9 });
  box.mesh.geometry.dispose();
  box.mesh.geometry = new THREE.BoxGeometry(BOX_SIZE.w * 1.04, FLAT_BOX_H, BOX_SIZE.d * 1.04);
  box.mesh.material = [edgeMat, edgeMat, flatMat, flatMat, edgeMat, edgeMat];
  sfx.boxEmpty();
}

/* =========================================================
 * 台車スロット再計算
 * ========================================================= */
function getCartSlotLocalPos(slotIndex) {
  const spec = state.cart.slotOffsets[slotIndex];
  const deckTopY = 0.204;
  let yAccum = deckTopY;

  for (let t = 0; t < spec.tier; t++) {
    const belowIdx = state.cart.slotOffsets.findIndex((s) => s.col === spec.col && s.tier === t);
    const belowBox = state.cartSlots[belowIdx];
    yAccum += belowBox ? getBoxCurrentHeight(belowBox) : BOX_SIZE.h;
  }

  const selfBox = state.cartSlots[slotIndex];
  const halfH = (selfBox ? getBoxCurrentHeight(selfBox) : BOX_SIZE.h) / 2;
  return new THREE.Vector3(spec.x, yAccum + halfH, spec.z);
}

function compactCartColumn(col) {
  const colIndices = state.cart.slotOffsets
    .map((s, idx) => ({ s, idx }))
    .filter((o) => o.s.col === col)
    .sort((a, b) => a.s.tier - b.s.tier)
    .map((o) => o.idx);

  const present = colIndices.map((idx) => state.cartSlots[idx]).filter(Boolean);
  colIndices.forEach((idx, i) => {
    const b = present[i] || null;
    state.cartSlots[idx] = b;
    if (b) b.cartSlotIndex = idx;
  });
}

function countCartBoxes() {
  return state.cartSlots.filter(Boolean).length;
}

/* =========================================================
 * 衝突判定
 * ========================================================= */
function collidesObstacles(x, z, radius) {
  for (let i = 0; i < obstacles.length; i++) {
    const o = obstacles[i];
    if (x + radius > o.minX && x - radius < o.maxX && z + radius > o.minZ && z - radius < o.maxZ) {
      return true;
    }
  }
  return false;
}

function collidesParkedCart(x, z, radius) {
  if (state.pushingCart || !state.cart) return false;
  const cx = state.cart.group.position.x;
  const cz = state.cart.group.position.z;
  const dx = x - cx;
  const dz = z - cz;
  const minDist = radius + 0.44;
  return dx * dx + dz * dz < minDist * minDist;
}

function isPlayerPosValid(x, z) {
  return !collidesObstacles(x, z, PLAYER_RADIUS) && !collidesParkedCart(x, z, PLAYER_RADIUS);
}

/* =========================================================
 * 初期化・リセット
 * ========================================================= */
function resetGame() {
  while (dynamicRoot.children.length > 0) {
    dynamicRoot.remove(dynamicRoot.children[0]);
  }

  let totalSlots = 0;
  shelfZones.forEach((zone) => {
    zone.slots.forEach((slot) => {
      if (slot.mesh) {
        scene.remove(slot.mesh);
        slot.mesh = null;
      }
      slot.occupied = false;
      slot.marker.visible = true;
      totalSlots++;
    });
  });

  state.completed = false;
  state.elapsedSec = 0;
  state.stockedCount = 0;
  state.totalSlots = totalSlots;
  state.recycledCount = 0;
  state.holdingBox = null;
  state.pushingCart = false;
  state.boxes = [];
  state.cartSlots = new Array(MAX_CART_SLOTS).fill(null);
  state.flyingItems = [];
  state.flyingRecycles = [];
  state.noticeTimer = 0;
  state.holdRecoil = 0;
  state.isPrimaryHeld = false;
  state.autoStockCooldown = 0;
  hudNotice.classList.add('hidden');

  state.cart = createCartEntity(dynamicRoot);
  rackSlots.forEach(({ productId, basePos, rotY }) => {
    createBoxEntity(productId, basePos, rotY || 0);
  });

  playerObject.position.set(0.75, EYE_HEIGHT, -7.6);
  playerObject.rotation.set(0, 0.25, 0);
  camera.rotation.set(0, 0, 0);

  updateHUD();
}

/* =========================================================
 * HUD 更新・通知
 * ========================================================= */
function formatTime(sec) {
  const total = Math.floor(sec);
  const m = String(Math.floor(total / 60)).padStart(2, '0');
  const s = String(total % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function showNotice(text, isOk = false) {
  hudNotice.textContent = text;
  hudNotice.classList.toggle('ok', isOk);
  hudNotice.classList.remove('hidden');
  state.noticeTimer = 1.9;
}

function updateHUD() {
  hudStocked.textContent = `${state.stockedCount} / ${state.totalSlots}`;
  const pct = state.totalSlots > 0 ? (state.stockedCount / state.totalSlots) * 100 : 0;
  hudProgressBar.style.width = `${pct}%`;
  hudTimer.textContent = formatTime(state.elapsedSec);
  hudCart.textContent = `${countCartBoxes()} / ${MAX_CART_SLOTS}`;

  if (!state.holdingBox) {
    hudHolding.textContent = 'なし';
  } else if (state.holdingBox.isEmpty) {
    hudHolding.textContent = '空箱';
  } else {
    const prod = PRODUCTS[state.holdingBox.productId];
    const maxQty = state.holdingBox.capacity || prod.boxQty || ITEMS_PER_BOX;
    hudHolding.textContent = `${prod.shortName || prod.name} ${state.holdingBox.remaining}/${maxQty}`;
  }

  hudPushingBadge.classList.toggle('hidden', !state.pushingCart);

  if (hudDeptList) {
    const totals = {};
    const stocked = {};
    DEPARTMENT_ORDER.forEach((d) => {
      totals[d] = 0;
      stocked[d] = 0;
    });
    shelfZones.forEach((z) => {
      const d = z.dept || PRODUCTS[z.productId]?.dept || 'grocery';
      if (totals[d] === undefined) return;
      z.slots.forEach((s) => {
        totals[d] += 1;
        if (s.occupied) stocked[d] += 1;
      });
    });

    hudDeptList.innerHTML = DEPARTMENT_ORDER.map((d) => {
      const dept = DEPARTMENTS[d];
      const cur = stocked[d];
      const tot = totals[d];
      const doneCls = tot > 0 && cur >= tot ? ' done' : '';
      return `<div class="hud-dept-row${doneCls}">`
        + `<span class="hud-dept-name"><span class="hud-dept-dot" style="background:${dept.color}"></span>${dept.shortName}</span>`
        + `<span class="hud-dept-count mono">${cur}/${tot}</span>`
        + `</div>`;
    }).join('');
  }
}

/* =========================================================
 * Raycaster ターゲット判定とハイライト
 * ========================================================= */
const raycaster = new THREE.Raycaster();
const centerNDC = new THREE.Vector2(0, 0);

function clearHighlights() {
  state.highlightedMeshes.forEach((m) => {
    const mats = Array.isArray(m.material) ? m.material : [m.material];
    mats.forEach((mat) => {
      if (mat && mat.emissive) mat.emissive.setHex(0x000000);
    });
  });
  state.highlightedMeshes = [];
}

function applyHighlight(mesh) {
  if (!mesh) return;
  const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
  mats.forEach((mat) => {
    if (mat && mat.emissive) mat.emissive.setHex(0x233029);
  });
  state.highlightedMeshes.push(mesh);
}

function evaluateTarget() {
  clearHighlights();
  state.targetInfo = null;

  if (!controls.isLocked || state.completed) {
    hudPrompt.classList.add('hidden');
    crosshairEl.classList.remove('active');
    return;
  }

  if (state.pushingCart) {
    hudPrompt.textContent = '[E] 台車を停める';
    hudPrompt.classList.remove('hidden');
    crosshairEl.classList.remove('active');
    return;
  }

  raycaster.setFromCamera(centerNDC, camera);
  raycaster.far = INTERACT_RANGE;

  const candidates = [];
  state.boxes.forEach((b) => {
    if (b.location !== 'held' && b.location !== 'recycled') {
      candidates.push(b.mesh);
    }
  });
  if (state.cart) candidates.push(state.cart.hitMesh);
  shelfZones.forEach((z) => candidates.push(z.hitMesh));
  recycleHitMeshes.forEach((m) => candidates.push(m));

  const hits = raycaster.intersectObjects(candidates, false);
  let promptText = '';

  if (hits.length > 0) {
    let picked = hits[0];
    if (!state.holdingBox) {
      // 台車の大型当たり判定ボックスが手前でヒットしても、視線上に台車上の箱があれば箱を優先
      if (picked.object.userData.interactType === 'cart') {
        const cartBoxHit = hits.find(
          (h) => h.object.userData.interactType === 'box' && h.object.userData.box.location === 'cart'
        );
        if (cartBoxHit) picked = cartBoxHit;
      }
    } else {
      const boxHit = picked.object.userData.interactType === 'box' ? picked.object.userData.box : null;
      if (boxHit && boxHit.location === 'cart') {
        picked = { object: state.cart.hitMesh, distance: picked.distance };
      } else if (picked.object.userData.interactType === 'box') {
        const alt = hits.find((h) => h.object.userData.interactType !== 'box');
        if (alt) picked = alt;
      }
    }

    const ud = picked.object.userData;

    if (!state.holdingBox) {
      if (ud.interactType === 'box') {
        const b = ud.box;
        const label = b.isEmpty ? '空箱' : `${PRODUCTS[b.productId].shortName}の箱`;
        state.targetInfo = { type: 'box', box: b, onCart: b.location === 'cart' };
        promptText = b.location === 'cart'
          ? `[左クリック] ${label}を取る  /  [E] 台車を押す`
          : `[左クリック] ${label}を持つ`;
        applyHighlight(b.mesh);
      } else if (ud.interactType === 'cart') {
        state.targetInfo = { type: 'cart' };
        promptText = '[E] 台車を押す';
        applyHighlight(state.cart.deck);
      } else if (ud.interactType === 'shelf') {
        const zone = ud.zone;
        const prod = PRODUCTS[zone.productId];
        const dept = DEPARTMENTS[prod.dept] || DEPARTMENTS.grocery;
        const emptyCount = zone.slots.filter((s) => !s.occupied).length;
        promptText = emptyCount > 0
          ? `${prod.shortName} (空き ${emptyCount}) — ${dept.backyardName}から補充`
          : `${prod.shortName}区画は補充済み`;
        applyHighlight(zone.popMesh);
      }
    } else {
      const held = state.holdingBox;
      if (ud.interactType === 'cart') {
        const full = countCartBoxes() >= MAX_CART_SLOTS;
        state.targetInfo = { type: 'cart' };
        promptText = full ? '台車が満杯です (6/6)' : `[左クリック] 台車に積む (${countCartBoxes()}/${MAX_CART_SLOTS})`;
        applyHighlight(state.cart.deck);
      } else if (ud.interactType === 'shelf') {
        const zone = ud.zone;
        const prod = PRODUCTS[zone.productId];
        state.targetInfo = { type: 'shelf', zone };
        if (held.isEmpty) {
          promptText = '空箱はバックヤードの回収カゴへ';
        } else if (zone.productId !== held.productId) {
          const heldProd = PRODUCTS[held.productId];
          promptText = `${prod.shortName}区画（保持中：${heldProd.shortName}）`;
        } else {
          const emptyCount = zone.slots.filter((s) => !s.occupied).length;
          promptText = emptyCount > 0
            ? `[左クリック / 長押し] ${prod.shortName}を陳列 (残 ${held.remaining})`
            : `${prod.shortName}区画は補充済み`;
        }
        applyHighlight(zone.popMesh);
      } else if (ud.interactType === 'recycle') {
        state.targetInfo = { type: 'recycle', worldCenter: ud.worldCenter };
        promptText = held.isEmpty ? '[左クリック] 空箱を回収する' : '中身が残っている箱は回収できません';
        applyHighlight(ud.highlightTarget);
      }
    }
  }

  if (promptText) {
    hudPrompt.textContent = promptText;
    hudPrompt.classList.remove('hidden');
    crosshairEl.classList.add('active');
  } else {
    hudPrompt.classList.add('hidden');
    crosshairEl.classList.remove('active');
  }
}

/* =========================================================
 * インタラクション
 * ========================================================= */
function handlePrimaryAction() {
  if (!controls.isLocked || state.completed) return;

  if (state.pushingCart) {
    showNotice('台車を停めてから操作してください ([E])');
    return;
  }

  const info = state.targetInfo;
  if (!info) return;

  if (!state.holdingBox && info.type === 'box') {
    const box = info.box;
    if (box.location === 'cart' && box.cartSlotIndex >= 0) {
      const col = state.cart.slotOffsets[box.cartSlotIndex].col;
      state.cartSlots[box.cartSlotIndex] = null;
      box.cartSlotIndex = -1;
      compactCartColumn(col);
    }
    box.location = 'held';
    box.snapInstant = false;
    state.holdingBox = box;
    sfx.pickup();
    updateHUD();
    return;
  }

  if (state.holdingBox && info.type === 'cart') {
    const freeIdx = state.cartSlots.findIndex((s) => s === null);
    if (freeIdx === -1) {
      sfx.error();
      showNotice('台車は最大6箱までです');
      return;
    }
    const box = state.holdingBox;
    state.holdingBox = null;
    box.location = 'cart';
    box.cartSlotIndex = freeIdx;
    box.snapInstant = false;
    state.cartSlots[freeIdx] = box;
    sfx.placeOnCart();
    updateHUD();
    return;
  }

  if (state.holdingBox && info.type === 'shelf') {
    const held = state.holdingBox;
    const zone = info.zone;

    if (held.isEmpty) {
      sfx.error();
      showNotice('空箱です。バックヤードで回収してください');
      return;
    }
    if (zone.productId !== held.productId) {
      sfx.error();
      showNotice('陳列場所が違います');
      return;
    }
    const freeSlot = zone.slots.find((s) => !s.occupied);
    if (!freeSlot) {
      sfx.error();
      showNotice('この区画は補充済みです');
      return;
    }

    freeSlot.occupied = true;
    freeSlot.marker.visible = false;

    const itemMesh = createProductMesh(held.productId);
    itemMesh.position.copy(held.mesh.position);
    itemMesh.rotation.y = freeSlot.rotY;
    scene.add(itemMesh);
    freeSlot.mesh = itemMesh;

    state.flyingItems.push({
      mesh: itemMesh,
      start: held.mesh.position.clone(),
      end: freeSlot.pos.clone(),
      t: 0,
      duration: 0.24,
    });

    held.remaining -= 1;
    state.stockedCount += 1;
    state.holdRecoil = 1.0;
    sfx.stockItem(held.productId);

    if (held.remaining <= 0) {
      convertBoxToEmpty(held);
    }

    updateHUD();

    if (state.stockedCount >= state.totalSlots) {
      completeShift();
    }
    return;
  }

  if (state.holdingBox && info.type === 'recycle') {
    const held = state.holdingBox;
    if (!held.isEmpty) {
      sfx.error();
      showNotice('中身が残っています');
      return;
    }

    state.holdingBox = null;
    held.location = 'recycled';
    state.recycledCount += 1;
    sfx.recycle();

    state.flyingRecycles.push({
      mesh: held.mesh,
      start: held.mesh.position.clone(),
      end: info.worldCenter.clone(),
      t: 0,
      duration: 0.28,
    });

    showNotice(`空箱を回収しました (${state.recycledCount}箱)`, true);
    updateHUD();
  }
}

function handleDropBoxToFloor() {
  if (!controls.isLocked || state.completed || !state.holdingBox || state.pushingCart) return;

  const box = state.holdingBox;
  const forward = new THREE.Vector3();
  camera.getWorldDirection(forward);
  forward.y = 0;
  if (forward.lengthSq() < 1e-4) forward.set(0, 0, -1);
  forward.normalize();

  const pPos = playerObject.position;
  const dropX = pPos.x + forward.x * 0.9;
  const dropZ = pPos.z + forward.z * 0.9;

  if (collidesObstacles(dropX, dropZ, 0.28)) {
    sfx.error();
    showNotice('ここには置けません');
    return;
  }

  state.holdingBox = null;
  box.location = 'floor';
  box.targetPos.set(dropX, getBoxCurrentHeight(box) / 2, dropZ);
  const yaw = Math.atan2(forward.x, forward.z);
  box.targetQuat.setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
  box.snapInstant = false;
  sfx.placeOnCart();
  updateHUD();
}

function handleToggleCart() {
  if (!controls.isLocked || state.completed) return;

  if (state.pushingCart) {
    state.pushingCart = false;
    sfx.cartToggle(false);
    updateHUD();
    return;
  }

  if (state.holdingBox) {
    sfx.error();
    showNotice('箱を置いてから台車を押してください');
    return;
  }

  const info = state.targetInfo;
  if (info && (info.type === 'cart' || (info.type === 'box' && info.onCart))) {
    state.pushingCart = true;
    sfx.cartToggle(true);
    updateHUD();
  }
}

function completeShift() {
  state.completed = true;
  state.pushingCart = false;
  sfx.complete();
  updateHUD();

  resultTime.textContent = formatTime(state.elapsedSec);
  resultStocked.textContent = `${state.stockedCount} / ${state.totalSlots}`;
  resultRecycled.textContent = `${state.recycledCount}`;

  controls.unlock();
  hudEl.classList.add('hidden');
  startOverlay.classList.add('hidden');
  resultOverlay.classList.remove('hidden');
}

/* =========================================================
 * フレーム更新
 * ========================================================= */
const tmpForward = new THREE.Vector3();
const tmpRight = new THREE.Vector3();
const tmpMove = new THREE.Vector3();
const tmpHoldOffset = new THREE.Vector3();
const tmpWorldPos = new THREE.Vector3();
const tmpWorldQuat = new THREE.Quaternion();
const tmpEuler = new THREE.Euler(0, 0, 0, 'YXZ');

function updateMovement(dt) {
  if (!controls.isLocked || state.completed) return;

  const playerObj = playerObject;
  camera.getWorldDirection(tmpForward);
  tmpForward.y = 0;
  if (tmpForward.lengthSq() > 1e-6) tmpForward.normalize();
  tmpRight.crossVectors(tmpForward, THREE.Object3D.DEFAULT_UP).normalize();

  tmpMove.set(0, 0, 0);
  if (keys.forward) tmpMove.add(tmpForward);
  if (keys.backward) tmpMove.sub(tmpForward);
  if (keys.right) tmpMove.add(tmpRight);
  if (keys.left) tmpMove.sub(tmpRight);

  const speed = state.pushingCart ? 3.45 : state.holdingBox ? 3.9 : 4.6;
  let movedDist = 0;

  if (tmpMove.lengthSq() > 0) {
    tmpMove.normalize().multiplyScalar(speed * dt);
    const oldX = playerObj.position.x;
    const oldZ = playerObj.position.z;

    const nextX = oldX + tmpMove.x;
    const nextZ = oldZ + tmpMove.z;

    if (state.pushingCart && state.cart) {
      const cartDist = 1.28;
      const candCartX = nextX + tmpForward.x * cartDist;
      const candCartZ = nextZ + tmpForward.z * cartDist;

      if (!collidesObstacles(nextX, oldZ, PLAYER_RADIUS) && !collidesObstacles(candCartX, state.cart.group.position.z, CART_RADIUS)) {
        playerObj.position.x = nextX;
      }
      if (!collidesObstacles(playerObj.position.x, nextZ, PLAYER_RADIUS) && !collidesObstacles(state.cart.group.position.x, candCartZ, CART_RADIUS)) {
        playerObj.position.z = nextZ;
      }
    } else {
      if (isPlayerPosValid(nextX, oldZ)) playerObj.position.x = nextX;
      if (isPlayerPosValid(playerObj.position.x, nextZ)) playerObj.position.z = nextZ;
    }

    movedDist = Math.hypot(playerObj.position.x - oldX, playerObj.position.z - oldZ);
  }

  if (movedDist > 0.0005) {
    state.walkPhase += dt * (state.pushingCart ? 7.5 : 9.5);
    state.stepAccum += movedDist;
    if (state.stepAccum >= 1.25) {
      state.stepAccum = 0;
      sfx.footstep(state.pushingCart);
    }
    // ごく控えめな歩行ヘッドボブ（酔い防止のため微小）
    playerObj.position.y = EYE_HEIGHT + Math.sin(state.walkPhase * 2) * 0.014;
  } else {
    playerObj.position.y = THREE.MathUtils.lerp(playerObj.position.y, EYE_HEIGHT, 1 - Math.exp(-10 * dt));
  }

  if (state.pushingCart && state.cart) {
    const cartDist = 1.28;
    const desiredX = playerObj.position.x + tmpForward.x * cartDist;
    const desiredZ = playerObj.position.z + tmpForward.z * cartDist;
    const alpha = 1 - Math.exp(-11 * dt);

    const curX = state.cart.group.position.x;
    const curZ = state.cart.group.position.z;
    const stepX = THREE.MathUtils.lerp(curX, desiredX, alpha);
    const stepZ = THREE.MathUtils.lerp(curZ, desiredZ, alpha);

    if (!collidesObstacles(stepX, curZ, CART_RADIUS)) {
      state.cart.group.position.x = stepX;
    }
    if (!collidesObstacles(state.cart.group.position.x, stepZ, CART_RADIUS)) {
      state.cart.group.position.z = stepZ;
    }

    const targetYaw = Math.atan2(-tmpForward.x, -tmpForward.z);
    const targetQuat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), targetYaw);
    state.cart.group.quaternion.slerp(targetQuat, 1 - Math.exp(-10 * dt));
  }
}

function updateBoxesAndAnimations(dt) {
  const lerpAlpha = 1 - Math.exp(-16 * dt);
  state.holdRecoil = Math.max(0, state.holdRecoil - dt * 6.5);

  state.boxes.forEach((box) => {
    if (box.location === 'recycled') return;

    if (box.location === 'held') {
      const bobY = Math.sin(state.walkPhase * 2) * 0.012;
      const bobX = Math.cos(state.walkPhase) * 0.008;
      const recoilPush = state.holdRecoil * 0.06;
      tmpHoldOffset.set(0.32 + bobX, -0.3 + bobY + recoilPush * 0.4, -0.68 - recoilPush);
      camera.localToWorld(tmpHoldOffset);
      box.mesh.position.lerp(tmpHoldOffset, lerpAlpha);

      camera.getWorldQuaternion(tmpWorldQuat);
      tmpEuler.setFromQuaternion(tmpWorldQuat, 'YXZ');
      tmpEuler.x = 0.06 - state.holdRecoil * 0.16;
      tmpEuler.z = 0;
      tmpWorldQuat.setFromEuler(tmpEuler);
      box.mesh.quaternion.slerp(tmpWorldQuat, lerpAlpha);
      return;
    }

    if (box.location === 'cart' && state.cart && box.cartSlotIndex >= 0) {
      const localPos = getCartSlotLocalPos(box.cartSlotIndex);
      tmpWorldPos.copy(localPos).applyMatrix4(state.cart.group.matrixWorld);
      if (box.snapInstant) {
        box.mesh.position.copy(tmpWorldPos);
        box.mesh.quaternion.copy(state.cart.group.quaternion);
        box.snapInstant = false;
      } else {
        box.mesh.position.lerp(tmpWorldPos, lerpAlpha);
        box.mesh.quaternion.slerp(state.cart.group.quaternion, lerpAlpha);
      }
      return;
    }

    if (box.snapInstant) {
      box.mesh.position.copy(box.targetPos);
      box.mesh.quaternion.copy(box.targetQuat);
      box.snapInstant = false;
    } else {
      box.mesh.position.lerp(box.targetPos, lerpAlpha);
      box.mesh.quaternion.slerp(box.targetQuat, lerpAlpha);
    }
  });

  for (let i = state.flyingItems.length - 1; i >= 0; i--) {
    const f = state.flyingItems[i];
    f.t += dt / f.duration;
    const p = Math.min(1, f.t);
    const ease = 1 - Math.pow(1 - p, 3);
    f.mesh.position.lerpVectors(f.start, f.end, ease);
    f.mesh.position.y += Math.sin(p * Math.PI) * 0.16;
    if (p >= 1) {
      f.mesh.position.copy(f.end);
      state.flyingItems.splice(i, 1);
    }
  }

  for (let i = state.flyingRecycles.length - 1; i >= 0; i--) {
    const f = state.flyingRecycles[i];
    f.t += dt / f.duration;
    const p = Math.min(1, f.t);
    f.mesh.position.lerpVectors(f.start, f.end, p);
    f.mesh.position.y += Math.sin(p * Math.PI) * 0.25;
    const s = Math.max(0.05, 1 - p * 0.75);
    f.mesh.scale.setScalar(s);
    if (p >= 1) {
      dynamicRoot.remove(f.mesh);
      state.flyingRecycles.splice(i, 1);
    }
  }

  const pPos = playerObject.position;
  const cPos = state.cart ? state.cart.group.position : null;
  curtainStrips.forEach((strip) => {
    let targetAngle = 0;
    const axis = strip.axis || 'z';
    const curtainZ = strip.z !== undefined ? strip.z : -6.0;
    const curtainX = strip.x !== undefined ? strip.x : 0;
    const checkActor = (ax, az) => {
      if (axis === 'x') {
        const dx = ax - curtainX;
        const dz = Math.abs(az - curtainZ);
        if (Math.abs(dx) < 0.75 && dz < 0.55) {
          const push = (1 - Math.abs(dx) / 0.75) * 0.65;
          targetAngle = dx >= 0 ? push : -push;
        }
      } else {
        const dz = az - curtainZ;
        const dx = Math.abs(ax - curtainX);
        if (Math.abs(dz) < 0.75 && dx < 0.55) {
          const push = (1 - Math.abs(dz) / 0.75) * 0.65;
          targetAngle = dz >= 0 ? -push : push;
        }
      }
    };
    checkActor(pPos.x, pPos.z);
    if (cPos) checkActor(cPos.x, cPos.z);
    strip.angle = THREE.MathUtils.lerp(strip.angle, targetAngle, 1 - Math.exp(-8 * dt));
    if (axis === 'x') {
      strip.pivot.rotation.z = strip.angle;
    } else {
      strip.pivot.rotation.x = strip.angle;
    }
  });

  // 自動ドア開閉アニメーション（人感センサー反応）
  autoDoors.forEach((door) => {
    const checkNear = (ax, az) => {
      const dx = Math.abs(ax - door.centerX);
      const dz = Math.abs(az - door.centerZ);
      return dx < 2.2 && dz < door.sensorRange;
    };
    const shouldOpen = checkNear(pPos.x, pPos.z) || (cPos && checkNear(cPos.x, cPos.z));
    if (shouldOpen !== Boolean(door.wasOpen)) {
      door.wasOpen = shouldOpen;
      if (controls.isLocked) sfx.autoDoor(shouldOpen);
    }
    const target = shouldOpen ? 1 : 0;
    door.progress = THREE.MathUtils.lerp(door.progress, target, 1 - Math.exp(-6.5 * dt));
    const offset = door.closedOffset + door.openDist * door.progress;
    door.leftLeaf.position.x = -offset;
    door.rightLeaf.position.x = offset;
  });
}

/* =========================================================
 * イベントリスナー
 * ========================================================= */
startBtn.addEventListener('click', () => {
  sfx.ensure();
  controls.lock();
});

restartBtn.addEventListener('click', () => {
  sfx.ensure();
  resetGame();
  resultOverlay.classList.add('hidden');
  controls.lock();
});

controls.addEventListener('lock', () => {
  state.started = true;
  startOverlay.classList.add('hidden');
  resultOverlay.classList.add('hidden');
  hudEl.classList.remove('hidden');
  startBtn.textContent = 'シフトに戻る';
});

controls.addEventListener('unlock', () => {
  keys.forward = keys.backward = keys.left = keys.right = false;
  state.isPrimaryHeld = false;
  state.autoStockCooldown = 0;
  if (!state.completed) {
    hudEl.classList.add('hidden');
    startOverlay.classList.remove('hidden');
  }
});

window.addEventListener('keydown', (e) => {
  switch (e.code) {
    case 'KeyW':
    case 'ArrowUp':
      keys.forward = true;
      break;
    case 'KeyS':
    case 'ArrowDown':
      keys.backward = true;
      break;
    case 'KeyA':
    case 'ArrowLeft':
      keys.left = true;
      break;
    case 'KeyD':
    case 'ArrowRight':
      keys.right = true;
      break;
    case 'KeyE':
      if (!e.repeat) handleToggleCart();
      break;
    case 'KeyQ':
      if (!e.repeat) handleDropBoxToFloor();
      break;
  }
});

window.addEventListener('keyup', (e) => {
  switch (e.code) {
    case 'KeyW':
    case 'ArrowUp':
      keys.forward = false;
      break;
    case 'KeyS':
    case 'ArrowDown':
      keys.backward = false;
      break;
    case 'KeyA':
    case 'ArrowLeft':
      keys.left = false;
      break;
    case 'KeyD':
    case 'ArrowRight':
      keys.right = false;
      break;
  }
});

window.addEventListener('mousedown', (e) => {
  if (!controls.isLocked) return;
  if (e.button === 0) {
    const canHoldStock = Boolean(
      state.holdingBox &&
      !state.holdingBox.isEmpty &&
      !state.pushingCart &&
      state.targetInfo &&
      state.targetInfo.type === 'shelf' &&
      state.targetInfo.zone.productId === state.holdingBox.productId
    );
    handlePrimaryAction();
    if (canHoldStock) {
      state.isPrimaryHeld = true;
      state.autoStockCooldown = 0.22;
    } else {
      state.isPrimaryHeld = false;
    }
  } else if (e.button === 2) {
    handleDropBoxToFloor();
  }
});

window.addEventListener('mouseup', (e) => {
  if (e.button === 0) {
    state.isPrimaryHeld = false;
    state.autoStockCooldown = 0;
  }
});

window.addEventListener('blur', () => {
  state.isPrimaryHeld = false;
  state.autoStockCooldown = 0;
});

window.addEventListener('contextmenu', (e) => {
  if (controls.isLocked) e.preventDefault();
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

/* =========================================================
 * 起動
 * ========================================================= */
const worldRefs = buildSupermarketWorld({
  scene,
  addObstacle,
  curtainStrips,
  shelfZones,
  rackSlots,
  autoDoors,
});
recycleHitMeshes = worldRefs.recycleHitMeshes || [];

resetGame();

let lastTime = performance.now();
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  if (controls.isLocked && !state.completed) {
    state.elapsedSec += dt;
    hudTimer.textContent = formatTime(state.elapsedSec);
  }

  if (state.noticeTimer > 0) {
    state.noticeTimer -= dt;
    if (state.noticeTimer <= 0) {
      hudNotice.classList.add('hidden');
    }
  }

  updateMovement(dt);
  if (state.cart) state.cart.group.updateMatrixWorld(true);
  updateBoxesAndAnimations(dt);
  dynamicRoot.updateMatrixWorld(true);
  evaluateTarget();

  // 左クリック長押しによる連続陳列
  if (
    state.isPrimaryHeld &&
    controls.isLocked &&
    !state.completed &&
    !state.pushingCart &&
    state.holdingBox &&
    !state.holdingBox.isEmpty &&
    state.targetInfo &&
    state.targetInfo.type === 'shelf' &&
    state.targetInfo.zone.productId === state.holdingBox.productId &&
    state.targetInfo.zone.slots.some((s) => !s.occupied)
  ) {
    state.autoStockCooldown -= dt;
    if (state.autoStockCooldown <= 0) {
      handlePrimaryAction();
      state.autoStockCooldown = 0.1;
    }
  }

  renderer.render(scene, camera);
}

requestAnimationFrame(animate);
