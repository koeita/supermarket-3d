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
  makeWallDepartmentSignTexture,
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

  // 初期位置：広くなったバックヤードの台車定位置（売り場向き）
  group.position.set(-1.95, 0, -6.6);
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
 * 大型日本のスーパーマーケット空間全体の構築
 * 売り場: 22m (X:-11..+11) × 18m (Z:-4..+14) × 天井高 4.4m
 * バックヤード: 12m (X:-6..+6) × 7m (Z:-11..-4) × 天井高 4.2m
 * 風除室（お客様出入口）: X:+3.6..+9.2, Z:+14.0..+16.8 ＋ 店外駐車場
 * ========================================================= */
export function buildSupermarketWorld({ scene, addObstacle, curtainStrips, shelfZones, rackSlots, autoDoors }) {
  let recycleHitMesh = null;

  /* ---- 1. ライティング ---- */
  const ambient = new THREE.AmbientLight('#f7f6f2', 0.48);
  scene.add(ambient);

  const hemi = new THREE.HemisphereLight('#ffffff', '#8d887e', 0.5);
  scene.add(hemi);

  // 店内＋エントランス外からの自然光も兼ねた主DirectionalLight
  const mainDirLight = new THREE.DirectionalLight('#fffdf6', 0.95);
  mainDirLight.position.set(6, 12, 16);
  mainDirLight.castShadow = true;
  mainDirLight.shadow.mapSize.set(2048, 2048);
  mainDirLight.shadow.camera.left = -14;
  mainDirLight.shadow.camera.right = 14;
  mainDirLight.shadow.camera.top = 18;
  mainDirLight.shadow.camera.bottom = -14;
  mainDirLight.shadow.bias = -0.0005;
  scene.add(mainDirLight);

  // 売り場ベース照明（広くなった22×18mを均等に明るく照らす）
  [
    [-5.5, 4.0, 0.5, 1.5],
    [5.5, 4.0, 0.5, 1.5],
    [-5.5, 4.0, 7.5, 1.5],
    [5.5, 4.0, 7.5, 1.5],
    [0.0, 4.0, 3.2, 1.35],
    [6.4, 3.1, 15.4, 1.25], // 風除室照明
  ].forEach(([x, y, z, intensity]) => {
    const pt = new THREE.PointLight('#fffdf6', intensity, 18, 1.55);
    pt.position.set(x, y, z);
    scene.add(pt);
  });

  // バックヤード蛍光灯（昼光色）
  const backLight1 = new THREE.PointLight('#dcedff', 1.65, 15, 1.4);
  backLight1.position.set(-2.2, 3.8, -7.6);
  scene.add(backLight1);

  const backLight2 = new THREE.PointLight('#dcedff', 1.65, 15, 1.4);
  backLight2.position.set(2.2, 3.8, -7.6);
  scene.add(backLight2);

  /* ---- 2. 床・巾木・安全ライン ---- */
  // 売り場 Pタイル床（22m × 18m, X:-11..+11, Z:-4..+14）
  const salesFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(22, 18),
    new THREE.MeshStandardMaterial({
      map: makeSalesFloorTexture(18, 15),
      roughness: 0.42,
      metalness: 0.05,
    })
  );
  salesFloor.rotation.x = -Math.PI / 2;
  salesFloor.position.set(0, 0, 5.0);
  salesFloor.receiveShadow = true;
  scene.add(salesFloor);

  // バックヤード塗床（12m × 7m, X:-6..+6, Z:-11..-4）
  const backFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 7),
    new THREE.MeshStandardMaterial({
      map: makeBackyardFloorTexture(6, 3.5),
      roughness: 0.72,
      metalness: 0.04,
    })
  );
  backFloor.rotation.x = -Math.PI / 2;
  backFloor.position.set(0, 0, -7.5);
  backFloor.receiveShadow = true;
  scene.add(backFloor);

  // バックヤード出入口のゼブラ安全テープ
  const hazardMat = new THREE.MeshStandardMaterial({
    map: makeHazardStripeTexture(),
    roughness: 0.65,
  });
  const doorwayHazard = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.26), hazardMat);
  doorwayHazard.rotation.x = -Math.PI / 2;
  doorwayHazard.position.set(0, 0.004, -4.0);
  scene.add(doorwayHazard);

  // バックヤード床の白線枠（台車定位置・空箱回収）
  const lineMat = new THREE.MeshBasicMaterial({ color: '#e2e8f0' });
  const addFloorBoxOutline = (cx, cz, w, d) => {
    const t = 0.045;
    const mk = (gw, gd, px, pz) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(gw, gd), lineMat);
      m.rotation.x = -Math.PI / 2;
      m.position.set(px, 0.005, pz);
      scene.add(m);
    };
    mk(w, t, cx, cz - d / 2);
    mk(w, t, cx, cz + d / 2);
    mk(t, d, cx - w / 2, cz);
    mk(t, d, cx + w / 2, cz);
  };
  addFloorBoxOutline(-1.95, -6.6, 1.1, 1.5);
  addFloorBoxOutline(4.6, -6.8, 1.35, 1.55);

  /* ---- 3. 天井・LEDベースライト・空調・ダクト ---- */
  const ceilSales = new THREE.Mesh(
    new THREE.PlaneGeometry(22, 18),
    new THREE.MeshStandardMaterial({ map: makeCeilingTileTexture(15, 12), roughness: 0.92 })
  );
  ceilSales.rotation.x = Math.PI / 2;
  ceilSales.position.set(0, 4.4, 5.0);
  scene.add(ceilSales);

  const ceilBack = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 7),
    new THREE.MeshStandardMaterial({ color: '#c4ccd4', roughness: 0.94 })
  );
  ceilBack.rotation.x = Math.PI / 2;
  ceilBack.position.set(0, 4.2, -7.5);
  scene.add(ceilBack);

  // 売り場：埋込LEDベースライト（4列 × 4行 ＝ 16基）
  const frameWhite = new THREE.MeshStandardMaterial({ color: '#dce0e5', roughness: 0.4, metalness: 0.3 });
  const ledPanelMat = new THREE.MeshBasicMaterial({ color: '#fffef9' });
  const ledBackMat = new THREE.MeshBasicMaterial({ color: '#e6f3ff' });

  for (const lx of [-8.2, -2.8, 2.8, 8.2]) {
    for (const lz of [-1.4, 2.8, 7.0, 11.2]) {
      const housing = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.04, 1.5), frameWhite);
      housing.position.set(lx, 4.38, lz);
      scene.add(housing);
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 1.42), ledPanelMat);
      panel.rotation.x = Math.PI / 2;
      panel.position.set(lx, 4.358, lz);
      scene.add(panel);
    }
  }

  // 売り場：天井カセット型4方向エアコン（4基）
  const acBodyMat = new THREE.MeshStandardMaterial({ color: '#eff1f3', roughness: 0.45 });
  const acVentMat = new THREE.MeshStandardMaterial({ color: '#b7bec6', roughness: 0.6 });
  [
    [-4.8, 0.8],
    [4.8, 0.8],
    [-4.8, 8.6],
    [4.8, 8.6],
  ].forEach(([ax, az]) => {
    const ac = new THREE.Group();
    ac.position.set(ax, 4.36, az);
    ac.add(new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.05, 0.96), acBodyMat));
    ac.add(new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.06, 0.56), acVentMat));
    scene.add(ac);
  });

  // バックヤード：露出ダクト＆逆富士型蛍光灯
  const ductMat = new THREE.MeshStandardMaterial({ color: '#9ba3ac', roughness: 0.35, metalness: 0.65 });
  const duct = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 6.8), ductMat);
  duct.position.set(-4.6, 4.02, -7.5);
  scene.add(duct);

  for (const lx of [-3.2, 0.0, 3.2]) {
    for (const lz of [-6.0, -8.8]) {
      const fixture = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 0.18), frameWhite);
      fixture.position.set(lx, 4.15, lz);
      scene.add(fixture);
      const tube = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.03, 0.08), ledBackMat);
      tube.position.set(lx, 4.1, lz);
      scene.add(tube);
    }
  }

  /* ---- 4. 壁・腰壁・コーナーサイン・仕切り壁 ---- */
  const salesWallMat = new THREE.MeshStandardMaterial({ color: '#f5f3ee', roughness: 0.85 });
  const backWallMat = new THREE.MeshStandardMaterial({ color: '#c8cfd6', roughness: 0.9 });
  const woodMat = new THREE.MeshStandardMaterial({ map: makeWoodPanelTexture('#b08256', '#8a5d34'), roughness: 0.62 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ map: makeWoodPanelTexture('#5e432d', '#3f2b1c'), roughness: 0.68 });
  const baseboardMat = new THREE.MeshStandardMaterial({ color: '#3b3d40', roughness: 0.7 });
  const bumperMat = new THREE.MeshStandardMaterial({ color: '#d0d5db', roughness: 0.35, metalness: 0.5 });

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

  // 売り場左右外壁（X = -11, +11）
  addWall(0.24, 4.4, 18.2, -11.12, 2.2, 5.0, salesWallMat);
  addWall(0.24, 4.4, 18.2, 11.12, 2.2, 5.0, salesWallMat);

  // 左右壁の木目腰壁・巾木・上部ボーダー帯
  const wainscotL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.15, 18.0), woodMat);
  wainscotL.position.set(-10.98, 0.575, 5.0);
  scene.add(wainscotL);

  const railL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.08, 18.0), bumperMat);
  railL.position.set(-10.95, 0.84, 5.0);
  scene.add(railL);

  const bbL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, 18.0), baseboardMat);
  bbL.position.set(-10.97, 0.05, 5.0);
  scene.add(bbL);

  const topBorderL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 18.0), darkWoodMat);
  topBorderL.position.set(-10.96, 3.45, 5.0);
  scene.add(topBorderL);

  const topBorderR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 18.0), darkWoodMat);
  topBorderR.position.set(10.96, 3.45, 5.0);
  scene.add(topBorderR);

  // 左右壁面の大型コーナー案内サイン
  const deptProduce = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.5, 3.8),
    new THREE.MeshStandardMaterial({
      map: makeWallDepartmentSignTexture('青果・新鮮野菜・くだもの', 'FRESH PRODUCE', '#22c55e'),
      roughness: 0.45,
    })
  );
  deptProduce.position.set(-10.91, 3.45, 2.4);
  scene.add(deptProduce);

  const deptDairy = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.5, 4.2),
    new THREE.MeshStandardMaterial({
      map: makeWallDepartmentSignTexture('日配・乳製品・チルド飲料', 'DAIRY & CHILLED', '#38bdf8'),
      roughness: 0.45,
    })
  );
  deptDairy.position.set(10.91, 3.45, 2.4);
  scene.add(deptDairy);

  // バックヤード外壁（X: -6..+6, Z: -11..-4）
  addWall(12.4, 4.2, 0.24, 0, 2.1, -11.12, backWallMat);
  addWall(0.24, 4.2, 7.2, -6.12, 2.1, -7.5, backWallMat);
  addWall(0.24, 4.2, 7.2, 6.12, 2.1, -7.5, backWallMat);

  // 売り場⇔バックヤード仕切り壁（Z = -4.0、中央 X: -1.55..+1.55 幅3.1m開口）
  addWall(9.45, 4.4, 0.26, -6.275, 2.2, -4.0, salesWallMat);
  addWall(9.45, 4.4, 0.26, 6.275, 2.2, -4.0, salesWallMat);
  addWall(3.1, 1.85, 0.26, 0, 3.475, -4.0, salesWallMat, false);

  // 仕切り壁の売り場側に木目腰壁＋上部ボーダー帯＋部門サイン
  [-6.275, 6.275].forEach((wx) => {
    const wPanel = new THREE.Mesh(new THREE.BoxGeometry(9.3, 1.15, 0.04), woodMat);
    wPanel.position.set(wx, 0.575, -3.86);
    scene.add(wPanel);
    const tPanel = new THREE.Mesh(new THREE.BoxGeometry(9.3, 0.56, 0.06), darkWoodMat);
    tPanel.position.set(wx, 3.45, -3.85);
    scene.add(tPanel);
  });

  const deptMeat = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.5, 0.06),
    new THREE.MeshStandardMaterial({
      map: makeWallDepartmentSignTexture('精肉・鮮魚コーナー', 'MEAT & SEAFOOD', '#ef4444'),
      roughness: 0.45,
    })
  );
  deptMeat.position.set(-6.2, 3.45, -3.81);
  scene.add(deptMeat);

  const deptDeli = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.5, 0.06),
    new THREE.MeshStandardMaterial({
      map: makeWallDepartmentSignTexture('お惣菜・お弁当・パン', 'DELI & BAKERY', '#f59e0b'),
      roughness: 0.45,
    })
  );
  deptDeli.position.set(6.2, 3.45, -3.81);
  scene.add(deptDeli);

  // 角すり抜け防止（バックヤード左右外側）
  addObstacle(-11.5, -6.0, -11.5, -3.85);
  addObstacle(6.0, 11.5, -11.5, -3.85);

  // バックヤード出入口フレーム・案内板・ビニールのれん（幅3.1m）
  const frameMat = new THREE.MeshStandardMaterial({ color: '#454e58', roughness: 0.4, metalness: 0.55 });
  const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 2.58, 0.32), frameMat);
  jambL.position.set(-1.55, 1.29, -4.0);
  scene.add(jambL);
  const jambR = new THREE.Mesh(new THREE.BoxGeometry(0.11, 2.58, 0.32), frameMat);
  jambR.position.set(1.55, 1.29, -4.0);
  scene.add(jambR);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(3.22, 0.11, 0.32), frameMat);
  lintel.position.set(0, 2.58, -4.0);
  scene.add(lintel);

  const backSign = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 0.56, 0.06),
    new THREE.MeshStandardMaterial({
      map: makeSignTexture('バックヤード', '関係者以外立入禁止 / STAFF ONLY', '#1e2f3d', '#f8fafc', '#247347'),
      roughness: 0.45,
    })
  );
  backSign.position.set(0, 3.12, -3.83);
  scene.add(backSign);

  const salesExitSign = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.48, 0.06),
    new THREE.MeshStandardMaterial({
      map: makeSignTexture('売り場出入口', '台車通行注意・一時停止', '#247347', '#ffffff', '#facc15'),
      roughness: 0.45,
    })
  );
  salesExitSign.position.set(0, 3.05, -4.16);
  scene.add(salesExitSign);

  const stripMat = new THREE.MeshStandardMaterial({
    color: '#d8eef8',
    transparent: true,
    opacity: 0.34,
    roughness: 0.16,
    metalness: 0.08,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const stripCount = 10;
  const stripW = 2.94 / stripCount;
  for (let i = 0; i < stripCount; i++) {
    const pivot = new THREE.Group();
    const sx = -1.47 + stripW * (i + 0.5);
    pivot.position.set(sx, 2.52, -4.0);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(stripW - 0.015, 2.25, 0.012), stripMat);
    strip.position.y = -1.125;
    pivot.add(strip);
    scene.add(pivot);
    curtainStrips.push({ pivot, x: sx, angle: 0 });
  }

  /* ---- 5. お客様用 出入口（前面ガラスファサード ＋ 自動ドア ＋ 風除室 ＋ 外の駐車場） ---- */
  buildFrontFacadeAndEntrance(scene, addObstacle, autoDoors);

  /* ---- 6. 天井吊り下げアイルサイン（通路 1〜4） ---- */
  buildHangingAisleSigns(scene);

  /* ---- 7. 売り場外周什器（青果ワゴン・壁面冷蔵ケース・奥壁チルドケース） ---- */
  buildProduceSection(scene, addObstacle);
  buildWallRefrigeratedCases(scene, addObstacle);
  buildBackWallDeliCases(scene, addObstacle);

  /* ---- 8. 中央ゴンドラ陳列棚 4列（両面陳列・主通路X=0） ---- */
  buildSalesGondolas(scene, addObstacle, shelfZones);

  /* ---- 9. レジ 3レーン ＆ サッカー台 2台 ---- */
  buildCheckoutAndSackerArea(scene, addObstacle);

  /* ---- 10. バックヤード設備（在庫ラック・回収カゴ・シャッター・ホワイトボード・パレット） ---- */
  buildBackyardRack(scene, addObstacle, rackSlots);
  recycleHitMesh = buildRecycleCage(scene, addObstacle);
  buildBackyardProps(scene, addObstacle);

  return { recycleHitMesh };
}

/* =========================================================
 * 前面ガラスファサード ＋ 自動ドア ＋ 風除室 ＋ 店外駐車場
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

  // ---- 左側ファサード（X: -11.0 .. +4.0, Z = +14.0）：腰壁＋大型ガラス窓＋上部垂れ壁 ----
  const leftW = 15.0;
  const leftCenterX = -3.5;

  // 腰壁（Y: 0..0.85）
  const lowWallL = new THREE.Mesh(new THREE.BoxGeometry(leftW, 0.85, 0.24), wallMat);
  lowWallL.position.set(leftCenterX, 0.425, 14.0);
  lowWallL.receiveShadow = true;
  scene.add(lowWallL);

  // 上部垂れ壁（Y: 3.45..4.4）
  const highWallL = new THREE.Mesh(new THREE.BoxGeometry(leftW, 0.95, 0.24), wallMat);
  highWallL.position.set(leftCenterX, 3.925, 14.0);
  scene.add(highWallL);

  // 大型ガラス面（Y: 0.85..3.45）
  const winGlass = new THREE.Mesh(new THREE.BoxGeometry(leftW - 0.1, 2.6, 0.04), glassMat);
  winGlass.position.set(leftCenterX, 2.15, 14.0);
  scene.add(winGlass);

  // アルミサッシ上下枠＆縦マリオン
  const sillL = new THREE.Mesh(new THREE.BoxGeometry(leftW, 0.08, 0.18), aluFrameMat);
  sillL.position.set(leftCenterX, 0.87, 14.0);
  scene.add(sillL);
  const headL = new THREE.Mesh(new THREE.BoxGeometry(leftW, 0.08, 0.18), aluFrameMat);
  headL.position.set(leftCenterX, 3.43, 14.0);
  scene.add(headL);

  for (let mx = -11.0; mx <= 4.0; mx += 2.5) {
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.64, 0.16), aluFrameMat);
    mullion.position.set(mx, 2.15, 14.0);
    scene.add(mullion);
  }
  addObstacle(-11.2, 4.05, 13.86, 14.16);

  // ---- 右端ソデ壁（X: +8.8 .. +11.0, Z = +14.0） ----
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(2.2, 4.4, 0.24), wallMat);
  rightWall.position.set(9.9, 2.2, 14.0);
  rightWall.receiveShadow = true;
  scene.add(rightWall);
  addObstacle(8.75, 11.2, 13.86, 14.16);

  // 右端壁（売り場側）に営業時間案内＋特売チラシ掲示
  const flyerBoard = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 1.25, 0.04),
    new THREE.MeshStandardMaterial({ map: makeFlyerPosterTexture(), roughness: 0.5 })
  );
  flyerBoard.position.set(9.85, 1.85, 13.86);
  scene.add(flyerBoard);

  // ---- 出入口エリア（X: +4.0 .. +8.8, 中心 X = +6.4） ----
  const entCenterX = 6.4;

  // 出入口上部の垂れ壁（Y: 2.65..4.4）
  const entHeader = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.75, 0.24), wallMat);
  entHeader.position.set(entCenterX, 3.525, 14.0);
  scene.add(entHeader);

  // 店内側「出入口 / ENTRANCE」大型看板＋非常口誘導灯
  const entSignIn = new THREE.Mesh(
    new THREE.BoxGeometry(2.9, 0.62, 0.06),
    new THREE.MeshStandardMaterial({
      map: makeEntranceSignTexture('出入口', 'ENTRANCE / ありがとうございました'),
      roughness: 0.4,
    })
  );
  entSignIn.position.set(entCenterX, 3.12, 13.85);
  scene.add(entSignIn);

  const exitSign = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.26, 0.06),
    new THREE.MeshBasicMaterial({ map: makeExitSignTexture() })
  );
  exitSign.position.set(entCenterX, 3.74, 13.85);
  scene.add(exitSign);

  // 自動ドアユニット生成ヘルパー（両開きガラススライドドア）
  function createAutoDoorUnit(zPos, openDist = 1.22, sensorRange = 3.2) {
    const unit = new THREE.Group();
    unit.position.set(entCenterX, 0, zPos);
    scene.add(unit);

    // 固定袖ガラス（左: -2.4..-1.4, 右: +1.4..+2.4）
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

    // 開口両端の縦支柱と上部センサーボックス
    [-2.38, -1.42, 1.42, 2.38].forEach((px) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.62, 0.16), aluFrameMat);
      post.position.set(px, 1.31, 0);
      unit.add(post);
    });

    const headerBox = new THREE.Mesh(new THREE.BoxGeometry(4.84, 0.2, 0.22), darkAluMat);
    headerBox.position.set(0, 2.64, 0);
    unit.add(headerBox);

    // 赤外線人感センサー
    const sensor = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 0.08), new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.3 }));
    sensor.position.set(0, 2.52, -0.1);
    unit.add(sensor);

    // 可動スライドドア2枚（左ドア中心 x=-0.70, 右ドア中心 x=+0.70）
    function makeLeaf(sideSign) {
      const leaf = new THREE.Group();
      leaf.position.set(sideSign * 0.7, 0, 0);

      const pane = new THREE.Mesh(new THREE.BoxGeometry(1.36, 2.48, 0.035), glassMat);
      pane.position.y = 1.24;
      leaf.add(pane);

      // アルミ枠（上下左右）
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

      // 衝突防止ステッカー帯（両面から見える）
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

  // 内側自動ドア（Z = +14.0）＆ 外側自動ドア（Z = +16.8）
  createAutoDoorUnit(14.0, 1.18, 3.2);
  createAutoDoorUnit(16.8, 1.18, 2.6);

  // 内側自動ドアの袖ガラス部分だけ衝突あり（中央 X: +5.0..+7.8 は通り抜けて風除室に入れる！）
  addObstacle(3.96, 5.02, 13.86, 14.16);
  addObstacle(7.78, 8.84, 13.86, 14.16);

  // ---- 風除室（X: +4.0..+8.8, Z: +14.0..+16.8, 天井高 3.1m） ----
  const vestFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(4.8, 2.8),
    new THREE.MeshStandardMaterial({ color: '#b8bec5', roughness: 0.78 })
  );
  vestFloor.rotation.x = -Math.PI / 2;
  vestFloor.position.set(entCenterX, 0.002, 15.4);
  vestFloor.receiveShadow = true;
  scene.add(vestFloor);

  // 大型泥落とし玄関マット（風除室中央＋店内側入口前）
  const matMaterial = new THREE.MeshStandardMaterial({ map: makeDoormatTexture(), roughness: 0.95 });
  const vestMat = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.9), matMaterial);
  vestMat.rotation.x = -Math.PI / 2;
  vestMat.position.set(entCenterX, 0.006, 15.4);
  scene.add(vestMat);

  const insideMat = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 1.3), matMaterial);
  insideMat.rotation.x = -Math.PI / 2;
  insideMat.position.set(entCenterX, 0.006, 13.15);
  scene.add(insideMat);

  // 風除室天井＋照明
  const vestCeil = new THREE.Mesh(
    new THREE.PlaneGeometry(4.8, 2.8),
    new THREE.MeshStandardMaterial({ color: '#e8ecef', roughness: 0.9 })
  );
  vestCeil.rotation.x = Math.PI / 2;
  vestCeil.position.set(entCenterX, 3.1, 15.4);
  scene.add(vestCeil);

  const vestLed = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.35), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
  vestLed.rotation.x = Math.PI / 2;
  vestLed.position.set(entCenterX, 3.08, 15.4);
  scene.add(vestLed);

  // 風除室の左右ガラス壁（X = +4.0, +8.8）
  [4.0, 8.8].forEach((vx) => {
    const gWall = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.1, 2.8), glassMat);
    gWall.position.set(vx, 1.55, 15.4);
    scene.add(gWall);
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 2.86), aluFrameMat);
    frameTop.position.set(vx, 3.04, 15.4);
    scene.add(frameTop);
    const frameBot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 2.86), aluFrameMat);
    frameBot.position.set(vx, 0.07, 15.4);
    scene.add(frameBot);
    addObstacle(vx - 0.12, vx + 0.12, 14.0, 16.85);
  });

  // 風除室の備品：左側に買い物カゴ＋ショッピングカート列、右側に営業時間ボード＋手指消毒スタンド
  buildShoppingBasketsAndCarts(scene, addObstacle);

  // 右側（X = +8.55, Z = +15.4）：営業時間ボード＆消毒スタンド
  const hoursBoard = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 1.15, 0.85),
    new THREE.MeshStandardMaterial({ map: makeStoreHoursBoardTexture(), roughness: 0.4 })
  );
  hoursBoard.position.set(8.68, 1.65, 15.4);
  scene.add(hoursBoard);

  // アルコール消毒スタンド
  const saniStand = new THREE.Group();
  saniStand.position.set(8.2, 0, 14.65);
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

  // 外側自動ドアの手前に境界（勤務中に店外へ出ないようブロック）
  addObstacle(3.8, 9.0, 16.45, 17.0);

  // ---- 店舗外観キャノピー（緑の庇＋「マルミヤ食品館」外看板） ----
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(22.6, 0.55, 3.2), canopyGreenMat);
  canopy.position.set(0, 3.7, 15.6);
  canopy.castShadow = true;
  scene.add(canopy);

  const extFacadeTop = new THREE.Mesh(new THREE.BoxGeometry(22.6, 1.1, 0.35), extWallMat);
  extFacadeTop.position.set(0, 4.45, 14.1);
  scene.add(extFacadeTop);

  // 外側入口上部の店名サイン
  const extSign = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.72, 0.1),
    new THREE.MeshStandardMaterial({
      map: makeEntranceSignTexture('マルミヤ食品館', 'FRESH SUPERMARKET  9:00-22:00'),
      roughness: 0.4,
    })
  );
  extSign.position.set(entCenterX, 3.7, 17.22);
  scene.add(extSign);

  // ---- 店外の風景（歩道・駐車場アスファルト・白線・植え込み・街灯・駐車車両） ----
  // 歩道（Z: +14.0..+18.6）
  const sidewalk = new THREE.Mesh(
    new THREE.PlaneGeometry(34, 4.6),
    new THREE.MeshStandardMaterial({ color: '#cfd4da', roughness: 0.85 })
  );
  sidewalk.rotation.x = -Math.PI / 2;
  sidewalk.position.set(0, -0.01, 16.3);
  sidewalk.receiveShadow = true;
  scene.add(sidewalk);

  // 駐車場アスファルト（Z: +18.6..+36.0）
  const parking = new THREE.Mesh(
    new THREE.PlaneGeometry(44, 18),
    new THREE.MeshStandardMaterial({ map: makeParkingAsphaltTexture(), roughness: 0.92 })
  );
  parking.rotation.x = -Math.PI / 2;
  parking.position.set(0, -0.02, 27.6);
  parking.receiveShadow = true;
  scene.add(parking);

  // 駐車場の白線枠＆車止めブロック
  const whiteLineMat = new THREE.MeshBasicMaterial({ color: '#f1f5f9' });
  const wheelStopMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.85 });
  for (let px = -10.5; px <= 12.0; px += 2.8) {
    const line = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 5.0), whiteLineMat);
    line.rotation.x = -Math.PI / 2;
    line.position.set(px, -0.01, 22.0);
    scene.add(line);

    if (px < 10.5) {
      const stop = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 0.18), wheelStopMat);
      stop.position.set(px + 1.4, 0.05, 19.9);
      scene.add(stop);
    }
  }

  // 植え込み（歩道と駐車場の境目、出入口正面は空ける）
  const planterMat = new THREE.MeshStandardMaterial({ color: '#9ca3af', roughness: 0.85 });
  const bushMat = new THREE.MeshStandardMaterial({ color: '#2f6f44', roughness: 0.88 });
  [
    [-8.5, 4.2],
    [-2.5, 4.2],
    [11.2, 3.0],
  ].forEach(([bx, bw]) => {
    const curb = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.28, 0.7), planterMat);
    curb.position.set(bx, 0.14, 18.2);
    scene.add(curb);
    const hedge = new THREE.Mesh(new THREE.BoxGeometry(bw - 0.16, 0.56, 0.54), bushMat);
    hedge.position.set(bx, 0.52, 18.2);
    scene.add(hedge);
  });

  // 駐車場街灯ポール（2本）
  [-6.2, 10.2].forEach((lx) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 5.2, 8), darkAluMat);
    pole.position.set(lx, 2.6, 19.2);
    scene.add(pole);
    const lampHead = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.12, 0.28), new THREE.MeshBasicMaterial({ color: '#fffef5' }));
    lampHead.position.set(lx, 5.2, 19.4);
    scene.add(lampHead);
  });

  // 駐車場に停まっている車シルエット（ガラス越しに見える生活感）
  const carSpecs = [
    { x: -6.3, z: 22.0, col: '#dce2e8' },
    { x: -0.7, z: 22.2, col: '#3b5169' },
    { x: 10.5, z: 22.1, col: '#b83b3b' },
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

/* =========================================================
 * 風除室＆入口内側のショッピングカート列＆買い物カゴ
 * ========================================================= */
function buildShoppingBasketsAndCarts(scene, addObstacle) {
  const basketGreen = new THREE.MeshStandardMaterial({ color: '#207a45', roughness: 0.42 });
  const handleDark = new THREE.MeshStandardMaterial({ color: '#144d2b', roughness: 0.5 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.22, metalness: 0.85 });
  const standMat = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.35, metalness: 0.7 });

  // 店内側・出入口左横（X = +3.35, Z = +13.1）に買い物カゴ積み上げスタンド
  const basketGroup = new THREE.Group();
  basketGroup.position.set(3.35, 0, 13.1);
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
  addObstacle(3.0, 3.7, 12.7, 13.5);

  // 風除室左側（X = +4.45, Z = +15.0..+16.0）にショッピングカート3台連結列
  for (let c = 0; c < 3; c++) {
    const cg = new THREE.Group();
    cg.position.set(4.5, 0, 14.85 + c * 0.42);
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
  addObstacle(4.1, 4.9, 14.4, 16.3);
}

/* =========================================================
 * 天井吊り下げアイルサイン（通路 1〜4）
 * ========================================================= */
function buildHangingAisleSigns(scene) {
  const wireMat = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.35, metalness: 0.8 });

  const signs = [
    { x: -4.8, z: 0.2, no: '1', main: '飲料水・パン・菓子', sub: '青果 / 朝食 / スナック', col: '#16a34a' },
    { x: 0.0, z: 0.2, no: '2', main: 'お茶・ポテチ・カップ麺', sub: '★本日重点品出し通路', col: '#247347' },
    { x: 4.8, z: 0.2, no: '3', main: '調味料・缶詰・お酒', sub: 'パスタ / レトルト / 缶飲料', col: '#cf8214' },
    { x: 8.8, z: 0.2, no: '4', main: '日配・乳製品・日用品', sub: '牛乳 / ヨーグルト / 洗剤', col: '#0284c7' },
  ];

  signs.forEach((s) => {
    const g = new THREE.Group();
    g.position.set(s.x, 3.42, s.z);

    const tex = makeAisleHangingSignTexture(s.no, s.main, s.sub, s.col);
    const faceMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.4 });
    const edgeMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.5, metalness: 0.4 });

    const board = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.52, 0.055),
      [edgeMat, edgeMat, edgeMat, edgeMat, faceMat, faceMat]
    );
    g.add(board);

    [-0.72, 0.72].forEach((wx) => {
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.72, 6), wireMat);
      wire.position.set(wx, 0.62, 0);
      g.add(wire);
    });

    scene.add(g);
  });
}

/* =========================================================
 * 左壁際：青果コーナー（木製平台ワゴン×3 ＋ 野菜・果物コンテナ）
 * ========================================================= */
function buildProduceSection(scene, addObstacle) {
  const woodMat = new THREE.MeshStandardMaterial({ map: makeWoodPanelTexture('#9c6e42', '#7a522c'), roughness: 0.68 });
  const crateGreen = new THREE.MeshStandardMaterial({ color: '#1f5e3b', roughness: 0.55 });

  const produceConfigs = [
    { z: -0.4, title: '旬の葉物・キャベツ', price: '158', colors: ['#4ade80', '#22c55e', '#86efac'] },
    { z: 2.6, title: '完熟トマト・りんご', price: '198', colors: ['#ef4444', '#dc2626', '#f87171'] },
    { z: 5.6, title: 'みかん・バナナ特売', price: '298', colors: ['#f59e0b', '#facc15', '#fb923c'] },
  ];

  const sphereGeo = new THREE.SphereGeometry(0.09, 10, 8);

  produceConfigs.forEach((cfg) => {
    const g = new THREE.Group();
    g.position.set(-10.15, 0, cfg.z);
    scene.add(g);

    const table = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.78, 2.35), woodMat);
    table.position.y = 0.39;
    table.castShadow = true;
    table.receiveShadow = true;
    g.add(table);

    // 3つの青果コンテナ＋山盛りシルエット
    [-0.72, 0, 0.72].forEach((dz, cIdx) => {
      const crate = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.16, 0.64), crateGreen);
      crate.position.set(0.04, 0.86, dz);
      crate.rotation.z = -0.14;
      g.add(crate);

      const itemMat = new THREE.MeshStandardMaterial({ color: cfg.colors[cIdx % cfg.colors.length], roughness: 0.5 });
      for (let i = 0; i < 6; i++) {
        const ix = -0.22 + (i % 3) * 0.24;
        const iz = dz - 0.14 + Math.floor(i / 3) * 0.28;
        const fruit = new THREE.Mesh(sphereGeo, itemMat);
        fruit.position.set(ix + 0.04, 0.96 - ix * 0.14, iz);
        g.add(fruit);
      }
    });

    // 青果POPボード
    const popTex = makeSpotterPopTexture(cfg.title, cfg.price, '#15803d');
    const pop = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.34, 0.52),
      new THREE.MeshStandardMaterial({ map: popTex, roughness: 0.45 })
    );
    pop.position.set(-0.46, 1.38, 0);
    g.add(pop);

    addObstacle(-10.85, -9.52, cfg.z - 1.22, cfg.z + 1.22);
  });
}

/* =========================================================
 * 奥壁（売り場側）：精肉＆お惣菜チルド平ケース
 * ========================================================= */
function buildBackWallDeliCases(scene, addObstacle) {
  const caseWhite = new THREE.MeshStandardMaterial({ color: '#eef2f5', roughness: 0.4 });
  const darkBase = new THREE.MeshStandardMaterial({ color: '#2b3440', roughness: 0.55 });
  const glassMat = new THREE.MeshStandardMaterial({ color: '#d8f0ff', transparent: true, opacity: 0.32, roughness: 0.1 });

  const specs = [
    { x: -6.2, trays: ['#fca5a5', '#f87171', '#ef4444'] }, // 精肉パック
    { x: 6.2, trays: ['#fcd34d', '#f59e0b', '#d97706'] },  // お惣菜・揚げ物パック
  ];

  specs.forEach(({ x, trays }) => {
    const g = new THREE.Group();
    g.position.set(x, 0, -3.35);
    scene.add(g);

    const w = 5.4;
    const d = 0.9;
    const base = new THREE.Mesh(new THREE.BoxGeometry(w, 0.82, d), darkBase);
    base.position.y = 0.41;
    base.castShadow = true;
    base.receiveShadow = true;
    g.add(base);

    const deck = new THREE.Mesh(new THREE.BoxGeometry(w - 0.1, 0.06, d - 0.1), caseWhite);
    deck.position.y = 0.85;
    g.add(deck);

    const guard = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, 0.24, 0.03), glassMat);
    guard.position.set(0, 0.98, d / 2 - 0.04);
    g.add(guard);

    const trayGeo = new THREE.BoxGeometry(0.28, 0.06, 0.22);
    const mats = trays.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.35 }));
    for (let i = 0; i < 14; i++) {
      const tx = -w / 2 + 0.35 + (i / 13) * (w - 0.7);
      const t1 = new THREE.Mesh(trayGeo, mats[i % mats.length]);
      t1.position.set(tx, 0.91, -0.14);
      g.add(t1);
      const t2 = new THREE.Mesh(trayGeo, mats[(i + 1) % mats.length]);
      t2.position.set(tx, 0.91, 0.16);
      g.add(t2);
    }

    addObstacle(x - w / 2 - 0.04, x + w / 2 + 0.04, -3.88, -2.85);
  });
}

/* =========================================================
 * 右壁際：超大型 多段オープン冷蔵ショーケース（長さ 10.4m）
 * ========================================================= */
function buildWallRefrigeratedCases(scene, addObstacle) {
  const caseX = 10.52;
  const caseZ = 2.4;
  const caseD = 0.78;
  const caseLen = 10.4;
  const caseH = 2.16;

  const g = new THREE.Group();
  g.position.set(caseX, 0, caseZ);
  scene.add(g);

  const bodyWhite = new THREE.MeshStandardMaterial({ color: '#eef2f5', roughness: 0.35, metalness: 0.15 });
  const darkBase = new THREE.MeshStandardMaterial({ color: '#2b3440', roughness: 0.5, metalness: 0.35 });
  const steelMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.25, metalness: 0.8 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#d8f0ff',
    transparent: true,
    opacity: 0.32,
    roughness: 0.1,
    metalness: 0.15,
  });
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
    ['#ffffff', '#2563eb', '#1d4ed8'],
    ['#fef3c7', '#f59e0b', '#d97706'],
    ['#dcfce7', '#16a34a', '#15803d'],
    ['#fee2e2', '#dc2626', '#ea580c'],
  ];

  shelfYs.forEach((sy, rowIdx) => {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(caseD - 0.12, 0.035, caseLen - 0.12), steelMat);
    shelf.position.set(0.02, sy, 0);
    g.add(shelf);

    const subLed = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.012, caseLen - 0.2), ledStripMat);
    subLed.position.set(-0.26, sy - 0.022, 0);
    g.add(subLed);

    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.04, caseLen - 0.14), darkBase);
    rail.position.set(-caseD / 2 + 0.06, sy, 0);
    g.add(rail);

    const mats = palette[rowIdx].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.34 }));
    const itemH = rowIdx === 0 ? 0.22 : rowIdx === 1 ? 0.14 : 0.18;
    const itemW = rowIdx === 1 ? 0.16 : 0.11;
    const itemGeo = new THREE.BoxGeometry(0.12, itemH, itemW);

    const cols = 30;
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
}

/* =========================================================
 * 中央ゴンドラ陳列棚 4列（両面陳列・Z:-0.8..+6.8, 長さ 7.6m）
 * ========================================================= */
function buildSalesGondolas(scene, addObstacle, shelfZones) {
  const bodyMat = new THREE.MeshStandardMaterial({ color: '#f3f2ee', roughness: 0.55, metalness: 0.12 });
  const pegboardMat = new THREE.MeshStandardMaterial({ map: makePegboardTexture(), roughness: 0.68 });
  const trimMat = new THREE.MeshStandardMaterial({ color: '#39414a', roughness: 0.45, metalness: 0.4 });
  const railWhiteMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.35 });
  const endSignTex = makeSignTexture('本日のおすすめ', '特売エンドコーナー', '#c81e1e', '#fef08a', '#fef08a');
  const endSignMat = new THREE.MeshStandardMaterial({ map: endSignTex, roughness: 0.45 });

  const shelfLevels = [0.46, 0.96, 1.46];
  const depthX = 1.04;
  const lengthZ = 7.6;
  const centerZ = 3.0; // Z: -0.8 .. +6.8
  const height = 1.96;

  function createDoubleGondola(x) {
    const g = new THREE.Group();
    g.position.set(x, 0, centerZ);
    scene.add(g);

    // ベース台座
    const base = new THREE.Mesh(new THREE.BoxGeometry(depthX, 0.16, lengthZ), trimMat);
    base.position.y = 0.08;
    base.castShadow = true;
    base.receiveShadow = true;
    g.add(base);

    // 中央パンチング背板
    const centerBack = new THREE.Mesh(new THREE.BoxGeometry(0.06, height - 0.16, lengthZ - 0.06), pegboardMat);
    centerBack.position.y = height / 2 + 0.08;
    centerBack.castShadow = true;
    centerBack.receiveShadow = true;
    g.add(centerBack);

    // 両端側板＋中央仕切り
    [-lengthZ / 2 + 0.03, 0, lengthZ / 2 - 0.03].forEach((sz) => {
      const side = new THREE.Mesh(new THREE.BoxGeometry(depthX, height, 0.05), bodyMat);
      side.position.set(0, height / 2, sz);
      side.castShadow = true;
      g.add(side);
    });

    // 両面の棚板3段＋両面プライスレール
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

    // 上部トップカバー
    const top = new THREE.Mesh(new THREE.BoxGeometry(depthX + 0.02, 0.05, lengthZ + 0.02), trimMat);
    top.position.y = height;
    g.add(top);

    // 前後エンドボード
    [-lengthZ / 2 + 0.02, lengthZ / 2 - 0.02].forEach((ez) => {
      const endBoard = new THREE.Mesh(new THREE.BoxGeometry(depthX - 0.06, 0.34, 0.04), endSignMat);
      endBoard.position.set(0, height + 0.19, ez);
      g.add(endBoard);
    });

    addObstacle(x - depthX / 2 - 0.04, x + depthX / 2 + 0.04, centerZ - lengthZ / 2 - 0.04, centerZ + lengthZ / 2 + 0.04);
  }

  // 4列の両面ゴンドラを配置
  [-7.0, -2.6, 2.6, 7.0].forEach(createDoubleGondola);

  // ★プレイヤブル補充区画（各8スロット、合計24スロット）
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

    // 上部カテゴリPOPサイン
    const popTex = makeSignTexture(prod.fullName, `${prod.sub}  本体 ${prod.priceEx}円 (税込 ${prod.priceIn}円)`, prod.color, '#ffffff');
    const pop = new THREE.Mesh(
      new THREE.BoxGeometry(0.045, 0.4, widthZ - 0.2),
      new THREE.MeshStandardMaterial({ map: popTex, roughness: 0.42 })
    );
    pop.position.set(frontX - faceDirX * 0.08, height + 0.22, zCenter);
    scene.add(pop);

    // 最下段の既存陳列（手前列＋奥列）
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

    // Raycaster 当たり判定ゾーン（その面側半分をカバー）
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

  // 中央メイン通路（X = 0）の両側に3つの補充区画を集中配置
  registerShelfZone({ productId: 'greentea', gondolaX: -2.6, zStart: -0.7, zEnd: 2.9, faceDirX: 1 });
  registerShelfZone({ productId: 'chips', gondolaX: -2.6, zStart: 3.1, zEnd: 6.7, faceDirX: 1 });
  registerShelfZone({ productId: 'noodle', gondolaX: 2.6, zStart: -0.7, zEnd: 2.9, faceDirX: -1 });

  // 残りのゴンドラ面を満タンの多彩な商品で埋める（大型スーパーらしい密度感）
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

  // ゴンドラ3（+2.6, -X後半）：調味料・日用品
  fillGondolaSide({
    gondolaX: 2.6, zStart: 3.1, zEnd: 6.7, faceDirX: -1,
    title: '調味料・カレールウ', sub: '補充済コーナー', headerColor: '#475569',
    palettes: [
      { shape: 'cyl', colors: ['#1e3a8a', '#0369a1', '#0f766e'] },
      { shape: 'low', colors: ['#d97706', '#b45309', '#ca8a04'] },
      { shape: 'box', colors: ['#dc2626', '#2563eb', '#16a34a'] },
    ],
  });

  // ゴンドラ1（-7.0）両面
  fillGondolaSide({
    gondolaX: -7.0, zStart: -0.7, zEnd: 6.7, faceDirX: -1,
    title: 'ミネラルウォーター・コーヒー', sub: '飲料コーナー', headerColor: '#0369a1',
    palettes: [
      { shape: 'cyl', colors: ['#38bdf8', '#0284c7', '#e0f2fe'] },
      { shape: 'cyl', colors: ['#78350f', '#92400e', '#d97706'] },
      { shape: 'box', colors: ['#15803d', '#0f766e', '#0369a1'] },
    ],
  });
  fillGondolaSide({
    gondolaX: -7.0, zStart: -0.7, zEnd: 6.7, faceDirX: 1,
    title: '食パン・シリアル・ジャム', sub: '朝食コーナー', headerColor: '#b45309',
    palettes: [
      { shape: 'box', colors: ['#fde68a', '#f59e0b', '#fbbf24'] },
      { shape: 'box', colors: ['#fef3c7', '#ef4444', '#3b82f6'] },
      { shape: 'cyl', colors: ['#dc2626', '#f97316', '#84cc16'] },
    ],
  });

  // ゴンドラ2（-2.6, -X面）
  fillGondolaSide({
    gondolaX: -2.6, zStart: -0.7, zEnd: 6.7, faceDirX: -1,
    title: 'チョコレート・ビスケット', sub: 'お菓子コーナー', headerColor: '#be123c',
    palettes: [
      { shape: 'low', colors: ['#7c2d12', '#b91c1c', '#f59e0b'] },
      { shape: 'box', colors: ['#ec4899', '#f43f5e', '#facc15'] },
      { shape: 'box', colors: ['#22c55e', '#0ea5e9', '#fb923c'] },
    ],
  });

  // ゴンドラ3（+2.6, +X面）
  fillGondolaSide({
    gondolaX: 2.6, zStart: -0.7, zEnd: 6.7, faceDirX: 1,
    title: 'パスタ・缶詰・レトルト', sub: '加工食品コーナー', headerColor: '#b91c1c',
    palettes: [
      { shape: 'box', colors: ['#facc15', '#dc2626', '#16a34a'] },
      { shape: 'low', colors: ['#ea580c', '#0284c7', '#65a30d'] },
      { shape: 'box', colors: ['#ef4444', '#f59e0b', '#1d4ed8'] },
    ],
  });

  // ゴンドラ4（+7.0）両面
  fillGondolaSide({
    gondolaX: 7.0, zStart: -0.7, zEnd: 6.7, faceDirX: -1,
    title: 'ビール・チューハイ・炭酸', sub: 'お酒・飲料コーナー', headerColor: '#1e3a8a',
    palettes: [
      { shape: 'cyl', colors: ['#eab308', '#ca8a04', '#dc2626'] },
      { shape: 'cyl', colors: ['#38bdf8', '#22c55e', '#fb7185'] },
      { shape: 'box', colors: ['#1d4ed8', '#0f766e', '#9333ea'] },
    ],
  });
  fillGondolaSide({
    gondolaX: 7.0, zStart: -0.7, zEnd: 6.7, faceDirX: 1,
    title: 'ティッシュ・洗剤・日用雑貨', sub: '生活用品コーナー', headerColor: '#0f766e',
    palettes: [
      { shape: 'box', colors: ['#f8fafc', '#bae6fd', '#fce7f3'] },
      { shape: 'cyl', colors: ['#2563eb', '#10b981', '#f97316'] },
      { shape: 'box', colors: ['#38bdf8', '#4ade80', '#fbbf24'] },
    ],
  });
}

/* =========================================================
 * 会計エリア：レジ 3レーン（1〜3番レジ）＆ サッカー台 2台
 * ========================================================= */
function buildCheckoutAndSackerArea(scene, addObstacle) {
  const counterMat = new THREE.MeshStandardMaterial({ color: '#e2e6ea', roughness: 0.5 });
  const topMat = new THREE.MeshStandardMaterial({ color: '#333b44', roughness: 0.35, metalness: 0.2 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.22, metalness: 0.85 });
  const greenMat = new THREE.MeshStandardMaterial({ color: '#247347', roughness: 0.45 });
  const basketMat = new THREE.MeshStandardMaterial({ color: '#207a45', roughness: 0.45 });

  // 3レーンの縦型レジカウンター（X = -7.6, -4.4, -1.2, Z = +9.8）
  const registerXs = [-7.6, -4.4, -1.2];
  registerXs.forEach((rx, idx) => {
    const reg = new THREE.Group();
    reg.position.set(rx, 0, 9.8);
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

    // POSレジ本体
    const posBase = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.14, 0.42), topMat);
    posBase.position.set(0, 0.99, 0.15);
    reg.add(posBase);
    const posScreen = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.06), topMat);
    posScreen.position.set(0, 1.2, 0.24);
    posScreen.rotation.x = -0.25;
    reg.add(posScreen);

    // 買い物カゴ
    const basket = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.22, 0.48), basketMat);
    basket.position.set(0, 1.03, -0.58);
    reg.add(basket);

    // 行灯ポール（1番・2番・3番レジ）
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

    addObstacle(rx - w / 2 - 0.05, rx + w / 2 + 0.05, 9.8 - d / 2 - 0.05, 9.8 + d / 2 + 0.05);
  });

  // サッカー台（袋詰め台）2台（窓際 Z = +13.15, X = -6.8, -2.2）
  const woodTopMat = new THREE.MeshStandardMaterial({
    map: makeWoodPanelTexture('#c49b6c', '#9e7447'),
    roughness: 0.55,
  });
  const polyMat = new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.28 });

  [-6.8, -2.2].forEach((sx) => {
    const sacker = new THREE.Group();
    sacker.position.set(sx, 0, 13.15);
    scene.add(sacker);

    const sBody = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.8, 0.72), counterMat);
    sBody.position.y = 0.4;
    sBody.castShadow = true;
    sBody.receiveShadow = true;
    sacker.add(sBody);

    const sTop = new THREE.Mesh(new THREE.BoxGeometry(2.56, 0.05, 0.76), woodTopMat);
    sTop.position.y = 0.82;
    sacker.add(sTop);

    // ロールポリ袋スタンド
    const rollPost = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.34, 8), chromeMat);
    rollPost.position.set(-0.78, 1.0, 0.16);
    sacker.add(rollPost);
    const polyRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.22, 12), polyMat);
    polyRoll.rotation.z = Math.PI / 2;
    polyRoll.position.set(-0.78, 1.12, 0.16);
    sacker.add(polyRoll);

    // セロテープカッター台
    const tape = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.11, 0.18), greenMat);
    tape.position.set(0.68, 0.9, 0.12);
    sacker.add(tape);

    // サッカー台表示プレート
    const sPlate = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.26, 0.04),
      new THREE.MeshStandardMaterial({
        map: makeSignTexture('サッカー台', 'ご自由にお詰めください', '#334155', '#f8fafc'),
        roughness: 0.45,
      })
    );
    sPlate.position.set(0, 1.05, 0.36);
    sacker.add(sPlate);

    addObstacle(sx - 1.32, sx + 1.32, 12.74, 13.6);
  });
}

/* =========================================================
 * バックヤード：大型スチール在庫ラック
 * ========================================================= */
function buildBackyardRack(scene, addObstacle, rackSlots) {
  const rackX = 0;
  const rackZ = -10.1;
  const rackW = 7.4;
  const rackD = 0.98;
  const rackH = 2.38;

  const steelMat = new THREE.MeshStandardMaterial({ color: '#4d5762', roughness: 0.4, metalness: 0.68 });
  const beamOrange = new THREE.MeshStandardMaterial({ color: '#d97706', roughness: 0.48, metalness: 0.25 });
  const boardMat = new THREE.MeshStandardMaterial({ color: '#9ba3ad', roughness: 0.72, metalness: 0.2 });

  const postXs = [-3.65, -1.22, 1.22, 3.65];
  const postZs = [rackZ - 0.44, rackZ + 0.44];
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
    { key: 'greentea', x: -2.44 },
    { key: 'chips', x: 0.0 },
    { key: 'noodle', x: 2.44 },
  ];
  const topBoxMat = new THREE.MeshStandardMaterial({ color: '#b4895c', roughness: 0.85 });

  baySpecs.forEach(({ key, x }) => {
    const prod = PRODUCTS[key];
    const tex = makeSignTexture(prod.shortName, '在庫ラック / STOCK', prod.color, '#ffffff');
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.36, 0.045),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45 })
    );
    sign.position.set(x, 2.4, rackZ + 0.46);
    scene.add(sign);

    // 各カテゴリ3箱の初期スロット
    [
      new THREE.Vector3(x - 0.42, shelfYs[1] + 0.025, rackZ + 0.06),
      new THREE.Vector3(x + 0.42, shelfYs[1] + 0.025, rackZ + 0.06),
      new THREE.Vector3(x, shelfYs[0] + 0.025, rackZ + 0.06),
    ].forEach((pos) => {
      rackSlots.push({ productId: key, basePos: pos });
    });

    [-0.5, 0.5].forEach((dx) => {
      const reserve = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.36, 0.44), topBoxMat);
      reserve.position.set(x + dx, shelfYs[2] + 0.205, rackZ);
      reserve.castShadow = true;
      scene.add(reserve);
    });
  });

  addObstacle(rackX - rackW / 2 - 0.05, rackX + rackW / 2 + 0.05, rackZ - rackD / 2 - 0.1, rackZ + rackD / 2 + 0.05);
}

/* =========================================================
 * バックヤード：空箱回収カゴ台車
 * ========================================================= */
function buildRecycleCage(scene, addObstacle) {
  const bx = 4.6;
  const bz = -6.8;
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

/* =========================================================
 * バックヤード小物：搬入用シャッター・ホワイトボード・パレット・消火器
 * ========================================================= */
function buildBackyardProps(scene, addObstacle) {
  // 搬入用シャッター（左壁 X = -5.97, Z = -7.8）
  const shutterFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 3.05, 3.35),
    new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.45, metalness: 0.6 })
  );
  shutterFrame.position.set(-5.97, 1.525, -7.8);
  scene.add(shutterFrame);

  const shutterFace = new THREE.Mesh(
    new THREE.PlaneGeometry(3.15, 2.9),
    new THREE.MeshStandardMaterial({ map: makeShutterTexture(), roughness: 0.55, metalness: 0.45 })
  );
  shutterFace.rotation.y = Math.PI / 2;
  shutterFace.position.set(-5.92, 1.46, -7.8);
  scene.add(shutterFace);

  // 業務連絡ホワイトボード（左壁手前 X = -5.96, Z = -5.1）
  const wbFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 0.96, 1.52),
    new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.35, metalness: 0.6 })
  );
  wbFrame.position.set(-5.96, 1.7, -5.1);
  scene.add(wbFrame);

  const wbFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.44, 0.88),
    new THREE.MeshStandardMaterial({ map: makeWhiteboardTexture(), roughness: 0.25 })
  );
  wbFace.rotation.y = Math.PI / 2;
  wbFace.position.set(-5.93, 1.7, -5.1);
  scene.add(wbFace);

  // 赤い消火器（出入口横 X = +2.1, Z = -4.36）
  const extGroup = new THREE.Group();
  extGroup.position.set(2.1, 0, -4.36);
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

  // プラスチックパレット＋折りたたみコンテナ（オリコン）2基（右奥 X = +5.0, Z = -9.6）
  const palletGroup = new THREE.Group();
  palletGroup.position.set(5.0, 0, -9.6);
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

  addObstacle(4.42, 5.58, -10.18, -9.02);
}
