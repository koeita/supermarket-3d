import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

/* =========================================================
 * 定数・商品定義
 * ========================================================= */
const EYE_HEIGHT = 1.62;
const PLAYER_RADIUS = 0.34;
const CART_RADIUS = 0.48;
const INTERACT_RANGE = 3.4;
const MAX_CART_SLOTS = 6;
const ITEMS_PER_BOX = 4;

const BOX_SIZE = { w: 0.44, h: 0.28, d: 0.36 };
const FLAT_BOX_H = 0.065;

const PRODUCTS = {
  greentea: {
    id: 'greentea',
    name: '緑茶',
    sub: '500ml',
    price: '¥108',
    color: '#2e8b57',
    lightColor: '#d9efe2',
    darkColor: '#1d5c39',
    textColor: '#ffffff',
  },
  chips: {
    id: 'chips',
    name: 'ポテトチップス',
    shortName: 'ポテチ',
    sub: 'うすしお',
    price: '¥148',
    color: '#c94338',
    lightColor: '#f7dfdd',
    darkColor: '#8d2a22',
    textColor: '#ffffff',
  },
  noodle: {
    id: 'noodle',
    name: 'カップ麺',
    sub: 'しょうゆ',
    price: '¥198',
    color: '#d4941d',
    lightColor: '#f9edd3',
    darkColor: '#8f610f',
    textColor: '#1b2025',
  },
};

/* =========================================================
 * 軽量 Web Audio 効果音（物理寄りの控えめな音色）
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
      // 音声初期化失敗時は無音で続行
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
    const base = productId === 'greentea' ? 420 : productId === 'chips' ? 500 : 370;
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
 * Canvas 動的テクスチャ生成ユーティリティ
 * ========================================================= */
function makeTileTexture(baseHex, lineHex, cells = 4, noiseAlpha = 0.03) {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  // 微細な質感
  for (let i = 0; i < 1600; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    ctx.fillStyle = i % 2 === 0 ? `rgba(0,0,0,${noiseAlpha})` : `rgba(255,255,255,${noiseAlpha})`;
    ctx.fillRect(x, y, 2, 2);
  }

  ctx.strokeStyle = lineHex;
  ctx.lineWidth = 2;
  const step = size / cells;
  for (let i = 0; i <= cells; i++) {
    const p = i * step;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function makeSignTexture(title, subtitle, bgColor, fgColor, accentColor = null) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 160;
  const ctx = c.getContext('2d');

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, c.width, c.height);

  if (accentColor) {
    ctx.fillStyle = accentColor;
    ctx.fillRect(0, 0, 18, c.height);
    ctx.fillRect(c.width - 18, 0, 18, c.height);
  }

  ctx.strokeStyle = 'rgba(0,0,0,0.16)';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, c.width - 6, c.height - 6);

  ctx.fillStyle = fgColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 48px "Noto Sans JP", sans-serif';
  ctx.fillText(title, c.width / 2, subtitle ? 64 : 82);

  if (subtitle) {
    ctx.font = '600 24px "Roboto Mono", "Noto Sans JP", sans-serif';
    ctx.globalAlpha = 0.88;
    ctx.fillText(subtitle, c.width / 2, 118);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBoxSideTexture(product, isTop = false) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext('2d');

  // クラフトダンボール地
  ctx.fillStyle = '#b98d5c';
  ctx.fillRect(0, 0, c.width, c.height);

  // 繊維のムラ
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(90,58,28,0.06)' : 'rgba(255,235,205,0.05)';
    ctx.fillRect(Math.random() * c.width, Math.random() * c.height, 8, 2);
  }

  if (isTop) {
    // 合わせ目とクラフトテープ
    ctx.fillStyle = 'rgba(72, 46, 22, 0.25)';
    ctx.fillRect(0, c.height / 2 - 2, c.width, 4);
    ctx.fillStyle = 'rgba(222, 198, 152, 0.72)';
    ctx.fillRect(0, c.height / 2 - 24, c.width, 48);

    // カテゴリ色帯
    ctx.fillStyle = product.color;
    ctx.fillRect(28, 24, 150, 38);
    ctx.fillStyle = product.textColor;
    ctx.font = '700 22px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(product.shortName || product.name, 103, 44);
  } else {
    // 側面帯ラベル
    ctx.fillStyle = product.color;
    ctx.fillRect(0, 124, c.width, 128);

    ctx.fillStyle = product.textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 54px "Noto Sans JP", sans-serif';
    ctx.fillText(product.shortName || product.name, c.width / 2, 172);

    ctx.font = '700 26px "Roboto Mono", "Noto Sans JP", sans-serif';
    ctx.fillText(`${product.sub}  ×${ITEMS_PER_BOX}`, c.width / 2, 224);

    // 運送マーク風の枠
    ctx.strokeStyle = 'rgba(48, 32, 16, 0.55)';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, 96, 68);
    ctx.fillStyle = 'rgba(48, 32, 16, 0.65)';
    ctx.font = '700 22px "Roboto Mono", sans-serif';
    ctx.fillText('CASE', 72, 58);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeEmptyBoxTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#9c7850';
  ctx.fillRect(0, 0, c.width, c.height);

  // 折り畳み線
  ctx.strokeStyle = 'rgba(55, 36, 18, 0.45)';
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, c.width - 36, c.height - 36);
  ctx.beginPath();
  ctx.moveTo(18, c.height / 2);
  ctx.lineTo(c.width - 18, c.height / 2);
  ctx.stroke();

  // 空箱スタンプ
  ctx.strokeStyle = '#334155';
  ctx.fillStyle = 'rgba(241, 245, 249, 0.85)';
  ctx.fillRect(146, 134, 220, 116);
  ctx.lineWidth = 6;
  ctx.strokeRect(146, 134, 220, 116);

  ctx.fillStyle = '#1e293b';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 46px "Noto Sans JP", sans-serif';
  ctx.fillText('空箱', c.width / 2, 176);
  ctx.font = '700 22px "Roboto Mono", sans-serif';
  ctx.fillText('EMPTY', c.width / 2, 222);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeProductLabelTexture(product) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');

  ctx.fillStyle = product.lightColor;
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = product.color;
  ctx.fillRect(0, 26, c.width, 76);

  ctx.fillStyle = product.textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 34px "Noto Sans JP", sans-serif';
  ctx.fillText(product.shortName || product.name, c.width / 2, 64);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* =========================================================
 * DOM 要素
 * ========================================================= */
const canvasRoot = document.getElementById('canvas-root');
const hudEl = document.getElementById('hud');
const hudStocked = document.getElementById('hud-stocked');
const hudProgressBar = document.getElementById('hud-progress-bar');
const hudTimer = document.getElementById('hud-timer');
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
 * Three.js 基本セットアップ
 * ========================================================= */
const scene = new THREE.Scene();
scene.background = new THREE.Color('#dfe5ec');
scene.fog = new THREE.Fog('#dfe5ec', 16, 30);

const camera = new THREE.PerspectiveCamera(
  68,
  window.innerWidth / window.innerHeight,
  0.08,
  60
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
canvasRoot.appendChild(renderer.domElement);

const controls = new PointerLockControls(camera, renderer.domElement);
const playerObject = controls.object || controls.getObject();
scene.add(playerObject);

/* =========================================================
 * 共通テクスチャ・マテリアルキャッシュ
 * ========================================================= */
const boxSideTextures = {};
const boxTopTextures = {};
const productLabelTextures = {};
for (const key of Object.keys(PRODUCTS)) {
  boxSideTextures[key] = makeBoxSideTexture(PRODUCTS[key], false);
  boxTopTextures[key] = makeBoxSideTexture(PRODUCTS[key], true);
  productLabelTextures[key] = makeProductLabelTexture(PRODUCTS[key]);
}
const emptyBoxTexture = makeEmptyBoxTexture();

/* =========================================================
 * ワールド状態・衝突配列・ゲーム状態
 * ========================================================= */
const obstacles = []; // { minX, maxX, minZ, maxZ }
const curtainStrips = []; // ビニールのれんアニメーション用
const shelfZones = []; // 売り場商品区画
const rackSlots = []; // バックヤード在庫ラックの初期スロット
let recycleHitMesh = null; // 空箱回収ボックス判定用
const dynamicRoot = new THREE.Group(); // リセット対象オブジェクト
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
  cartSlots: [], // 長さ6: null または boxEntity
  flyingItems: [], // 棚へ飛ぶ陳列アニメーション
  flyingRecycles: [], // 回収ボックスへ飛ぶ空箱アニメーション
  noticeTimer: 0,
  walkPhase: 0,
  targetInfo: null,
  highlightedMeshes: [],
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
 * 照明・店舗空間（バックヤード ＋ 売り場）の構築
 * ========================================================= */
function buildEnvironment() {
  const ambient = new THREE.AmbientLight('#f4f7fb', 0.72);
  scene.add(ambient);

  const hemi = new THREE.HemisphereLight('#ffffff', '#9aa4b0', 0.35);
  scene.add(hemi);

  // 売り場の主照明（明るい白色）
  const salesDirLight = new THREE.DirectionalLight('#fffdf8', 0.9);
  salesDirLight.position.set(2.5, 7.5, 4.5);
  salesDirLight.castShadow = true;
  salesDirLight.shadow.mapSize.set(2048, 2048);
  salesDirLight.shadow.camera.left = -8;
  salesDirLight.shadow.camera.right = 8;
  salesDirLight.shadow.camera.top = 8;
  salesDirLight.shadow.camera.bottom = -12;
  salesDirLight.shadow.bias = -0.0006;
  scene.add(salesDirLight);

  const salesFill1 = new THREE.PointLight('#fffef8', 1.4, 15, 1.5);
  salesFill1.position.set(-2.5, 3.3, 1.2);
  scene.add(salesFill1);

  const salesFill2 = new THREE.PointLight('#fffef8', 1.4, 15, 1.5);
  salesFill2.position.set(2.5, 3.3, 1.2);
  scene.add(salesFill2);

  // バックヤード照明（やや寒色系）
  const backLight = new THREE.PointLight('#ddeeff', 1.6, 13, 1.4);
  backLight.position.set(0, 3.3, -7.2);
  backLight.castShadow = true;
  backLight.shadow.bias = -0.0008;
  scene.add(backLight);

  // ---- 床 ----
  // 売り場タイル床（X: -6..6, Z: -4..6）
  const salesFloorTex = makeTileTexture('#ebe7dd', '#d4cec0', 4, 0.02);
  salesFloorTex.repeat.set(6, 5);
  const salesFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 10),
    new THREE.MeshStandardMaterial({ map: salesFloorTex, roughness: 0.72, metalness: 0.04 })
  );
  salesFloor.rotation.x = -Math.PI / 2;
  salesFloor.position.set(0, 0, 1);
  salesFloor.receiveShadow = true;
  scene.add(salesFloor);

  // バックヤードコンクリート床（X: -4..4, Z: -10..-4）
  const backFloorTex = makeTileTexture('#9ea4ab', '#868d95', 2, 0.05);
  backFloorTex.repeat.set(4, 3);
  const backFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 6),
    new THREE.MeshStandardMaterial({ map: backFloorTex, roughness: 0.9, metalness: 0.02 })
  );
  backFloor.rotation.x = -Math.PI / 2;
  backFloor.position.set(0, 0, -7);
  backFloor.receiveShadow = true;
  scene.add(backFloor);

  // ---- 天井と蛍光灯バー ----
  const ceilMatSales = new THREE.MeshStandardMaterial({ color: '#eef0f2', roughness: 0.95 });
  const ceilSales = new THREE.Mesh(new THREE.PlaneGeometry(12, 10), ceilMatSales);
  ceilSales.rotation.x = Math.PI / 2;
  ceilSales.position.set(0, 3.8, 1);
  scene.add(ceilSales);

  const ceilMatBack = new THREE.MeshStandardMaterial({ color: '#cfd6de', roughness: 0.95 });
  const ceilBack = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), ceilMatBack);
  ceilBack.rotation.x = Math.PI / 2;
  ceilBack.position.set(0, 3.8, -7);
  scene.add(ceilBack);

  const lampGeo = new THREE.BoxGeometry(1.6, 0.06, 0.16);
  const lampSalesMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const lampBackMat = new THREE.MeshBasicMaterial({ color: '#e6f2ff' });

  [
    [-2.5, -1.2],
    [2.5, -1.2],
    [-2.5, 2.2],
    [2.5, 2.2],
  ].forEach(([lx, lz]) => {
    const bar = new THREE.Mesh(lampGeo, lampSalesMat);
    bar.position.set(lx, 3.74, lz);
    scene.add(bar);
  });

  [
    [-1.8, -6.2],
    [1.8, -6.2],
    [0, -8.4],
  ].forEach(([lx, lz]) => {
    const bar = new THREE.Mesh(lampGeo, lampBackMat);
    bar.position.set(lx, 3.74, lz);
    scene.add(bar);
  });

  // ---- 壁 ----
  const salesWallMat = new THREE.MeshStandardMaterial({ color: '#f3f1ec', roughness: 0.88 });
  const backWallMat = new THREE.MeshStandardMaterial({ color: '#c4cbd3', roughness: 0.92 });
  const accentBandMat = new THREE.MeshStandardMaterial({ color: '#2e8b57', roughness: 0.65 });

  function addWall(w, h, d, x, y, z, mat, collider = true) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    scene.add(mesh);
    if (collider) {
      addObstacle(x - w / 2, x + w / 2, z - d / 2, z + d / 2);
    }
    return mesh;
  }

  // 売り場外壁（左右・手前）
  addWall(0.24, 3.8, 10.2, -6.12, 1.9, 1.0, salesWallMat);
  addWall(0.24, 3.8, 10.2, 6.12, 1.9, 1.0, salesWallMat);
  addWall(12.4, 3.8, 0.24, 0, 1.9, 6.12, salesWallMat);

  // 売り場の緑アクセント帯
  const bandGeoX = new THREE.BoxGeometry(0.04, 0.18, 10);
  const bandL = new THREE.Mesh(bandGeoX, accentBandMat);
  bandL.position.set(-5.98, 2.75, 1);
  scene.add(bandL);
  const bandR = new THREE.Mesh(bandGeoX, accentBandMat);
  bandR.position.set(5.98, 2.75, 1);
  scene.add(bandR);

  // バックヤード外壁（奥・左右）
  addWall(8.4, 3.8, 0.24, 0, 1.9, -10.12, backWallMat);
  addWall(0.24, 3.8, 6.2, -4.12, 1.9, -7.0, backWallMat);
  addWall(0.24, 3.8, 6.2, 4.12, 1.9, -7.0, backWallMat);

  // 売り場とバックヤードの仕切り壁（Z = -4.0、中央 X: -1.35 .. +1.35 を開口）
  addWall(4.75, 3.8, 0.26, -3.725, 1.9, -4.0, salesWallMat);
  addWall(4.75, 3.8, 0.26, 3.725, 1.9, -4.0, salesWallMat);
  // 開口部上の垂れ壁（衝突なし）
  addWall(2.7, 1.35, 0.26, 0, 3.125, -4.0, salesWallMat, false);

  // バックヤードの左右外側の立ち入り不可領域（角すり抜け防止）
  addObstacle(-6.5, -4.0, -10.5, -3.85);
  addObstacle(4.0, 6.5, -10.5, -3.85);

  // 開口部フレーム＋「バックヤード」案内板
  const frameMat = new THREE.MeshStandardMaterial({ color: '#454e58', roughness: 0.5, metalness: 0.4 });
  const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.46, 0.3), frameMat);
  jambL.position.set(-1.35, 1.23, -4.0);
  scene.add(jambL);
  const jambR = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.46, 0.3), frameMat);
  jambR.position.set(1.35, 1.23, -4.0);
  scene.add(jambR);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.1, 0.3), frameMat);
  lintel.position.set(0, 2.48, -4.0);
  scene.add(lintel);

  const backSignTex = makeSignTexture('バックヤード', 'STAFF ONLY / STOCK', '#22313f', '#f4f6f8', '#2e8b57');
  const backSign = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.52, 0.05),
    new THREE.MeshStandardMaterial({ map: backSignTex, roughness: 0.5 })
  );
  backSign.position.set(0, 2.95, -3.84);
  scene.add(backSign);

  // 半透明ビニールのれん（短冊8枚）
  const stripMat = new THREE.MeshStandardMaterial({
    color: '#d8ecf5',
    transparent: true,
    opacity: 0.36,
    roughness: 0.2,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const stripCount = 8;
  const stripW = 2.52 / stripCount;
  for (let i = 0; i < stripCount; i++) {
    const pivot = new THREE.Group();
    const sx = -1.26 + stripW * (i + 0.5);
    pivot.position.set(sx, 2.44, -4.0);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(stripW - 0.02, 2.15, 0.012), stripMat);
    strip.position.y = -1.075;
    pivot.add(strip);
    scene.add(pivot);
    curtainStrips.push({ pivot, x: sx, angle: 0 });
  }

  // ---- バックヤード設備：スチールラック（在庫棚） ----
  buildBackyardRack();

  // ---- バックヤード設備：空箱回収ボックス ----
  buildRecycleBin();

  // ---- 売り場設備：ゴンドラ陳列棚 & 店舗装飾 ----
  buildSalesGondolas();
  buildCheckoutDecor();
}

function buildBackyardRack() {
  const rackX = 0;
  const rackZ = -9.25;
  const rackW = 6.6;
  const rackD = 0.95;
  const rackH = 2.25;

  const steelMat = new THREE.MeshStandardMaterial({ color: '#5b6570', roughness: 0.45, metalness: 0.6 });
  const boardMat = new THREE.MeshStandardMaterial({ color: '#8f98a2', roughness: 0.7, metalness: 0.25 });

  // 支柱（4列 × 前後2本）
  const postXs = [-3.25, -1.08, 1.08, 3.25];
  const postZs = [rackZ - 0.42, rackZ + 0.42];
  const postGeo = new THREE.BoxGeometry(0.06, rackH, 0.06);
  for (const px of postXs) {
    for (const pz of postZs) {
      const post = new THREE.Mesh(postGeo, steelMat);
      post.position.set(px, rackH / 2, pz);
      post.castShadow = true;
      post.receiveShadow = true;
      scene.add(post);
    }
  }

  // 棚板（下段・中段・上段）
  const shelfYs = [0.22, 1.05, 1.9];
  const boardGeo = new THREE.BoxGeometry(rackW, 0.05, rackD);
  shelfYs.forEach((sy) => {
    const board = new THREE.Mesh(boardGeo, boardMat);
    board.position.set(rackX, sy, rackZ);
    board.castShadow = true;
    board.receiveShadow = true;
    scene.add(board);
  });

  // 各区画の上部カテゴリプレート
  const baySpecs = [
    { key: 'greentea', x: -2.16 },
    { key: 'chips', x: 0.0 },
    { key: 'noodle', x: 2.16 },
  ];
  baySpecs.forEach(({ key, x }) => {
    const prod = PRODUCTS[key];
    const tex = makeSignTexture(prod.shortName || prod.name, '在庫ラック', prod.color, prod.textColor);
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 0.34, 0.04),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 })
    );
    sign.position.set(x, 2.28, rackZ + 0.44);
    scene.add(sign);

    // 各カテゴリにつき初期在庫 3箱のスロットを登録（中段2箱＋下段1箱）
    const slotPositions = [
      new THREE.Vector3(x - 0.38, shelfYs[1] + 0.025, rackZ + 0.06),
      new THREE.Vector3(x + 0.38, shelfYs[1] + 0.025, rackZ + 0.06),
      new THREE.Vector3(x, shelfYs[0] + 0.025, rackZ + 0.06),
    ];
    slotPositions.forEach((pos) => {
      rackSlots.push({ productId: key, basePos: pos });
    });
  });

  // 衝突ボックス
  addObstacle(rackX - rackW / 2 - 0.05, rackX + rackW / 2 + 0.05, rackZ - rackD / 2 - 0.1, rackZ + rackD / 2 + 0.05);
}

function buildRecycleBin() {
  const binGroup = new THREE.Group();
  binGroup.position.set(3.18, 0, -6.2);
  scene.add(binGroup);

  const cageBlue = new THREE.MeshStandardMaterial({ color: '#245d8f', roughness: 0.5, metalness: 0.3 });
  const floorMat = new THREE.MeshStandardMaterial({ color: '#1b3e5e', roughness: 0.7 });

  const w = 1.05;
  const d = 1.3;
  const h = 0.96;

  // 底板
  const bottom = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), floorMat);
  bottom.position.y = 0.04;
  bottom.receiveShadow = true;
  binGroup.add(bottom);

  // 4本のコーナー支柱と横フレーム（メッシュカゴ風）
  const corners = [
    [-w / 2 + 0.03, -d / 2 + 0.03],
    [w / 2 - 0.03, -d / 2 + 0.03],
    [-w / 2 + 0.03, d / 2 - 0.03],
    [w / 2 - 0.03, d / 2 - 0.03],
  ];
  corners.forEach(([cx, cz]) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, h, 0.06), cageBlue);
    post.position.set(cx, h / 2, cz);
    post.castShadow = true;
    binGroup.add(post);
  });

  // 側面バー（前・後・左・右）
  [0.28, 0.62, 0.93].forEach((ry) => {
    const barL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, d), cageBlue);
    barL.position.set(-w / 2 + 0.03, ry, 0);
    binGroup.add(barL);
    const barR = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, d), cageBlue);
    barR.position.set(w / 2 - 0.03, ry, 0);
    binGroup.add(barR);
    const barF = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, 0.04), cageBlue);
    barF.position.set(0, ry, -d / 2 + 0.03);
    binGroup.add(barF);
    const barB = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, 0.04), cageBlue);
    barB.position.set(0, ry, d / 2 - 0.03);
    binGroup.add(barB);
  });

  // 正面（-X方向）に「空箱回収」プレート
  const signTex = makeSignTexture('空箱回収', 'EMPTY BOX', '#1e4e79', '#ffffff');
  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.36, 0.92),
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.45 })
  );
  sign.position.set(-w / 2 - 0.01, 0.56, 0);
  binGroup.add(sign);

  // Raycaster 用の当たり判定ボリューム
  const hitMesh = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.14, h + 0.25, d + 0.14),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.set(0, h / 2 + 0.08, 0);
  hitMesh.userData = {
    interactType: 'recycle',
    worldCenter: new THREE.Vector3(3.18, 0.72, -6.2),
    highlightTarget: sign,
  };
  recycleHitMesh = hitMesh;
  binGroup.add(hitMesh);

  addObstacle(3.18 - w / 2 - 0.04, 3.18 + w / 2 + 0.04, -6.2 - d / 2 - 0.04, -6.2 + d / 2 + 0.04);
}

/* =========================================================
 * 商品単体メッシュ生成（ペットボトル / ポテチ袋 / カップ麺）
 * ========================================================= */
function createProductMesh(productId) {
  const prod = PRODUCTS[productId];
  const group = new THREE.Group();

  if (productId === 'greentea') {
    // 500ml ペットボトル
    const bodyMat = new THREE.MeshStandardMaterial({ color: '#3b8c4e', roughness: 0.28, metalness: 0.06 });
    const labelMat = new THREE.MeshStandardMaterial({ map: productLabelTextures.greentea, roughness: 0.45 });
    const capMat = new THREE.MeshStandardMaterial({ color: '#1b6e35', roughness: 0.4 });

    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.04, 0.17, 12), bodyMat);
    body.position.y = 0.085;
    body.castShadow = true;
    group.add(body);

    const label = new THREE.Mesh(new THREE.CylinderGeometry(0.0405, 0.0405, 0.085, 12, 1, true), labelMat);
    label.position.y = 0.095;
    group.add(label);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.036, 0.042, 10), bodyMat);
    neck.position.y = 0.19;
    group.add(neck);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.02, 10), capMat);
    cap.position.y = 0.22;
    group.add(cap);
  } else if (productId === 'chips') {
    // ポテトチップス袋
    const bagMat = new THREE.MeshStandardMaterial({ map: productLabelTextures.chips, roughness: 0.55 });
    const trimMat = new THREE.MeshStandardMaterial({ color: prod.darkColor, roughness: 0.5 });

    const bag = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.22, 0.068), bagMat);
    bag.position.y = 0.115;
    bag.castShadow = true;
    group.add(bag);

    const topSeal = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.016, 0.02), trimMat);
    topSeal.position.y = 0.23;
    group.add(topSeal);

    const botSeal = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.014, 0.02), trimMat);
    botSeal.position.y = 0.008;
    group.add(botSeal);
  } else {
    // カップ麺
    const cupMat = new THREE.MeshStandardMaterial({ map: productLabelTextures.noodle, roughness: 0.5 });
    const lidMat = new THREE.MeshStandardMaterial({ color: '#f4ecd8', roughness: 0.45 });

    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.042, 0.125, 14), cupMat);
    cup.position.y = 0.0625;
    cup.castShadow = true;
    group.add(cup);

    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.01, 14), lidMat);
    lid.position.y = 0.128;
    group.add(lid);
  }

  return group;
}

/* =========================================================
 * 売り場ゴンドラ棚・空きスロット構築（合計24スロット）
 * ========================================================= */
function buildSalesGondolas() {
  const bodyMat = new THREE.MeshStandardMaterial({ color: '#eef0f2', roughness: 0.65, metalness: 0.1 });
  const trimMat = new THREE.MeshStandardMaterial({ color: '#4c5560', roughness: 0.5, metalness: 0.35 });

  // ゴンドラ本体フレーム生成
  function createGondolaFrame(x, z, lengthZ, faceDirX) {
    const depthX = 0.86;
    const height = 1.92;
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    scene.add(g);

    // ベース台座
    const base = new THREE.Mesh(new THREE.BoxGeometry(depthX, 0.16, lengthZ), trimMat);
    base.position.y = 0.08;
    base.castShadow = true;
    base.receiveShadow = true;
    g.add(base);

    // 背板（通路と反対側に寄せる）
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.06, height, lengthZ), bodyMat);
    back.position.set(-faceDirX * (depthX / 2 - 0.04), height / 2, 0);
    back.castShadow = true;
    back.receiveShadow = true;
    g.add(back);

    // 左右側板
    [-lengthZ / 2 + 0.03, lengthZ / 2 - 0.03].forEach((sz) => {
      const side = new THREE.Mesh(new THREE.BoxGeometry(depthX, height, 0.06), bodyMat);
      side.position.set(0, height / 2, sz);
      side.castShadow = true;
      g.add(side);
    });

    // 3段の棚板
    const shelfLevels = [0.46, 0.96, 1.46];
    shelfLevels.forEach((sy) => {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(depthX - 0.06, 0.04, lengthZ - 0.08), bodyMat);
      shelf.position.set(faceDirX * 0.02, sy, 0);
      shelf.castShadow = true;
      shelf.receiveShadow = true;
      g.add(shelf);
    });

    // 上部天板
    const top = new THREE.Mesh(new THREE.BoxGeometry(depthX, 0.05, lengthZ), trimMat);
    top.position.y = height;
    g.add(top);

    addObstacle(x - depthX / 2 - 0.04, x + depthX / 2 + 0.04, z - lengthZ / 2 - 0.04, z + lengthZ / 2 + 0.04);
    return { shelfLevels, depthX, height };
  }

  // 左ゴンドラ（X = -3.45, Z = +1.0, 長さ 4.8m, 通路側 +X 向き）
  const leftGondola = createGondolaFrame(-3.45, 1.0, 4.8, 1);

  // 右ゴンドラ（X = +3.45, Z = +1.0, 長さ 4.8m, 通路側 -X 向き）
  const rightGondola = createGondolaFrame(3.45, 1.0, 4.8, -1);

  // 区画生成ヘルパー（各区画に空きスロット8個 ＋ 既存陳列ダミー商品を配置）
  function registerShelfZone({ productId, gondolaX, zStart, zEnd, faceDirX, shelfLevels }) {
    const prod = PRODUCTS[productId];
    const zCenter = (zStart + zEnd) / 2;
    const widthZ = zEnd - zStart;
    const frontX = gondolaX + faceDirX * 0.43;

    // 棚板前縁のカラー値札レール
    const railMat = new THREE.MeshStandardMaterial({ color: prod.color, roughness: 0.45 });
    shelfLevels.forEach((sy) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.045, widthZ - 0.1), railMat);
      rail.position.set(frontX, sy, zCenter);
      scene.add(rail);
    });

    // 上部カテゴリPOPサイン
    const popTex = makeSignTexture(prod.name, `${prod.sub}  ${prod.price}`, prod.color, prod.textColor);
    const pop = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.42, widthZ - 0.16),
      new THREE.MeshStandardMaterial({ map: popTex, roughness: 0.45 })
    );
    pop.position.set(frontX - faceDirX * 0.05, 2.16, zCenter);
    scene.add(pop);

    // 既存陳列（最下段に少しだけ並べて「営業中のスーパー」感を出す）
    const decoY = shelfLevels[0] + 0.02;
    const decoCount = 5;
    for (let i = 0; i < decoCount; i++) {
      const t = (i + 0.5) / decoCount;
      const pz = zStart + 0.18 + t * (widthZ - 0.36);
      const item = createProductMesh(productId);
      item.position.set(gondolaX + faceDirX * 0.2, decoY, pz);
      item.rotation.y = faceDirX > 0 ? Math.PI / 2 : -Math.PI / 2;
      scene.add(item);
    }

    // 空きスロット 8個（中段4個 ＋ 上段4個）
    const slots = [];
    const targetLevels = [shelfLevels[1], shelfLevels[2]];
    const markerMat = new THREE.MeshBasicMaterial({
      color: prod.color,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
    });
    const markerGeo = new THREE.PlaneGeometry(0.24, 0.24);

    targetLevels.forEach((sy) => {
      const perRow = 4;
      for (let i = 0; i < perRow; i++) {
        const t = (i + 0.5) / perRow;
        const pz = zStart + 0.18 + t * (widthZ - 0.36);
        const pos = new THREE.Vector3(gondolaX + faceDirX * 0.2, sy + 0.022, pz);

        const marker = new THREE.Mesh(markerGeo, markerMat.clone());
        marker.rotation.x = -Math.PI / 2;
        marker.position.set(pos.x, sy + 0.024, pos.z);
        scene.add(marker);

        slots.push({
          pos,
          rotY: faceDirX > 0 ? Math.PI / 2 : -Math.PI / 2,
          occupied: false,
          mesh: null,
          marker,
        });
      }
    });

    // Raycaster 用の大きめ当たり判定ゾーン
    const hitMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 1.85, widthZ - 0.06),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitMesh.position.set(gondolaX + faceDirX * 0.05, 1.08, zCenter);
    scene.add(hitMesh);

    const zone = {
      productId,
      slots,
      popMesh: pop,
      hitMesh,
    };
    hitMesh.userData = {
      interactType: 'shelf',
      zone,
      highlightTarget: pop,
    };
    shelfZones.push(zone);
  }

  // 左ゴンドラ前半：緑茶（8スロット）
  registerShelfZone({
    productId: 'greentea',
    gondolaX: -3.45,
    zStart: -1.35,
    zEnd: 0.95,
    faceDirX: 1,
    shelfLevels: leftGondola.shelfLevels,
  });

  // 左ゴンドラ後半：ポテトチップス（8スロット）
  registerShelfZone({
    productId: 'chips',
    gondolaX: -3.45,
    zStart: 1.05,
    zEnd: 3.35,
    faceDirX: 1,
    shelfLevels: leftGondola.shelfLevels,
  });

  // 右ゴンドラ前半：カップ麺（8スロット）
  registerShelfZone({
    productId: 'noodle',
    gondolaX: 3.45,
    zStart: -1.35,
    zEnd: 0.95,
    faceDirX: -1,
    shelfLevels: rightGondola.shelfLevels,
  });

  // 右ゴンドラ後半：満タン済みの一般商品区画（店舗の背景ディテール用）
  buildFillerShelfSection(3.45, 1.05, 3.35, -1, rightGondola.shelfLevels);
}

function buildFillerShelfSection(gondolaX, zStart, zEnd, faceDirX, shelfLevels) {
  const zCenter = (zStart + zEnd) / 2;
  const widthZ = zEnd - zStart;
  const frontX = gondolaX + faceDirX * 0.43;

  const popTex = makeSignTexture('日用品・飲料', '補充済', '#4b5a6a', '#eef2f6');
  const pop = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 0.42, widthZ - 0.16),
    new THREE.MeshStandardMaterial({ map: popTex, roughness: 0.5 })
  );
  pop.position.set(frontX - faceDirX * 0.05, 2.16, zCenter);
  scene.add(pop);

  const colors = ['#4c7da8', '#6c8b68', '#a87d4c'];
  shelfLevels.forEach((sy, rowIdx) => {
    const mat = new THREE.MeshStandardMaterial({ color: colors[rowIdx % colors.length], roughness: 0.5 });
    for (let i = 0; i < 6; i++) {
      const t = (i + 0.5) / 6;
      const pz = zStart + 0.18 + t * (widthZ - 0.36);
      const item = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.18), mat);
      item.position.set(gondolaX + faceDirX * 0.2, sy + 0.12, pz);
      item.castShadow = true;
      scene.add(item);
    }
  });
}

function buildCheckoutDecor() {
  // 手前壁際（Z = +5.25）に簡易レジカウンターの飾り
  const counterMat = new THREE.MeshStandardMaterial({ color: '#d8dee4', roughness: 0.6 });
  const topMat = new THREE.MeshStandardMaterial({ color: '#39424b', roughness: 0.4 });

  const counter = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.9, 0.72), counterMat);
  counter.position.set(-2.2, 0.45, 5.25);
  counter.castShadow = true;
  counter.receiveShadow = true;
  scene.add(counter);

  const counterTop = new THREE.Mesh(new THREE.BoxGeometry(2.64, 0.06, 0.76), topMat);
  counterTop.position.set(-2.2, 0.92, 5.25);
  scene.add(counterTop);

  // レジ端末
  const monitor = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.12), topMat);
  monitor.position.set(-1.6, 1.16, 5.25);
  scene.add(monitor);

  // レジ案内サイン
  const signTex = makeSignTexture('お会計レジ', 'CHECKOUT', '#2e8b57', '#ffffff');
  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 0.36, 0.05),
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.45 })
  );
  sign.position.set(-2.2, 2.3, 5.88);
  scene.add(sign);

  addObstacle(-3.55, -0.85, 4.82, 5.68);
}

/* =========================================================
 * 平台車（ハンドル付きキャスター台車）の生成
 * ========================================================= */
function createCartEntity() {
  const group = new THREE.Group();

  const deckMat = new THREE.MeshStandardMaterial({ color: '#2b6cb0', roughness: 0.48, metalness: 0.25 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: '#22262b', roughness: 0.85 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#cfd6de', roughness: 0.22, metalness: 0.85 });

  // 荷台（幅 0.70m, 奥行 1.08m, 上面 Y = 0.20m）
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.07, 1.08), deckMat);
  deck.position.y = 0.165;
  deck.castShadow = true;
  deck.receiveShadow = true;
  group.add(deck);

  // バンパーゴム（周囲）
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.73, 0.045, 1.11), rubberMat);
  bumper.position.y = 0.155;
  group.add(bumper);

  // キャスター4輪
  const wheelGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.04, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  [
    [-0.26, -0.4],
    [0.26, -0.4],
    [-0.26, 0.4],
    [0.26, 0.4],
  ].forEach(([wx, wz]) => {
    const wheel = new THREE.Mesh(wheelGeo, rubberMat);
    wheel.position.set(wx, 0.065, wz);
    wheel.castShadow = true;
    group.add(wheel);
  });

  // U字ハンドル（後ろ側 +Z = +0.50 に配置 → プレイヤーが +Z 側から押す設計）
  const postGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.82, 10);
  const handleL = new THREE.Mesh(postGeo, chromeMat);
  handleL.position.set(-0.3, 0.58, 0.49);
  handleL.castShadow = true;
  group.add(handleL);

  const handleR = new THREE.Mesh(postGeo, chromeMat);
  handleR.position.set(0.3, 0.58, 0.49);
  handleR.castShadow = true;
  group.add(handleR);

  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.64, 10), rubberMat);
  grip.rotation.z = Math.PI / 2;
  grip.position.set(0, 0.99, 0.49);
  grip.castShadow = true;
  group.add(grip);

  const crossBar = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.6, 8), chromeMat);
  crossBar.rotation.z = Math.PI / 2;
  crossBar.position.set(0, 0.56, 0.49);
  group.add(crossBar);

  // Raycaster 用の台車判定ボリューム
  const hitMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.82, 1.06, 1.18),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.set(0, 0.54, 0.02);
  hitMesh.userData = {
    interactType: 'cart',
    highlightTarget: deck,
  };
  group.add(hitMesh);

  // 初期位置：バックヤード左側・売り場向き（ローカル -Z が進行方向）
  group.position.set(-1.55, 0, -6.25);
  group.rotation.y = Math.PI; // -Z が +Z（売り場側）を向く

  dynamicRoot.add(group);
  return {
    group,
    deck,
    hitMesh,
    // 6スロットのローカル配置定義（前列2段ではなく 前列3段・後列3段 ＝ 計6箱）
    slotOffsets: [
      { col: 0, tier: 0, x: 0, z: -0.24 },
      { col: 1, tier: 0, x: 0, z: 0.18 },
      { col: 0, tier: 1, x: 0, z: -0.24 },
      { col: 1, tier: 1, x: 0, z: 0.18 },
      { col: 0, tier: 2, x: 0, z: -0.24 },
      { col: 1, tier: 2, x: 0, z: 0.18 },
    ],
  };
}

/* =========================================================
 * ダンボール箱エンティティ生成
 * ========================================================= */
function createBoxEntity(productId, initialBasePos) {
  const sideMat = new THREE.MeshStandardMaterial({ map: boxSideTextures[productId], roughness: 0.8 });
  const topMat = new THREE.MeshStandardMaterial({ map: boxTopTextures[productId], roughness: 0.8 });
  const bottomMat = new THREE.MeshStandardMaterial({ color: '#9c7448', roughness: 0.9 });

  const fullGeo = new THREE.BoxGeometry(BOX_SIZE.w, BOX_SIZE.h, BOX_SIZE.d);
  const fullMats = [sideMat, sideMat, topMat, bottomMat, sideMat, sideMat];

  const mesh = new THREE.Mesh(fullGeo, fullMats);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  const box = {
    productId,
    remaining: ITEMS_PER_BOX,
    isEmpty: false,
    location: 'rack', // 'rack' | 'held' | 'cart' | 'floor' | 'recycled'
    cartSlotIndex: -1,
    mesh,
    targetPos: new THREE.Vector3(initialBasePos.x, initialBasePos.y + BOX_SIZE.h / 2, initialBasePos.z),
    targetQuat: new THREE.Quaternion(),
    snapInstant: true,
  };

  mesh.position.copy(box.targetPos);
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
 * 台車スロット再計算（列ごとに底面をぴったり積む）
 * ========================================================= */
function getCartSlotLocalPos(slotIndex) {
  const spec = state.cart.slotOffsets[slotIndex];
  const deckTopY = 0.202;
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
    if (b) {
      b.cartSlotIndex = idx;
    }
  });
}

function countCartBoxes() {
  return state.cartSlots.filter(Boolean).length;
}

/* =========================================================
 * 衝突判定ヘルパー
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
 * ゲーム状態の初期化・リセット
 * ========================================================= */
function resetGame() {
  // 動的メッシュのクリーンアップ
  while (dynamicRoot.children.length > 0) {
    dynamicRoot.remove(dynamicRoot.children[0]);
  }

  // 棚スロットのリセット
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
  hudNotice.classList.add('hidden');

  // 台車と在庫箱を生成
  state.cart = createCartEntity();
  rackSlots.forEach(({ productId, basePos }) => {
    createBoxEntity(productId, basePos);
  });

  // プレイヤーをバックヤードの初期位置へ配置（ラックと台車が見える向き）
  playerObject.position.set(0.55, EYE_HEIGHT, -5.25);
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
    hudHolding.textContent = `${prod.shortName || prod.name} ${state.holdingBox.remaining}/${ITEMS_PER_BOX}`;
  }

  hudPushingBadge.classList.toggle('hidden', !state.pushingCart);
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

  // 台車操作中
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
  if (recycleHitMesh) candidates.push(recycleHitMesh);

  const hits = raycaster.intersectObjects(candidates, false);
  let promptText = '';

  if (hits.length > 0) {
    // 箱を持っているときは、台車上の箱に当たっても台車扱いへ解決
    let picked = hits[0];
    if (state.holdingBox) {
      const boxHit = picked.object.userData.interactType === 'box' ? picked.object.userData.box : null;
      if (boxHit && boxHit.location === 'cart') {
        picked = { object: state.cart.hitMesh, distance: picked.distance };
      } else if (picked.object.userData.interactType === 'box') {
        // 床やラックの他の箱越しに台車や棚を狙っている場合は後ろの候補を確認
        const alt = hits.find((h) => h.object.userData.interactType !== 'box');
        if (alt) picked = alt;
      }
    }

    const ud = picked.object.userData;

    if (!state.holdingBox) {
      if (ud.interactType === 'box') {
        const b = ud.box;
        const label = b.isEmpty ? '空箱' : `${PRODUCTS[b.productId].shortName || PRODUCTS[b.productId].name}の箱`;
        state.targetInfo = { type: 'box', box: b, onCart: b.location === 'cart' };
        promptText = b.location === 'cart'
          ? `[左クリック] ${label}を取る  /  [E] 台車を押す`
          : `[左クリック] ${label}を持つ`;
        applyHighlight(b.mesh);
      } else if (ud.interactType === 'cart') {
        state.targetInfo = { type: 'cart' };
        promptText = '[E] 台車を押す';
        applyHighlight(state.cart.deck);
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
          promptText = '空箱はバックヤードの回収ボックスへ';
        } else if (zone.productId !== held.productId) {
          promptText = `[左クリック] ${prod.name}区画（別商品）`;
        } else {
          const emptyCount = zone.slots.filter((s) => !s.occupied).length;
          promptText = emptyCount > 0
            ? `[左クリック] ${prod.shortName || prod.name}を陳列 (残 ${held.remaining})`
            : `${prod.shortName || prod.name}区画は補充済み`;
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
 * インタラクション実行
 * ========================================================= */
function handlePrimaryAction() {
  if (!controls.isLocked || state.completed) return;

  if (state.pushingCart) {
    showNotice('台車を停めてから操作してください ([E])');
    return;
  }

  const info = state.targetInfo;
  if (!info) return;

  // 1. 素手で箱を持つ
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

  // 2. 箱を持って台車に積む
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

  // 3. 箱を持って売り場棚へ陳列する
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

    // 陳列アニメーション開始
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
    sfx.stockItem(held.productId);

    if (held.remaining <= 0) {
      convertBoxToEmpty(held);
    }

    updateHUD();

    // 全スロット完了判定
    if (state.stockedCount >= state.totalSlots) {
      completeShift();
    }
    return;
  }

  // 4. 空箱を回収ボックスへ投入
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

  // ターゲットが台車または台車上の箱なら押しモード開始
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
 * フレーム更新（移動・台車追従・箱補間・のれん揺れ）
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

  const speed = state.pushingCart ? 2.75 : state.holdingBox ? 3.25 : 3.85;
  let movedDist = 0;

  if (tmpMove.lengthSq() > 0) {
    tmpMove.normalize().multiplyScalar(speed * dt);
    const oldX = playerObj.position.x;
    const oldZ = playerObj.position.z;

    let nextX = oldX + tmpMove.x;
    let nextZ = oldZ + tmpMove.z;

    if (state.pushingCart && state.cart) {
      // 台車を押しているときは、台車の先頭位置も衝突チェックしてめり込みを防止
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
  }

  // 台車追従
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

    // ハンドル(+Z)がプレイヤー側を向くように向き補間
    const targetYaw = Math.atan2(-tmpForward.x, -tmpForward.z);
    const targetQuat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), targetYaw);
    state.cart.group.quaternion.slerp(targetQuat, 1 - Math.exp(-10 * dt));
  }
}

function updateBoxesAndAnimations(dt) {
  const lerpAlpha = 1 - Math.exp(-16 * dt);

  state.boxes.forEach((box) => {
    if (box.location === 'recycled') return;

    if (box.location === 'held') {
      const bobY = Math.sin(state.walkPhase * 2) * 0.012;
      const bobX = Math.cos(state.walkPhase) * 0.008;
      tmpHoldOffset.set(0.32 + bobX, -0.3 + bobY, -0.68);
      camera.localToWorld(tmpHoldOffset);
      box.mesh.position.lerp(tmpHoldOffset, lerpAlpha);

      camera.getWorldQuaternion(tmpWorldQuat);
      tmpEuler.setFromQuaternion(tmpWorldQuat, 'YXZ');
      tmpEuler.x = 0.06;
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

    // rack / floor
    if (box.snapInstant) {
      box.mesh.position.copy(box.targetPos);
      box.mesh.quaternion.copy(box.targetQuat);
      box.snapInstant = false;
    } else {
      box.mesh.position.lerp(box.targetPos, lerpAlpha);
      box.mesh.quaternion.slerp(box.targetQuat, lerpAlpha);
    }
  });

  // 棚への陳列放物線アニメーション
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

  // 空箱回収アニメーション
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

  // ビニールのれん揺れ
  const pPos = playerObject.position;
  const cPos = state.cart ? state.cart.group.position : null;
  curtainStrips.forEach((strip) => {
    let targetAngle = 0;
    const checkActor = (ax, az) => {
      const dz = az - -4.0;
      const dx = Math.abs(ax - strip.x);
      if (Math.abs(dz) < 0.75 && dx < 0.55) {
        const push = (1 - Math.abs(dz) / 0.75) * 0.65;
        targetAngle = dz >= 0 ? -push : push;
      }
    };
    checkActor(pPos.x, pPos.z);
    if (cPos) checkActor(cPos.x, cPos.z);
    strip.angle = THREE.MathUtils.lerp(strip.angle, targetAngle, 1 - Math.exp(-8 * dt));
    strip.pivot.rotation.x = strip.angle;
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
    handlePrimaryAction();
  } else if (e.button === 2) {
    handleDropBoxToFloor();
  }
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
 * メインループ
 * ========================================================= */
buildEnvironment();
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
  evaluateTarget();

  renderer.render(scene, camera);
}

requestAnimationFrame(animate);
