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
    // 500ml 角型ペットボトル（日本の緑茶ペットボトル形状）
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
    // ポテトチップス袋（ふっくらピロー包装＋上下シール）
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
    // カップ麺（テーパー付きカップ＋フタ縁＋ラベル）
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

  // 荷台（上面のみ滑り止めテクスチャ）
  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 0.068, 1.08),
    [deckSideMat, deckSideMat, deckTopMat, deckSideMat, deckSideMat, deckSideMat]
  );
  deck.position.y = 0.168;
  deck.castShadow = true;
  deck.receiveShadow = true;
  group.add(deck);

  // 全周ゴムバンパー
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.735, 0.042, 1.115), rubberMat);
  bumper.position.y = 0.154;
  group.add(bumper);

  // コーナー保護パッド（4隅）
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

  // キャスター4輪（ヨーク金具＋タイヤ）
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

  // 折りたたみハンドル（+Z側：プレイヤーが押す側）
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

  // フットブレーキペダル
  const brakeBar = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.018, 0.05), metalDark);
  brakeBar.position.set(0, 0.12, 0.52);
  group.add(brakeBar);

  // 当たり判定ボリューム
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

  // 初期位置：バックヤード台車定位置（売り場向き）
  group.position.set(-1.55, 0, -6.25);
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
 * 日本のスーパーマーケット空間全体の構築
 * ========================================================= */
export function buildSupermarketWorld({ scene, addObstacle, curtainStrips, shelfZones, rackSlots }) {
  let recycleHitMesh = null;

  /* ---- 1. ライティング（売り場：明るく温白色 / バックヤード：やや寒色） ---- */
  const ambient = new THREE.AmbientLight('#f7f5f0', 0.45);
  scene.add(ambient);

  const hemi = new THREE.HemisphereLight('#fffdf8', '#8d887e', 0.45);
  scene.add(hemi);

  const salesDirLight = new THREE.DirectionalLight('#fffbf2', 0.95);
  salesDirLight.position.set(2.2, 8.2, 4.2);
  salesDirLight.castShadow = true;
  salesDirLight.shadow.mapSize.set(2048, 2048);
  salesDirLight.shadow.camera.left = -8.5;
  salesDirLight.shadow.camera.right = 8.5;
  salesDirLight.shadow.camera.top = 8.5;
  salesDirLight.shadow.camera.bottom = -12;
  salesDirLight.shadow.bias = -0.0005;
  scene.add(salesDirLight);

  // 売り場ベースライト群
  [
    [-2.4, 3.35, -1.0, 1.35],
    [2.4, 3.35, -1.0, 1.35],
    [-2.4, 3.35, 2.8, 1.35],
    [2.4, 3.35, 2.8, 1.35],
  ].forEach(([x, y, z, intensity]) => {
    const pt = new THREE.PointLight('#fffcf4', intensity, 13, 1.6);
    pt.position.set(x, y, z);
    scene.add(pt);
  });

  // 冷蔵ショーケースを明るく照らす白青系の補助光
  const coolerLight = new THREE.PointLight('#eef8ff', 1.1, 8, 1.6);
  coolerLight.position.set(4.8, 2.2, 1.0);
  scene.add(coolerLight);

  // バックヤード蛍光灯（昼光色）
  const backLight = new THREE.PointLight('#d9ecff', 1.7, 13, 1.45);
  backLight.position.set(0, 3.3, -7.2);
  backLight.castShadow = true;
  backLight.shadow.bias = -0.0007;
  scene.add(backLight);

  /* ---- 2. 床・巾木・安全ライン ---- */
  // 売り場 Pタイル床（わずかにワックス感）
  const salesFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 10),
    new THREE.MeshStandardMaterial({
      map: makeSalesFloorTexture(),
      roughness: 0.42,
      metalness: 0.05,
    })
  );
  salesFloor.rotation.x = -Math.PI / 2;
  salesFloor.position.set(0, 0, 1);
  salesFloor.receiveShadow = true;
  scene.add(salesFloor);

  // バックヤード塗床
  const backFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 6),
    new THREE.MeshStandardMaterial({
      map: makeBackyardFloorTexture(),
      roughness: 0.72,
      metalness: 0.04,
    })
  );
  backFloor.rotation.x = -Math.PI / 2;
  backFloor.position.set(0, 0, -7);
  backFloor.receiveShadow = true;
  scene.add(backFloor);

  // 出入口床のゼブラ安全テープ（台車通過注意）
  const hazardMat = new THREE.MeshStandardMaterial({
    map: makeHazardStripeTexture(),
    roughness: 0.65,
  });
  const doorwayHazard = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.24), hazardMat);
  doorwayHazard.rotation.x = -Math.PI / 2;
  doorwayHazard.position.set(0, 0.004, -4.0);
  scene.add(doorwayHazard);

  // バックヤード床の「台車定位置」白線枠
  const lineMat = new THREE.MeshBasicMaterial({ color: '#e2e8f0' });
  const addFloorBoxOutline = (cx, cz, w, d) => {
    const t = 0.04;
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
  addFloorBoxOutline(-1.55, -6.25, 1.06, 1.45);
  addFloorBoxOutline(3.18, -6.2, 1.25, 1.5);

  /* ---- 3. 天井・LEDベースライト・空調・ダクト ---- */
  const ceilSales = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 10),
    new THREE.MeshStandardMaterial({ map: makeCeilingTileTexture(), roughness: 0.92 })
  );
  ceilSales.rotation.x = Math.PI / 2;
  ceilSales.position.set(0, 3.8, 1);
  scene.add(ceilSales);

  const ceilBack = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 6),
    new THREE.MeshStandardMaterial({ color: '#c4ccd4', roughness: 0.94 })
  );
  ceilBack.rotation.x = Math.PI / 2;
  ceilBack.position.set(0, 3.8, -7);
  scene.add(ceilBack);

  // 売り場：埋込LEDベースライト（アルミ枠＋白発光パネル）
  const frameWhite = new THREE.MeshStandardMaterial({ color: '#dce0e5', roughness: 0.4, metalness: 0.3 });
  const ledPanelMat = new THREE.MeshBasicMaterial({ color: '#fffef9' });
  const ledBackMat = new THREE.MeshBasicMaterial({ color: '#e6f3ff' });

  for (const lx of [-4.2, -1.4, 1.4, 4.2]) {
    for (const lz of [-2.0, 0.6, 3.2]) {
      const housing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 1.32), frameWhite);
      housing.position.set(lx, 3.78, lz);
      scene.add(housing);
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 1.24), ledPanelMat);
      panel.rotation.x = Math.PI / 2;
      panel.position.set(lx, 3.758, lz);
      scene.add(panel);
    }
  }

  // 売り場：天井カセット型4方向エアコン（日本のスーパー定番）
  const acBodyMat = new THREE.MeshStandardMaterial({ color: '#eff1f3', roughness: 0.45 });
  const acVentMat = new THREE.MeshStandardMaterial({ color: '#b7bec6', roughness: 0.6 });
  [
    [0, -0.6],
    [0, 2.8],
  ].forEach(([ax, az]) => {
    const ac = new THREE.Group();
    ac.position.set(ax, 3.76, az);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.05, 0.92), acBodyMat);
    ac.add(panel);
    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.06, 0.54), acVentMat);
    ac.add(grille);
    scene.add(ac);
  });

  // バックヤード：露出ダクト＆逆富士型蛍光灯
  const ductMat = new THREE.MeshStandardMaterial({ color: '#9ba3ac', roughness: 0.35, metalness: 0.65 });
  const duct = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.28, 5.8), ductMat);
  duct.position.set(-2.9, 3.64, -7.0);
  scene.add(duct);

  [
    [-1.8, -6.0],
    [1.8, -6.0],
    [-1.8, -8.3],
    [1.8, -8.3],
  ].forEach(([lx, lz]) => {
    const fixture = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 0.18), frameWhite);
    fixture.position.set(lx, 3.75, lz);
    scene.add(fixture);
    const tube = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.03, 0.08), ledBackMat);
    tube.position.set(lx, 3.7, lz);
    scene.add(tube);
  });

  /* ---- 4. 壁・腰壁木目パネル・カートバンパー・コーナーサイン帯 ---- */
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

  // 売り場外壁（左右・手前）
  addWall(0.24, 3.8, 10.2, -6.12, 1.9, 1.0, salesWallMat);
  addWall(0.24, 3.8, 10.2, 6.12, 1.9, 1.0, salesWallMat);
  addWall(12.4, 3.8, 0.24, 0, 1.9, 6.12, salesWallMat);

  // 売り場の木目腰壁＆バンパーレール＆巾木（左壁・仕切り壁・手前壁）
  const wainscotL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.12, 10), woodMat);
  wainscotL.position.set(-5.98, 0.56, 1.0);
  scene.add(wainscotL);

  const railL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.08, 10), bumperMat);
  railL.position.set(-5.95, 0.82, 1.0);
  scene.add(railL);

  const wainscotF = new THREE.Mesh(new THREE.BoxGeometry(12, 1.12, 0.04), woodMat);
  wainscotF.position.set(0, 0.56, 5.98);
  scene.add(wainscotF);

  // 巾木（接地感）
  const bbL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, 10), baseboardMat);
  bbL.position.set(-5.97, 0.05, 1.0);
  scene.add(bbL);
  const bbF = new THREE.Mesh(new THREE.BoxGeometry(12, 0.1, 0.05), baseboardMat);
  bbF.position.set(0, 0.05, 5.97);
  scene.add(bbF);

  // 売り場上部：深緑×木目のボーダー帯（日本の食品スーパー風）
  const topBorderL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.52, 10), darkWoodMat);
  topBorderL.position.set(-5.96, 3.05, 1.0);
  scene.add(topBorderL);

  const topBorderR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.52, 10), darkWoodMat);
  topBorderR.position.set(5.96, 3.05, 1.0);
  scene.add(topBorderR);

  // 壁面コーナー案内サイン
  const deptDairy = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.48, 2.8),
    new THREE.MeshStandardMaterial({
      map: makeWallDepartmentSignTexture('日配・乳製品・チルド飲料', 'DAIRY & CHILLED', '#38bdf8'),
      roughness: 0.45,
    })
  );
  deptDairy.position.set(5.92, 3.05, 1.0);
  scene.add(deptDairy);

  const deptSnack = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.48, 2.8),
    new THREE.MeshStandardMaterial({
      map: makeWallDepartmentSignTexture('飲料・お菓子・加工食品', 'BEVERAGE & GROCERY', '#2e8b57'),
      roughness: 0.45,
    })
  );
  deptSnack.position.set(-5.92, 3.05, 0.6);
  scene.add(deptSnack);

  // バックヤード外壁
  addWall(8.4, 3.8, 0.24, 0, 1.9, -10.12, backWallMat);
  addWall(0.24, 3.8, 6.2, -4.12, 1.9, -7.0, backWallMat);
  addWall(0.24, 3.8, 6.2, 4.12, 1.9, -7.0, backWallMat);

  // 売り場⇔バックヤード仕切り壁（中央 X:-1.35..+1.35 開口）
  addWall(4.75, 3.8, 0.26, -3.725, 1.9, -4.0, salesWallMat);
  addWall(4.75, 3.8, 0.26, 3.725, 1.9, -4.0, salesWallMat);
  addWall(2.7, 1.35, 0.26, 0, 3.125, -4.0, salesWallMat, false);

  // 仕切り壁の売り場側に木目腰壁＋上部アクセント帯
  [-3.725, 3.725].forEach((wx) => {
    const wPanel = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.12, 0.04), woodMat);
    wPanel.position.set(wx, 0.56, -3.86);
    scene.add(wPanel);
    const tPanel = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.52, 0.06), darkWoodMat);
    tPanel.position.set(wx, 3.05, -3.85);
    scene.add(tPanel);
  });

  // 角すり抜け防止
  addObstacle(-6.5, -4.0, -10.5, -3.85);
  addObstacle(4.0, 6.5, -10.5, -3.85);

  // 出入口フレーム・案内板・非常口誘導灯・ビニールのれん
  const frameMat = new THREE.MeshStandardMaterial({ color: '#454e58', roughness: 0.4, metalness: 0.55 });
  const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 2.48, 0.32), frameMat);
  jambL.position.set(-1.35, 1.24, -4.0);
  scene.add(jambL);
  const jambR = new THREE.Mesh(new THREE.BoxGeometry(0.11, 2.48, 0.32), frameMat);
  jambR.position.set(1.35, 1.24, -4.0);
  scene.add(jambR);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(2.82, 0.11, 0.32), frameMat);
  lintel.position.set(0, 2.49, -4.0);
  scene.add(lintel);

  // 売り場側サイン「関係者以外立入禁止 / バックヤード」
  const backSign = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 0.54, 0.06),
    new THREE.MeshStandardMaterial({
      map: makeSignTexture('バックヤード', '関係者以外立入禁止 / STAFF ONLY', '#1e2f3d', '#f8fafc', '#247347'),
      roughness: 0.45,
    })
  );
  backSign.position.set(0, 2.96, -3.83);
  scene.add(backSign);

  // バックヤード側サイン「売り場へ / SALES FLOOR」
  const salesExitSign = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.46, 0.06),
    new THREE.MeshStandardMaterial({
      map: makeSignTexture('売り場出入口', '台車通行注意・一時停止', '#247347', '#ffffff', '#facc15'),
      roughness: 0.45,
    })
  );
  salesExitSign.position.set(0, 2.92, -4.16);
  scene.add(salesExitSign);

  // 非常口誘導灯（手前壁上とバックヤード出口上）
  const exitMat = new THREE.MeshBasicMaterial({ map: makeExitSignTexture() });
  const exitFront = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 0.06), exitMat);
  exitFront.position.set(0.1, 3.25, 5.92);
  scene.add(exitFront);

  // 半透明ビニールのれん（防虫・冷気遮断カーテン）
  const stripMat = new THREE.MeshStandardMaterial({
    color: '#d8eef8',
    transparent: true,
    opacity: 0.34,
    roughness: 0.16,
    metalness: 0.08,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const stripCount = 8;
  const stripW = 2.52 / stripCount;
  for (let i = 0; i < stripCount; i++) {
    const pivot = new THREE.Group();
    const sx = -1.26 + stripW * (i + 0.5);
    pivot.position.set(sx, 2.43, -4.0);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(stripW - 0.015, 2.16, 0.012), stripMat);
    strip.position.y = -1.08;
    pivot.add(strip);
    scene.add(pivot);
    curtainStrips.push({ pivot, x: sx, angle: 0 });
  }

  /* ---- 5. 天井吊り下げアイルサイン（日本のスーパー定番） ---- */
  buildHangingAisleSigns(scene);

  /* ---- 6. 売り場壁面什器：多段オープン冷蔵ショーケース（右壁）＆ 入口・カゴ・チラシ（左壁） ---- */
  buildWallRefrigeratedCases(scene, addObstacle);
  buildLeftWallStoreDetails(scene, addObstacle);

  /* ---- 7. 売り場ゴンドラ棚（プライスレール・個別値札・スポッターPOP・エンド陳列） ---- */
  buildSalesGondolas(scene, addObstacle, shelfZones);

  /* ---- 8. レジカウンター ＆ サッカー台（袋詰め台） ---- */
  buildCheckoutAndSackerArea(scene, addObstacle);

  /* ---- 9. バックヤード設備（在庫ラック・回収カゴ台車・ホワイトボード・消火器・パレット） ---- */
  buildBackyardRack(scene, addObstacle, rackSlots);
  recycleHitMesh = buildRecycleCage(scene, addObstacle);
  buildBackyardProps(scene, addObstacle);

  return { recycleHitMesh };
}

/* =========================================================
 * 天井吊り下げアイルサイン
 * ========================================================= */
function buildHangingAisleSigns(scene) {
  const wireMat = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.35, metalness: 0.8 });

  const signs = [
    { x: -1.9, z: -0.4, no: '1', main: '飲料・お茶・お菓子', sub: '緑茶 / ポテトチップス', col: '#247347' },
    { x: 1.9, z: -0.4, no: '2', main: 'カップ麺・加工食品', sub: '即席麺 / 日用品', col: '#cf8214' },
  ];

  signs.forEach((s) => {
    const g = new THREE.Group();
    g.position.set(s.x, 3.02, s.z);

    const tex = makeAisleHangingSignTexture(s.no, s.main, s.sub, s.col);
    const faceMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.4 });
    const edgeMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.5, metalness: 0.4 });

    // 両面から読める吊り下げボード
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.48, 0.05),
      [edgeMat, edgeMat, edgeMat, edgeMat, faceMat, faceMat]
    );
    g.add(board);

    // 吊りワイヤー2本
    [-0.65, 0.65].forEach((wx) => {
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.56, 6), wireMat);
      wire.position.set(wx, 0.52, 0);
      g.add(wire);
    });

    scene.add(g);
  });
}

/* =========================================================
 * 右壁際：日本のスーパー象徴「多段オープン冷蔵ショーケース」
 * ========================================================= */
function buildWallRefrigeratedCases(scene, addObstacle) {
  const caseX = 5.56;
  const caseZ = 1.0;
  const caseD = 0.72;
  const caseLen = 5.6;
  const caseH = 2.08;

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

  // 下部冷凍機ベース＋吸気グリル
  const base = new THREE.Mesh(new THREE.BoxGeometry(caseD, 0.42, caseLen), darkBase);
  base.position.y = 0.21;
  base.castShadow = true;
  base.receiveShadow = true;
  g.add(base);

  // 背板・天板
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.08, caseH, caseLen), bodyWhite);
  back.position.set(caseD / 2 - 0.04, caseH / 2, 0);
  g.add(back);

  const canopy = new THREE.Mesh(new THREE.BoxGeometry(caseD, 0.18, caseLen), bodyWhite);
  canopy.position.set(0, caseH - 0.09, 0);
  canopy.castShadow = true;
  g.add(canopy);

  // 上部LEDライン照明
  const topLed = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, caseLen - 0.2), ledStripMat);
  topLed.position.set(-0.22, caseH - 0.19, 0);
  g.add(topLed);

  // 左右ガラス側板＋フレーム
  [-caseLen / 2 + 0.03, caseLen / 2 - 0.03].forEach((sz) => {
    const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(caseD - 0.08, caseH - 0.5, 0.03), glassMat);
    sideGlass.position.set(0, 1.15, sz);
    g.add(sideGlass);
    const edgePost = new THREE.Mesh(new THREE.BoxGeometry(0.04, caseH, 0.05), steelMat);
    edgePost.position.set(-caseD / 2 + 0.02, caseH / 2, sz);
    g.add(edgePost);
  });

  // 4段の冷蔵棚＋ダミー商品（牛乳パック・ヨーグルト・パック飲料・惣菜トレイ）
  const shelfYs = [0.46, 0.88, 1.28, 1.66];
  const palette = [
    ['#ffffff', '#2563eb', '#1d4ed8'], // 牛乳パック群
    ['#fef3c7', '#f59e0b', '#d97706'], // プリン・ヨーグルト・卵パック
    ['#dcfce7', '#16a34a', '#15803d'], // 野菜ジュース・チルド飲料
    ['#fee2e2', '#dc2626', '#ea580c'], // 冷蔵パック・ハム・総菜
  ];

  shelfYs.forEach((sy, rowIdx) => {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(caseD - 0.12, 0.035, caseLen - 0.12), steelMat);
    shelf.position.set(0.02, sy, 0);
    g.add(shelf);

    // 棚下LEDバー
    const subLed = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.012, caseLen - 0.2), ledStripMat);
    subLed.position.set(-0.24, sy - 0.022, 0);
    g.add(subLed);

    // 値札レール
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.04, caseLen - 0.14), darkBase);
    rail.position.set(-caseD / 2 + 0.06, sy, 0);
    g.add(rail);

    // ズラッと並ぶ冷蔵パック商品（前後に2列でボリューム感）
    const colors = palette[rowIdx];
    const cols = 20;
    for (let i = 0; i < cols; i++) {
      const pz = -caseLen / 2 + 0.24 + (i / (cols - 1)) * (caseLen - 0.48);
      const colHex = colors[Math.floor(i / 4) % colors.length];
      const mat = new THREE.MeshStandardMaterial({ color: colHex, roughness: 0.32 });
      const itemH = rowIdx === 0 ? 0.22 : rowIdx === 1 ? 0.14 : 0.18;
      const itemW = rowIdx === 1 ? 0.16 : 0.09;
      const item = new THREE.Mesh(new THREE.BoxGeometry(0.11, itemH, itemW), mat);
      item.position.set(-0.14, sy + 0.02 + itemH / 2, pz);
      g.add(item);

      // 奥列
      const itemBack = new THREE.Mesh(new THREE.BoxGeometry(0.11, itemH, itemW), mat);
      itemBack.position.set(0.08, sy + 0.02 + itemH / 2, pz);
      g.add(itemBack);
    }
  });

  addObstacle(caseX - caseD / 2 - 0.04, caseX + caseD / 2 + 0.06, caseZ - caseLen / 2 - 0.04, caseZ + caseLen / 2 + 0.04);
}

/* =========================================================
 * 左壁際：チラシ掲示ボード・緑の買い物カゴ積み上げ・店舗入口表現
 * ========================================================= */
function buildLeftWallStoreDetails(scene, addObstacle) {
  // 特売チラシ掲示ボード（2枚）
  const boardFrameMat = new THREE.MeshStandardMaterial({ color: '#3f2e21', roughness: 0.65 });
  const flyerTex = makeFlyerPosterTexture();
  const flyerMat = new THREE.MeshStandardMaterial({ map: flyerTex, roughness: 0.55 });

  [-1.2, 1.4].forEach((fz) => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.12, 0.86), boardFrameMat);
    frame.position.set(-5.96, 1.82, fz);
    scene.add(frame);
    const poster = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 1.02), flyerMat);
    poster.rotation.y = Math.PI / 2;
    poster.position.set(-5.93, 1.82, fz);
    scene.add(poster);
  });

  // 緑のスーパー買い物カゴ積み上げスタンド（入口近く X=-5.55, Z=4.3）
  const basketGroup = new THREE.Group();
  basketGroup.position.set(-5.55, 0, 4.35);
  scene.add(basketGroup);

  const basketGreen = new THREE.MeshStandardMaterial({ color: '#207a45', roughness: 0.42 });
  const handleDark = new THREE.MeshStandardMaterial({ color: '#144d2b', roughness: 0.5 });
  const standMat = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.35, metalness: 0.7 });

  const stand = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.62), standMat);
  stand.position.y = 0.07;
  basketGroup.add(stand);

  for (let i = 0; i < 6; i++) {
    const by = 0.22 + i * 0.1;
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.16, 0.52), basketGreen);
    b.position.y = by;
    b.castShadow = true;
    basketGroup.add(b);
    const rim = new THREE.Mesh(new THREE.BoxGeometry(0.41, 0.025, 0.55), handleDark);
    rim.position.y = by + 0.075;
    basketGroup.add(rim);
  }
  addObstacle(-5.88, -5.22, 3.98, 4.72);
}

/* =========================================================
 * 売り場ゴンドラ陳列棚（有孔ボード・値札・スイングPOP・エンド陳列）
 * ========================================================= */
function buildSalesGondolas(scene, addObstacle, shelfZones) {
  const bodyMat = new THREE.MeshStandardMaterial({ color: '#f3f2ee', roughness: 0.55, metalness: 0.12 });
  const pegboardMat = new THREE.MeshStandardMaterial({ map: makePegboardTexture(), roughness: 0.68 });
  const trimMat = new THREE.MeshStandardMaterial({ color: '#39414a', roughness: 0.45, metalness: 0.4 });
  const railWhiteMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.35 });

  function createGondolaFrame(x, z, lengthZ, faceDirX) {
    const depthX = 0.86;
    const height = 1.94;
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    scene.add(g);

    // ベースキックプレート（黒グレーで接地感）
    const base = new THREE.Mesh(new THREE.BoxGeometry(depthX, 0.16, lengthZ), trimMat);
    base.position.y = 0.08;
    base.castShadow = true;
    base.receiveShadow = true;
    g.add(base);

    // パンチング有孔背板
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.06, height - 0.16, lengthZ), pegboardMat);
    back.position.set(-faceDirX * (depthX / 2 - 0.05), height / 2 + 0.08, 0);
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

    // 3段の棚板＋プライスレール＋仕切り支柱
    const shelfLevels = [0.46, 0.96, 1.46];
    shelfLevels.forEach((sy) => {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(depthX - 0.06, 0.038, lengthZ - 0.08), bodyMat);
      shelf.position.set(faceDirX * 0.02, sy, 0);
      shelf.castShadow = true;
      shelf.receiveShadow = true;
      g.add(shelf);

      // プラスチック製プライスレール
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.05, lengthZ - 0.08), railWhiteMat);
      rail.position.set(faceDirX * (depthX / 2 - 0.01), sy, 0);
      g.add(rail);
    });

    // 中央仕切り板（前後区画の境目）
    const divider = new THREE.Mesh(new THREE.BoxGeometry(depthX - 0.08, height - 0.2, 0.03), bodyMat);
    divider.position.set(0, height / 2 + 0.06, 0);
    g.add(divider);

    // 上部トップカバー
    const top = new THREE.Mesh(new THREE.BoxGeometry(depthX + 0.02, 0.05, lengthZ + 0.02), trimMat);
    top.position.y = height;
    g.add(top);

    // 手前端（Z = +lengthZ/2）に「特売エンドボード」装飾
    const endSignTex = makeSignTexture('本日のおすすめ', '特売コーナー', '#c81e1e', '#fef08a', '#fef08a');
    const endBoard = new THREE.Mesh(
      new THREE.BoxGeometry(depthX - 0.06, 0.34, 0.04),
      new THREE.MeshStandardMaterial({ map: endSignTex, roughness: 0.45 })
    );
    endBoard.position.set(0, height + 0.19, lengthZ / 2 - 0.02);
    g.add(endBoard);

    addObstacle(x - depthX / 2 - 0.04, x + depthX / 2 + 0.04, z - lengthZ / 2 - 0.04, z + lengthZ / 2 + 0.04);
    return { shelfLevels, depthX, height };
  }

  const leftGondola = createGondolaFrame(-3.45, 1.0, 4.8, 1);
  const rightGondola = createGondolaFrame(3.45, 1.0, 4.8, -1);

  function registerShelfZone({ productId, gondolaX, zStart, zEnd, faceDirX, shelfLevels }) {
    const prod = PRODUCTS[productId];
    const zCenter = (zStart + zEnd) / 2;
    const widthZ = zEnd - zStart;
    const frontX = gondolaX + faceDirX * 0.44;

    // 棚板前縁のカラー値札レール帯
    const railMat = new THREE.MeshStandardMaterial({ color: prod.color, roughness: 0.4 });
    const priceCardMat = new THREE.MeshStandardMaterial({
      map: makePriceCardTexture(prod),
      roughness: 0.35,
    });

    shelfLevels.forEach((sy, lvlIdx) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.016, widthZ - 0.12), railMat);
      rail.position.set(frontX + faceDirX * 0.008, sy + 0.018, zCenter);
      scene.add(rail);

      // 各段に2枚ずつリアルなプライスカードを貼付
      [-0.55, 0.55].forEach((dz) => {
        const card = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.088), priceCardMat);
        card.rotation.y = faceDirX > 0 ? Math.PI / 2 : -Math.PI / 2;
        card.position.set(frontX + faceDirX * 0.012, sy - 0.004, zCenter + dz);
        scene.add(card);
      });

      // 中段に日本のスーパー定番「飛び出しスポッターPOP」を1枚設置
      if (lvlIdx === 1) {
        const spotMat = new THREE.MeshStandardMaterial({
          map: makeSpotterPopTexture(prod.popTag, prod.priceEx, prod.color),
          roughness: 0.4,
          side: THREE.DoubleSide,
        });
        const spotPop = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.12), spotMat);
        spotPop.position.set(frontX + faceDirX * 0.09, sy + 0.02, zStart + 0.16);
        scene.add(spotPop);
      }
    });

    // 上部カテゴリPOPサイン（少し落ち着いたボード＋価格表示）
    const popTex = makeSignTexture(prod.fullName, `${prod.sub}  本体 ${prod.priceEx}円 (税込 ${prod.priceIn}円)`, prod.color, '#ffffff');
    const pop = new THREE.Mesh(
      new THREE.BoxGeometry(0.045, 0.38, widthZ - 0.14),
      new THREE.MeshStandardMaterial({ map: popTex, roughness: 0.42 })
    );
    pop.position.set(frontX - faceDirX * 0.06, 2.15, zCenter);
    scene.add(pop);

    // 既存陳列（最下段に2列奥行き付きでびっしり並べて「本物のスーパー」感を出す）
    const decoY = shelfLevels[0] + 0.02;
    const decoCount = 6;
    for (let i = 0; i < decoCount; i++) {
      const t = (i + 0.5) / decoCount;
      const pz = zStart + 0.16 + t * (widthZ - 0.32);
      // 手前列＋奥列
      [0.24, 0.02].forEach((offsetX) => {
        const item = createProductMesh(productId);
        item.position.set(gondolaX + faceDirX * offsetX, decoY, pz);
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
      opacity: 0.24,
      side: THREE.DoubleSide,
    });
    const markerGeo = new THREE.RingGeometry(0.085, 0.115, 4);
    markerGeo.rotateZ(Math.PI / 4);

    targetLevels.forEach((sy) => {
      const perRow = 4;
      for (let i = 0; i < perRow; i++) {
        const t = (i + 0.5) / perRow;
        const pz = zStart + 0.18 + t * (widthZ - 0.36);
        const pos = new THREE.Vector3(gondolaX + faceDirX * 0.22, sy + 0.021, pz);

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

    // 当たり判定ゾーン
    const hitMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.94, 1.88, widthZ - 0.06),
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

  registerShelfZone({
    productId: 'greentea',
    gondolaX: -3.45,
    zStart: -1.35,
    zEnd: 0.95,
    faceDirX: 1,
    shelfLevels: leftGondola.shelfLevels,
  });

  registerShelfZone({
    productId: 'chips',
    gondolaX: -3.45,
    zStart: 1.05,
    zEnd: 3.35,
    faceDirX: 1,
    shelfLevels: leftGondola.shelfLevels,
  });

  registerShelfZone({
    productId: 'noodle',
    gondolaX: 3.45,
    zStart: -1.35,
    zEnd: 0.95,
    faceDirX: -1,
    shelfLevels: rightGondola.shelfLevels,
  });

  buildFillerShelfSection(scene, 3.45, 1.05, 3.35, -1, rightGondola.shelfLevels);
}

function buildFillerShelfSection(scene, gondolaX, zStart, zEnd, faceDirX, shelfLevels) {
  const zCenter = (zStart + zEnd) / 2;
  const widthZ = zEnd - zStart;
  const frontX = gondolaX + faceDirX * 0.44;

  const popTex = makeSignTexture('調味料・日用品', '補充済コーナー', '#475569', '#f8fafc');
  const pop = new THREE.Mesh(
    new THREE.BoxGeometry(0.045, 0.38, widthZ - 0.14),
    new THREE.MeshStandardMaterial({ map: popTex, roughness: 0.45 })
  );
  pop.position.set(frontX - faceDirX * 0.06, 2.15, zCenter);
  scene.add(pop);

  const rowSpecs = [
    { colors: ['#1e3a8a', '#0369a1', '#0f766e'], h: 0.24, r: 0.045, cyl: true }, // 醤油・料理酒ボトル風
    { colors: ['#d97706', '#b45309', '#ca8a04'], h: 0.16, w: 0.16, cyl: false }, // カレールウ箱風
    { colors: ['#e11d48', '#2563eb', '#16a34a'], h: 0.21, w: 0.19, cyl: false }, // ティッシュ・ラップ箱風
  ];

  shelfLevels.forEach((sy, rowIdx) => {
    const spec = rowSpecs[rowIdx % rowSpecs.length];
    for (let i = 0; i < 8; i++) {
      const t = (i + 0.5) / 8;
      const pz = zStart + 0.14 + t * (widthZ - 0.28);
      const mat = new THREE.MeshStandardMaterial({
        color: spec.colors[Math.floor(i / 3) % spec.colors.length],
        roughness: 0.4,
      });
      const geo = spec.cyl
        ? new THREE.CylinderGeometry(spec.r, spec.r, spec.h, 10)
        : new THREE.BoxGeometry(0.14, spec.h, spec.w);
      const item = new THREE.Mesh(geo, mat);
      item.position.set(gondolaX + faceDirX * 0.22, sy + 0.02 + spec.h / 2, pz);
      item.castShadow = true;
      scene.add(item);
    }
  });
}

/* =========================================================
 * 手前エリア：レジカウンター（1番レジ）＆ サッカー台（袋詰め台）
 * ========================================================= */
function buildCheckoutAndSackerArea(scene, addObstacle) {
  const counterMat = new THREE.MeshStandardMaterial({ color: '#e2e6ea', roughness: 0.5 });
  const topMat = new THREE.MeshStandardMaterial({ color: '#333b44', roughness: 0.35, metalness: 0.2 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.22, metalness: 0.85 });
  const greenMat = new THREE.MeshStandardMaterial({ color: '#247347', roughness: 0.45 });

  // ---- 1番レジカウンター（X=-2.2, Z=5.25） ----
  const reg = new THREE.Group();
  reg.position.set(-2.2, 0, 5.25);
  scene.add(reg);

  const body = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.88, 0.72), counterMat);
  body.position.y = 0.44;
  body.castShadow = true;
  body.receiveShadow = true;
  reg.add(body);

  const accent = new THREE.Mesh(new THREE.BoxGeometry(2.52, 0.14, 0.74), greenMat);
  accent.position.y = 0.22;
  reg.add(accent);

  const top = new THREE.Mesh(new THREE.BoxGeometry(2.54, 0.05, 0.76), topMat);
  top.position.y = 0.9;
  reg.add(top);

  // POSレジ本体・金額表示ポール
  const posBase = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.38), topMat);
  posBase.position.set(0.5, 0.99, 0);
  reg.add(posBase);
  const posScreen = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.28, 0.06), topMat);
  posScreen.position.set(0.5, 1.2, 0.08);
  posScreen.rotation.x = -0.25;
  reg.add(posScreen);

  // 「1番レジ」行灯ポール
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 8), chromeMat);
  pole.position.set(-0.95, 1.5, 0);
  reg.add(pole);

  const lanternTex = makeSignTexture('1番レジ', 'お会計 / CHECKOUT', '#247347', '#ffffff');
  const lantern = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.28, 0.18),
    new THREE.MeshStandardMaterial({ map: lanternTex, roughness: 0.35 })
  );
  lantern.position.set(-0.95, 2.15, 0);
  reg.add(lantern);

  // カウンター上の買い物カゴ
  const basket = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.22, 0.34),
    new THREE.MeshStandardMaterial({ color: '#207a45', roughness: 0.45 })
  );
  basket.position.set(-0.2, 1.03, 0);
  reg.add(basket);

  addObstacle(-3.55, -0.85, 4.82, 5.68);

  // ---- サッカー台（袋詰め台：X=+2.35, Z=5.32） ----
  const sacker = new THREE.Group();
  sacker.position.set(2.35, 0, 5.32);
  scene.add(sacker);

  const woodTopMat = new THREE.MeshStandardMaterial({
    map: makeWoodPanelTexture('#c49b6c', '#9e7447'),
    roughness: 0.55,
  });
  const sBody = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.8, 0.68), counterMat);
  sBody.position.y = 0.4;
  sBody.castShadow = true;
  sBody.receiveShadow = true;
  sacker.add(sBody);

  const sTop = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.05, 0.72), woodTopMat);
  sTop.position.y = 0.82;
  sacker.add(sTop);

  // ロールポリ袋スタンド（日本のスーパーあるある）
  const rollPost = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.34, 8), chromeMat);
  rollPost.position.set(-0.65, 1.0, 0.16);
  sacker.add(rollPost);
  const polyRoll = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.22, 12),
    new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.28 })
  );
  polyRoll.rotation.z = Math.PI / 2;
  polyRoll.position.set(-0.65, 1.12, 0.16);
  sacker.add(polyRoll);

  // セロテープカッター台
  const tape = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.11, 0.18), greenMat);
  tape.position.set(0.55, 0.9, 0.12);
  sacker.add(tape);

  // サッカー台の上の案内サイン
  const sSign = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.26, 0.04),
    new THREE.MeshStandardMaterial({
      map: makeSignTexture('袋詰め台', 'ポリ袋ご自由にお使いください', '#334155', '#f8fafc'),
      roughness: 0.45,
    })
  );
  sSign.position.set(0, 1.65, 0.58);
  sacker.add(sSign);

  addObstacle(1.24, 3.46, 4.92, 5.74);
}

/* =========================================================
 * バックヤード：スチール在庫ラック
 * ========================================================= */
function buildBackyardRack(scene, addObstacle, rackSlots) {
  const rackX = 0;
  const rackZ = -9.25;
  const rackW = 6.6;
  const rackD = 0.95;
  const rackH = 2.3;

  const steelMat = new THREE.MeshStandardMaterial({ color: '#4d5762', roughness: 0.4, metalness: 0.68 });
  const beamOrange = new THREE.MeshStandardMaterial({ color: '#d97706', roughness: 0.48, metalness: 0.25 });
  const boardMat = new THREE.MeshStandardMaterial({ color: '#9ba3ad', roughness: 0.72, metalness: 0.2 });

  const postXs = [-3.25, -1.08, 1.08, 3.25];
  const postZs = [rackZ - 0.42, rackZ + 0.42];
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

  const shelfYs = [0.22, 1.05, 1.92];
  const boardGeo = new THREE.BoxGeometry(rackW, 0.045, rackD);
  const beamGeo = new THREE.BoxGeometry(rackW, 0.06, 0.04);
  shelfYs.forEach((sy) => {
    const board = new THREE.Mesh(boardGeo, boardMat);
    board.position.set(rackX, sy, rackZ);
    board.castShadow = true;
    board.receiveShadow = true;
    scene.add(board);

    // 物流ラック定番のオレンジ前ビーム
    const beam = new THREE.Mesh(beamGeo, beamOrange);
    beam.position.set(rackX, sy - 0.01, rackZ + rackD / 2 - 0.01);
    scene.add(beam);
  });

  const baySpecs = [
    { key: 'greentea', x: -2.16 },
    { key: 'chips', x: 0.0 },
    { key: 'noodle', x: 2.16 },
  ];
  baySpecs.forEach(({ key, x }) => {
    const prod = PRODUCTS[key];
    const tex = makeSignTexture(prod.shortName, '在庫ラック / STOCK', prod.color, '#ffffff');
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(1.65, 0.34, 0.045),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45 })
    );
    sign.position.set(x, 2.32, rackZ + 0.44);
    scene.add(sign);

    // 各カテゴリ3箱の初期スロット
    [
      new THREE.Vector3(x - 0.38, shelfYs[1] + 0.025, rackZ + 0.06),
      new THREE.Vector3(x + 0.38, shelfYs[1] + 0.025, rackZ + 0.06),
      new THREE.Vector3(x, shelfYs[0] + 0.025, rackZ + 0.06),
    ].forEach((pos) => {
      rackSlots.push({ productId: key, basePos: pos });
    });

    // 最上段（手は届かない高さ）に予備ダンボールの演出オブジェクト
    const topBoxMat = new THREE.MeshStandardMaterial({ color: '#b4895c', roughness: 0.85 });
    [-0.45, 0.45].forEach((dx) => {
      const reserve = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.34, 0.42), topBoxMat);
      reserve.position.set(x + dx, shelfYs[2] + 0.195, rackZ);
      reserve.castShadow = true;
      scene.add(reserve);
    });
  });

  addObstacle(rackX - rackW / 2 - 0.05, rackX + rackW / 2 + 0.05, rackZ - rackD / 2 - 0.1, rackZ + rackD / 2 + 0.05);
}

/* =========================================================
 * バックヤード：空箱回収カゴ台車（ロールボックスパレット風）
 * ========================================================= */
function buildRecycleCage(scene, addObstacle) {
  const binGroup = new THREE.Group();
  binGroup.position.set(3.18, 0, -6.2);
  scene.add(binGroup);

  const cageBlue = new THREE.MeshStandardMaterial({ color: '#1d5b93', roughness: 0.42, metalness: 0.38 });
  const floorMat = new THREE.MeshStandardMaterial({ color: '#173b5e', roughness: 0.65 });
  const wheelMat = new THREE.MeshStandardMaterial({ color: '#1f2328', roughness: 0.85 });

  const w = 1.05;
  const d = 1.3;
  const h = 1.18;

  // キャスター4輪
  const wheelGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.035, 10);
  wheelGeo.rotateZ(Math.PI / 2);
  [
    [-0.4, -0.5],
    [0.4, -0.5],
    [-0.4, 0.5],
    [0.4, 0.5],
  ].forEach(([wx, wz]) => {
    const wh = new THREE.Mesh(wheelGeo, wheelMat);
    wh.position.set(wx, 0.055, wz);
    binGroup.add(wh);
  });

  // 底板
  const bottom = new THREE.Mesh(new THREE.BoxGeometry(w, 0.07, d), floorMat);
  bottom.position.y = 0.135;
  bottom.receiveShadow = true;
  binGroup.add(bottom);

  // 4コーナー支柱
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

  // 横格子＋縦格子（カゴ台車ディテール）
  [0.38, 0.72, 1.06, 1.3].forEach((ry) => {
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

  // 正面プレート「空箱回収」
  const signTex = makeSignTexture('空箱回収', '潰したダンボールを投入', '#174978', '#ffffff', '#facc15');
  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.4, 0.96),
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.42 })
  );
  sign.position.set(-w / 2 - 0.01, 0.78, 0);
  binGroup.add(sign);

  const hitMesh = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.16, h + 0.3, d + 0.16),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.set(0, 0.78, 0);
  hitMesh.userData = {
    interactType: 'recycle',
    worldCenter: new THREE.Vector3(3.18, 0.76, -6.2),
    highlightTarget: sign,
  };
  binGroup.add(hitMesh);

  addObstacle(3.18 - w / 2 - 0.04, 3.18 + w / 2 + 0.04, -6.2 - d / 2 - 0.04, -6.2 + d / 2 + 0.04);
  return hitMesh;
}

/* =========================================================
 * バックヤード小物：ホワイトボード・プラスチックパレット・オリコン・消火器
 * ========================================================= */
function buildBackyardProps(scene, addObstacle) {
  // 業務連絡・シフト表ホワイトボード（左壁 X=-3.97, Z=-6.4）
  const wbFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 0.96, 1.52),
    new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.35, metalness: 0.6 })
  );
  wbFrame.position.set(-3.97, 1.68, -6.4);
  scene.add(wbFrame);

  const wbFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.44, 0.88),
    new THREE.MeshStandardMaterial({ map: makeWhiteboardTexture(), roughness: 0.25 })
  );
  wbFace.rotation.y = Math.PI / 2;
  wbFace.position.set(-3.94, 1.68, -6.4);
  scene.add(wbFace);

  // 赤い消火器（バックヤード出入口横 X=1.82, Z=-4.36）
  const extGroup = new THREE.Group();
  extGroup.position.set(1.82, 0, -4.36);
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

  // プラスチックパレット＋折りたたみコンテナ（オリコン）積み上げ（左奥 X=-3.3, Z=-7.85）
  const palletGroup = new THREE.Group();
  palletGroup.position.set(-3.3, 0, -7.85);
  scene.add(palletGroup);

  const palletMat = new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.55 });
  const pallet = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.13, 0.95), palletMat);
  pallet.position.y = 0.065;
  pallet.castShadow = true;
  pallet.receiveShadow = true;
  palletGroup.add(pallet);

  // 折りたたみコンテナ（薄青・薄緑の樹脂オリコン）
  const oriconColors = ['#3b82f6', '#3b82f6', '#10b981'];
  oriconColors.forEach((col, i) => {
    const crate = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.28, 0.42),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.48 })
    );
    crate.position.set(0, 0.27 + i * 0.285, 0);
    crate.castShadow = true;
    palletGroup.add(crate);
  });

  addObstacle(-3.82, -2.78, -8.38, -7.32);
}
