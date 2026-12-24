import * as THREE from 'three';

/* =========================================================
 * 商品マスタ定義（日本のスーパー実在風・オリジナルブランド）
 * ========================================================= */
export const ITEMS_PER_BOX = 4;

export const PRODUCTS = {
  greentea: {
    id: 'greentea',
    name: '緑茶',
    fullName: '京仕立て 濃い緑茶',
    shortName: '濃い緑茶',
    sub: '500ml',
    priceEx: '98',
    priceIn: '105',
    price: '¥98',
    jan: '4901234 501012',
    color: '#247347',
    lightColor: '#dff1e5',
    darkColor: '#164d2e',
    accentColor: '#d4b44a',
    textColor: '#ffffff',
    popTag: '定番特価',
  },
  chips: {
    id: 'chips',
    name: 'ポテトチップス',
    fullName: 'うすしお ポテトチップス',
    shortName: 'ポテチ',
    sub: 'うすしお 60g',
    priceEx: '128',
    priceIn: '138',
    price: '¥128',
    jan: '4901234 502040',
    color: '#c8372d',
    lightColor: '#fde8e6',
    darkColor: '#8a1f18',
    accentColor: '#f4c542',
    textColor: '#ffffff',
    popTag: '本日お買い得',
  },
  noodle: {
    id: 'noodle',
    name: 'カップ麺',
    fullName: '特製しょうゆ カップ麺',
    shortName: 'カップ麺',
    sub: 'しょうゆ 78g',
    priceEx: '168',
    priceIn: '181',
    price: '¥168',
    jan: '4901234 503092',
    color: '#cf8214',
    lightColor: '#fcf1db',
    darkColor: '#8d5307',
    accentColor: '#b92b27',
    textColor: '#ffffff',
    popTag: '売れ筋No.1',
  },
};

function toTexture(canvas, repeatX = 1, repeatY = 1) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  return tex;
}

/* =========================================================
 * 1. 売り場 Pタイル床テクスチャ（日本のスーパー定番・30cm角石目調）
 * ========================================================= */
export function makeSalesFloorTexture(repeatX = 18, repeatY = 15) {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#ece7dc';
  ctx.fillRect(0, 0, size, size);

  const cells = 4;
  const step = size / cells;

  // タイルごとの微細な色味差（本物のPタイル感）
  for (let row = 0; row < cells; row++) {
    for (let col = 0; col < cells; col++) {
      const shade = ((row * 7 + col * 13) % 5) - 2;
      const r = 236 + shade * 2;
      const g = 231 + shade * 2;
      const b = 220 + shade * 2;
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(col * step + 1, row * step + 1, step - 2, step - 2);
    }
  }

  // テラゾー／石目スペックル
  for (let i = 0; i < 3200; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const s = Math.random() < 0.8 ? 1.5 : 2.6;
    ctx.fillStyle =
      i % 3 === 0
        ? 'rgba(165, 155, 138, 0.16)'
        : i % 3 === 1
          ? 'rgba(255, 255, 255, 0.22)'
          : 'rgba(130, 122, 108, 0.1)';
    ctx.fillRect(x, y, s, s);
  }

  // 目地
  ctx.strokeStyle = 'rgba(168, 160, 146, 0.55)';
  ctx.lineWidth = 2;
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

  return toTexture(c, repeatX, repeatY);
}

/* =========================================================
 * 2. バックヤード塗床テクスチャ（防塵グレーエポキシ＋使用感）
 * ========================================================= */
export function makeBackyardFloorTexture(repeatX = 6, repeatY = 3.5) {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#8b939b';
  ctx.fillRect(0, 0, size, size);

  // 塗床のムラ・タイヤ痕風の薄いスジ
  for (let i = 0; i < 2600; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(55,62,70,0.08)' : 'rgba(225,232,238,0.07)';
    ctx.fillRect(x, y, 3, 3);
  }
  ctx.strokeStyle = 'rgba(50, 56, 62, 0.08)';
  ctx.lineWidth = 5;
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.moveTo(Math.random() * size, 0);
    ctx.lineTo(Math.random() * size, size);
    ctx.stroke();
  }

  // 伸縮目地
  ctx.strokeStyle = 'rgba(62, 68, 75, 0.45)';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, size - 3, size - 3);

  return toTexture(c, repeatX, repeatY);
}

/* =========================================================
 * 3. システム天井テクスチャ（ジプトーン＋アルミTバー）
 * ========================================================= */
export function makeCeilingTileTexture(repeatX = 14, repeatY = 12) {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#f2f3f4';
  ctx.fillRect(0, 0, size, size);

  // 吸音板（ジプトーン）の細かいトラバーチン孔
  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const w = 1 + Math.random() * 4;
    ctx.fillStyle = 'rgba(150, 156, 162, 0.25)';
    ctx.fillRect(x, y, w, 1.4);
  }

  // Tバーグリッド
  ctx.strokeStyle = '#c8cdd3';
  ctx.lineWidth = 5;
  const step = size / 2;
  for (let i = 0; i <= 2; i++) {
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

  return toTexture(c, repeatX, repeatY);
}

/* =========================================================
 * 4. 売り場木目調腰壁・ボーダーテクスチャ
 * ========================================================= */
export function makeWoodPanelTexture(base = '#a97b50', grain = '#8c6139') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, c.width, c.height);

  // 木目ストローク
  for (let i = 0; i < 240; i++) {
    const y = Math.random() * c.height;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255,240,220,0.08)' : grain;
    ctx.globalAlpha = 0.16;
    ctx.fillRect(0, y, c.width, 1 + Math.random() * 2.5);
  }
  ctx.globalAlpha = 1;

  // 縦羽目板ライン
  ctx.strokeStyle = 'rgba(65, 42, 22, 0.28)';
  ctx.lineWidth = 2;
  for (let x = 0; x <= c.width; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, c.height);
    ctx.stroke();
  }

  return toTexture(c, 4, 1);
}

/* =========================================================
 * 5. ゴンドラ有孔バックボード（パンチングボード）
 * ========================================================= */
export function makePegboardTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#f3f2ee';
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = '#c5c7ca';
  for (let y = 12; y < 256; y += 20) {
    for (let x = 12; x < 256; x += 20) {
      ctx.beginPath();
      ctx.arc(x, y, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // 支柱スリット
  ctx.fillStyle = '#d3d6da';
  ctx.fillRect(0, 0, 8, 256);
  ctx.fillRect(248, 0, 8, 256);

  return toTexture(c, 5, 2);
}

/* =========================================================
 * 6. ゼブラ安全テープ（出入口・バックヤード注意帯）
 * ========================================================= */
export function makeHazardStripeTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 64;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#eab308';
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = '#1e2226';
  for (let x = -64; x < c.width + 64; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 24, 0);
    ctx.lineTo(x + 6, c.height);
    ctx.lineTo(x - 18, c.height);
    ctx.closePath();
    ctx.fill();
  }

  return toTexture(c, 2, 1);
}

/* =========================================================
 * 7. 台車荷台の滑り止めゴムパターン
 * ========================================================= */
export function makeCartDeckTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 384;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#256099';
  ctx.fillRect(0, 0, c.width, c.height);

  // 滑り止めエンボス（4枚の黒ゴムパッド）
  ctx.fillStyle = '#1e242b';
  const pads = [
    [22, 24, 212, 72],
    [22, 114, 212, 72],
    [22, 204, 212, 72],
    [22, 294, 212, 66],
  ];
  pads.forEach(([x, y, w, h]) => {
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#2f3740';
    for (let gy = y + 8; gy < y + h - 4; gy += 12) {
      for (let gx = x + 10; gx < x + w - 6; gx += 16) {
        ctx.fillRect(gx, gy, 8, 4);
      }
    }
    ctx.fillStyle = '#1e242b';
  });

  // 積載荷重ステッカー
  ctx.fillStyle = '#facc15';
  ctx.fillRect(72, 174, 112, 26);
  ctx.fillStyle = '#111827';
  ctx.font = '700 14px "Noto Sans JP", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('最大積載 150kg', 128, 187);

  return toTexture(c);
}

/* =========================================================
 * 8. 各種サイン・POP・プライスカード生成
 * ========================================================= */
export function makeSignTexture(title, subtitle, bgColor, fgColor, accentColor = null) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 160;
  const ctx = c.getContext('2d');

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, c.width, c.height);

  if (accentColor) {
    ctx.fillStyle = accentColor;
    ctx.fillRect(0, 0, 16, c.height);
    ctx.fillRect(c.width - 16, 0, 16, c.height);
  }

  ctx.strokeStyle = 'rgba(0,0,0,0.16)';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, c.width - 6, c.height - 6);

  ctx.fillStyle = fgColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 46px "Noto Sans JP", sans-serif';
  ctx.fillText(title, c.width / 2, subtitle ? 62 : 82);

  if (subtitle) {
    ctx.font = '600 22px "Roboto Mono", "Noto Sans JP", sans-serif';
    ctx.globalAlpha = 0.88;
    ctx.fillText(subtitle, c.width / 2, 118);
  }

  return toTexture(c);
}

// 天井吊り下げアイルサイン（日本のスーパー定番の通路番号＋売り場案内）
export function makeAisleHangingSignTexture(aisleNo, mainText, subText, accentHex = '#247347') {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 180;
  const ctx = c.getContext('2d');

  // 白ベース＋下部カラーバー
  ctx.fillStyle = '#faf9f5';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, 130, c.height);
  ctx.fillRect(0, c.height - 14, c.width, 14);

  // 通路番号
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 20px "Noto Sans JP", sans-serif';
  ctx.fillText('通路', 65, 42);
  ctx.font = '700 72px "Roboto Mono", sans-serif';
  ctx.fillText(String(aisleNo), 65, 110);

  // カテゴリ名
  ctx.fillStyle = '#1f2933';
  ctx.textAlign = 'left';
  ctx.font = '700 46px "Noto Sans JP", sans-serif';
  ctx.fillText(mainText, 160, 74);

  ctx.fillStyle = '#52606d';
  ctx.font = '500 24px "Noto Sans JP", sans-serif';
  ctx.fillText(subText, 160, 130);

  ctx.strokeStyle = 'rgba(0,0,0,0.14)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, c.width - 4, c.height - 4);

  return toTexture(c);
}

// 棚のプライスカード（日本のスーパー形式：税抜大・税込小・バーコード風）
export function makePriceCardTexture(product) {
  const c = document.createElement('canvas');
  c.width = 320;
  c.height = 128;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, c.width, c.height);

  // 上部カテゴリ帯
  ctx.fillStyle = product.color;
  ctx.fillRect(0, 0, c.width, 34);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 19px "Noto Sans JP", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${product.fullName} ${product.sub}`, 12, 18);

  // 本体価格（大きく赤または黒で強調）
  ctx.fillStyle = '#52606d';
  ctx.font = '700 15px "Noto Sans JP", sans-serif';
  ctx.fillText('本体', 14, 62);
  ctx.fillText('価格', 14, 82);

  ctx.fillStyle = '#c81e1e';
  ctx.font = '700 58px "Roboto Mono", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(product.priceEx, 200, 76);

  ctx.fillStyle = '#1f2933';
  ctx.font = '700 22px "Noto Sans JP", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('円', 204, 86);

  // 税込価格
  ctx.fillStyle = '#3e4c59';
  ctx.font = '600 14px "Noto Sans JP", sans-serif';
  ctx.fillText(`(税込 ${product.priceIn}円)`, 224, 62);

  // バーコード風ライン
  ctx.fillStyle = '#111827';
  for (let x = 226; x < 306; x += 4) {
    const w = (x * 7) % 3 === 0 ? 2.5 : 1.2;
    ctx.fillRect(x, 82, w, 26);
  }

  // 外枠
  ctx.strokeStyle = '#cbd2d9';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, c.width - 4, c.height - 4);

  return toTexture(c);
}

// スイングPOP / スポッターPOP（日本のスーパー定番「お買い得！」「本日特価」）
export function makeSpotterPopTexture(tagText, priceEx, accentColor = '#d92d20') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 192;
  const ctx = c.getContext('2d');

  // 黄色ベース＋赤枠（スーパー特売POPの王道）
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = accentColor;
  ctx.fillRect(0, 0, c.width, 54);
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, c.width - 10, c.height - 10);

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 28px "Noto Sans JP", sans-serif';
  ctx.fillText(tagText, c.width / 2, 28);

  ctx.fillStyle = '#b91c1c';
  ctx.font = '700 72px "Roboto Mono", sans-serif';
  ctx.fillText(`${priceEx}`, c.width / 2 - 14, 118);

  ctx.font = '700 26px "Noto Sans JP", sans-serif';
  ctx.fillText('円', c.width / 2 + 76, 134);

  ctx.fillStyle = '#1f2937';
  ctx.font = '700 16px "Noto Sans JP", sans-serif';
  ctx.fillText('(+税)', c.width / 2 + 74, 162);

  return toTexture(c);
}

// 売り場壁面のコーナー案内ボーダー（生鮮・日配・飲料・お菓子）
export function makeWallDepartmentSignTexture(title, enSub, accentHex) {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 128;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#2d4739';
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = accentHex;
  ctx.fillRect(0, c.height - 12, c.width, 12);

  ctx.fillStyle = '#f8f6f0';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 44px "Noto Sans JP", sans-serif';
  ctx.fillText(title, c.width / 2, 50);

  ctx.fillStyle = '#d8e3dc';
  ctx.font = '600 20px "Roboto Mono", sans-serif';
  ctx.fillText(enSub, c.width / 2, 95);

  return toTexture(c);
}

// 非常口誘導灯テクスチャ（日本JISの緑＋白ピクト）
export function makeExitSignTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 112;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#0f8a4b';
  ctx.fillRect(0, 0, c.width, c.height);

  // 白枠と走る人の簡易ピクト＋EXIT
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(16, 14, 74, 84);
  ctx.fillStyle = '#0f8a4b';
  ctx.beginPath();
  ctx.arc(54, 34, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(46, 44, 14, 24);
  ctx.beginPath();
  ctx.moveTo(46, 68);
  ctx.lineTo(32, 90);
  ctx.lineTo(40, 90);
  ctx.lineTo(54, 70);
  ctx.lineTo(66, 90);
  ctx.lineTo(74, 90);
  ctx.lineTo(60, 66);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 32px "Noto Sans JP", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('非常口', 106, 46);
  ctx.font = '700 18px "Roboto Mono", sans-serif';
  ctx.fillText('EXIT', 108, 82);

  return toTexture(c);
}

// 店内特売チラシポスター（壁掲示用）
export function makeFlyerPosterTexture() {
  const c = document.createElement('canvas');
  c.width = 384;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#fffdf5';
  ctx.fillRect(0, 0, c.width, c.height);

  // ヘッダー帯
  ctx.fillStyle = '#c81e1e';
  ctx.fillRect(0, 0, c.width, 96);
  ctx.fillStyle = '#fef08a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 38px "Noto Sans JP", sans-serif';
  ctx.fillText('今週のお買い得市', c.width / 2, 42);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 18px "Noto Sans JP", sans-serif';
  ctx.fillText('毎日新鮮・地域応援スーパー', c.width / 2, 78);

  // 3商品の特売枠
  const items = [
    { name: '濃い緑茶 500ml', price: '98円', col: '#247347', y: 120 },
    { name: 'ポテトチップス', price: '128円', col: '#c8372d', y: 244 },
    { name: '特製カップ麺', price: '168円', col: '#cf8214', y: 368 },
  ];
  items.forEach((it) => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(20, it.y, 344, 108);
    ctx.strokeStyle = it.col;
    ctx.lineWidth = 4;
    ctx.strokeRect(20, it.y, 344, 108);

    ctx.fillStyle = it.col;
    ctx.fillRect(20, it.y, 18, 108);

    ctx.fillStyle = '#1f2933';
    ctx.textAlign = 'left';
    ctx.font = '700 24px "Noto Sans JP", sans-serif';
    ctx.fillText(it.name, 52, it.y + 38);

    ctx.fillStyle = '#b91c1c';
    ctx.font = '700 42px "Roboto Mono", "Noto Sans JP", sans-serif';
    ctx.fillText(it.price, 52, it.y + 82);
  });

  return toTexture(c);
}

// バックヤード業務連絡ホワイトボード（シフト表・品出し確認）
export function makeWhiteboardTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, c.width, c.height);

  // ヘッダー
  ctx.fillStyle = '#1e3a5f';
  ctx.fillRect(0, 0, c.width, 48);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 24px "Noto Sans JP", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('業務連絡・品出しシフト表', 18, 25);

  // 罫線
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  for (let y = 92; y < 300; y += 44) {
    ctx.beginPath();
    ctx.moveTo(16, y);
    ctx.lineTo(496, y);
    ctx.stroke();
  }

  const lines = [
    ['本日重点補充', '飲料（緑茶）／菓子／カップ麺', '#b91c1c'],
    ['台車ルール', '最大6箱まで・通路の左側通行', '#1e293b'],
    ['空箱処理', '潰して青い回収カゴへ投入', '#1e293b'],
    ['5S目標', '整理・整頓・清掃・清潔・躾', '#0f766e'],
    ['早番担当', '佐藤・田中・高橋（品出し）', '#334155'],
  ];

  lines.forEach(([k, v, col], idx) => {
    const y = 70 + idx * 44;
    ctx.fillStyle = '#475569';
    ctx.font = '700 18px "Noto Sans JP", sans-serif';
    ctx.fillText(k, 22, y);
    ctx.fillStyle = col;
    ctx.font = '600 18px "Noto Sans JP", sans-serif';
    ctx.fillText(v, 162, y);
  });

  // マグネット風丸印
  ['#ef4444', '#3b82f6', '#22c55e'].forEach((mc, i) => {
    ctx.fillStyle = mc;
    ctx.beginPath();
    ctx.arc(445 + i * 22, 24, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  return toTexture(c);
}

/* =========================================================
 * 9. 商品パッケージ & ダンボール箱テクスチャ（高品質版）
 * ========================================================= */
export function makeProductLabelTexture(product) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');

  if (product.id === 'greentea') {
    // 和風ペットボトル緑茶ラベル
    const grad = ctx.createLinearGradient(0, 0, 0, c.height);
    grad.addColorStop(0, '#185432');
    grad.addColorStop(0.5, '#2b7d4e');
    grad.addColorStop(1, '#144428');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, c.width, c.height);

    // 金帯
    ctx.fillStyle = '#d4b44a';
    ctx.fillRect(0, 14, c.width, 10);
    ctx.fillRect(0, c.height - 24, c.width, 10);

    // 白和紙風ラベル枠
    ctx.fillStyle = '#f8f5ec';
    ctx.fillRect(156, 36, 200, 184);
    ctx.strokeStyle = '#d4b44a';
    ctx.lineWidth = 4;
    ctx.strokeRect(162, 42, 188, 172);

    ctx.fillStyle = '#133a22';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 44px "Noto Sans JP", sans-serif';
    ctx.fillText('濃い緑茶', c.width / 2, 112);

    ctx.fillStyle = '#247347';
    ctx.font = '700 22px "Noto Sans JP", sans-serif';
    ctx.fillText('国産茶葉100%', c.width / 2, 168);

    // 側面栄養成分風テキスト
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = '600 18px "Roboto Mono", sans-serif';
    ctx.fillText('500ml', 78, 128);
    ctx.fillText('0kcal', 434, 128);
  } else if (product.id === 'chips') {
    // 日本のポテトチップス袋風
    ctx.fillStyle = '#c8372d';
    ctx.fillRect(0, 0, c.width, c.height);

    // 上下メタリック帯
    ctx.fillStyle = '#8a1f18';
    ctx.fillRect(0, 0, c.width, 28);
    ctx.fillRect(0, c.height - 28, c.width, 28);

    // クリーム色の斜め帯
    ctx.fillStyle = '#fffbeb';
    ctx.fillRect(40, 44, c.width - 80, 102);
    ctx.strokeStyle = '#f4c542';
    ctx.lineWidth = 6;
    ctx.strokeRect(40, 44, c.width - 80, 102);

    ctx.fillStyle = '#b91c1c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 44px "Noto Sans JP", sans-serif';
    ctx.fillText('ポテトチップス', c.width / 2, 86);

    ctx.fillStyle = '#1f2937';
    ctx.font = '700 22px "Noto Sans JP", sans-serif';
    ctx.fillText('うすしお味', c.width / 2, 126);

    // ポテチのイラスト風円
    ctx.fillStyle = '#f4c542';
    ctx.beginPath();
    ctx.ellipse(190, 192, 46, 22, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.ellipse(274, 196, 52, 24, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.ellipse(340, 188, 36, 18, -0.1, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // カップ麺パッケージ
    ctx.fillStyle = '#faf7f0';
    ctx.fillRect(0, 0, c.width, c.height);

    // 上下の赤金帯（定番カップ麺デザイン）
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(0, 0, c.width, 46);
    ctx.fillStyle = '#d97706';
    ctx.fillRect(0, 46, c.width, 10);
    ctx.fillRect(0, c.height - 34, c.width, 34);

    ctx.fillStyle = '#1f2933';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 48px "Noto Sans JP", sans-serif';
    ctx.fillText('特製カップ麺', c.width / 2, 120);

    ctx.fillStyle = '#b91c1c';
    ctx.font = '700 28px "Noto Sans JP", sans-serif';
    ctx.fillText('しょうゆ味  熱湯3分', c.width / 2, 178);
  }

  return toTexture(c);
}

export function makeBoxSideTexture(product, isTop = false) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext('2d');

  // クラフト段ボール地
  ctx.fillStyle = '#ba8f60';
  ctx.fillRect(0, 0, c.width, c.height);

  // 紙繊維＋微妙な段ボールの縦筋
  for (let i = 0; i < 800; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(85,54,24,0.06)' : 'rgba(255,238,210,0.05)';
    ctx.fillRect(Math.random() * c.width, Math.random() * c.height, 10, 2);
  }

  if (isTop) {
    // フタの合わせ目＋クラフトテープ
    ctx.fillStyle = 'rgba(65, 40, 18, 0.32)';
    ctx.fillRect(0, c.height / 2 - 2, c.width, 4);
    ctx.fillStyle = 'rgba(226, 204, 162, 0.78)';
    ctx.fillRect(0, c.height / 2 - 26, c.width, 52);

    // 送り状／商品カテゴリラベル
    ctx.fillStyle = '#faf8f2';
    ctx.fillRect(24, 24, 210, 106);
    ctx.fillStyle = product.color;
    ctx.fillRect(24, 24, 210, 34);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 20px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(product.shortName, 129, 42);

    ctx.fillStyle = '#1f2933';
    ctx.font = '700 18px "Roboto Mono", sans-serif';
    ctx.fillText(`QTY: ${ITEMS_PER_BOX} PCS`, 129, 82);
    // バーコード
    for (let x = 44; x < 214; x += 5) {
      ctx.fillRect(x, 100, (x % 3) + 1, 20);
    }
  } else {
    // 商品カラー帯
    ctx.fillStyle = product.color;
    ctx.fillRect(0, 118, c.width, 134);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 52px "Noto Sans JP", sans-serif';
    ctx.fillText(product.shortName, c.width / 2, 168);

    ctx.font = '700 24px "Roboto Mono", "Noto Sans JP", sans-serif';
    ctx.fillText(`${product.sub}  入数 ${ITEMS_PER_BOX}`, c.width / 2, 222);

    // 荷扱いマーク（天地無用・水濡れ注意風）
    ctx.strokeStyle = 'rgba(42, 26, 12, 0.65)';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 22, 112, 66);
    ctx.fillStyle = 'rgba(42, 26, 12, 0.75)';
    ctx.font = '700 20px "Noto Sans JP", sans-serif';
    ctx.fillText('天地無用', 80, 56);

    // JANコード枠
    ctx.fillStyle = 'rgba(42, 26, 12, 0.72)';
    ctx.font = '700 18px "Roboto Mono", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`JAN ${product.jan}`, c.width - 24, 342);
    for (let x = 24; x < 180; x += 4) {
      ctx.fillRect(x, 316, (x % 2) + 1.2, 34);
    }
  }

  // 外周エッジの陰影
  ctx.strokeStyle = 'rgba(65, 42, 20, 0.25)';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, c.width - 8, c.height - 8);

  return toTexture(c);
}

export function makeEmptyBoxTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#9c7850';
  ctx.fillRect(0, 0, c.width, c.height);

  // 折り畳みスジ
  ctx.strokeStyle = 'rgba(55, 36, 18, 0.45)';
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, c.width - 36, c.height - 36);
  ctx.beginPath();
  ctx.moveTo(18, c.height / 2);
  ctx.lineTo(c.width - 18, c.height / 2);
  ctx.stroke();

  // 空箱ラベル
  ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
  ctx.fillRect(142, 132, 228, 120);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 6;
  ctx.strokeRect(142, 132, 228, 120);

  ctx.fillStyle = '#1e293b';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 46px "Noto Sans JP", sans-serif';
  ctx.fillText('空箱', c.width / 2, 174);
  ctx.font = '700 22px "Roboto Mono", sans-serif';
  ctx.fillText('RECYCLE', c.width / 2, 222);

  return toTexture(c);
}

/* =========================================================
 * 10. 出入口・自動ドア・風除室・外構・搬入シャッター用テクスチャ
 * ========================================================= */
export function makeEntranceSignTexture(mainText = '出入口', subText = 'ENTRANCE / いらっしゃいませ') {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 144;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#1d5e3a';
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = '#d4b44a';
  ctx.fillRect(0, 0, c.width, 10);
  ctx.fillRect(0, c.height - 10, c.width, 10);

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 54px "Noto Sans JP", sans-serif';
  ctx.fillText(mainText, c.width / 2, 58);

  ctx.fillStyle = '#dcfce7';
  ctx.font = '600 22px "Roboto Mono", "Noto Sans JP", sans-serif';
  ctx.fillText(subText, c.width / 2, 108);

  return toTexture(c);
}

// 自動ドアの衝突防止ライン＋ステッカー（透過背景）
export function makeAutoDoorStickerTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');

  ctx.clearRect(0, 0, c.width, c.height);

  ctx.fillStyle = 'rgba(36, 115, 71, 0.9)';
  ctx.fillRect(0, 44, c.width, 40);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.fillRect(0, 36, c.width, 6);
  ctx.fillRect(0, 86, c.width, 6);

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 24px "Noto Sans JP", sans-serif';
  ctx.fillText('自動ドア  AUTOMATIC', c.width / 2, 64);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// 営業時間・店舗ご案内ボード（風除室・出入口横）
export function makeStoreHoursBoardTexture() {
  const c = document.createElement('canvas');
  c.width = 384;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#faf9f5';
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = '#1d5e3a';
  ctx.fillRect(0, 0, c.width, 112);

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 34px "Noto Sans JP", sans-serif';
  ctx.fillText('マルミヤ食品館', c.width / 2, 46);
  ctx.font = '600 18px "Roboto Mono", sans-serif';
  ctx.fillStyle = '#bbf7d0';
  ctx.fillText('FRESH SUPERMARKET', c.width / 2, 86);

  ctx.fillStyle = '#1f2933';
  ctx.font = '700 22px "Noto Sans JP", sans-serif';
  ctx.fillText('営業時間のご案内', c.width / 2, 158);

  ctx.fillStyle = '#1d5e3a';
  ctx.font = '700 44px "Roboto Mono", sans-serif';
  ctx.fillText('9:00 - 22:00', c.width / 2, 222);

  ctx.fillStyle = '#475569';
  ctx.font = '600 20px "Noto Sans JP", sans-serif';
  ctx.fillText('年中無休・駐車場 48台完備', c.width / 2, 276);

  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(36, 314, c.width - 72, 3);

  const notes = [
    '・毎週火曜日は特売市',
    '・マイバッグご持参にご協力を',
    '・店内でのカート走行にご注意',
  ];
  ctx.textAlign = 'left';
  ctx.fillStyle = '#334155';
  ctx.font = '500 18px "Noto Sans JP", sans-serif';
  notes.forEach((line, idx) => {
    ctx.fillText(line, 44, 358 + idx * 42);
  });

  ctx.strokeStyle = '#1d5e3a';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, c.width - 10, c.height - 10);

  return toTexture(c);
}

// 玄関大型泥落としマット（深緑リブ）
export function makeDoormatTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#1f2428';
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = '#254a36';
  ctx.fillRect(18, 18, c.width - 36, c.height - 36);

  for (let y = 24; y < c.height - 22; y += 8) {
    ctx.fillStyle = y % 16 === 0 ? 'rgba(0,0,0,0.22)' : 'rgba(255,255,255,0.06)';
    ctx.fillRect(22, y, c.width - 44, 4);
  }

  return toTexture(c);
}

// 店外駐車場アスファルト
export function makeParkingAsphaltTexture() {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#4e545c';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(25,28,32,0.22)' : 'rgba(215,220,226,0.12)';
    ctx.fillRect(x, y, 2, 2);
  }

  return toTexture(c, 12, 6);
}

// バックヤード搬入用シャッター
export function makeShutterTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#9aa3ad';
  ctx.fillRect(0, 0, c.width, c.height);

  for (let y = 0; y < c.height; y += 16) {
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(0, y, c.width, 4);
    ctx.fillStyle = 'rgba(30,36,42,0.26)';
    ctx.fillRect(0, y + 12, c.width, 4);
  }

  ctx.fillStyle = '#eab308';
  ctx.fillRect(0, c.height - 44, c.width, 32);
  ctx.fillStyle = '#1e2226';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 22px "Noto Sans JP", sans-serif';
  ctx.fillText('搬入口シャッター  開閉注意', c.width / 2, c.height - 28);

  return toTexture(c);
}

/* =========================================================
 * 11. 独立部門ゾーン専用 床タイル・ゲート看板・作業室窓テクスチャ
 * ========================================================= */

// 青果部門：温かみのある木目調フローリングタイル
export function makeProduceFloorTexture(repeatX = 5, repeatY = 7) {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#c89e6c';
  ctx.fillRect(0, 0, size, size);

  const planks = 6;
  const ph = size / planks;
  for (let row = 0; row < planks; row++) {
    const shade = ((row * 11) % 5) - 2;
    ctx.fillStyle = `rgb(${202 + shade * 6}, ${160 + shade * 5}, ${112 + shade * 4})`;
    ctx.fillRect(0, row * ph, size, ph - 2);

    // 木目スジ
    for (let g = 0; g < 18; g++) {
      ctx.fillStyle = g % 2 === 0 ? 'rgba(110, 70, 32, 0.1)' : 'rgba(255, 240, 215, 0.08)';
      ctx.fillRect(0, row * ph + Math.random() * ph, size, 1.8);
    }

    // 板の縦継ぎ目（千鳥配置）
    const jointX = ((row * 173 + 90) % size);
    ctx.fillStyle = 'rgba(72, 46, 20, 0.35)';
    ctx.fillRect(jointX, row * ph, 2, ph);
    ctx.fillRect(0, (row + 1) * ph - 2, size, 2);
  }

  return toTexture(c, repeatX, repeatY);
}

// お惣菜・ベーカリー部門：暖色テラコッタ調タイル
export function makeDeliFloorTexture(repeatX = 6, repeatY = 4.5) {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#c98e68';
  ctx.fillRect(0, 0, size, size);

  const cells = 4;
  const step = size / cells;
  for (let r = 0; r < cells; r++) {
    for (let col = 0; col < cells; col++) {
      const d = ((r * 5 + col * 9) % 5) - 2;
      ctx.fillStyle = `rgb(${204 + d * 5}, ${148 + d * 4}, ${110 + d * 3})`;
      ctx.fillRect(col * step + 2, r * step + 2, step - 4, step - 4);
    }
  }
  for (let i = 0; i < 2000; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(95,48,22,0.08)' : 'rgba(255,235,215,0.09)';
    ctx.fillRect(Math.random() * size, Math.random() * size, 2.5, 2.5);
  }
  ctx.strokeStyle = 'rgba(125, 82, 54, 0.55)';
  ctx.lineWidth = 3;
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

  return toTexture(c, repeatX, repeatY);
}

// 鮮魚・精肉部門：清潔感あるブルーグレー衛生タイル
export function makeFreshFloorTexture(repeatX = 6, repeatY = 4.5) {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#d3dfe7';
  ctx.fillRect(0, 0, size, size);

  const cells = 4;
  const step = size / cells;
  for (let r = 0; r < cells; r++) {
    for (let col = 0; col < cells; col++) {
      const d = ((r * 3 + col * 7) % 3) - 1;
      ctx.fillStyle = `rgb(${212 + d * 4}, ${224 + d * 4}, ${233 + d * 4})`;
      ctx.fillRect(col * step + 2, r * step + 2, step - 4, step - 4);
    }
  }
  for (let i = 0; i < 1800; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(85,112,135,0.09)' : 'rgba(255,255,255,0.18)';
    ctx.fillRect(Math.random() * size, Math.random() * size, 2, 2);
  }
  ctx.strokeStyle = 'rgba(128, 150, 168, 0.55)';
  ctx.lineWidth = 2.5;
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

  return toTexture(c, repeatX, repeatY);
}

// 日配・冷凍部門：クールなライトグレー・アイス目地タイル
export function makeDairyFloorTexture(repeatX = 5, repeatY = 7) {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#dfe6ec';
  ctx.fillRect(0, 0, size, size);

  const cells = 4;
  const step = size / cells;
  for (let r = 0; r < cells; r++) {
    for (let col = 0; col < cells; col++) {
      const d = ((r * 7 + col * 5) % 3) - 1;
      ctx.fillStyle = `rgb(${224 + d * 3}, ${231 + d * 3}, ${238 + d * 3})`;
      ctx.fillRect(col * step + 1.5, r * step + 1.5, step - 3, step - 3);
    }
  }
  ctx.strokeStyle = 'rgba(130, 160, 185, 0.5)';
  ctx.lineWidth = 2;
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

  return toTexture(c, repeatX, repeatY);
}

// 会計・レジゾーン：落ち着いたライトベージュ系タイル
export function makeCheckoutFloorTexture(repeatX = 12, repeatY = 4) {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#e5ded0';
  ctx.fillRect(0, 0, size, size);

  const cells = 4;
  const step = size / cells;
  for (let r = 0; r < cells; r++) {
    for (let col = 0; col < cells; col++) {
      const d = ((r * 5 + col * 11) % 3) - 1;
      ctx.fillStyle = `rgb(${228 + d * 3}, ${221 + d * 3}, ${207 + d * 3})`;
      ctx.fillRect(col * step + 1.5, r * step + 1.5, step - 3, step - 3);
    }
  }
  ctx.strokeStyle = 'rgba(160, 150, 134, 0.45)';
  ctx.lineWidth = 2;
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

  return toTexture(c, repeatX, repeatY);
}

// 独立部門の大型ゲート看板（アーチ・吊り看板用）
export function makeZoneGateSignTexture(jpTitle, enSub, bgHex, accentHex) {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 176;
  const ctx = c.getContext('2d');

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, c.width, c.height);

  // 上下アクセント帯
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, c.width, 12);
  ctx.fillRect(0, c.height - 16, c.width, 16);

  // 左右デコライン
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(20, 26, 8, c.height - 56);
  ctx.fillRect(c.width - 28, 26, 8, c.height - 56);

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 54px "Noto Sans JP", sans-serif';
  ctx.fillText(jpTitle, c.width / 2, 72);

  ctx.fillStyle = 'rgba(255,255,255,0.86)';
  ctx.font = '600 22px "Roboto Mono", "Noto Sans JP", sans-serif';
  ctx.fillText(enSub, c.width / 2, 128);

  return toTexture(c);
}

// 奥の作業室覗き窓（鮮魚・精肉加工室 / お惣菜キッチン風）
export function makeKitchenWindowTexture(title, tintHex = '#e6f2fa') {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 256;
  const ctx = c.getContext('2d');

  // 奥のタイル壁（白系クリーンルーム）
  ctx.fillStyle = tintHex;
  ctx.fillRect(0, 0, c.width, c.height);

  // 奥の白タイルグリッド
  ctx.strokeStyle = 'rgba(100, 120, 140, 0.25)';
  ctx.lineWidth = 2;
  for (let x = 0; x < c.width; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, c.height);
    ctx.stroke();
  }
  for (let y = 0; y < c.height; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(c.width, y);
    ctx.stroke();
  }

  // 奥のステンレス作業台シルエット
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(24, 176, c.width - 48, 22);
  ctx.fillStyle = '#64748b';
  ctx.fillRect(36, 198, c.width - 72, 58);

  // 上部吊り棚・レンジフードシルエット
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(60, 0, c.width - 120, 46);
  ctx.fillStyle = '#475569';
  ctx.fillRect(60, 44, c.width - 120, 6);

  // ガラス面の斜めハイライト反射
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.moveTo(80, 0);
  ctx.lineTo(180, 0);
  ctx.lineTo(110, c.height);
  ctx.lineTo(10, c.height);
  ctx.closePath();
  ctx.fill();

  // 中央下部の半透明すりガラス帯＋ラベル
  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.fillRect(0, 118, c.width, 40);
  ctx.fillStyle = '#1e293b';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 22px "Noto Sans JP", sans-serif';
  ctx.fillText(title, c.width / 2, 138);

  // サッシ外枠
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, c.width - 10, c.height - 10);

  return toTexture(c);
}

// バックヤード用 プレハブ冷蔵・冷凍庫の断熱ステンレスドア（デジタル温度表示付き）
export function makeColdRoomDoorTexture(title, tempText, accentHex = '#0284c7') {
  const c = document.createElement('canvas');
  c.width = 384;
  c.height = 640;
  const ctx = c.getContext('2d');

  // ステンレス断熱パネル
  ctx.fillStyle = '#cfd7df';
  ctx.fillRect(0, 0, c.width, c.height);

  // 外周の黒ゴムパッキン枠
  ctx.strokeStyle = '#2b3440';
  ctx.lineWidth = 18;
  ctx.strokeRect(9, 9, c.width - 18, c.height - 18);

  // 上部カテゴリ帯
  ctx.fillStyle = accentHex;
  ctx.fillRect(28, 36, c.width - 56, 74);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 30px "Noto Sans JP", sans-serif';
  ctx.fillText(title, c.width / 2, 74);

  // デジタル温度計ディスプレイ
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(96, 140, 192, 76);
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 6;
  ctx.strokeRect(96, 140, 192, 76);
  ctx.fillStyle = '#38bdf8';
  ctx.font = '700 42px "Roboto Mono", monospace';
  ctx.fillText(tempText, c.width / 2, 180);

  // 小さな覗き窓（二重ガラス）
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(112, 246, 160, 132);
  ctx.fillStyle = '#334155';
  ctx.fillRect(122, 256, 140, 112);
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.moveTo(132, 256);
  ctx.lineTo(180, 256);
  ctx.lineTo(146, 368);
  ctx.lineTo(122, 368);
  ctx.closePath();
  ctx.fill();

  // 業務用大型レバーハンドル
  ctx.fillStyle = '#475569';
  ctx.fillRect(300, 310, 34, 120);
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(306, 326, 22, 88);

  // 下部アルミキックプレート
  ctx.fillStyle = '#9aa4af';
  ctx.fillRect(24, 486, c.width - 48, 126);
  ctx.fillStyle = '#1e293b';
  ctx.font = '700 20px "Noto Sans JP", sans-serif';
  ctx.fillText('開閉注意・扉を確実に閉めること', c.width / 2, 548);

  return toTexture(c);
}
