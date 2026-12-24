import * as THREE from 'three';

/* =========================================================
 * 商品マスタ定義（日本のスーパー実在風・オリジナルブランド）
 * ========================================================= */
export const ITEMS_PER_BOX = 12;

export const DEPARTMENTS = {
  grocery: {
    id: 'grocery',
    name: 'グロッサリー',
    shortName: '食品・飲料',
    backyardName: 'グロッサリー倉庫',
    color: '#247347',
    boxBase: '#ba8f60',
    boxDark: '#6b4722',
  },
  produce: {
    id: 'produce',
    name: '青果',
    shortName: '青果',
    backyardName: '青果バックヤード',
    color: '#16a34a',
    boxBase: '#3c7a4e',
    boxDark: '#1c4529',
  },
  fresh: {
    id: 'fresh',
    name: '鮮魚・精肉',
    shortName: '鮮魚・精肉',
    backyardName: '鮮魚・精肉加工室',
    color: '#0284c7',
    boxBase: '#cfdbe4',
    boxDark: '#475569',
  },
  deli: {
    id: 'deli',
    name: '惣菜・パン',
    shortName: '惣菜・パン',
    backyardName: 'お惣菜・パン厨房',
    color: '#d97706',
    boxBase: '#9e683b',
    boxDark: '#523015',
  },
  dairy: {
    id: 'dairy',
    name: '日配・冷凍',
    shortName: '日配・冷凍',
    backyardName: '日配・冷凍保管庫',
    color: '#0369a1',
    boxBase: '#4b7ba8',
    boxDark: '#1e3a5f',
  },
};

export const DEPARTMENT_ORDER = ['grocery', 'produce', 'fresh', 'deli', 'dairy'];

export const PRODUCTS = {
  // ---- 1. グロッサリー部門（10商品：全4列両面ゴンドラ対応） ----
  greentea: {
    id: 'greentea',
    dept: 'grocery',
    shape: 'pet',
    boxQty: 12,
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
    dept: 'grocery',
    shape: 'bag',
    boxQty: 12,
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
    dept: 'grocery',
    shape: 'cup',
    boxQty: 12,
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
  curry: {
    id: 'curry',
    dept: 'grocery',
    shape: 'flatbox',
    boxQty: 12,
    name: 'カレールウ',
    fullName: '熟成スパイス カレールウ',
    shortName: 'カレールウ',
    sub: '中辛 180g',
    priceEx: '218',
    priceIn: '235',
    price: '¥218',
    jan: '4901234 504013',
    color: '#b45309',
    lightColor: '#fef3c7',
    darkColor: '#78350f',
    accentColor: '#f59e0b',
    textColor: '#ffffff',
    popTag: '今晩の主役',
  },
  water: {
    id: 'water',
    dept: 'grocery',
    shape: 'pet_large',
    boxQty: 12,
    name: '天然水',
    fullName: 'アルプス天然水',
    shortName: '天然水 2L',
    sub: '2L PET',
    priceEx: '88',
    priceIn: '95',
    price: '¥88',
    jan: '4901234 505027',
    color: '#0284c7',
    lightColor: '#e0f2fe',
    darkColor: '#0369a1',
    accentColor: '#38bdf8',
    textColor: '#ffffff',
    popTag: 'ケース特価',
  },
  cereal: {
    id: 'cereal',
    dept: 'grocery',
    shape: 'tallbox',
    boxQty: 12,
    name: 'グラノーラ',
    fullName: 'フルーツグラノーラ',
    shortName: 'グラノーラ',
    sub: '朝食 500g',
    priceEx: '498',
    priceIn: '537',
    price: '¥498',
    jan: '4901234 506031',
    color: '#d97706',
    lightColor: '#fef3c7',
    darkColor: '#92400e',
    accentColor: '#ef4444',
    textColor: '#ffffff',
    popTag: '朝食おすすめ',
  },
  choco: {
    id: 'choco',
    dept: 'grocery',
    shape: 'flatbox',
    boxQty: 12,
    name: 'チョコレート',
    fullName: '濃厚ミルクチョコレート',
    shortName: 'チョコ菓子',
    sub: '板チョコ 65g',
    priceEx: '138',
    priceIn: '149',
    price: '¥138',
    jan: '4901234 507045',
    color: '#9f1239',
    lightColor: '#ffe4e6',
    darkColor: '#6b1029',
    accentColor: '#facc15',
    textColor: '#ffffff',
    popTag: 'おやつ定番',
  },
  pasta: {
    id: 'pasta',
    dept: 'grocery',
    shape: 'tallbox',
    boxQty: 12,
    name: 'パスタ',
    fullName: 'イタリア産 スパゲティ',
    shortName: 'パスタ 500g',
    sub: '1.6mm 500g',
    priceEx: '198',
    priceIn: '213',
    price: '¥198',
    jan: '4901234 508059',
    color: '#b91c1c',
    lightColor: '#fee2e2',
    darkColor: '#7f1d1d',
    accentColor: '#facc15',
    textColor: '#ffffff',
    popTag: 'まとめ買い',
  },
  beer: {
    id: 'beer',
    dept: 'grocery',
    shape: 'can',
    boxQty: 12,
    name: '缶ビール',
    fullName: '一番仕込 缶ビール',
    shortName: '缶ビール',
    sub: '350ml 缶',
    priceEx: '198',
    priceIn: '217',
    price: '¥198',
    jan: '4901234 509063',
    color: '#1d4ed8',
    lightColor: '#dbeafe',
    darkColor: '#1e3a8a',
    accentColor: '#eab308',
    textColor: '#ffffff',
    popTag: '晩酌定番',
  },
  tissue: {
    id: 'tissue',
    dept: 'grocery',
    shape: 'tissue',
    boxQty: 12,
    name: 'ティッシュ',
    fullName: 'やわらか BOXティッシュ',
    shortName: 'ティッシュ',
    sub: '160組 5箱',
    priceEx: '298',
    priceIn: '327',
    price: '¥298',
    jan: '4901234 510076',
    color: '#0f766e',
    lightColor: '#ccfbf1',
    darkColor: '#115e59',
    accentColor: '#38bdf8',
    textColor: '#ffffff',
    popTag: '生活応援',
  },

  // ---- 2. 青果部門（4商品：壁面野菜ケース＋木製ワゴン3台） ----
  veg: {
    id: 'veg',
    dept: 'produce',
    shape: 'vegbag',
    boxQty: 12,
    name: '葉物野菜',
    fullName: '朝採れ ほうれん草パック',
    shortName: '新鮮葉物',
    sub: '国産 1袋',
    priceEx: '158',
    priceIn: '170',
    price: '¥158',
    jan: '4901234 601019',
    color: '#15803d',
    lightColor: '#dcfce7',
    darkColor: '#14532d',
    accentColor: '#86efac',
    textColor: '#ffffff',
    popTag: '朝採れ直送',
  },
  cabbage: {
    id: 'cabbage',
    dept: 'produce',
    shape: 'sphere_veg',
    boxQty: 10,
    name: 'キャベツ',
    fullName: '高原産 春キャベツ',
    shortName: 'キャベツ',
    sub: '1玉 Lサイズ',
    priceEx: '158',
    priceIn: '170',
    price: '¥158',
    jan: '4901234 602023',
    color: '#22c55e',
    lightColor: '#dcfce7',
    darkColor: '#166534',
    accentColor: '#bbf7d0',
    textColor: '#ffffff',
    popTag: '旬の野菜',
  },
  apple: {
    id: 'apple',
    dept: 'produce',
    shape: 'fruit_red',
    boxQty: 12,
    name: 'りんご',
    fullName: '青森産 完熟サンふじ',
    shortName: 'りんご',
    sub: '蜜入り 1玉',
    priceEx: '198',
    priceIn: '213',
    price: '¥198',
    jan: '4901234 603037',
    color: '#dc2626',
    lightColor: '#fee2e2',
    darkColor: '#991b1b',
    accentColor: '#fde047',
    textColor: '#ffffff',
    popTag: '完熟特売',
  },
  orange: {
    id: 'orange',
    dept: 'produce',
    shape: 'fruit_orange',
    boxQty: 10,
    name: 'みかん',
    fullName: '和歌山 有田みかん',
    shortName: '有田みかん',
    sub: '1ネット',
    priceEx: '298',
    priceIn: '321',
    price: '¥298',
    jan: '4901234 604041',
    color: '#ea580c',
    lightColor: '#ffedd5',
    darkColor: '#9a3412',
    accentColor: '#facc15',
    textColor: '#ffffff',
    popTag: '甘熟特価',
  },

  // ---- 3. 鮮魚・精肉部門（3商品：奥壁冷蔵左/右＋中央アイランド） ----
  fish: {
    id: 'fish',
    dept: 'fresh',
    shape: 'tray_fish',
    boxQty: 10,
    name: 'お刺身',
    fullName: '本日のお刺身盛合せ',
    shortName: '刺身パック',
    sub: '3点盛 1パック',
    priceEx: '498',
    priceIn: '537',
    price: '¥498',
    jan: '4901234 701016',
    color: '#0284c7',
    lightColor: '#e0f2fe',
    darkColor: '#075985',
    accentColor: '#fb923c',
    textColor: '#ffffff',
    popTag: '市場直送',
  },
  pork: {
    id: 'pork',
    dept: 'fresh',
    shape: 'tray_meat',
    boxQty: 10,
    name: '豚肉',
    fullName: '国産 豚ロース薄切り',
    shortName: '国産豚肉',
    sub: '250g パック',
    priceEx: '328',
    priceIn: '354',
    price: '¥328',
    jan: '4901234 702020',
    color: '#e11d48',
    lightColor: '#ffe4e6',
    darkColor: '#9f1239',
    accentColor: '#fda4af',
    textColor: '#ffffff',
    popTag: '国産特売',
  },
  beef: {
    id: 'beef',
    dept: 'fresh',
    shape: 'tray_beef',
    boxQty: 12,
    name: '国産牛肉',
    fullName: '特選 黒毛和牛ロース',
    shortName: '国産牛肉',
    sub: '200g パック',
    priceEx: '598',
    priceIn: '645',
    price: '¥598',
    jan: '4901234 703034',
    color: '#b91c1c',
    lightColor: '#fee2e2',
    darkColor: '#7f1d1d',
    accentColor: '#facc15',
    textColor: '#ffffff',
    popTag: '本日特売',
  },

  // ---- 4. お惣菜・ベーカリー部門（3商品：対面台＋弁当平台＋パン台） ----
  fried: {
    id: 'fried',
    dept: 'deli',
    shape: 'deli_pack',
    boxQty: 10,
    name: '唐揚げ',
    fullName: '特製 若鶏醤油唐揚げ',
    shortName: '唐揚げ惣菜',
    sub: '1パック 6個入',
    priceEx: '298',
    priceIn: '321',
    price: '¥298',
    jan: '4901234 801013',
    color: '#d97706',
    lightColor: '#fef3c7',
    darkColor: '#92400e',
    accentColor: '#ef4444',
    textColor: '#ffffff',
    popTag: '揚げたて',
  },
  bento: {
    id: 'bento',
    dept: 'deli',
    shape: 'bento',
    boxQty: 10,
    name: 'お弁当',
    fullName: '店内手作り 幕の内弁当',
    shortName: '手作り弁当',
    sub: '1食',
    priceEx: '498',
    priceIn: '537',
    price: '¥498',
    jan: '4901234 802027',
    color: '#c2410c',
    lightColor: '#ffedd5',
    darkColor: '#7c2d12',
    accentColor: '#facc15',
    textColor: '#ffffff',
    popTag: '出来立て',
  },
  bread: {
    id: 'bread',
    dept: 'deli',
    shape: 'bread',
    boxQty: 12,
    name: '焼きたてパン',
    fullName: '窯出し バターロール',
    shortName: '焼きたてパン',
    sub: '4個入 袋',
    priceEx: '228',
    priceIn: '246',
    price: '¥228',
    jan: '4901234 803031',
    color: '#b45309',
    lightColor: '#fef3c7',
    darkColor: '#78350f',
    accentColor: '#fde68a',
    textColor: '#ffffff',
    popTag: '焼きたて',
  },

  // ---- 5. 日配・乳製品・冷凍食品部門（4商品：多段冷蔵2区画＋冷凍2台） ----
  milk: {
    id: 'milk',
    dept: 'dairy',
    shape: 'carton',
    boxQty: 16,
    name: '牛乳',
    fullName: '北海道 特選牛乳',
    shortName: '特選牛乳',
    sub: '1000ml 紙パック',
    priceEx: '198',
    priceIn: '213',
    price: '¥198',
    jan: '4901234 901010',
    color: '#2563eb',
    lightColor: '#dbeafe',
    darkColor: '#1d4ed8',
    accentColor: '#ffffff',
    textColor: '#ffffff',
    popTag: '毎日お得',
  },
  yogurt: {
    id: 'yogurt',
    dept: 'dairy',
    shape: 'tub',
    boxQty: 16,
    name: 'ヨーグルト',
    fullName: '生乳100% ヨーグルト',
    shortName: 'ヨーグルト',
    sub: 'プレーン 400g',
    priceEx: '158',
    priceIn: '170',
    price: '¥158',
    jan: '4901234 902024',
    color: '#0ea5e9',
    lightColor: '#e0f2fe',
    darkColor: '#0369a1',
    accentColor: '#facc15',
    textColor: '#ffffff',
    popTag: '健康習慣',
  },
  gyoza: {
    id: 'gyoza',
    dept: 'dairy',
    shape: 'freezer_bag',
    boxQty: 10,
    name: '冷凍ギョーザ',
    fullName: 'パリッと羽根つき 焼餃子',
    shortName: '冷凍ギョーザ',
    sub: '12個入 冷凍',
    priceEx: '198',
    priceIn: '213',
    price: '¥198',
    jan: '4901234 903038',
    color: '#dc2626',
    lightColor: '#fee2e2',
    darkColor: '#991b1b',
    accentColor: '#facc15',
    textColor: '#ffffff',
    popTag: '冷凍定番',
  },
  icecream: {
    id: 'icecream',
    dept: 'dairy',
    shape: 'ice_cup',
    boxQty: 12,
    name: 'アイス',
    fullName: '濃厚バニラ カップアイス',
    shortName: 'バニラアイス',
    sub: '120ml 冷凍',
    priceEx: '108',
    priceIn: '116',
    price: '¥108',
    jan: '4901234 904042',
    color: '#0284c7',
    lightColor: '#e0f2fe',
    darkColor: '#0c4a6e',
    accentColor: '#f472b6',
    textColor: '#ffffff',
    popTag: 'ひんやり特価',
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
    ['本日業務', '全5部門 24品目の全棚品出し', '#b91c1c'],
    ['台車ルール', '最大6箱・連絡廊下で全部門移動可', '#1e293b'],
    ['空箱処理', '中央・西・東の回収カゴへ投入', '#1e293b'],
    ['5S目標', '整理・整頓・清掃・清潔・躾', '#0f766e'],
    ['早番担当', '佐藤・田中・高橋（全部門巡回）', '#334155'],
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
  } else if (product.id === 'noodle') {
    // カップ麺パッケージ
    ctx.fillStyle = '#faf7f0';
    ctx.fillRect(0, 0, c.width, c.height);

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
  } else {
    // 汎用高品質パッケージラベル（全24商品対応）
    ctx.fillStyle = product.lightColor || '#f8fafc';
    ctx.fillRect(0, 0, c.width, c.height);

    // 上部ブランドカラー帯
    ctx.fillStyle = product.color;
    ctx.fillRect(0, 0, c.width, 66);
    ctx.fillStyle = product.accentColor || '#facc15';
    ctx.fillRect(0, 66, c.width, 10);
    ctx.fillRect(0, c.height - 26, c.width, 26);

    // 上部帯のPOPタグ
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 26px "Noto Sans JP", sans-serif';
    ctx.fillText(product.popTag || 'おすすめ', c.width / 2, 34);

    // 中央商品名
    ctx.fillStyle = '#1e293b';
    ctx.font = '700 46px "Noto Sans JP", sans-serif';
    ctx.fillText(product.shortName, c.width / 2, 134);

    // サブ表記＆価格
    ctx.fillStyle = product.darkColor || '#334155';
    ctx.font = '700 24px "Noto Sans JP", "Roboto Mono", sans-serif';
    ctx.fillText(`${product.sub}  ${product.price}`, c.width / 2, 192);
  }

  return toTexture(c);
}

export function makeBoxSideTexture(product, isTop = false) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext('2d');

  const dept = DEPARTMENTS[product.dept] || DEPARTMENTS.grocery;
  const baseHex = dept.boxBase || '#ba8f60';
  const darkHex = dept.boxDark || '#5c3c1b';
  const qty = product.boxQty || ITEMS_PER_BOX;

  // 部門ごとの箱地色（クラフト段ボール／青果コンテナ／発泡保冷／番重／冷蔵クレート）
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, c.width, c.height);

  // 質感スジ
  for (let i = 0; i < 450; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)';
    ctx.fillRect(Math.random() * c.width, Math.random() * c.height, 10, 2);
  }

  if (isTop) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
    ctx.fillRect(0, c.height / 2 - 2, c.width, 4);
    ctx.fillStyle = 'rgba(245, 240, 225, 0.62)';
    ctx.fillRect(0, c.height / 2 - 24, c.width, 48);

    // 送り状／商品カテゴリラベル
    ctx.fillStyle = '#faf8f2';
    ctx.fillRect(22, 22, 246, 114);
    ctx.fillStyle = product.color;
    ctx.fillRect(22, 22, 246, 36);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 20px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(product.shortName, 145, 41);

    ctx.fillStyle = '#1f2933';
    ctx.font = '700 17px "Noto Sans JP", sans-serif';
    ctx.fillText(`${dept.shortName}  入数 ${qty}`, 145, 82);
    for (let x = 44; x < 244; x += 5) {
      ctx.fillRect(x, 104, (x % 3) + 1, 20);
    }
  } else {
    // 商品カラー帯
    ctx.fillStyle = product.color;
    ctx.fillRect(0, 114, c.width, 138);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 50px "Noto Sans JP", sans-serif';
    ctx.fillText(product.shortName, c.width / 2, 164);

    ctx.font = '700 24px "Roboto Mono", "Noto Sans JP", sans-serif';
    ctx.fillText(`${product.sub}  入数 ${qty}`, c.width / 2, 218);

    // 部門タグ（左上）
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.fillRect(22, 22, 168, 56);
    ctx.strokeStyle = darkHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(22, 22, 168, 56);
    ctx.fillStyle = '#1e293b';
    ctx.font = '700 20px "Noto Sans JP", sans-serif';
    ctx.fillText(dept.shortName, 106, 51);

    // JANコード枠
    ctx.fillStyle = product.dept === 'fresh' ? '#1e293b' : 'rgba(255, 255, 255, 0.9)';
    ctx.font = '700 18px "Roboto Mono", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`JAN ${product.jan}`, c.width - 24, 342);
    for (let x = 24; x < 180; x += 4) {
      ctx.fillRect(x, 316, (x % 2) + 1.2, 34);
    }
  }

  ctx.strokeStyle = 'rgba(0, 0, 0, 0.22)';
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
