import * as THREE from 'three';
import {
  PRODUCTS,
  makeSalesFloorTexture,
  makeBackyardFloorTexture,
  makeCeilingTileTexture,
  makeWoodPanelTexture,
  makePegboardTexture,
  makeHazardStripeTexture,
  makeCartDeckTexture,
  makeSignTexture,
  makeAisleHangingSignTexture,
  makePriceCardTexture,
  makeSpotterPopTexture,
  makeExitSignTexture,
  makeFlyerPosterTexture,
  makeWhiteboardTexture,
  makeProductLabelTexture,
  makeEntranceSignTexture,
  makeAutoDoorStickerTexture,
  makeStoreHoursBoardTexture,
  makeDoormatTexture,
  makeParkingAsphaltTexture,
  makeShutterTexture,
  makeProduceFloorTexture,
  makeDeliFloorTexture,
  makeFreshFloorTexture,
  makeDairyFloorTexture,
  makeCheckoutFloorTexture,
  makeZoneGateSignTexture,
  makeKitchenWindowTexture,
  makeColdRoomDoorTexture,
} from './textures.js';

export const BOX_SIZE = { w: 0.44, h: 0.28, d: 0.36 };
export const FLAT_BOX_H = 0.065;

const productLabelTextures = {};
for (const key of Object.keys(PRODUCTS)) {
  productLabelTextures[key] = makeProductLabelTexture(PRODUCTS[key]);
}

/* =========================================================
 * 商品単体メッシュ生成（日本のスーパー実在風ディテール）
 * ========================================================= */
export function createProductMesh(productId) {
  const prod = PRODUCTS[productId];
  const group = new THREE.Group();

  if (productId === 'greentea') {
    const liquidMat = new THREE.MeshStandardMaterial({
      color: '#3c7a38',
      roughness: 0.16,
      metalness: 0.05,
    });
    const labelMat = new THREE.MeshStandardMaterial({
      map: productLabelTextures.greentea,
      roughness: 0.38,
      metalness: 0.04,
    });
    const capMat = new THREE.MeshStandardMaterial({
      color: '#196632',
      roughness: 0.35,
    });

    const lower = new THREE.Mesh(new THREE.BoxGeometry(0.066, 0.155, 0.066), liquidMat);
    lower.position.y = 0.078;
    lower.castShadow = true;
    group.add(lower);

    const labelWrap = new THREE.Mesh(new THREE.BoxGeometry(0.0685, 0.088, 0.0685), labelMat);
    labelWrap.position.y = 0.09;
    group.add(labelWrap);

    const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.036, 0.045, 12), liquidMat);
    shoulder.position.y = 0.178;
    group.add(shoulder);

    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.008, 12), capMat);
    ring.position.y = 0.203;
    group.add(ring);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.0175, 0.0175, 0.018, 12), capMat);
    cap.position.y = 0.214;
    group.add(cap);
  } else if (productId === 'chips') {
    const bagMat = new THREE.MeshStandardMaterial({
      map: productLabelTextures.chips,
      roughness: 0.34,
      metalness: 0.16,
    });
    const sealMat = new THREE.MeshStandardMaterial({
      color: prod.darkColor,
      roughness: 0.32,
      metalness: 0.22,
    });

    const bag = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.21, 0.066), bagMat);
    bag.position.y = 0.115;
    bag.castShadow = true;
    group.add(bag);

    const topSeal = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.018, 0.012), sealMat);
    topSeal.position.y = 0.228;
    group.add(topSeal);

    const botSeal = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.014, 0.012), sealMat);
    botSeal.position.y = 0.008;
    group.add(botSeal);
  } else {
    const cupMat = new THREE.MeshStandardMaterial({
      map: productLabelTextures.noodle,
      roughness: 0.48,
    });
    const lidMat = new THREE.MeshStandardMaterial({
      color: '#f5efe2',
      roughness: 0.38,
    });
    const rimMat = new THREE.MeshStandardMaterial({
      color: '#b91c1c',
      roughness: 0.42,
    });

    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.041, 0.125, 16), cupMat);
    cup.position.y = 0.0625;
    cup.castShadow = true;
    group.add(cup);

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.057, 0.012, 16), rimMat);
    rim.position.y = 0.123;
    group.add(rim);

    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.005, 16), lidMat);
    lid.position.y = 0.131;
    group.add(lid);
  }

  return group;
}

/* =========================================================
 * 専用平台車（滑り止めゴム・バンパー・キャスター金具付き）
 * ========================================================= */
export function createCartEntity(dynamicRoot) {
  const group = new THREE.Group();

  const deckTex = makeCartDeckTexture();
  const deckTopMat = new THREE.MeshStandardMaterial({ map: deckTex, roughness: 0.62, metalness: 0.1 });
  const deckSideMat = new THREE.MeshStandardMaterial({ color: '#21588d', roughness: 0.45, metalness: 0.2 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: '#1f2328', roughness: 0.88 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#d8dee6', roughness: 0.2, metalness: 0.88 });
  const metalDark = new THREE.MeshStandardMaterial({ color: '#454e58', roughness: 0.4, metalness: 0.7 });

  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 0.068, 1.08),
    [deckSideMat, deckSideMat, deckTopMat, deckSideMat, deckSideMat, deckSideMat]
  );
  deck.position.y = 0.168;
  deck.castShadow = true;
  deck.receiveShadow = true;
  group.add(deck);

  const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.735, 0.042, 1.115), rubberMat);
  bumper.position.y = 0.154;
  group.add(bumper);

  const cornerGeo = new THREE.BoxGeometry(0.06, 0.055, 0.06);
  [
    [-0.35, -0.54],
    [0.35, -0.54],
    [-0.35, 0.54],
    [0.35, 0.54],
  ].forEach(([cx, cz]) => {
    const pad = new THREE.Mesh(cornerGeo, rubberMat);
    pad.position.set(cx, 0.162, cz);
    group.add(pad);
  });

  const wheelGeo = new THREE.CylinderGeometry(0.062, 0.062, 0.036, 14);
  wheelGeo.rotateZ(Math.PI / 2);
  const yokeGeo = new THREE.BoxGeometry(0.054, 0.08, 0.065);
  [
    [-0.26, -0.4],
    [0.26, -0.4],
    [-0.26, 0.4],
    [0.26, 0.4],
  ].forEach(([wx, wz]) => {
    const yoke = new THREE.Mesh(yokeGeo, metalDark);
    yoke.position.set(wx, 0.108, wz);
    group.add(yoke);

    const wheel = new THREE.Mesh(wheelGeo, rubberMat);
    wheel.position.set(wx, 0.062, wz);
    wheel.castShadow = true;
    group.add(wheel);
  });

  const postGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.84, 12);
  const handleL = new THREE.Mesh(postGeo, chromeMat);
  handleL.position.set(-0.3, 0.58, 0.49);
  handleL.castShadow = true;
  group.add(handleL);

  const handleR = new THREE.Mesh(postGeo, chromeMat);
  handleR.position.set(0.3, 0.58, 0.49);
  handleR.castShadow = true;
  group.add(handleR);

  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.023, 0.023, 0.65, 12), rubberMat);
  grip.rotation.z = Math.PI / 2;
  grip.position.set(0, 1.0, 0.49);
  grip.castShadow = true;
  group.add(grip);

  const crossBar1 = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.6, 10), chromeMat);
  crossBar1.rotation.z = Math.PI / 2;
  crossBar1.position.set(0, 0.62, 0.49);
  group.add(crossBar1);

  const brakeBar = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.018, 0.05), metalDark);
  brakeBar.position.set(0, 0.12, 0.52);
  group.add(brakeBar);

  const hitMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, 1.08, 1.2),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.set(0, 0.54, 0.02);
  hitMesh.userData = {
    interactType: 'cart',
    highlightTarget: deck,
  };
  group.add(hitMesh);

  // 初期位置：グロッサリーバックヤード台車定位置（売り場向き）
  group.position.set(-2.0, 0, -8.6);
  group.rotation.y = Math.PI;

  dynamicRoot.add(group);
  return {
    group,
    deck,
    hitMesh,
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
 * 部門別独立スペース型 大型スーパーマーケット構築
 * 売り場: 30m (X:-15..+15) × 24m (Z:-6..+18) × 天井高 4.8m
 * バックヤード: 18m (X:-9..+9) × 8m (Z:-14..-6) × 天井高 4.4m
 * 独立7ゾーン:
 *   1. 青果部門 (左サイド X:-15..-7.4, Z:+0.6..+12.0)
 *   2. お惣菜・ベーカリー部門 (右奥 X:+4.8..+15, Z:-6.0..+0.6)
 *   3. 鮮魚・精肉部門 (左奥 X:-15..-4.8, Z:-6.0..+0.6)
 *   4. 日配・冷凍食品部門 (右サイド X:+7.4..+15, Z:+0.6..+12.0)
 *   5. グロッサリー部門 (中央 X:-7.2..+7.2, Z:+1.4..+11.6)
 *   6. お会計・サービスエリア (右手前 X:-6.2..+15.0, Z:+12.2..+18.0)
 *   7. お客様出入口・風除室 (左手前 X:-13.2..-8.4, Z:+18.0..+21.0)
 * ========================================================= */
export function buildSupermarketWorld({ scene, addObstacle, curtainStrips, shelfZones, rackSlots, autoDoors }) {
  let recycleHitMesh = null;

  /* ---- 1. ライティング（部門ごとに色温度を演出） ---- */
  const ambient = new THREE.AmbientLight('#f7f6f2', 0.46);
  scene.add(ambient);

  const hemi = new THREE.HemisphereLight('#ffffff', '#8d887e', 0.5);
  scene.add(hemi);

  const mainDirLight = new THREE.DirectionalLight('#fffdf6', 0.92);
  mainDirLight.position.set(8, 14, 20);
  mainDirLight.castShadow = true;
  mainDirLight.shadow.mapSize.set(2048, 2048);
  mainDirLight.shadow.camera.left = -18;
  mainDirLight.shadow.camera.right = 18;
  mainDirLight.shadow.camera.top = 22;
  mainDirLight.shadow.camera.bottom = -16;
  mainDirLight.shadow.bias = -0.0005;
  scene.add(mainDirLight);

  // 部門ごとの色温度照明
  const zoneLights = [
    // 中央グロッサリー（標準白）
    [0.0, 4.3, 4.0, '#fffdf7', 1.5, 20],
    [0.0, 4.3, 10.0, '#fffdf7', 1.4, 20],
    // 青果部門（暖かみのあるフレッシュ暖白・左サイド）
    [-11.0, 4.1, 6.2, '#fff3dc', 1.65, 17],
    // お惣菜・ベーカリー部門（美味しそうに見える暖色）
    [10.0, 4.1, -2.8, '#ffecd1', 1.75, 16],
    // 鮮魚・精肉部門（清潔感ある白青系）
    [-10.0, 4.1, -2.8, '#eef7ff', 1.75, 16],
    // 日配・冷凍部門（クールな昼白色・右サイド）
    [11.0, 4.1, 6.2, '#f0f7ff', 1.65, 17],
    // レジ・会計エリア（明るい白色・右手前）
    [5.0, 4.2, 15.0, '#fffef9', 1.5, 18],
    // 風除室（左手前）
    [-10.8, 3.1, 19.5, '#ffffff', 1.3, 12],
    // バックヤード全5部門＋東西連絡廊下（寒色蛍光灯）
    [0.0, 4.0, -9.6, '#dcedff', 1.75, 16],      // グロッサリーBY
    [-10.2, 4.0, -9.6, '#e2f3ff', 1.7, 16],     // 鮮魚・精肉加工室
    [10.2, 4.0, -9.6, '#fff4e0', 1.7, 16],      // お惣菜・ベーカリー厨房
    [-17.5, 4.0, -4.0, '#e8f5e9', 1.6, 16],     // 青果BY（北）
    [-17.5, 4.0, 5.2, '#e8f5e9', 1.6, 16],      // 青果BY（南）
    [17.5, 4.0, -4.0, '#e0f2fe', 1.6, 16],      // 日配・冷凍BY（北）
    [17.5, 4.0, 5.2, '#e0f2fe', 1.6, 16],       // 日配・冷凍BY（南）
    [-12.0, 4.0, -14.6, '#dcedff', 1.45, 15],   // 東西連絡廊下（西）
    [0.0, 4.0, -14.6, '#dcedff', 1.45, 15],     // 東西連絡廊下（中央）
    [12.0, 4.0, -14.6, '#dcedff', 1.45, 15],    // 東西連絡廊下（東）
  ];
  zoneLights.forEach(([x, y, z, color, intensity, dist]) => {
    const pt = new THREE.PointLight(color, intensity, dist, 1.5);
    pt.position.set(x, y, z);
    scene.add(pt);
  });

  /* ---- 2. ベース床・部門別独立床仕上げ ---- */
  // 売り場ベースPタイル床（30m × 24m, X:-15..+15, Z:-6..+18）
  const salesFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 24),
    new THREE.MeshStandardMaterial({
      map: makeSalesFloorTexture(24, 19),
      roughness: 0.42,
      metalness: 0.05,
    })
  );
  salesFloor.rotation.x = -Math.PI / 2;
  salesFloor.position.set(0, 0, 6.0);
  salesFloor.receiveShadow = true;
  scene.add(salesFloor);

  // 各独立部門の専用床マットオーバーレイ（Y=0.004 で境界をくっきり表現）
  function addZoneFloor(xMin, xMax, zMin, zMax, texture, roughness = 0.5, borderHex = null) {
    const w = xMax - xMin;
    const d = zMax - zMin;
    const cx = (xMin + xMax) / 2;
    const cz = (zMin + zMax) / 2;

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshStandardMaterial({ map: texture, roughness, metalness: 0.04 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(cx, 0.004, cz);
    floor.receiveShadow = true;
    scene.add(floor);

    if (borderHex) {
      const bMat = new THREE.MeshBasicMaterial({ color: borderHex });
      const t = 0.09;
      const addStrip = (sw, sd, px, pz) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(sw, sd), bMat);
        m.rotation.x = -Math.PI / 2;
        m.position.set(px, 0.006, pz);
        scene.add(m);
      };
      addStrip(w, t, cx, zMin + t / 2);
      addStrip(w, t, cx, zMax - t / 2);
      addStrip(t, d, xMin + t / 2, cz);
      addStrip(t, d, xMax - t / 2, cz);
    }
  }

  // 1. 青果部門：木目調フロア（左サイド）
  addZoneFloor(-14.96, -7.4, 0.6, 12.0, makeProduceFloorTexture(5, 8), 0.58, '#8a5d34');
  // 2. お惣菜・ベーカリー部門：暖色テラコッタタイル
  addZoneFloor(4.8, 14.96, -5.96, 0.6, makeDeliFloorTexture(6, 4), 0.56, '#b45309');
  // 3. 鮮魚・精肉部門：清潔ブルーグレー衛生タイル
  addZoneFloor(-14.96, -4.8, -5.96, 0.6, makeFreshFloorTexture(6, 4), 0.44, '#0284c7');
  // 4. 日配・冷凍部門：クールライトグレータイル（右サイド）
  addZoneFloor(7.4, 14.96, 0.6, 12.0, makeDairyFloorTexture(5, 8), 0.42, '#0369a1');
  // 6. お会計・レジエリア：ソフトベージュタイル（右手前）
  addZoneFloor(-6.2, 14.96, 12.2, 17.96, makeCheckoutFloorTexture(13, 4), 0.46, '#b5aa98');

  // コの字型バックヤード塗床（北ウイング 40×10m ＋ 西ウイング 5×16.8m ＋ 東ウイング 5×16.8m）
  const backFloorMat = new THREE.MeshStandardMaterial({
    map: makeBackyardFloorTexture(14, 4),
    roughness: 0.72,
    metalness: 0.04,
  });
  const backFloorWingMat = new THREE.MeshStandardMaterial({
    map: makeBackyardFloorTexture(2.5, 7),
    roughness: 0.72,
    metalness: 0.04,
  });

  const backFloorNorth = new THREE.Mesh(new THREE.PlaneGeometry(40, 10), backFloorMat);
  backFloorNorth.rotation.x = -Math.PI / 2;
  backFloorNorth.position.set(0, 0, -11.0);
  backFloorNorth.receiveShadow = true;
  scene.add(backFloorNorth);

  const backFloorWest = new THREE.Mesh(new THREE.PlaneGeometry(5, 16.8), backFloorWingMat);
  backFloorWest.rotation.x = -Math.PI / 2;
  backFloorWest.position.set(-17.5, 0, 2.4);
  backFloorWest.receiveShadow = true;
  scene.add(backFloorWest);

  const backFloorEast = new THREE.Mesh(new THREE.PlaneGeometry(5, 16.8), backFloorWingMat);
  backFloorEast.rotation.x = -Math.PI / 2;
  backFloorEast.position.set(17.5, 0, 2.4);
  backFloorEast.receiveShadow = true;
  scene.add(backFloorEast);

  // 東西連絡廊下のガイドライン（Z = -14.6 を貫く緑の安全通路帯）
  const corridorBand = new THREE.Mesh(
    new THREE.PlaneGeometry(38.4, 1.4),
    new THREE.MeshBasicMaterial({ color: '#476856', transparent: true, opacity: 0.35 })
  );
  corridorBand.rotation.x = -Math.PI / 2;
  corridorBand.position.set(0, 0.004, -14.6);
  scene.add(corridorBand);

  // 各部門バックヤードの床ゾーン枠（視認性向上）
  const addByZoneStrip = (xMin, xMax, zMin, zMax, hex) => {
    const m = new THREE.MeshBasicMaterial({ color: hex });
    const t = 0.06;
    const w = xMax - xMin;
    const d = zMax - zMin;
    const cx = (xMin + xMax) / 2;
    const cz = (zMin + zMax) / 2;
    const mk = (gw, gd, px, pz) => {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(gw, gd), m);
      p.rotation.x = -Math.PI / 2;
      p.position.set(px, 0.006, pz);
      scene.add(p);
    };
    mk(w, t, cx, zMin + t / 2);
    mk(w, t, cx, zMax - t / 2);
    mk(t, d, xMin + t / 2, cz);
    mk(t, d, xMax - t / 2, cz);
  };
  addByZoneStrip(-19.8, -15.2, -13.0, 10.5, '#4ade80'); // 青果BY
  addByZoneStrip(-14.8, -5.7, -13.0, -6.2, '#38bdf8');  // 鮮魚・精肉BY
  addByZoneStrip(-5.3, 5.3, -13.0, -6.2, '#e2e8f0');    // グロッサリーBY
  addByZoneStrip(5.7, 14.8, -13.0, -6.2, '#fbbf24');    // お惣菜・パンBY
  addByZoneStrip(15.2, 19.8, -13.0, 10.5, '#60a5fa');   // 日配・冷凍BY

  // バックヤード各出入口のゼブラ安全テープ
  const hazardMat = new THREE.MeshStandardMaterial({
    map: makeHazardStripeTexture(),
    roughness: 0.65,
  });
  [
    { w: 3.3, d: 0.28, x: 0, z: -6.0 },
    { w: 1.6, d: 0.24, x: -6.0, z: -6.0 },
    { w: 1.6, d: 0.24, x: 6.0, z: -6.0 },
    { w: 0.24, d: 1.6, x: -15.0, z: 1.8 },
    { w: 0.24, d: 1.6, x: 15.0, z: 1.8 },
  ].forEach(({ w, d, x, z }) => {
    const hz = new THREE.Mesh(new THREE.PlaneGeometry(w, d), hazardMat);
    hz.rotation.x = -Math.PI / 2;
    hz.position.set(x, 0.005, z);
    scene.add(hz);
  });

  // グロッサリーバックヤード床の白線枠（台車定位置・空箱回収）
  const lineMat = new THREE.MeshBasicMaterial({ color: '#e2e8f0' });
  const addFloorBoxOutline = (cx, cz, w, d) => {
    const t = 0.045;
    const mk = (gw, gd, px, pz) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(gw, gd), lineMat);
      m.rotation.x = -Math.PI / 2;
      m.position.set(px, 0.006, pz);
      scene.add(m);
    };
    mk(w, t, cx, cz - d / 2);
    mk(w, t, cx, cz + d / 2);
    mk(t, d, cx - w / 2, cz);
    mk(t, d, cx + w / 2, cz);
  };
  addFloorBoxOutline(-2.0, -8.6, 1.12, 1.52);
  addFloorBoxOutline(4.1, -8.8, 1.38, 1.58);

  /* ---- 3. 天井・LEDベースライト・空調・ダクト ---- */
  const ceilSales = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 24),
    new THREE.MeshStandardMaterial({ map: makeCeilingTileTexture(20, 16), roughness: 0.92 })
  );
  ceilSales.rotation.x = Math.PI / 2;
  ceilSales.position.set(0, 4.8, 6.0);
  scene.add(ceilSales);

  const ceilBackMat = new THREE.MeshStandardMaterial({ color: '#c4ccd4', roughness: 0.94 });
  const ceilBackNorth = new THREE.Mesh(new THREE.PlaneGeometry(40, 10), ceilBackMat);
  ceilBackNorth.rotation.x = Math.PI / 2;
  ceilBackNorth.position.set(0, 4.4, -11.0);
  scene.add(ceilBackNorth);

  const ceilBackWest = new THREE.Mesh(new THREE.PlaneGeometry(5, 16.8), ceilBackMat);
  ceilBackWest.rotation.x = Math.PI / 2;
  ceilBackWest.position.set(-17.5, 4.4, 2.4);
  scene.add(ceilBackWest);

  const ceilBackEast = new THREE.Mesh(new THREE.PlaneGeometry(5, 16.8), ceilBackMat);
  ceilBackEast.rotation.x = Math.PI / 2;
  ceilBackEast.position.set(17.5, 4.4, 2.4);
  scene.add(ceilBackEast);

  const frameWhite = new THREE.MeshStandardMaterial({ color: '#dce0e5', roughness: 0.4, metalness: 0.3 });
  const ledPanelMat = new THREE.MeshBasicMaterial({ color: '#fffef9' });
  const ledBackMat = new THREE.MeshBasicMaterial({ color: '#e6f3ff' });

  for (const lx of [-11.5, -5.8, 0.0, 5.8, 11.5]) {
    for (const lz of [-3.2, 2.2, 7.6, 13.4]) {
      const housing = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.04, 1.6), frameWhite);
      housing.position.set(lx, 4.78, lz);
      scene.add(housing);
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 1.52), ledPanelMat);
      panel.rotation.x = Math.PI / 2;
      panel.position.set(lx, 4.758, lz);
      scene.add(panel);
    }
  }

  // 天井カセット型エアコン（6基）
  const acBodyMat = new THREE.MeshStandardMaterial({ color: '#eff1f3', roughness: 0.45 });
  const acVentMat = new THREE.MeshStandardMaterial({ color: '#b7bec6', roughness: 0.6 });
  [
    [-8.5, 0.0],
    [0.0, 0.0],
    [8.5, 0.0],
    [-8.5, 10.6],
    [0.0, 10.6],
    [8.5, 10.6],
  ].forEach(([ax, az]) => {
    const ac = new THREE.Group();
    ac.position.set(ax, 4.76, az);
    ac.add(new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.05, 0.96), acBodyMat));
    ac.add(new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.06, 0.56), acVentMat));
    scene.add(ac);
  });

  // バックヤード：露出ダクト＆逆富士型蛍光灯（コの字型全体）
  const ductMat = new THREE.MeshStandardMaterial({ color: '#9ba3ac', roughness: 0.35, metalness: 0.65 });
  const ductMain = new THREE.Mesh(new THREE.BoxGeometry(38.0, 0.32, 0.54), ductMat);
  ductMain.position.set(0, 4.22, -14.6);
  scene.add(ductMain);

  for (const lx of [-17.5, -10.2, 0.0, 10.2, 17.5]) {
    for (const lz of [-9.4, -14.6]) {
      const fixture = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.08, 0.18), frameWhite);
      fixture.position.set(lx, 4.35, lz);
      scene.add(fixture);
      const tube = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.03, 0.08), ledBackMat);
      tube.position.set(lx, 4.3, lz);
      scene.add(tube);
    }
  }
  [-17.5, 17.5].forEach((wx) => {
    for (const lz of [-3.2, 2.2, 7.6]) {
      const fixture = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 1.7), frameWhite);
      fixture.position.set(wx, 4.35, lz);
      scene.add(fixture);
      const tube = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 1.62), ledBackMat);
      tube.position.set(wx, 4.3, lz);
      scene.add(tube);
    }
  });

  /* ---- 4. 外壁・仕切り壁・バックヤード出入口 ---- */
  const salesWallMat = new THREE.MeshStandardMaterial({ color: '#f5f3ee', roughness: 0.85 });
  const backWallMat = new THREE.MeshStandardMaterial({ color: '#c8cfd6', roughness: 0.9 });
  const woodMat = new THREE.MeshStandardMaterial({ map: makeWoodPanelTexture('#b08256', '#8a5d34'), roughness: 0.62 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ map: makeWoodPanelTexture('#5e432d', '#3f2b1c'), roughness: 0.68 });
  const baseboardMat = new THREE.MeshStandardMaterial({ color: '#3b3d40', roughness: 0.7 });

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

  // 売り場左右外壁（X = -15, +15, Z: -6..+18）※ Z:+1.0..+2.6 に青果/日配の専用通用口(幅1.6m)を開口
  // 左壁（青果側）
  addWall(0.24, 4.8, 7.0, -15.12, 2.4, -2.5, salesWallMat);
  addWall(0.24, 4.8, 15.4, -15.12, 2.4, 10.3, salesWallMat);
  addWall(0.24, 2.15, 1.6, -15.12, 3.725, 1.8, salesWallMat, false);
  // 右壁（日配・冷凍側）
  addWall(0.24, 4.8, 7.0, 15.12, 2.4, -2.5, salesWallMat);
  addWall(0.24, 4.8, 15.4, 15.12, 2.4, 10.3, salesWallMat);
  addWall(0.24, 2.15, 1.6, 15.12, 3.725, 1.8, salesWallMat, false);

  // 左右壁の上部ボーダー＆巾木（通用口Z:+1.0..+2.6をまたぐ）
  [-14.96, 14.96].forEach((wx) => {
    const topBorder = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 24.0), darkWoodMat);
    topBorder.position.set(wx, 3.85, 6.0);
    scene.add(topBorder);
    const bb1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, 7.0), baseboardMat);
    bb1.position.set(wx, 0.05, -2.5);
    scene.add(bb1);
    const bb2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, 15.4), baseboardMat);
    bb2.position.set(wx, 0.05, 10.3);
    scene.add(bb2);
  });

  // コの字型バックヤード外壁（北壁 Z=-16, 西壁 X=-20, 東壁 X=+20, 左右ウイング南壁 Z=+10.8）
  addWall(40.48, 4.4, 0.24, 0, 2.2, -16.12, backWallMat);
  addWall(0.24, 4.4, 27.04, -20.12, 2.2, -2.6, backWallMat);
  addWall(0.24, 4.4, 27.04, 20.12, 2.2, -2.6, backWallMat);
  addWall(5.12, 4.4, 0.24, -17.56, 2.2, 10.92, backWallMat);
  addWall(5.12, 4.4, 0.24, 17.56, 2.2, 10.92, backWallMat);

  // 売り場⇔バックヤード仕切り壁（Z = -6.0）
  // 開口3箇所：鮮魚・精肉通用口(X:-6.8..-5.2), 中央メイン通用口(X:-1.7..+1.7), お惣菜通用口(X:+5.2..+6.8)
  addWall(8.2, 4.8, 0.26, -10.9, 2.4, -6.0, salesWallMat);
  addWall(3.5, 4.8, 0.26, -3.45, 2.4, -6.0, salesWallMat);
  addWall(3.5, 4.8, 0.26, 3.45, 2.4, -6.0, salesWallMat);
  addWall(8.2, 4.8, 0.26, 10.9, 2.4, -6.0, salesWallMat);
  // 各開口の上部垂れ壁
  addWall(1.6, 2.15, 0.26, -6.0, 3.725, -6.0, salesWallMat, false);
  addWall(3.4, 2.15, 0.26, 0, 3.725, -6.0, salesWallMat, false);
  addWall(1.6, 2.15, 0.26, 6.0, 3.725, -6.0, salesWallMat, false);

  [
    { x: -10.9, w: 8.1 },
    { x: -3.45, w: 3.4 },
    { x: 3.45, w: 3.4 },
    { x: 10.9, w: 8.1 },
  ].forEach(({ x, w }) => {
    const tPanel = new THREE.Mesh(new THREE.BoxGeometry(w, 0.56, 0.06), darkWoodMat);
    tPanel.position.set(x, 3.85, -5.85);
    scene.add(tPanel);
    const wPanel = new THREE.Mesh(new THREE.BoxGeometry(w, 1.15, 0.04), woodMat);
    wPanel.position.set(x, 0.575, -5.86);
    scene.add(wPanel);
  });

  // ---- バックヤード内部の間仕切り壁（5部門を明確に分けつつ、東西連絡廊下＆隣接開口で全連結） ----
  const byPartMat = new THREE.MeshStandardMaterial({ color: '#bfc8d1', roughness: 0.85 });

  // 1) 東西連絡廊下との間仕切り（Z = -13.2）：各部門に幅2.4〜3.6mの広い開口＋垂れ壁＋部門サイン
  // 青果BY(X:-20..-15): 開口 X:-19.2..-15.8 (3.4m)
  addWall(0.8, 4.4, 0.2, -19.6, 2.2, -13.2, byPartMat);
  addWall(0.8, 4.4, 0.2, -15.4, 2.2, -13.2, byPartMat);
  addWall(3.4, 1.6, 0.2, -17.5, 3.6, -13.2, byPartMat, false);

  // 鮮魚・精肉BY(X:-15..-5.5): 開口 X:-12.0..-8.4 (3.6m)
  addWall(3.0, 4.4, 0.2, -13.5, 2.2, -13.2, byPartMat);
  addWall(2.9, 4.4, 0.2, -6.95, 2.2, -13.2, byPartMat);
  addWall(3.6, 1.6, 0.2, -10.2, 3.6, -13.2, byPartMat, false);

  // グロッサリーBY(X:-5.5..+5.5): 中央壁 X:-3.1..+3.1（ラック裏）、左右に幅2.4m開口
  addWall(6.2, 4.4, 0.2, 0.0, 2.2, -13.2, byPartMat);
  addWall(2.4, 1.6, 0.2, -4.3, 3.6, -13.2, byPartMat, false);
  addWall(2.4, 1.6, 0.2, 4.3, 3.6, -13.2, byPartMat, false);

  // お惣菜・ベーカリーBY(X:+5.5..+15.0): 開口 X:+8.4..+12.0 (3.6m)
  addWall(2.9, 4.4, 0.2, 6.95, 2.2, -13.2, byPartMat);
  addWall(3.0, 4.4, 0.2, 13.5, 2.2, -13.2, byPartMat);
  addWall(3.6, 1.6, 0.2, 10.2, 3.6, -13.2, byPartMat, false);

  // 日配・冷凍BY(X:+15..+20): 開口 X:+15.8..+19.2 (3.4m)
  addWall(0.8, 4.4, 0.2, 15.4, 2.2, -13.2, byPartMat);
  addWall(0.8, 4.4, 0.2, 19.6, 2.2, -13.2, byPartMat);
  addWall(3.4, 1.6, 0.2, 17.5, 3.6, -13.2, byPartMat, false);

  // 2) 隣り合う部門バックヤード同士の縦仕切り壁（すべて幅2.8〜3.0mの連絡開口で直結！）
  // X = -15.0（青果BY ↔ 鮮魚・精肉BY）：開口 Z:-10.8..-7.8 (3.0m)
  addWall(0.2, 4.4, 2.4, -15.0, 2.2, -12.0, byPartMat);
  addWall(0.2, 4.4, 1.8, -15.0, 2.2, -6.9, byPartMat);
  addWall(0.2, 1.6, 3.0, -15.0, 3.6, -9.3, byPartMat, false);

  // X = -5.5（鮮魚・精肉BY ↔ グロッサリーBY）：開口 Z:-10.4..-7.6 (2.8m)
  addWall(0.2, 4.4, 2.8, -5.5, 2.2, -11.8, byPartMat);
  addWall(0.2, 4.4, 1.6, -5.5, 2.2, -6.8, byPartMat);
  addWall(0.2, 1.6, 2.8, -5.5, 3.6, -9.0, byPartMat, false);

  // X = +5.5（グロッサリーBY ↔ お惣菜・ベーカリーBY）：開口 Z:-10.4..-7.6 (2.8m)
  addWall(0.2, 4.4, 2.8, 5.5, 2.2, -11.8, byPartMat);
  addWall(0.2, 4.4, 1.6, 5.5, 2.2, -6.8, byPartMat);
  addWall(0.2, 1.6, 2.8, 5.5, 3.6, -9.0, byPartMat, false);

  // X = +15.0（お惣菜・ベーカリーBY ↔ 日配・冷凍BY）：開口 Z:-10.8..-7.8 (3.0m)
  addWall(0.2, 4.4, 2.4, 15.0, 2.2, -12.0, byPartMat);
  addWall(0.2, 4.4, 1.8, 15.0, 2.2, -6.9, byPartMat);
  addWall(0.2, 1.6, 3.0, 15.0, 3.6, -9.3, byPartMat, false);

  // 廊下側＆部門間の頭上案内サイン（どこが何のバックヤードか一目瞭然）
  [
    { x: -17.5, z: -13.2, w: 2.6, title: '青果バックヤード', sub: 'PRODUCE BACKYARD', bg: '#166534', ac: '#86efac' },
    { x: -10.2, z: -13.2, w: 2.8, title: '鮮魚・精肉 加工室', sub: 'SEAFOOD & MEAT PREP', bg: '#154360', ac: '#38bdf8' },
    { x: 0.0, z: -13.2, w: 3.2, title: 'グロッサリー在庫倉庫', sub: 'GROCERY STOCKROOM', bg: '#1e2f3d', ac: '#facc15' },
    { x: 10.2, z: -13.2, w: 2.8, title: 'お惣菜・ベーカリー厨房', sub: 'DELI & BAKERY KITCHEN', bg: '#7c2d12', ac: '#fbbf24' },
    { x: 17.5, z: -13.2, w: 2.6, title: '日配・冷凍 保管庫', sub: 'DAIRY & FROZEN STORAGE', bg: '#0c4a6e', ac: '#60a5fa' },
  ].forEach((s) => {
    const mat = new THREE.MeshStandardMaterial({
      map: makeSignTexture(s.title, s.sub, s.bg, '#ffffff', s.ac),
      roughness: 0.45,
    });
    const sign = new THREE.Mesh(new THREE.BoxGeometry(s.w, 0.5, 0.24), mat);
    sign.position.set(s.x, 3.18, s.z);
    scene.add(sign);
  });

  // ---- 各バックヤード⇔売り場 出入口フレーム・サイン・ビニールのれん生成ヘルパー ----
  const frameMat = new THREE.MeshStandardMaterial({ color: '#454e58', roughness: 0.4, metalness: 0.55 });
  const stripMat = new THREE.MeshStandardMaterial({
    color: '#d8eef8',
    transparent: true,
    opacity: 0.34,
    roughness: 0.16,
    metalness: 0.08,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  function addBackyardDoorway({ axis, x, z, width, count, salesTitle, salesSub, backTitle, backSub, accent = '#247347' }) {
    const h = 2.66;
    if (axis === 'z') {
      const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.1, h, 0.32), frameMat);
      jambL.position.set(x - width / 2, h / 2, z);
      scene.add(jambL);
      const jambR = new THREE.Mesh(new THREE.BoxGeometry(0.1, h, 0.32), frameMat);
      jambR.position.set(x + width / 2, h / 2, z);
      scene.add(jambR);
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(width + 0.12, 0.1, 0.32), frameMat);
      lintel.position.set(x, h, z);
      scene.add(lintel);

      const signW = Math.min(2.5, Math.max(1.5, width - 0.1));
      const sSales = new THREE.Mesh(
        new THREE.BoxGeometry(signW, 0.52, 0.06),
        new THREE.MeshStandardMaterial({
          map: makeSignTexture(salesTitle, salesSub, '#1e2f3d', '#f8fafc', accent),
          roughness: 0.45,
        })
      );
      sSales.position.set(x, 3.16, z + 0.17);
      scene.add(sSales);

      const sBack = new THREE.Mesh(
        new THREE.BoxGeometry(signW, 0.48, 0.06),
        new THREE.MeshStandardMaterial({
          map: makeSignTexture(backTitle, backSub, accent, '#ffffff', '#facc15'),
          roughness: 0.45,
        })
      );
      sBack.position.set(x, 3.12, z - 0.17);
      scene.add(sBack);

      const usableW = width - 0.16;
      const stripW = usableW / count;
      for (let i = 0; i < count; i++) {
        const pivot = new THREE.Group();
        const sx = x - usableW / 2 + stripW * (i + 0.5);
        pivot.position.set(sx, h - 0.06, z);
        const strip = new THREE.Mesh(new THREE.BoxGeometry(stripW - 0.015, 2.35, 0.012), stripMat);
        strip.position.y = -1.175;
        pivot.add(strip);
        scene.add(pivot);
        curtainStrips.push({ pivot, axis: 'z', x: sx, z, angle: 0 });
      }
    } else {
      const jambN = new THREE.Mesh(new THREE.BoxGeometry(0.32, h, 0.1), frameMat);
      jambN.position.set(x, h / 2, z - width / 2);
      scene.add(jambN);
      const jambS = new THREE.Mesh(new THREE.BoxGeometry(0.32, h, 0.1), frameMat);
      jambS.position.set(x, h / 2, z + width / 2);
      scene.add(jambS);
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.1, width + 0.12), frameMat);
      lintel.position.set(x, h, z);
      scene.add(lintel);

      const inwardSign = x < 0 ? 1 : -1;
      const sSales = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.48, 1.5),
        new THREE.MeshStandardMaterial({
          map: makeSignTexture(salesTitle, salesSub, '#1e2f3d', '#f8fafc', accent),
          roughness: 0.45,
        })
      );
      sSales.position.set(x + inwardSign * 0.17, 3.12, z);
      scene.add(sSales);

      const sBack = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.48, 1.5),
        new THREE.MeshStandardMaterial({
          map: makeSignTexture(backTitle, backSub, accent, '#ffffff', '#facc15'),
          roughness: 0.45,
        })
      );
      sBack.position.set(x - inwardSign * 0.17, 3.12, z);
      scene.add(sBack);

      const usableW = width - 0.16;
      const stripW = usableW / count;
      for (let i = 0; i < count; i++) {
        const pivot = new THREE.Group();
        const sz = z - usableW / 2 + stripW * (i + 0.5);
        pivot.position.set(x, h - 0.06, sz);
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.012, 2.35, stripW - 0.015), stripMat);
        strip.position.y = -1.175;
        pivot.add(strip);
        scene.add(pivot);
        curtainStrips.push({ pivot, axis: 'x', x, z: sz, angle: 0 });
      }
    }
  }

  // 売り場直結の5部門専用通用口（すべて通り抜け可能）
  addBackyardDoorway({
    axis: 'z', x: 0, z: -6.0, width: 3.4, count: 10,
    salesTitle: 'グロッサリー倉庫', salesSub: '関係者以外立入禁止 / STAFF ONLY',
    backTitle: '中央売り場出入口', backSub: '台車通行注意・一時停止', accent: '#247347',
  });
  addBackyardDoorway({
    axis: 'z', x: -6.0, z: -6.0, width: 1.6, count: 5,
    salesTitle: '鮮魚・精肉 加工室', salesSub: 'STAFF ONLY',
    backTitle: '鮮魚・精肉 売り場口', backSub: '衛生管理・手洗い徹底', accent: '#0284c7',
  });
  addBackyardDoorway({
    axis: 'z', x: 6.0, z: -6.0, width: 1.6, count: 5,
    salesTitle: 'お惣菜・パン厨房', salesSub: 'STAFF ONLY',
    backTitle: 'お惣菜 売り場口', backSub: '出来立て補充専用', accent: '#d97706',
  });
  addBackyardDoorway({
    axis: 'x', x: -15.0, z: 1.8, width: 1.6, count: 5,
    salesTitle: '青果バックヤード', salesSub: 'STAFF ONLY',
    backTitle: '青果売り場口', backSub: '鮮度チェック・補充', accent: '#16a34a',
  });
  addBackyardDoorway({
    axis: 'x', x: 15.0, z: 1.8, width: 1.6, count: 5,
    salesTitle: '日配・冷凍 保管庫', salesSub: 'STAFF ONLY',
    backTitle: '日配・冷凍 売り場口', backSub: '要冷蔵・素早く陳列', accent: '#0369a1',
  });

  /* ---- 5. 独立7部門の構築 ---- */
  // 部門1: 鮮魚・精肉部門（左奥独立ブース）
  buildMeatSeafoodZone(scene, addObstacle);
  // 部門2: お惣菜・ベーカリー部門（右奥独立ブース）
  buildDeliBakeryZone(scene, addObstacle);
  // 部門3: 日配・乳製品・冷凍食品部門（右サイド独立ゾーン）
  buildDairyFrozenZone(scene, addObstacle);
  // 部門4: 青果部門（左サイド独立ゾーン）
  buildProduceZone(scene, addObstacle);
  // 部門5: グロッサリー部門（中央独立ゾーン・4列ゴンドラ・プレイヤブル品出し3区画）
  buildGroceryZone(scene, addObstacle, shelfZones);
  // 部門6: お会計・サービスエリア（5レーンレジ・サッカー台3台・サービスカウンター）
  buildCheckoutServiceZone(scene, addObstacle);
  // 部門7: お客様用 出入口・風除室・前面ガラスファサード・店外駐車場
  buildFrontFacadeAndEntrance(scene, addObstacle, autoDoors);

  /* ---- 6. 部門別バックヤード設備（全5部門） ---- */
  buildBackyardRack(scene, addObstacle, rackSlots);
  recycleHitMesh = buildRecycleCage(scene, addObstacle);
  buildBackyardProps(scene, addObstacle);
  buildDepartmentBackyards(scene, addObstacle);

  return { recycleHitMesh };
}

/* =========================================================
 * 共通ヘルパー：独立部門の仕切り低壁・柱・頭上ゲート看板
 * ========================================================= */
function addPartitionWall(scene, addObstacle, x, z, w, d, h, baseMat, glassMat = null, totalH = 2.2) {
  const base = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), baseMat);
  base.position.set(x, h / 2, z);
  base.castShadow = true;
  base.receiveShadow = true;
  scene.add(base);

  // 天板キャップ
  const capMat = new THREE.MeshStandardMaterial({ color: '#39414a', roughness: 0.45 });
  const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.04, d + 0.04), capMat);
  cap.position.set(x, h + 0.02, z);
  scene.add(cap);

  if (glassMat && totalH > h) {
    const gh = totalH - h;
    const gw = w > d ? w - 0.08 : 0.04;
    const gd = d >= w ? d - 0.08 : 0.04;
    const glass = new THREE.Mesh(new THREE.BoxGeometry(gw, gh, gd), glassMat);
    glass.position.set(x, h + gh / 2, z);
    scene.add(glass);

    const topRail = new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, 0.05, d + 0.02), capMat);
    topRail.position.set(x, totalH + 0.02, z);
    scene.add(topRail);
  }

  addObstacle(x - w / 2 - 0.04, x + w / 2 + 0.04, z - d / 2 - 0.04, z + d / 2 + 0.04);
}

function addZoneGateSign(scene, { x, y, z, width, height = 0.68, rotY = 0, jpTitle, enSub, bgHex, accentHex, ceilingY = 4.8 }) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;

  const tex = makeZoneGateSignTexture(jpTitle, enSub, bgHex, accentHex);
  const faceMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.4 });
  const edgeMat = new THREE.MeshStandardMaterial({ color: '#1f2933', roughness: 0.5 });

  const board = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, 0.08),
    [edgeMat, edgeMat, edgeMat, edgeMat, faceMat, faceMat]
  );
  board.castShadow = true;
  g.add(board);

  // 天井からの吊りポール2本
  const wireMat = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.35, metalness: 0.75 });
  const wireLen = Math.max(0.2, ceilingY - (y + height / 2));
  [-width * 0.38, width * 0.38].forEach((wx) => {
    const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, wireLen, 6), wireMat);
    wire.position.set(wx, height / 2 + wireLen / 2, 0);
    g.add(wire);
  });

  scene.add(g);
}

/* =========================================================
 * 部門1：鮮魚・精肉部門（左奥独立ブース X:-15..-4.8, Z:-6.0..+0.6）
 * ========================================================= */
function buildMeatSeafoodZone(scene, addObstacle) {
  const partMat = new THREE.MeshStandardMaterial({ color: '#e2ecf2', roughness: 0.6 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#d8f0ff',
    transparent: true,
    opacity: 0.32,
    roughness: 0.1,
  });
  const darkBase = new THREE.MeshStandardMaterial({ color: '#1f2e3d', roughness: 0.5 });
  const caseWhite = new THREE.MeshStandardMaterial({ color: '#eef4f8', roughness: 0.35 });

  // 独立ブースを区切るパーテーション（東側 X=-4.8・南側 Z=+0.6）
  // 東側袖壁（Z:-5.9..-2.6）＋南東開口（Z:-2.6..+0.6 は幅3.2m通路）
  addPartitionWall(scene, addObstacle, -4.8, -4.25, 0.18, 3.3, 1.35, partMat, glassMat, 2.55);
  // 南側低仕切り（左端 X:-14.9..-11.4 と 右端 X:-7.6..-4.8、中央 X:-11.4..-7.6 は幅3.8m開口）
  addPartitionWall(scene, addObstacle, -13.15, 0.6, 3.5, 0.18, 1.25, partMat, glassMat, 2.1);
  addPartitionWall(scene, addObstacle, -6.2, 0.6, 2.8, 0.18, 1.25, partMat, glassMat, 2.1);

  // 頭上大型ゲート看板（南側開口上＆東側開口上）
  addZoneGateSign(scene, {
    x: -9.5, y: 3.15, z: 0.6, width: 4.4,
    jpTitle: '鮮魚・精肉コーナー', enSub: 'FRESH SEAFOOD & MEAT',
    bgHex: '#154360', accentHex: '#38bdf8',
  });
  addZoneGateSign(scene, {
    x: -4.8, y: 3.15, z: -1.0, width: 3.2, rotY: Math.PI / 2,
    jpTitle: '鮮魚・精肉', enSub: 'SEAFOOD & MEAT',
    bgHex: '#154360', accentHex: '#ef4444',
  });

  // 奥壁：鮮魚＆精肉 加工室ガラス覗き窓（2面・専用通用口X:-6.8..-5.2を避けて配置）
  const fishWin = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 1.35),
    new THREE.MeshStandardMaterial({ map: makeKitchenWindowTexture('鮮魚加工室  FRESH FISH PREP', '#e0f2fe'), roughness: 0.25 })
  );
  fishWin.position.set(-12.6, 2.15, -5.84);
  scene.add(fishWin);

  const meatWin = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 1.35),
    new THREE.MeshStandardMaterial({ map: makeKitchenWindowTexture('精肉加工室  MEAT CUTTING ROOM', '#fef2f2'), roughness: 0.25 })
  );
  meatWin.position.set(-8.8, 2.15, -5.84);
  scene.add(meatWin);

  // 奥壁の大型平冷蔵ケース（左半分：鮮魚、右半分：精肉 ※X:-14.4..-7.2、右端に通用口スペース確保）
  const wallCaseW = 7.2;
  const wallCase = new THREE.Group();
  wallCase.position.set(-10.8, 0, -5.32);
  scene.add(wallCase);

  const wBase = new THREE.Mesh(new THREE.BoxGeometry(wallCaseW, 0.84, 0.96), darkBase);
  wBase.position.y = 0.42;
  wBase.castShadow = true;
  wBase.receiveShadow = true;
  wallCase.add(wBase);

  const wDeck = new THREE.Mesh(new THREE.BoxGeometry(wallCaseW - 0.1, 0.06, 0.86), caseWhite);
  wDeck.position.y = 0.86;
  wallCase.add(wDeck);

  const wGuard = new THREE.Mesh(new THREE.BoxGeometry(wallCaseW - 0.08, 0.26, 0.03), glassMat);
  wGuard.position.set(0, 1.0, 0.44);
  wallCase.add(wGuard);

  // 鮮魚トレイ（青・銀・白）と精肉トレイ（赤・ピンク・白）
  const fishMats = ['#bae6fd', '#7dd3fc', '#f8fafc', '#fb923c'].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.3 }));
  const meatMats = ['#fca5a5', '#f87171', '#ef4444', '#fecaca'].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.35 }));
  const trayGeo = new THREE.BoxGeometry(0.3, 0.055, 0.24);
  for (let i = 0; i < 18; i++) {
    const tx = -wallCaseW / 2 + 0.34 + (i / 17) * (wallCaseW - 0.68);
    const mats = i < 9 ? fishMats : meatMats;
    [-0.16, 0.16].forEach((tz, rIdx) => {
      const tray = new THREE.Mesh(trayGeo, mats[(i + rIdx) % mats.length]);
      tray.position.set(tx, 0.92, tz);
      wallCase.add(tray);
    });
  }
  addObstacle(-14.45, -7.15, -5.88, -4.8);

  // ブース中央のアイランド冷蔵ケース（X:-9.8, Z:-2.4, 幅4.0m × 奥行1.3m）
  const island = new THREE.Group();
  island.position.set(-9.8, 0, -2.4);
  scene.add(island);

  const iBase = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.82, 1.3), darkBase);
  iBase.position.y = 0.41;
  iBase.castShadow = true;
  iBase.receiveShadow = true;
  island.add(iBase);

  const iDeck = new THREE.Mesh(new THREE.BoxGeometry(3.86, 0.06, 1.18), caseWhite);
  iDeck.position.y = 0.84;
  island.add(iDeck);

  // ガラス周囲ガード
  [-0.62, 0.62].forEach((gz) => {
    const gPane = new THREE.Mesh(new THREE.BoxGeometry(3.92, 0.22, 0.03), glassMat);
    gPane.position.set(0, 0.96, gz);
    island.add(gPane);
  });

  // 中央POPスタンド
  const iPop = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 0.34, 0.04),
    new THREE.MeshStandardMaterial({ map: makeSpotterPopTexture('本日特売 国産牛', '398', '#b91c1c'), roughness: 0.4 })
  );
  iPop.position.set(0, 1.35, 0);
  island.add(iPop);

  for (let i = 0; i < 10; i++) {
    const tx = -1.68 + (i / 9) * 3.36;
    [-0.32, 0, 0.32].forEach((tz, idx) => {
      const tray = new THREE.Mesh(trayGeo, meatMats[(i + idx) % meatMats.length]);
      tray.position.set(tx, 0.9, tz);
      island.add(tray);
    });
  }
  addObstacle(-11.86, -7.74, -3.1, -1.7);
}

/* =========================================================
 * 部門2：お惣菜・ベーカリー部門（右奥独立ブース X:+4.8..+15, Z:-6.0..+0.6）
 * ========================================================= */
function buildDeliBakeryZone(scene, addObstacle) {
  const woodMat = new THREE.MeshStandardMaterial({ map: makeWoodPanelTexture('#8c5a32', '#69401f'), roughness: 0.65 });
  const warmGlass = new THREE.MeshStandardMaterial({
    color: '#fff3d6',
    transparent: true,
    opacity: 0.28,
    roughness: 0.1,
  });
  const counterDark = new THREE.MeshStandardMaterial({ color: '#3b2c22', roughness: 0.55 });
  const warmTop = new THREE.MeshStandardMaterial({ color: '#f3e7d3', roughness: 0.45 });

  // 西側仕切り壁（X=+4.8, Z:-5.9..-2.6）＋南西開口（Z:-2.6..+0.6 幅3.2m）
  addPartitionWall(scene, addObstacle, 4.8, -4.25, 0.18, 3.3, 1.35, woodMat, warmGlass, 2.55);
  // 南側低仕切り（X:+4.8..+7.6 と X:+11.4..+14.9、中央 X:+7.6..+11.4 は日配・冷凍食品部門へ直結する幅3.8m開口）
  addPartitionWall(scene, addObstacle, 6.2, 0.6, 2.8, 0.18, 1.25, woodMat, warmGlass, 2.1);
  addPartitionWall(scene, addObstacle, 13.15, 0.6, 3.5, 0.18, 1.25, woodMat, warmGlass, 2.1);

  // 頭上ゲート看板（南側・西側）
  addZoneGateSign(scene, {
    x: 9.5, y: 3.15, z: 0.6, width: 4.4,
    jpTitle: 'お惣菜・ベーカリー', enSub: 'HOT DELI & FRESH BAKERY',
    bgHex: '#7c2d12', accentHex: '#f59e0b',
  });
  addZoneGateSign(scene, {
    x: 4.8, y: 3.15, z: -1.0, width: 3.2, rotY: Math.PI / 2,
    jpTitle: 'お惣菜・お弁当', enSub: 'DELI & BENTO',
    bgHex: '#7c2d12', accentHex: '#fbbf24',
  });

  // 奥壁：お惣菜キッチン覗き窓＆ベーカリー窯出し窓（専用通用口X:+5.2..+6.8を避けて配置）
  const deliWin = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 1.35),
    new THREE.MeshStandardMaterial({ map: makeKitchenWindowTexture('お惣菜キッチン  DELI KITCHEN', '#fffbeb'), roughness: 0.25 })
  );
  deliWin.position.set(8.8, 2.15, -5.84);
  scene.add(deliWin);

  const bakeWin = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 1.35),
    new THREE.MeshStandardMaterial({ map: makeKitchenWindowTexture('焼きたてパン工房  BAKERY OVEN', '#fef3c7'), roughness: 0.25 })
  );
  bakeWin.position.set(12.6, 2.15, -5.84);
  scene.add(bakeWin);

  // 奥壁ホットデリカ＆焼き立てパン対面カウンター（幅 7.2m, X:+7.2..+14.4、左端に通用口確保）
  const wallCounter = new THREE.Group();
  wallCounter.position.set(10.8, 0, -5.32);
  scene.add(wallCounter);

  const wBase = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.84, 0.96), counterDark);
  wBase.position.y = 0.42;
  wBase.castShadow = true;
  wBase.receiveShadow = true;
  wallCounter.add(wBase);

  const wDeck = new THREE.Mesh(new THREE.BoxGeometry(7.1, 0.06, 0.88), warmTop);
  wDeck.position.y = 0.86;
  wallCounter.add(wDeck);

  const sneezeGuard = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.3, 0.03), warmGlass);
  sneezeGuard.position.set(0, 1.04, 0.4);
  wallCounter.add(sneezeGuard);

  const deliMats = ['#d97706', '#f59e0b', '#b45309', '#fcd34d'].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.45 }));
  const packGeo = new THREE.BoxGeometry(0.28, 0.08, 0.22);
  for (let i = 0; i < 16; i++) {
    const tx = -3.2 + (i / 15) * 6.4;
    [-0.16, 0.16].forEach((tz, rIdx) => {
      const pack = new THREE.Mesh(packGeo, deliMats[(i + rIdx) % deliMats.length]);
      pack.position.set(tx, 0.93, tz);
      wallCounter.add(pack);
    });
  }
  addObstacle(7.15, 14.45, -5.88, -4.8);

  // 中央アイランド1：お弁当・揚げ物平台（X:+8.2, Z:-2.4, 幅3.0m × 奥行1.25m）
  const bentoTable = new THREE.Group();
  bentoTable.position.set(8.2, 0, -2.4);
  scene.add(bentoTable);

  const bBase = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.8, 1.25), counterDark);
  bBase.position.y = 0.4;
  bBase.castShadow = true;
  bBase.receiveShadow = true;
  bentoTable.add(bBase);

  const bTop = new THREE.Mesh(new THREE.BoxGeometry(3.04, 0.05, 1.28), warmTop);
  bTop.position.y = 0.82;
  bentoTable.add(bTop);

  const bPop = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.32, 0.04),
    new THREE.MeshStandardMaterial({ map: makeSpotterPopTexture('手作り弁当', '498', '#c2410c'), roughness: 0.4 })
  );
  bPop.position.set(0, 1.28, 0);
  bentoTable.add(bPop);

  const bentoMats = ['#1f2937', '#991b1b', '#d97706'].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.42 }));
  for (let i = 0; i < 8; i++) {
    const bx = -1.2 + (i / 7) * 2.4;
    [-0.28, 0.28].forEach((bz, idx) => {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.07, 0.2), bentoMats[(i + idx) % bentoMats.length]);
      box.position.set(bx, 0.88, bz);
      bentoTable.add(box);
    });
  }
  addObstacle(6.65, 9.75, -3.08, -1.72);

  // 中央アイランド2：ベーカリー木製パン台（X:+12.4, Z:-2.4, 幅2.2m × 奥行1.25m）
  const breadTable = new THREE.Group();
  breadTable.position.set(12.4, 0, -2.4);
  scene.add(breadTable);

  const pBase = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.8, 1.25), woodMat);
  pBase.position.y = 0.4;
  pBase.castShadow = true;
  breadTable.add(pBase);

  const basketMat = new THREE.MeshStandardMaterial({ color: '#c49a6c', roughness: 0.8 });
  const breadMat = new THREE.MeshStandardMaterial({ color: '#d48a3c', roughness: 0.7 });
  [-0.55, 0.55].forEach((px) => {
    const basket = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.14, 0.96), basketMat);
    basket.position.set(px, 0.87, 0);
    breadTable.add(basket);
    for (let k = 0; k < 4; k++) {
      const loaf = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), breadMat);
      loaf.scale.set(1.25, 0.7, 0.9);
      loaf.position.set(px - 0.18 + (k % 2) * 0.36, 0.98, -0.22 + Math.floor(k / 2) * 0.44);
      breadTable.add(loaf);
    }
  });
  addObstacle(11.25, 13.55, -3.08, -1.72);
}

/* =========================================================
 * 部門3：日配・乳製品・冷凍食品部門（右サイド独立ゾーン X:+7.4..+15, Z:+0.6..+12.0）
 * ========================================================= */
function buildDairyFrozenZone(scene, addObstacle) {
  const partMat = new THREE.MeshStandardMaterial({ color: '#dce8f2', roughness: 0.55 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#d8f0ff',
    transparent: true,
    opacity: 0.3,
    roughness: 0.1,
  });

  // 西側境界（X=+7.4）の北端・南端に低仕切り＋柱（中央 Z:+2.4..+10.2 幅7.8mは開放）
  addPartitionWall(scene, addObstacle, 7.4, 1.5, 0.18, 1.8, 1.25, partMat, glassMat, 2.15);
  addPartitionWall(scene, addObstacle, 7.4, 11.1, 0.18, 1.8, 1.25, partMat, glassMat, 2.15);

  // 頭上大型ゲート看板（レジ側・グロッサリー側の2面）
  addZoneGateSign(scene, {
    x: 11.1, y: 3.15, z: 12.0, width: 4.6,
    jpTitle: '日配・乳製品・冷凍食品', enSub: 'DAIRY, CHILLED & FROZEN',
    bgHex: '#0c4a6e', accentHex: '#38bdf8',
  });
  addZoneGateSign(scene, {
    x: 7.4, y: 3.3, z: 6.3, width: 4.8, rotY: Math.PI / 2,
    jpTitle: '日配・乳製品・冷凍食品', enSub: 'DAIRY, CHILLED & FROZEN',
    bgHex: '#0c4a6e', accentHex: '#38bdf8',
  });

  // 右壁：長さ 8.4m 多段オープン冷蔵ショーケース（X = +14.5, Z = +7.4 ※Z:+1.0..+2.6の日配通用口を空ける）
  const caseX = 14.5;
  const caseZ = 7.4;
  const caseD = 0.8;
  const caseLen = 8.4;
  const caseH = 2.18;

  const g = new THREE.Group();
  g.position.set(caseX, 0, caseZ);
  scene.add(g);

  const bodyWhite = new THREE.MeshStandardMaterial({ color: '#eef2f5', roughness: 0.35, metalness: 0.15 });
  const darkBase = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.5, metalness: 0.35 });
  const steelMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.25, metalness: 0.8 });
  const ledStripMat = new THREE.MeshBasicMaterial({ color: '#f0f9ff' });

  const base = new THREE.Mesh(new THREE.BoxGeometry(caseD, 0.44, caseLen), darkBase);
  base.position.y = 0.22;
  base.castShadow = true;
  base.receiveShadow = true;
  g.add(base);

  const back = new THREE.Mesh(new THREE.BoxGeometry(0.08, caseH, caseLen), bodyWhite);
  back.position.set(caseD / 2 - 0.04, caseH / 2, 0);
  g.add(back);

  const canopy = new THREE.Mesh(new THREE.BoxGeometry(caseD, 0.18, caseLen), bodyWhite);
  canopy.position.set(0, caseH - 0.09, 0);
  canopy.castShadow = true;
  g.add(canopy);

  const topLed = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, caseLen - 0.2), ledStripMat);
  topLed.position.set(-0.24, caseH - 0.19, 0);
  g.add(topLed);

  [-caseLen / 2 + 0.03, caseLen / 2 - 0.03].forEach((sz) => {
    const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(caseD - 0.08, caseH - 0.5, 0.03), glassMat);
    sideGlass.position.set(0, 1.18, sz);
    g.add(sideGlass);
    const edgePost = new THREE.Mesh(new THREE.BoxGeometry(0.04, caseH, 0.05), steelMat);
    edgePost.position.set(-caseD / 2 + 0.02, caseH / 2, sz);
    g.add(edgePost);
  });

  const shelfYs = [0.48, 0.9, 1.32, 1.72];
  const palette = [
    ['#ffffff', '#2563eb', '#1d4ed8'], // 牛乳パック
    ['#fef3c7', '#f59e0b', '#d97706'], // ヨーグルト・プリン・卵
    ['#dcfce7', '#16a34a', '#15803d'], // チルド野菜飲料・豆腐
    ['#fee2e2', '#dc2626', '#ea580c'], // ハム・ベーコン・ちくわ
  ];

  shelfYs.forEach((sy, rowIdx) => {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(caseD - 0.12, 0.035, caseLen - 0.12), steelMat);
    shelf.position.set(0.02, sy, 0);
    g.add(shelf);

    const subLed = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.012, caseLen - 0.2), ledStripMat);
    subLed.position.set(-0.26, sy - 0.022, 0);
    g.add(subLed);

    const mats = palette[rowIdx].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.34 }));
    const itemH = rowIdx === 0 ? 0.22 : rowIdx === 1 ? 0.14 : 0.18;
    const itemW = rowIdx === 1 ? 0.16 : 0.11;
    const itemGeo = new THREE.BoxGeometry(0.12, itemH, itemW);

    const cols = 28;
    for (let i = 0; i < cols; i++) {
      const pz = -caseLen / 2 + 0.26 + (i / (cols - 1)) * (caseLen - 0.52);
      const mat = mats[Math.floor(i / 5) % mats.length];
      const item = new THREE.Mesh(itemGeo, mat);
      item.position.set(-0.15, sy + 0.02 + itemH / 2, pz);
      g.add(item);
      const itemBack = new THREE.Mesh(itemGeo, mat);
      itemBack.position.set(0.09, sy + 0.02 + itemH / 2, pz);
      g.add(itemBack);
    }
  });
  addObstacle(caseX - caseD / 2 - 0.04, caseX + caseD / 2 + 0.06, caseZ - caseLen / 2 - 0.04, caseZ + caseLen / 2 + 0.04);

  // 中央アイランド：平型冷凍ショーケース × 2台（アイス・冷凍食品）
  const freezerConfigs = [
    { z: 3.9, title: '冷凍食品・ギョーザ', price: '198', colors: ['#ef4444', '#f97316', '#3b82f6'] },
    { z: 8.5, title: 'アイスクリーム特売', price: '108', colors: ['#f472b6', '#38bdf8', '#fde047'] },
  ];
  const fzBodyMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.4, metalness: 0.15 });
  const fzTrimMat = new THREE.MeshStandardMaterial({ color: '#0369a1', roughness: 0.45 });

  freezerConfigs.forEach((cfg) => {
    const fg = new THREE.Group();
    fg.position.set(10.6, 0, cfg.z);
    scene.add(fg);

    const w = 1.48;
    const d = 2.8;
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, 0.84, d), fzBodyMat);
    body.position.y = 0.42;
    body.castShadow = true;
    body.receiveShadow = true;
    fg.add(body);

    const trim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.1, d + 0.04), fzTrimMat);
    trim.position.y = 0.84;
    fg.add(trim);

    // 冷凍庫内の商品パッケージ＋ガラス蓋
    const mats = cfg.colors.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.35 }));
    for (let iz = 0; iz < 6; iz++) {
      for (let ix = 0; ix < 2; ix++) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.32), mats[(iz + ix) % mats.length]);
        p.position.set(ix === 0 ? -0.32 : 0.32, 0.83, -1.02 + iz * 0.41);
        fg.add(p);
      }
    }

    const lid = new THREE.Mesh(new THREE.BoxGeometry(w - 0.14, 0.03, d - 0.14), glassMat);
    lid.position.y = 0.9;
    fg.add(lid);

    // 上部POPボード
    const pop = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.34, 0.72),
      new THREE.MeshStandardMaterial({ map: makeSpotterPopTexture(cfg.title, cfg.price, '#0284c7'), roughness: 0.4 })
    );
    pop.position.set(0, 1.38, 0);
    fg.add(pop);

    addObstacle(10.6 - w / 2 - 0.05, 10.6 + w / 2 + 0.05, cfg.z - d / 2 - 0.05, cfg.z + d / 2 + 0.05);
  });
}

/* =========================================================
 * 部門4：青果部門（左サイド独立ゾーン X:-15..-7.4, Z:+0.6..+12.0）
 * ========================================================= */
function buildProduceZone(scene, addObstacle) {
  const woodMat = new THREE.MeshStandardMaterial({ map: makeWoodPanelTexture('#9c6e42', '#7a522c'), roughness: 0.65 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ map: makeWoodPanelTexture('#6b4728', '#4f331a'), roughness: 0.7 });
  const crateGreen = new THREE.MeshStandardMaterial({ color: '#1f5e3b', roughness: 0.55 });

  // 東側境界（X=-7.4）の北端・南端に木製パーテーション（中央 Z:+2.4..+10.2 幅7.8mは開放）
  addPartitionWall(scene, addObstacle, -7.4, 1.5, 0.18, 1.8, 1.25, woodMat, null, 1.25);
  addPartitionWall(scene, addObstacle, -7.4, 11.1, 0.18, 1.8, 1.25, woodMat, null, 1.25);

  // 青果ゾーン頭上の木製パーゴラ梁（日本のスーパー青果売場の定番演出！）
  for (let pz = 1.6; pz <= 11.0; pz += 1.55) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.12, 0.12), darkWoodMat);
    beam.position.set(-11.1, 3.65, pz);
    scene.add(beam);
  }
  [-14.6, -7.6].forEach((px) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 10.0), darkWoodMat);
    rail.position.set(px, 3.65, 6.3);
    scene.add(rail);
  });

  // 頭上大型ゲート看板（お客様出入口側・グロッサリー側の2面）
  addZoneGateSign(scene, {
    x: -11.1, y: 3.15, z: 12.0, width: 4.6,
    jpTitle: '青果・新鮮野菜コーナー', enSub: 'FRESH PRODUCE & FRUITS',
    bgHex: '#1b5e36', accentHex: '#86efac',
  });
  addZoneGateSign(scene, {
    x: -7.4, y: 3.3, z: 6.3, width: 4.6, rotY: Math.PI / 2,
    jpTitle: '青果・くだもの', enSub: 'FRESH PRODUCE',
    bgHex: '#1b5e36', accentHex: '#facc15',
  });

  // 左壁（X=-14.48）：長さ 8.2m 傾斜青果オープンケース（Z:+3.2..+11.4 ※Z:+1.0..+2.6の青果通用口を空ける）
  const wallVeg = new THREE.Group();
  wallVeg.position.set(-14.48, 0, 7.3);
  scene.add(wallVeg);

  const wLen = 8.2;
  const wBase = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.72, wLen), darkWoodMat);
  wBase.position.y = 0.36;
  wBase.castShadow = true;
  wallVeg.add(wBase);

  const wBack = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.05, wLen), woodMat);
  wBack.position.set(-0.38, 1.025, 0);
  wallVeg.add(wBack);

  const wCanopy = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.16, wLen), darkWoodMat);
  wCanopy.position.set(0, 2.05, 0);
  wallVeg.add(wCanopy);

  const vegPalette = ['#22c55e', '#4ade80', '#ef4444', '#f97316', '#facc15', '#84cc16'];
  const vegGeo = new THREE.BoxGeometry(0.32, 0.14, 0.48);
  [0.78, 1.32].forEach((sy, rIdx) => {
    for (let i = 0; i < 16; i++) {
      const pz = -wLen / 2 + 0.4 + (i / 15) * (wLen - 0.8);
      const vMat = new THREE.MeshStandardMaterial({ color: vegPalette[(i + rIdx * 2) % vegPalette.length], roughness: 0.6 });
      const crate = new THREE.Mesh(vegGeo, vMat);
      crate.position.set(0.04, sy, pz);
      crate.rotation.z = -0.22;
      wallVeg.add(crate);
    }
  });
  addObstacle(-15.05, -14.0, 7.3 - wLen / 2 - 0.05, 7.3 + wLen / 2 + 0.05);

  // 中央アイランド：木製青果平台ワゴン × 3台
  const produceConfigs = [
    { z: 2.8, title: '旬の葉物・キャベツ', price: '158', colors: ['#4ade80', '#22c55e', '#86efac'] },
    { z: 6.3, title: '完熟トマト・りんご', price: '198', colors: ['#ef4444', '#dc2626', '#f87171'] },
    { z: 9.8, title: 'みかん・バナナ特売', price: '298', colors: ['#f59e0b', '#facc15', '#fb923c'] },
  ];
  const sphereGeo = new THREE.SphereGeometry(0.095, 10, 8);

  produceConfigs.forEach((cfg) => {
    const g = new THREE.Group();
    g.position.set(-10.7, 0, cfg.z);
    scene.add(g);

    const table = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.78, 2.0), woodMat);
    table.position.y = 0.39;
    table.castShadow = true;
    table.receiveShadow = true;
    g.add(table);

    [-0.6, 0, 0.6].forEach((dz, cIdx) => {
      const crate = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.14, 0.54), crateGreen);
      crate.position.set(0, 0.85, dz);
      g.add(crate);

      const itemMat = new THREE.MeshStandardMaterial({ color: cfg.colors[cIdx % cfg.colors.length], roughness: 0.5 });
      for (let i = 0; i < 8; i++) {
        const ix = -0.45 + (i % 4) * 0.3;
        const iz = dz - 0.12 + Math.floor(i / 4) * 0.24;
        const fruit = new THREE.Mesh(sphereGeo, itemMat);
        fruit.position.set(ix, 0.96, iz);
        g.add(fruit);
      }
    });

    const popTex = makeSpotterPopTexture(cfg.title, cfg.price, '#15803d');
    const pop = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 0.34, 0.04),
      new THREE.MeshStandardMaterial({ map: popTex, roughness: 0.45 })
    );
    pop.position.set(0, 1.38, 0);
    g.add(pop);

    addObstacle(-11.54, -9.86, cfg.z - 1.05, cfg.z + 1.05);
  });
}

/* =========================================================
 * 部門5：グロッサリー部門（中央独立ゾーン X:-7.2..+7.2, Z:+1.4..+11.6）
 * ========================================================= */
function buildGroceryZone(scene, addObstacle, shelfZones) {
  // 頭上の大型ゾーン看板（バックヤード側・レジ側の両端）
  addZoneGateSign(scene, {
    x: 0.0, y: 3.65, z: 1.5, width: 5.2,
    jpTitle: '一般食品・飲料・お菓子', enSub: 'GROCERY / BEVERAGE & SNACKS',
    bgHex: '#24583b', accentHex: '#d4b44a',
  });

  // 天井吊り下げアイルサイン（通路 1〜3）
  const wireMat = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.35, metalness: 0.8 });
  const aisleSigns = [
    { x: -3.5, z: 2.4, no: '1', main: '朝食・お菓子・飲料', sub: 'パン / チョコ / コーヒー', col: '#be123c' },
    { x: 0.0, z: 2.4, no: '2', main: '緑茶・ポテチ・カップ麺', sub: '★本日重点品出し通路', col: '#247347' },
    { x: 3.5, z: 2.4, no: '3', main: 'パスタ・お酒・日用品', sub: '缶詰 / 調味料 / 洗剤', col: '#cf8214' },
  ];

  aisleSigns.forEach((s) => {
    const g = new THREE.Group();
    g.position.set(s.x, 3.05, s.z);
    const tex = makeAisleHangingSignTexture(s.no, s.main, s.sub, s.col);
    const faceMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.4 });
    const edgeMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.5, metalness: 0.4 });
    g.add(new THREE.Mesh(
      new THREE.BoxGeometry(1.85, 0.5, 0.055),
      [edgeMat, edgeMat, edgeMat, edgeMat, faceMat, faceMat]
    ));
    [-0.7, 0.7].forEach((wx) => {
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.5, 6), wireMat);
      wire.position.set(wx, 1.0, 0);
      g.add(wire);
    });
    scene.add(g);
  });

  // 両面ゴンドラ棚 4列（X = -5.2, -1.8, +1.8, +5.2, Z: +2.2..+10.2, 長さ 8.0m）
  const bodyMat = new THREE.MeshStandardMaterial({ color: '#f3f2ee', roughness: 0.55, metalness: 0.12 });
  const pegboardMat = new THREE.MeshStandardMaterial({ map: makePegboardTexture(), roughness: 0.68 });
  const trimMat = new THREE.MeshStandardMaterial({ color: '#39414a', roughness: 0.45, metalness: 0.4 });
  const railWhiteMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.35 });
  const endSignTex = makeSignTexture('本日のおすすめ', '特売エンドコーナー', '#c81e1e', '#fef08a', '#fef08a');
  const endSignMat = new THREE.MeshStandardMaterial({ map: endSignTex, roughness: 0.45 });

  const shelfLevels = [0.46, 0.96, 1.46];
  const depthX = 1.04;
  const lengthZ = 8.0;
  const centerZ = 6.2; // Z: +2.2 .. +10.2
  const height = 1.96;

  function createDoubleGondola(x) {
    const g = new THREE.Group();
    g.position.set(x, 0, centerZ);
    scene.add(g);

    const base = new THREE.Mesh(new THREE.BoxGeometry(depthX, 0.16, lengthZ), trimMat);
    base.position.y = 0.08;
    base.castShadow = true;
    base.receiveShadow = true;
    g.add(base);

    const centerBack = new THREE.Mesh(new THREE.BoxGeometry(0.06, height - 0.16, lengthZ - 0.06), pegboardMat);
    centerBack.position.y = height / 2 + 0.08;
    centerBack.castShadow = true;
    centerBack.receiveShadow = true;
    g.add(centerBack);

    [-lengthZ / 2 + 0.03, 0, lengthZ / 2 - 0.03].forEach((sz) => {
      const side = new THREE.Mesh(new THREE.BoxGeometry(depthX, height, 0.05), bodyMat);
      side.position.set(0, height / 2, sz);
      side.castShadow = true;
      g.add(side);
    });

    shelfLevels.forEach((sy) => {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(depthX - 0.04, 0.038, lengthZ - 0.08), bodyMat);
      shelf.position.y = sy;
      shelf.castShadow = true;
      shelf.receiveShadow = true;
      g.add(shelf);

      [-1, 1].forEach((dir) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.048, lengthZ - 0.08), railWhiteMat);
        rail.position.set(dir * (depthX / 2 - 0.01), sy, 0);
        g.add(rail);
      });
    });

    const top = new THREE.Mesh(new THREE.BoxGeometry(depthX + 0.02, 0.05, lengthZ + 0.02), trimMat);
    top.position.y = height;
    g.add(top);

    [-lengthZ / 2 + 0.02, lengthZ / 2 - 0.02].forEach((ez) => {
      const endBoard = new THREE.Mesh(new THREE.BoxGeometry(depthX - 0.06, 0.34, 0.04), endSignMat);
      endBoard.position.set(0, height + 0.19, ez);
      g.add(endBoard);
    });

    addObstacle(x - depthX / 2 - 0.04, x + depthX / 2 + 0.04, centerZ - lengthZ / 2 - 0.04, centerZ + lengthZ / 2 + 0.04);
  }

  [-5.2, -1.8, 1.8, 5.2].forEach(createDoubleGondola);

  // ★プレイヤブル補充区画（各8スロット、計24スロット）
  function registerShelfZone({ productId, gondolaX, zStart, zEnd, faceDirX }) {
    const prod = PRODUCTS[productId];
    const zCenter = (zStart + zEnd) / 2;
    const widthZ = zEnd - zStart;
    const frontX = gondolaX + faceDirX * (depthX / 2);

    const railMat = new THREE.MeshStandardMaterial({ color: prod.color, roughness: 0.4 });
    const priceCardMat = new THREE.MeshStandardMaterial({
      map: makePriceCardTexture(prod),
      roughness: 0.35,
    });

    shelfLevels.forEach((sy, lvlIdx) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.018, widthZ - 0.14), railMat);
      rail.position.set(frontX + faceDirX * 0.01, sy + 0.018, zCenter);
      scene.add(rail);

      [-0.85, 0.85].forEach((dz) => {
        const card = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.092), priceCardMat);
        card.rotation.y = faceDirX > 0 ? Math.PI / 2 : -Math.PI / 2;
        card.position.set(frontX + faceDirX * 0.014, sy - 0.004, zCenter + dz);
        scene.add(card);
      });

      if (lvlIdx === 1) {
        const spotMat = new THREE.MeshStandardMaterial({
          map: makeSpotterPopTexture(prod.popTag, prod.priceEx, prod.color),
          roughness: 0.4,
          side: THREE.DoubleSide,
        });
        const spotPop = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.13), spotMat);
        spotPop.position.set(frontX + faceDirX * 0.095, sy + 0.02, zStart + 0.2);
        scene.add(spotPop);
      }
    });

    const popTex = makeSignTexture(prod.fullName, `${prod.sub}  本体 ${prod.priceEx}円 (税込 ${prod.priceIn}円)`, prod.color, '#ffffff');
    const pop = new THREE.Mesh(
      new THREE.BoxGeometry(0.045, 0.4, widthZ - 0.2),
      new THREE.MeshStandardMaterial({ map: popTex, roughness: 0.42 })
    );
    pop.position.set(frontX - faceDirX * 0.08, height + 0.22, zCenter);
    scene.add(pop);

    // 最下段の既存陳列
    const decoY = shelfLevels[0] + 0.02;
    const decoCount = 8;
    for (let i = 0; i < decoCount; i++) {
      const t = (i + 0.5) / decoCount;
      const pz = zStart + 0.2 + t * (widthZ - 0.4);
      [0.34, 0.16].forEach((offX) => {
        const item = createProductMesh(productId);
        item.position.set(gondolaX + faceDirX * offX, decoY, pz);
        item.rotation.y = faceDirX > 0 ? Math.PI / 2 : -Math.PI / 2;
        scene.add(item);
      });
    }

    // 空きスロット 8個（中段4個 ＋ 上段4個）
    const slots = [];
    const targetLevels = [shelfLevels[1], shelfLevels[2]];
    const markerMat = new THREE.MeshBasicMaterial({
      color: prod.color,
      transparent: true,
      opacity: 0.26,
      side: THREE.DoubleSide,
    });
    const markerGeo = new THREE.RingGeometry(0.09, 0.125, 4);
    markerGeo.rotateZ(Math.PI / 4);

    targetLevels.forEach((sy) => {
      const perRow = 4;
      for (let i = 0; i < perRow; i++) {
        const t = (i + 0.5) / perRow;
        const pz = zStart + 0.35 + t * (widthZ - 0.7);
        const pos = new THREE.Vector3(gondolaX + faceDirX * 0.33, sy + 0.021, pz);

        const marker = new THREE.Mesh(markerGeo, markerMat.clone());
        marker.rotation.x = -Math.PI / 2;
        marker.position.set(pos.x, sy + 0.023, pos.z);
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

    const hitMesh = new THREE.Mesh(
      new THREE.BoxGeometry(depthX / 2 + 0.14, 1.9, widthZ - 0.06),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitMesh.position.set(gondolaX + faceDirX * (depthX / 4 + 0.05), 1.08, zCenter);
    scene.add(hitMesh);

    const zone = { productId, slots, popMesh: pop, hitMesh };
    hitMesh.userData = { interactType: 'shelf', zone, highlightTarget: pop };
    shelfZones.push(zone);
  }

  // 中央メイン通路（X = 0）の両側に補充対象3区画を配置
  registerShelfZone({ productId: 'greentea', gondolaX: -1.8, zStart: 2.3, zEnd: 6.1, faceDirX: 1 });
  registerShelfZone({ productId: 'chips', gondolaX: -1.8, zStart: 6.3, zEnd: 10.1, faceDirX: 1 });
  registerShelfZone({ productId: 'noodle', gondolaX: 1.8, zStart: 2.3, zEnd: 6.1, faceDirX: -1 });

  // 残りのゴンドラ面を満タン商品で埋める
  const fillerBoxGeo = new THREE.BoxGeometry(0.15, 0.21, 0.2);
  const fillerTallGeo = new THREE.CylinderGeometry(0.048, 0.048, 0.25, 8);
  const fillerLowGeo = new THREE.BoxGeometry(0.16, 0.14, 0.22);

  function fillGondolaSide({ gondolaX, zStart, zEnd, faceDirX, title, sub, headerColor, palettes }) {
    const zCenter = (zStart + zEnd) / 2;
    const widthZ = zEnd - zStart;
    const frontX = gondolaX + faceDirX * (depthX / 2);

    const pop = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.36, widthZ - 0.26),
      new THREE.MeshStandardMaterial({ map: makeSignTexture(title, sub, headerColor, '#ffffff'), roughness: 0.48 })
    );
    pop.position.set(frontX - faceDirX * 0.08, height + 0.2, zCenter);
    scene.add(pop);

    shelfLevels.forEach((sy, rowIdx) => {
      const rowConf = palettes[rowIdx % palettes.length];
      const mats = rowConf.colors.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.42 }));
      const geo = rowConf.shape === 'cyl' ? fillerTallGeo : rowConf.shape === 'low' ? fillerLowGeo : fillerBoxGeo;
      const halfH = rowConf.shape === 'cyl' ? 0.125 : rowConf.shape === 'low' ? 0.07 : 0.105;

      const count = 11;
      for (let i = 0; i < count; i++) {
        const t = (i + 0.5) / count;
        const pz = zStart + 0.18 + t * (widthZ - 0.36);
        const item = new THREE.Mesh(geo, mats[Math.floor(i / 3) % mats.length]);
        item.position.set(gondolaX + faceDirX * 0.32, sy + 0.02 + halfH, pz);
        scene.add(item);
      }
    });
  }

  fillGondolaSide({
    gondolaX: 1.8, zStart: 6.3, zEnd: 10.1, faceDirX: -1,
    title: '調味料・カレールウ', sub: '補充済コーナー', headerColor: '#475569',
    palettes: [
      { shape: 'cyl', colors: ['#1e3a8a', '#0369a1', '#0f766e'] },
      { shape: 'low', colors: ['#d97706', '#b45309', '#ca8a04'] },
      { shape: 'box', colors: ['#dc2626', '#2563eb', '#16a34a'] },
    ],
  });

  fillGondolaSide({
    gondolaX: -5.2, zStart: 2.3, zEnd: 10.1, faceDirX: -1,
    title: 'ミネラルウォーター・コーヒー', sub: '飲料コーナー', headerColor: '#0369a1',
    palettes: [
      { shape: 'cyl', colors: ['#38bdf8', '#0284c7', '#e0f2fe'] },
      { shape: 'cyl', colors: ['#78350f', '#92400e', '#d97706'] },
      { shape: 'box', colors: ['#15803d', '#0f766e', '#0369a1'] },
    ],
  });
  fillGondolaSide({
    gondolaX: -5.2, zStart: 2.3, zEnd: 10.1, faceDirX: 1,
    title: '食パン・シリアル・ジャム', sub: '朝食コーナー', headerColor: '#b45309',
    palettes: [
      { shape: 'box', colors: ['#fde68a', '#f59e0b', '#fbbf24'] },
      { shape: 'box', colors: ['#fef3c7', '#ef4444', '#3b82f6'] },
      { shape: 'cyl', colors: ['#dc2626', '#f97316', '#84cc16'] },
    ],
  });

  fillGondolaSide({
    gondolaX: -1.8, zStart: 2.3, zEnd: 10.1, faceDirX: -1,
    title: 'チョコレート・ビスケット', sub: 'お菓子コーナー', headerColor: '#be123c',
    palettes: [
      { shape: 'low', colors: ['#7c2d12', '#b91c1c', '#f59e0b'] },
      { shape: 'box', colors: ['#ec4899', '#f43f5e', '#facc15'] },
      { shape: 'box', colors: ['#22c55e', '#0ea5e9', '#fb923c'] },
    ],
  });

  fillGondolaSide({
    gondolaX: 1.8, zStart: 2.3, zEnd: 10.1, faceDirX: 1,
    title: 'パスタ・缶詰・レトルト', sub: '加工食品コーナー', headerColor: '#b91c1c',
    palettes: [
      { shape: 'box', colors: ['#facc15', '#dc2626', '#16a34a'] },
      { shape: 'low', colors: ['#ea580c', '#0284c7', '#65a30d'] },
      { shape: 'box', colors: ['#ef4444', '#f59e0b', '#1d4ed8'] },
    ],
  });

  fillGondolaSide({
    gondolaX: 5.2, zStart: 2.3, zEnd: 10.1, faceDirX: -1,
    title: 'ビール・チューハイ・炭酸', sub: 'お酒・飲料コーナー', headerColor: '#1e3a8a',
    palettes: [
      { shape: 'cyl', colors: ['#eab308', '#ca8a04', '#dc2626'] },
      { shape: 'cyl', colors: ['#38bdf8', '#22c55e', '#fb7185'] },
      { shape: 'box', colors: ['#1d4ed8', '#0f766e', '#9333ea'] },
    ],
  });
  fillGondolaSide({
    gondolaX: 5.2, zStart: 2.3, zEnd: 10.1, faceDirX: 1,
    title: 'ティッシュ・洗剤・日用雑貨', sub: '生活用品コーナー', headerColor: '#0f766e',
    palettes: [
      { shape: 'box', colors: ['#f8fafc', '#bae6fd', '#fce7f3'] },
      { shape: 'cyl', colors: ['#2563eb', '#10b981', '#f97316'] },
      { shape: 'box', colors: ['#38bdf8', '#4ade80', '#fbbf24'] },
    ],
  });
}

/* =========================================================
 * 部門6：お会計・サービスエリア（右手前・レジ5レーン・サッカー台3台・サービスカウンター）
 * ========================================================= */
function buildCheckoutServiceZone(scene, addObstacle) {
  const counterMat = new THREE.MeshStandardMaterial({ color: '#e2e6ea', roughness: 0.5 });
  const topMat = new THREE.MeshStandardMaterial({ color: '#333b44', roughness: 0.35, metalness: 0.2 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.22, metalness: 0.85 });
  const greenMat = new THREE.MeshStandardMaterial({ color: '#247347', roughness: 0.45 });
  const basketMat = new THREE.MeshStandardMaterial({ color: '#207a45', roughness: 0.45 });

  // 頭上大型サイン
  addZoneGateSign(scene, {
    x: 4.2, y: 3.55, z: 12.6, width: 5.4,
    jpTitle: 'お会計レジ・サービスカウンター', enSub: 'CHECKOUT LANES 1-5 & CUSTOMER SERVICE',
    bgHex: '#1f4d35', accentHex: '#4ade80',
  });

  // 右端：サービスカウンター（X = +13.6, Z = +15.0）
  const srv = new THREE.Group();
  srv.position.set(13.6, 0, 15.0);
  scene.add(srv);

  const srvBody = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.94, 3.4), counterMat);
  srvBody.position.y = 0.47;
  srvBody.castShadow = true;
  srv.add(srvBody);

  const srvTop = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.06, 3.48), greenMat);
  srvTop.position.y = 0.96;
  srv.add(srvTop);

  const srvSign = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.42, 2.4),
    new THREE.MeshStandardMaterial({
      map: makeSignTexture('サービスカウンター', 'ギフト・宅配・承り', '#1f4d35', '#ffffff', '#d4b44a'),
      roughness: 0.42,
    })
  );
  srvSign.position.set(-0.7, 2.35, 0);
  srv.add(srvSign);

  addObstacle(12.8, 14.4, 13.2, 16.8);

  // 1〜5番レジ（5レーン）
  const registerXs = [-1.8, 1.2, 4.2, 7.2, 10.2];
  registerXs.forEach((rx, idx) => {
    const reg = new THREE.Group();
    reg.position.set(rx, 0, 14.3);
    scene.add(reg);

    const w = 0.78;
    const d = 2.3;
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, 0.88, d), counterMat);
    body.position.y = 0.44;
    body.castShadow = true;
    body.receiveShadow = true;
    reg.add(body);

    const accent = new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, 0.14, d + 0.02), greenMat);
    accent.position.y = 0.22;
    reg.add(accent);

    const top = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.05, d + 0.04), topMat);
    top.position.y = 0.9;
    reg.add(top);

    const posBase = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.14, 0.42), topMat);
    posBase.position.set(0, 0.99, 0.15);
    reg.add(posBase);
    const posScreen = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.06), topMat);
    posScreen.position.set(0, 1.2, 0.24);
    posScreen.rotation.x = -0.25;
    reg.add(posScreen);

    const basket = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.22, 0.48), basketMat);
    basket.position.set(0, 1.03, -0.58);
    reg.add(basket);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.35, 8), chromeMat);
    pole.position.set(0, 1.56, -0.98);
    reg.add(pole);

    const lanternTex = makeSignTexture(`${idx + 1}番レジ`, 'お会計 / CHECKOUT', '#247347', '#ffffff');
    const lantern = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.28, 0.2),
      new THREE.MeshStandardMaterial({ map: lanternTex, roughness: 0.35 })
    );
    lantern.position.set(0, 2.26, -0.98);
    reg.add(lantern);

    addObstacle(rx - w / 2 - 0.05, rx + w / 2 + 0.05, 14.3 - d / 2 - 0.05, 14.3 + d / 2 + 0.05);
  });

  // 窓際サッカー台（袋詰め台）3台
  const woodTopMat = new THREE.MeshStandardMaterial({
    map: makeWoodPanelTexture('#c49b6c', '#9e7447'),
    roughness: 0.55,
  });
  const polyMat = new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.28 });

  [0.0, 4.8, 9.6].forEach((sx) => {
    const sacker = new THREE.Group();
    sacker.position.set(sx, 0, 17.15);
    scene.add(sacker);

    const sBody = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.8, 0.72), counterMat);
    sBody.position.y = 0.4;
    sBody.castShadow = true;
    sBody.receiveShadow = true;
    sacker.add(sBody);

    const sTop = new THREE.Mesh(new THREE.BoxGeometry(2.56, 0.05, 0.76), woodTopMat);
    sTop.position.y = 0.82;
    sacker.add(sTop);

    const rollPost = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.34, 8), chromeMat);
    rollPost.position.set(-0.78, 1.0, 0.16);
    sacker.add(rollPost);
    const polyRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.22, 12), polyMat);
    polyRoll.rotation.z = Math.PI / 2;
    polyRoll.position.set(-0.78, 1.12, 0.16);
    sacker.add(polyRoll);

    const tape = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.11, 0.18), greenMat);
    tape.position.set(0.68, 0.9, 0.12);
    sacker.add(tape);

    const sPlate = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.26, 0.04),
      new THREE.MeshStandardMaterial({
        map: makeSignTexture('サッカー台', 'ご自由にお詰めください', '#334155', '#f8fafc'),
        roughness: 0.45,
      })
    );
    sPlate.position.set(0, 1.05, 0.36);
    sacker.add(sPlate);

    addObstacle(sx - 1.32, sx + 1.32, 16.74, 17.6);
  });
}

/* =========================================================
 * 部門7：前面ガラスファサード ＋ 自動ドア（左手前）＋ 風除室 ＋ 店外駐車場
 * ========================================================= */
function buildFrontFacadeAndEntrance(scene, addObstacle, autoDoors) {
  const wallMat = new THREE.MeshStandardMaterial({ color: '#f5f3ee', roughness: 0.85 });
  const extWallMat = new THREE.MeshStandardMaterial({ color: '#e6e2d8', roughness: 0.78 });
  const aluFrameMat = new THREE.MeshStandardMaterial({ color: '#8f99a3', roughness: 0.28, metalness: 0.78 });
  const darkAluMat = new THREE.MeshStandardMaterial({ color: '#374151', roughness: 0.35, metalness: 0.65 });
  const canopyGreenMat = new THREE.MeshStandardMaterial({ color: '#1d5e3a', roughness: 0.5 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#d9effa',
    transparent: true,
    opacity: 0.24,
    roughness: 0.08,
    metalness: 0.12,
    depthWrite: false,
  });
  const doorStickerMat = new THREE.MeshBasicMaterial({
    map: makeAutoDoorStickerTexture(),
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  // 右側ファサード（X: -8.4 .. +15.0, Z = +18.0）
  const rightWinW = 23.4;
  const rightCenterX = 3.3;

  const lowWallR = new THREE.Mesh(new THREE.BoxGeometry(rightWinW, 0.85, 0.24), wallMat);
  lowWallR.position.set(rightCenterX, 0.425, 18.0);
  lowWallR.receiveShadow = true;
  scene.add(lowWallR);

  const highWallR = new THREE.Mesh(new THREE.BoxGeometry(rightWinW, 1.15, 0.24), wallMat);
  highWallR.position.set(rightCenterX, 4.225, 18.0);
  scene.add(highWallR);

  const winGlass = new THREE.Mesh(new THREE.BoxGeometry(rightWinW - 0.1, 2.8, 0.04), glassMat);
  winGlass.position.set(rightCenterX, 2.25, 18.0);
  scene.add(winGlass);

  const sillR = new THREE.Mesh(new THREE.BoxGeometry(rightWinW, 0.08, 0.18), aluFrameMat);
  sillR.position.set(rightCenterX, 0.87, 18.0);
  scene.add(sillR);
  const headR = new THREE.Mesh(new THREE.BoxGeometry(rightWinW, 0.08, 0.18), aluFrameMat);
  headR.position.set(rightCenterX, 3.63, 18.0);
  scene.add(headR);

  for (let mx = -8.4; mx <= 15.01; mx += 2.6) {
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.84, 0.16), aluFrameMat);
    mullion.position.set(mx, 2.25, 18.0);
    scene.add(mullion);
  }
  addObstacle(-8.45, 15.2, 17.86, 18.16);

  // 左端ソデ壁（X: -15.0 .. -13.2, Z = +18.0）
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(1.8, 4.8, 0.24), wallMat);
  leftWall.position.set(-14.1, 2.4, 18.0);
  leftWall.receiveShadow = true;
  scene.add(leftWall);
  addObstacle(-15.2, -13.15, 17.86, 18.16);

  // 左端壁にチラシ掲示
  const flyerBoard = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 1.25, 0.04),
    new THREE.MeshStandardMaterial({ map: makeFlyerPosterTexture(), roughness: 0.5 })
  );
  flyerBoard.position.set(-14.1, 1.85, 17.86);
  scene.add(flyerBoard);

  // ---- 出入口エリア（X: -13.2 .. -8.4, 中心 X = -10.8） ----
  const entCenterX = -10.8;

  const entHeader = new THREE.Mesh(new THREE.BoxGeometry(4.8, 2.15, 0.24), wallMat);
  entHeader.position.set(entCenterX, 3.725, 18.0);
  scene.add(entHeader);

  const entSignIn = new THREE.Mesh(
    new THREE.BoxGeometry(3.0, 0.64, 0.06),
    new THREE.MeshStandardMaterial({
      map: makeEntranceSignTexture('出入口', 'ENTRANCE / ありがとうございました'),
      roughness: 0.4,
    })
  );
  entSignIn.position.set(entCenterX, 3.16, 17.85);
  scene.add(entSignIn);

  const exitSign = new THREE.Mesh(
    new THREE.BoxGeometry(0.64, 0.28, 0.06),
    new THREE.MeshBasicMaterial({ map: makeExitSignTexture() })
  );
  exitSign.position.set(entCenterX, 3.82, 17.85);
  scene.add(exitSign);

  function createAutoDoorUnit(zPos, openDist = 1.2, sensorRange = 3.2) {
    const unit = new THREE.Group();
    unit.position.set(entCenterX, 0, zPos);
    scene.add(unit);

    [-1.9, 1.9].forEach((sx) => {
      const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(0.96, 2.54, 0.04), glassMat);
      sideGlass.position.set(sx, 1.27, 0);
      unit.add(sideGlass);
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.08, 0.14), aluFrameMat);
      topBar.position.set(sx, 2.56, 0);
      unit.add(topBar);
      const botBar = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.08, 0.14), aluFrameMat);
      botBar.position.set(sx, 0.04, 0);
      unit.add(botBar);
    });

    [-2.38, -1.42, 1.42, 2.38].forEach((px) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.62, 0.16), aluFrameMat);
      post.position.set(px, 1.31, 0);
      unit.add(post);
    });

    const headerBox = new THREE.Mesh(new THREE.BoxGeometry(4.84, 0.2, 0.22), darkAluMat);
    headerBox.position.set(0, 2.64, 0);
    unit.add(headerBox);

    const sensor = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.06, 0.08),
      new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.3 })
    );
    sensor.position.set(0, 2.52, -0.1);
    unit.add(sensor);

    function makeLeaf(sideSign) {
      const leaf = new THREE.Group();
      leaf.position.set(sideSign * 0.7, 0, 0);

      const pane = new THREE.Mesh(new THREE.BoxGeometry(1.36, 2.48, 0.035), glassMat);
      pane.position.y = 1.24;
      leaf.add(pane);

      const stL = new THREE.Mesh(new THREE.BoxGeometry(0.055, 2.52, 0.06), aluFrameMat);
      stL.position.set(-0.67, 1.26, 0);
      leaf.add(stL);
      const stR = new THREE.Mesh(new THREE.BoxGeometry(0.055, 2.52, 0.06), aluFrameMat);
      stR.position.set(0.67, 1.26, 0);
      leaf.add(stR);
      const railT = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.07, 0.06), aluFrameMat);
      railT.position.set(0, 2.49, 0);
      leaf.add(railT);
      const railB = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.12, 0.06), aluFrameMat);
      railB.position.set(0, 0.06, 0);
      leaf.add(railB);

      const sticker = new THREE.Mesh(new THREE.PlaneGeometry(1.28, 0.32), doorStickerMat);
      sticker.position.set(0, 1.18, 0.025);
      leaf.add(sticker);

      unit.add(leaf);
      return leaf;
    }

    const leftLeaf = makeLeaf(-1);
    const rightLeaf = makeLeaf(1);

    autoDoors.push({
      centerX: entCenterX,
      centerZ: zPos,
      leftLeaf,
      rightLeaf,
      closedOffset: 0.7,
      openDist,
      sensorRange,
      progress: 0,
    });
  }

  createAutoDoorUnit(18.0, 1.18, 3.2);
  createAutoDoorUnit(21.0, 1.18, 2.6);

  addObstacle(-13.24, -12.18, 17.86, 18.16);
  addObstacle(-9.42, -8.36, 17.86, 18.16);

  // 風除室（X: -13.2..-8.4, Z: +18.0..+21.0）
  const vestFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(4.8, 3.0),
    new THREE.MeshStandardMaterial({ color: '#b8bec5', roughness: 0.78 })
  );
  vestFloor.rotation.x = -Math.PI / 2;
  vestFloor.position.set(entCenterX, 0.002, 19.5);
  vestFloor.receiveShadow = true;
  scene.add(vestFloor);

  const matMaterial = new THREE.MeshStandardMaterial({ map: makeDoormatTexture(), roughness: 0.95 });
  const vestMat = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.0), matMaterial);
  vestMat.rotation.x = -Math.PI / 2;
  vestMat.position.set(entCenterX, 0.006, 19.5);
  scene.add(vestMat);

  const insideMat = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 1.3), matMaterial);
  insideMat.rotation.x = -Math.PI / 2;
  insideMat.position.set(entCenterX, 0.006, 17.15);
  scene.add(insideMat);

  const vestCeil = new THREE.Mesh(
    new THREE.PlaneGeometry(4.8, 3.0),
    new THREE.MeshStandardMaterial({ color: '#e8ecef', roughness: 0.9 })
  );
  vestCeil.rotation.x = Math.PI / 2;
  vestCeil.position.set(entCenterX, 3.1, 19.5);
  scene.add(vestCeil);

  const vestLed = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.35), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
  vestLed.rotation.x = Math.PI / 2;
  vestLed.position.set(entCenterX, 3.08, 19.5);
  scene.add(vestLed);

  [-13.2, -8.4].forEach((vx) => {
    const gWall = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.1, 3.0), glassMat);
    gWall.position.set(vx, 1.55, 19.5);
    scene.add(gWall);
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 3.06), aluFrameMat);
    frameTop.position.set(vx, 3.04, 19.5);
    scene.add(frameTop);
    const frameBot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 3.06), aluFrameMat);
    frameBot.position.set(vx, 0.07, 19.5);
    scene.add(frameBot);
    addObstacle(vx - 0.12, vx + 0.12, 18.0, 21.05);
  });

  // 買い物カゴ＆カート列
  buildShoppingBasketsAndCarts(scene, addObstacle, entCenterX);

  // 営業時間ボード＆消毒スタンド（風除室左壁側）
  const hoursBoard = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 1.15, 0.85),
    new THREE.MeshStandardMaterial({ map: makeStoreHoursBoardTexture(), roughness: 0.4 })
  );
  hoursBoard.position.set(-13.08, 1.65, 19.5);
  scene.add(hoursBoard);

  const saniStand = new THREE.Group();
  saniStand.position.set(-12.6, 0, 18.65);
  const saniBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.04, 12), darkAluMat);
  saniBase.position.y = 0.02;
  saniStand.add(saniBase);
  const saniPost = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.96, 8), aluFrameMat);
  saniPost.position.y = 0.5;
  saniStand.add(saniPost);
  const saniTray = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.02, 0.22), darkAluMat);
  saniTray.position.y = 0.98;
  saniStand.add(saniTray);
  const saniBottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.045, 0.18, 10),
    new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.3 })
  );
  saniBottle.position.y = 1.08;
  saniStand.add(saniBottle);
  scene.add(saniStand);

  // 勤務中の店外退出ブロック
  addObstacle(-13.4, -8.2, 20.6, 21.2);

  // 店舗外観キャノピー＆看板
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(30.6, 0.58, 3.4), canopyGreenMat);
  canopy.position.set(0, 3.85, 19.7);
  canopy.castShadow = true;
  scene.add(canopy);

  const extFacadeTop = new THREE.Mesh(new THREE.BoxGeometry(30.6, 1.2, 0.35), extWallMat);
  extFacadeTop.position.set(0, 4.65, 18.1);
  scene.add(extFacadeTop);

  const extSign = new THREE.Mesh(
    new THREE.BoxGeometry(4.8, 0.78, 0.1),
    new THREE.MeshStandardMaterial({
      map: makeEntranceSignTexture('マルミヤ食品館', 'FRESH SUPERMARKET  9:00-22:00'),
      roughness: 0.4,
    })
  );
  extSign.position.set(entCenterX, 3.85, 21.42);
  scene.add(extSign);

  // 店外：歩道・駐車場・白線・植え込み・街灯・車
  const sidewalk = new THREE.Mesh(
    new THREE.PlaneGeometry(46, 4.8),
    new THREE.MeshStandardMaterial({ color: '#cfd4da', roughness: 0.85 })
  );
  sidewalk.rotation.x = -Math.PI / 2;
  sidewalk.position.set(0, -0.01, 20.4);
  sidewalk.receiveShadow = true;
  scene.add(sidewalk);

  const parking = new THREE.Mesh(
    new THREE.PlaneGeometry(58, 20),
    new THREE.MeshStandardMaterial({ map: makeParkingAsphaltTexture(), roughness: 0.92 })
  );
  parking.rotation.x = -Math.PI / 2;
  parking.position.set(0, -0.02, 32.8);
  parking.receiveShadow = true;
  scene.add(parking);

  const whiteLineMat = new THREE.MeshBasicMaterial({ color: '#f1f5f9' });
  const wheelStopMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.85 });
  for (let px = -14.0; px <= 16.8; px += 2.8) {
    const line = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 5.2), whiteLineMat);
    line.rotation.x = -Math.PI / 2;
    line.position.set(px, -0.01, 26.2);
    scene.add(line);

    if (px < 15.0) {
      const stop = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 0.18), wheelStopMat);
      stop.position.set(px + 1.4, 0.05, 24.0);
      scene.add(stop);
    }
  }

  const planterMat = new THREE.MeshStandardMaterial({ color: '#9ca3af', roughness: 0.85 });
  const bushMat = new THREE.MeshStandardMaterial({ color: '#2f6f44', roughness: 0.88 });
  [
    [-15.6, 3.4],
    [-2.5, 5.0],
    [4.5, 5.0],
    [11.5, 5.0],
  ].forEach(([bx, bw]) => {
    const curb = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.28, 0.7), planterMat);
    curb.position.set(bx, 0.14, 22.4);
    scene.add(curb);
    const hedge = new THREE.Mesh(new THREE.BoxGeometry(bw - 0.16, 0.56, 0.54), bushMat);
    hedge.position.set(bx, 0.52, 22.4);
    scene.add(hedge);
  });

  [-14.5, -1.5, 9.5].forEach((lx) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 5.4, 8), darkAluMat);
    pole.position.set(lx, 2.7, 23.4);
    scene.add(pole);
    const lampHead = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.12, 0.28), new THREE.MeshBasicMaterial({ color: '#fffef5' }));
    lampHead.position.set(lx, 5.4, 23.6);
    scene.add(lampHead);
  });

  const carSpecs = [
    { x: -15.4, z: 26.3, col: '#2f5e46' },
    { x: -1.4, z: 26.2, col: '#b83b3b' },
    { x: 7.0, z: 26.4, col: '#3b5169' },
    { x: 12.6, z: 26.2, col: '#dce2e8' },
  ];
  const carGlassMat = new THREE.MeshStandardMaterial({ color: '#273545', roughness: 0.2, metalness: 0.4 });
  const tireMat = new THREE.MeshStandardMaterial({ color: '#181b1f', roughness: 0.9 });
  carSpecs.forEach(({ x, z, col }) => {
    const car = new THREE.Group();
    car.position.set(x, 0, z);
    const bodyMat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.35, metalness: 0.45 });
    const lower = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.68, 4.1), bodyMat);
    lower.position.y = 0.56;
    car.add(lower);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.58, 2.1), bodyMat);
    cabin.position.set(0, 1.16, 0.25);
    car.add(cabin);
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.44, 1.88), carGlassMat);
    win.position.set(0, 1.15, 0.25);
    car.add(win);
    [
      [-0.84, -1.25],
      [0.84, -1.25],
      [-0.84, 1.25],
      [0.84, 1.25],
    ].forEach(([tx, tz]) => {
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.2, 12), tireMat);
      tire.rotation.z = Math.PI / 2;
      tire.position.set(tx, 0.32, tz);
      car.add(tire);
    });
    scene.add(car);
  });
}

function buildShoppingBasketsAndCarts(scene, addObstacle, entCenterX) {
  const basketGreen = new THREE.MeshStandardMaterial({ color: '#207a45', roughness: 0.42 });
  const handleDark = new THREE.MeshStandardMaterial({ color: '#144d2b', roughness: 0.5 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.22, metalness: 0.85 });
  const standMat = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.35, metalness: 0.7 });

  // 店内側・出入口右横に買い物カゴ積み上げスタンド
  const bx = entCenterX + 3.1;
  const basketGroup = new THREE.Group();
  basketGroup.position.set(bx, 0, 17.1);
  scene.add(basketGroup);

  const stand = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.64), standMat);
  stand.position.y = 0.07;
  basketGroup.add(stand);
  for (let i = 0; i < 7; i++) {
    const by = 0.22 + i * 0.095;
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.16, 0.54), basketGreen);
    b.position.y = by;
    b.castShadow = true;
    basketGroup.add(b);
    const rim = new THREE.Mesh(new THREE.BoxGeometry(0.43, 0.025, 0.57), handleDark);
    rim.position.y = by + 0.075;
    basketGroup.add(rim);
  }
  addObstacle(bx - 0.35, bx + 0.35, 16.7, 17.5);

  // 風除室右側にショッピングカート3台連結列
  const cx = entCenterX + 1.9;
  for (let c = 0; c < 3; c++) {
    const cg = new THREE.Group();
    cg.position.set(cx, 0, 18.85 + c * 0.44);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.04, 0.68), chromeMat);
    frame.position.y = 0.16;
    cg.add(frame);
    const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.76, 6), chromeMat);
    postL.position.set(-0.24, 0.54, 0.3);
    cg.add(postL);
    const postR = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.76, 6), chromeMat);
    postR.position.set(0.24, 0.54, 0.3);
    cg.add(postR);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.52, 8), basketGreen);
    grip.rotation.z = Math.PI / 2;
    grip.position.set(0, 0.92, 0.3);
    cg.add(grip);
    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 0.54), basketGreen);
    tray.position.set(0, 0.68, -0.02);
    cg.add(tray);
    scene.add(cg);
  }
  addObstacle(cx - 0.4, cx + 0.4, 18.4, 20.4);
}

/* =========================================================
 * グロッサリーバックヤード：大型スチール在庫ラック・回収カゴ・小物
 * ========================================================= */
function buildBackyardRack(scene, addObstacle, rackSlots) {
  const rackX = 0;
  const rackZ = -12.15;
  const rackW = 6.0;
  const rackD = 0.96;
  const rackH = 2.42;

  const steelMat = new THREE.MeshStandardMaterial({ color: '#4d5762', roughness: 0.4, metalness: 0.68 });
  const beamOrange = new THREE.MeshStandardMaterial({ color: '#d97706', roughness: 0.48, metalness: 0.25 });
  const boardMat = new THREE.MeshStandardMaterial({ color: '#9ba3ad', roughness: 0.72, metalness: 0.2 });

  const postXs = [-2.96, -0.99, 0.99, 2.96];
  const postZs = [rackZ - 0.43, rackZ + 0.43];
  const postGeo = new THREE.BoxGeometry(0.065, rackH, 0.065);
  for (const px of postXs) {
    for (const pz of postZs) {
      const post = new THREE.Mesh(postGeo, steelMat);
      post.position.set(px, rackH / 2, pz);
      post.castShadow = true;
      post.receiveShadow = true;
      scene.add(post);
    }
  }

  const shelfYs = [0.22, 1.05, 1.94];
  const boardGeo = new THREE.BoxGeometry(rackW, 0.045, rackD);
  const beamGeo = new THREE.BoxGeometry(rackW, 0.06, 0.04);
  shelfYs.forEach((sy) => {
    const board = new THREE.Mesh(boardGeo, boardMat);
    board.position.set(rackX, sy, rackZ);
    board.castShadow = true;
    board.receiveShadow = true;
    scene.add(board);

    const beam = new THREE.Mesh(beamGeo, beamOrange);
    beam.position.set(rackX, sy - 0.01, rackZ + rackD / 2 - 0.01);
    scene.add(beam);
  });

  const baySpecs = [
    { key: 'greentea', x: -1.98 },
    { key: 'chips', x: 0.0 },
    { key: 'noodle', x: 1.98 },
  ];
  const topBoxMat = new THREE.MeshStandardMaterial({ color: '#b4895c', roughness: 0.85 });

  baySpecs.forEach(({ key, x }) => {
    const prod = PRODUCTS[key];
    const tex = makeSignTexture(prod.shortName, '在庫ラック / STOCK', prod.color, '#ffffff');
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.36, 0.045),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45 })
    );
    sign.position.set(x, 2.42, rackZ + 0.46);
    scene.add(sign);

    [
      new THREE.Vector3(x - 0.4, shelfYs[1] + 0.025, rackZ + 0.06),
      new THREE.Vector3(x + 0.4, shelfYs[1] + 0.025, rackZ + 0.06),
      new THREE.Vector3(x, shelfYs[0] + 0.025, rackZ + 0.06),
    ].forEach((pos) => {
      rackSlots.push({ productId: key, basePos: pos });
    });

    [-0.44, 0.44].forEach((dx) => {
      const reserve = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.36, 0.42), topBoxMat);
      reserve.position.set(x + dx, shelfYs[2] + 0.205, rackZ);
      reserve.castShadow = true;
      scene.add(reserve);
    });
  });

  addObstacle(rackX - rackW / 2 - 0.05, rackX + rackW / 2 + 0.05, rackZ - rackD / 2 - 0.1, rackZ + rackD / 2 + 0.05);
}

function buildRecycleCage(scene, addObstacle) {
  const bx = 4.1;
  const bz = -8.8;
  const binGroup = new THREE.Group();
  binGroup.position.set(bx, 0, bz);
  scene.add(binGroup);

  const cageBlue = new THREE.MeshStandardMaterial({ color: '#1d5b93', roughness: 0.42, metalness: 0.38 });
  const floorMat = new THREE.MeshStandardMaterial({ color: '#173b5e', roughness: 0.65 });
  const wheelMat = new THREE.MeshStandardMaterial({ color: '#1f2328', roughness: 0.85 });

  const w = 1.1;
  const d = 1.35;
  const h = 1.2;

  const wheelGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.035, 10);
  wheelGeo.rotateZ(Math.PI / 2);
  [
    [-0.42, -0.52],
    [0.42, -0.52],
    [-0.42, 0.52],
    [0.42, 0.52],
  ].forEach(([wx, wz]) => {
    const wh = new THREE.Mesh(wheelGeo, wheelMat);
    wh.position.set(wx, 0.055, wz);
    binGroup.add(wh);
  });

  const bottom = new THREE.Mesh(new THREE.BoxGeometry(w, 0.07, d), floorMat);
  bottom.position.y = 0.135;
  bottom.receiveShadow = true;
  binGroup.add(bottom);

  [
    [-w / 2 + 0.03, -d / 2 + 0.03],
    [w / 2 - 0.03, -d / 2 + 0.03],
    [-w / 2 + 0.03, d / 2 - 0.03],
    [w / 2 - 0.03, d / 2 - 0.03],
  ].forEach(([cx, cz]) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.05, h, 0.05), cageBlue);
    post.position.set(cx, 0.14 + h / 2, cz);
    post.castShadow = true;
    binGroup.add(post);
  });

  [0.38, 0.72, 1.06, 1.32].forEach((ry) => {
    const barL = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.035, d), cageBlue);
    barL.position.set(-w / 2 + 0.03, ry, 0);
    binGroup.add(barL);
    const barR = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.035, d), cageBlue);
    barR.position.set(w / 2 - 0.03, ry, 0);
    binGroup.add(barR);
    const barF = new THREE.Mesh(new THREE.BoxGeometry(w, 0.035, 0.03), cageBlue);
    barF.position.set(0, ry, -d / 2 + 0.03);
    binGroup.add(barF);
    const barB = new THREE.Mesh(new THREE.BoxGeometry(w, 0.035, 0.03), cageBlue);
    barB.position.set(0, ry, d / 2 - 0.03);
    binGroup.add(barB);
  });

  const signTex = makeSignTexture('空箱回収', '潰したダンボールを投入', '#174978', '#ffffff', '#facc15');
  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.42, 1.0),
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.42 })
  );
  sign.position.set(-w / 2 - 0.01, 0.8, 0);
  binGroup.add(sign);

  const hitMesh = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.18, h + 0.3, d + 0.18),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.set(0, 0.8, 0);
  hitMesh.userData = {
    interactType: 'recycle',
    worldCenter: new THREE.Vector3(bx, 0.78, bz),
    highlightTarget: sign,
  };
  binGroup.add(hitMesh);

  addObstacle(bx - w / 2 - 0.04, bx + w / 2 + 0.04, bz - d / 2 - 0.04, bz + d / 2 + 0.04);
  return hitMesh;
}

function buildBackyardProps(scene, addObstacle) {
  // 業務連絡ホワイトボード（グロッサリーBY 左手前仕切り壁 X = -5.36, Z = -6.8）
  const wbFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 0.96, 1.38),
    new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.35, metalness: 0.6 })
  );
  wbFrame.position.set(-5.36, 1.7, -6.8);
  scene.add(wbFrame);

  const wbFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.3, 0.88),
    new THREE.MeshStandardMaterial({ map: makeWhiteboardTexture(), roughness: 0.25 })
  );
  wbFace.rotation.y = Math.PI / 2;
  wbFace.position.set(-5.33, 1.7, -6.8);
  scene.add(wbFace);

  // 赤い消火器（中央出入口横 X = +2.2, Z = -6.36）
  const extGroup = new THREE.Group();
  extGroup.position.set(2.2, 0, -6.36);
  const redMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.3, metalness: 0.3 });
  const blackMat = new THREE.MeshStandardMaterial({ color: '#1f2937', roughness: 0.6 });
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.44, 14), redMat);
  tank.position.y = 0.22;
  tank.castShadow = true;
  extGroup.add(tank);
  const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.08, 10), blackMat);
  valve.position.y = 0.48;
  extGroup.add(valve);
  scene.add(extGroup);

  // パレット＋オリコン積み上げ（グロッサリーBY 左手前隅 X = -4.1, Z = -6.75）
  const palletGroup = new THREE.Group();
  palletGroup.position.set(-4.1, 0, -6.75);
  scene.add(palletGroup);

  const palletMat = new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.55 });
  const pallet = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.13, 1.05), palletMat);
  pallet.position.y = 0.065;
  pallet.castShadow = true;
  pallet.receiveShadow = true;
  palletGroup.add(pallet);

  ['#3b82f6', '#3b82f6', '#10b981', '#10b981'].forEach((col, i) => {
    const crate = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.28, 0.42),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.48 })
    );
    crate.position.set(0, 0.27 + i * 0.285, 0);
    crate.castShadow = true;
    palletGroup.add(crate);
  });

  addObstacle(-4.68, -3.52, -7.32, -6.18);
}

/* =========================================================
 * 残り4部門の独立バックヤード設備（鮮魚・精肉 / お惣菜・パン / 青果 / 日配・冷凍）
 * ========================================================= */
function buildDepartmentBackyards(scene, addObstacle) {
  const stainlessMat = new THREE.MeshStandardMaterial({ color: '#cfd7df', roughness: 0.26, metalness: 0.78 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.45, metalness: 0.6 });
  const coldWallMat = new THREE.MeshStandardMaterial({ color: '#dce4ec', roughness: 0.38, metalness: 0.22 });
  const whiteBoxMat = new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.7 });
  const greenCrateMat = new THREE.MeshStandardMaterial({ color: '#166534', roughness: 0.55 });
  const blueCrateMat = new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.5 });
  const brownCrateMat = new THREE.MeshStandardMaterial({ color: '#92400e', roughness: 0.65 });
  const palletBlueMat = new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.55 });

  // 共通ヘルパー：ステンレス作業台＋シンク
  function addStainlessTable(x, z, w, d, withSink = false) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, d), stainlessMat);
    top.position.y = 0.86;
    top.castShadow = true;
    top.receiveShadow = true;
    g.add(top);

    const under = new THREE.Mesh(new THREE.BoxGeometry(w - 0.14, 0.03, d - 0.14), stainlessMat);
    under.position.y = 0.26;
    g.add(under);

    const legGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.84, 8);
    [
      [-w / 2 + 0.08, -d / 2 + 0.08],
      [w / 2 - 0.08, -d / 2 + 0.08],
      [-w / 2 + 0.08, d / 2 - 0.08],
      [w / 2 - 0.08, d / 2 - 0.08],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(legGeo, stainlessMat);
      leg.position.set(lx, 0.42, lz);
      g.add(leg);
    });

    if (withSink) {
      const basin = new THREE.Mesh(
        new THREE.BoxGeometry(Math.min(0.9, w * 0.35), 0.18, d - 0.22),
        new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.35, metalness: 0.7 })
      );
      basin.position.set(-w * 0.25, 0.78, 0);
      g.add(basin);
      const faucet = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.34, 8), stainlessMat);
      faucet.position.set(-w * 0.25, 1.06, -d / 2 + 0.12);
      g.add(faucet);
    }

    scene.add(g);
    addObstacle(x - w / 2 - 0.04, x + w / 2 + 0.04, z - d / 2 - 0.04, z + d / 2 + 0.04);
  }

  // 共通ヘルパー：プレハブ冷蔵・冷凍庫ユニット（壁付き断熱ボックス＋温度表示ドア）
  function addColdRoomUnit({ x, z, w, d, h = 2.6, doorFace = '+z', title, tempText, accentHex }) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), coldWallMat);
    body.position.y = h / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    const doorTex = makeColdRoomDoorTexture(title, tempText, accentHex);
    const doorMat = new THREE.MeshStandardMaterial({ map: doorTex, roughness: 0.32, metalness: 0.35 });
    const doorPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 2.08), doorMat);

    if (doorFace === '+z') {
      doorPlane.position.set(0, 1.08, d / 2 + 0.015);
    } else if (doorFace === '+x') {
      doorPlane.rotation.y = Math.PI / 2;
      doorPlane.position.set(w / 2 + 0.015, 1.08, 0);
    } else if (doorFace === '-x') {
      doorPlane.rotation.y = -Math.PI / 2;
      doorPlane.position.set(-w / 2 - 0.015, 1.08, 0);
    }
    g.add(doorPlane);

    scene.add(g);
    addObstacle(x - w / 2 - 0.04, x + w / 2 + 0.04, z - d / 2 - 0.04, z + d / 2 + 0.04);
  }

  // 共通ヘルパー：パレット＋コンテナ積み上げ
  function addCratePallet(x, z, crateMat, count = 4) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const pal = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.13, 1.05), palletBlueMat);
    pal.position.y = 0.065;
    pal.castShadow = true;
    g.add(pal);
    for (let i = 0; i < count; i++) {
      const c = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.26, 0.46), crateMat);
      c.position.set((i % 2 === 0 ? -0.1 : 0.1), 0.26 + i * 0.27, 0);
      c.castShadow = true;
      g.add(c);
    }
    scene.add(g);
    addObstacle(x - 0.56, x + 0.56, z - 0.56, z + 0.56);
  }

  // 搬入用シャッター（西外壁：青果・鮮魚搬入口、東外壁：日配・惣菜搬入口）
  const shutterMat = new THREE.MeshStandardMaterial({ map: makeShutterTexture(), roughness: 0.55, metalness: 0.45 });
  [-1, 1].forEach((side) => {
    const sx = side * 19.96;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.15, 3.6), darkMetalMat);
    frame.position.set(sx, 1.575, -10.2);
    scene.add(frame);

    const face = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.0), shutterMat);
    face.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
    face.position.set(sx - side * 0.05, 1.51, -10.2);
    scene.add(face);
  });

  // ---- 1. 鮮魚・精肉バックヤード（加工室 X:-15..-5.5, Z:-13.2..-6.0） ----
  // 覗き窓裏の大型ステンレス加工台＆シンク
  addStainlessTable(-10.8, -6.95, 4.8, 0.95, true);
  // 鮮魚・精肉 プレハブ冷蔵室（2°C）
  addColdRoomUnit({
    x: -13.4, z: -11.95, w: 2.3, d: 1.9, doorFace: '+z',
    title: '鮮魚・精肉 冷蔵室', tempText: '+2.0°C', accentHex: '#0284c7',
  });
  // 発泡スチロール魚箱パレット
  addCratePallet(-7.1, -11.95, whiteBoxMat, 4);

  // ---- 2. お惣菜・ベーカリーバックヤード（厨房 X:+5.5..+15.0, Z:-13.2..-6.0） ----
  // 覗き窓裏のステンレス調理台＆シンク
  addStainlessTable(10.8, -6.95, 4.8, 0.95, true);
  // 頭上の大型業務用レンジフード
  const hood = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.55, 1.1), stainlessMat);
  hood.position.set(10.8, 2.65, -6.95);
  scene.add(hood);
  // 食材保冷庫（4°C）
  addColdRoomUnit({
    x: 13.4, z: -11.95, w: 2.3, d: 1.9, doorFace: '+z',
    title: '厨房 食材冷蔵庫', tempText: '+4.0°C', accentHex: '#d97706',
  });
  // パン・惣菜番重（ブラウンコンテナ）パレット
  addCratePallet(7.1, -11.95, brownCrateMat, 5);

  // ---- 3. 青果バックヤード（西ウイング X:-20.0..-15.0, Z:-13.2..+10.8） ----
  // 青果用プレハブ保冷庫（5°C）
  addColdRoomUnit({
    x: -18.85, z: -3.6, w: 1.95, d: 2.8, doorFace: '+x',
    title: '青果 保冷庫', tempText: '+5.0°C', accentHex: '#16a34a',
  });
  // 野菜洗浄シンク＆選別作業台
  addStainlessTable(-18.95, 4.2, 1.15, 3.2, true);
  // 青果コンテナ山積みパレット（2基）
  addCratePallet(-18.6, 8.8, greenCrateMat, 4);
  addCratePallet(-16.4, 8.8, greenCrateMat, 3);

  // ---- 4. 日配・冷凍バックヤード（東ウイング X:+15.0..+20.0, Z:-13.2..+10.8） ----
  // 大型ウォークイン冷蔵庫（乳製品・日配用 4°C）
  addColdRoomUnit({
    x: 18.85, z: -3.6, w: 1.95, d: 2.8, doorFace: '-x',
    title: '日配・乳製品 冷蔵庫', tempText: '+4.0°C', accentHex: '#0284c7',
  });
  // 大型ウォークイン冷凍庫（冷凍食品・アイス用 -20°C）
  addColdRoomUnit({
    x: 18.85, z: 4.2, w: 1.95, d: 2.8, doorFace: '-x',
    title: '冷凍食品 冷凍庫', tempText: '-20.0°C', accentHex: '#1e3a8a',
  });
  // 牛乳クレート＆チルドパレット（2基）
  addCratePallet(18.6, 8.8, blueCrateMat, 4);
  addCratePallet(16.4, 8.8, blueCrateMat, 3);
}
