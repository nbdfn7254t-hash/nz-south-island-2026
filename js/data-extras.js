// South Island Interactive Map Data, Area Side Notes, Trip-Wide Missions & Gourmet Stamp Card, and NZ Survival Guide
// Privacy-safe: zero personal info, zero booking refs, zero street addresses of private stays.
// Dietary rules strictly enforced: NO lamb, NO Asian food.

export const gm = (query) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const gmNav = (destination) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}&travelmode=driving`;

export const gmRoute = (stops) => {
  if (!stops || stops.length < 2) return gmNav(stops?.[0] || 'South Island New Zealand');
  const origin = encodeURIComponent(stops[0]);
  const destination = encodeURIComponent(stops[stops.length - 1]);
  const waypoints = stops.slice(1, -1).map(encodeURIComponent).join('|');
  const wpParam = waypoints ? `&waypoints=${waypoints}` : '';
  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}${wpParam}&travelmode=driving`;
};

export const ROUTE_HUBS = [
  {
    id: 'chc',
    order: 1,
    name: 'クライストチャーチ',
    en: 'Christchurch',
    dates: '12/24 – 12/26',
    days: [1, 2, 3],
    x: 68,
    y: 48,
    color: '#0B6E75',
    driveToNext: '→ ダニーデンへ 約360km / 4.5〜5時間',
    tagline: '南極への玄関口＆ガーデンシティで過ごす夏のクリスマス',
    highlights: ['国際南極センター', 'エイボン川パンティング', 'トラム＆ゴンドラ', 'キャンドルライト・キャロル'],
    mapUrl: gm('Christchurch Central New Zealand')
  },
  {
    id: 'dud',
    order: 2,
    name: 'ダニーデン',
    en: 'Dunedin',
    dates: '12/27 – 12/28 AM',
    days: [4, 5],
    x: 52,
    y: 79,
    color: '#2A627C',
    driveToNext: '→ テアナウへ 約290km / 3.5〜4時間',
    tagline: 'モエラキの奇岩＆南半球のエディンバラ歴史建築',
    highlights: ['モエラキ・ボルダーズ（干潮狙い）', 'ダニーデン駅', 'ボールドウィン・ストリート', 'トンネル・ビーチ'],
    mapUrl: gm('Dunedin New Zealand')
  },
  {
    id: 'teanau',
    order: 3,
    name: 'テアナウ＆ミルフォード',
    en: 'Te Anau & Milford Sound',
    dates: '12/28 – 12/30 AM',
    days: [5, 6, 7],
    x: 19,
    y: 74,
    color: '#185A43',
    driveToNext: '→ アロータウンへ 約185km / 2.5時間',
    tagline: '世界遺産フィヨルドランド＆青い光の土ボタルと苔の森',
    highlights: ['ミルフォード・サウンド', 'テアナウ土ボタル洞窟', 'レインボーリーチ苔の森', 'ウッドストーン牧場'],
    mapUrl: gm('Te Anau New Zealand')
  },
  {
    id: 'arrowtown',
    order: 4,
    name: 'アロータウン / QT / ワナカ',
    en: 'Arrowtown, Queenstown & Wanaka',
    dates: '12/30 – 1/2',
    days: [7, 8, 9, 10],
    x: 31,
    y: 63,
    color: '#B56E2A',
    driveToNext: '→ アオラキ＆フェアリーへ 約315km / 4時間15分',
    tagline: '金鉱の可愛い村を拠点に、サイクリング・買物・滝登り＆年越し！',
    highlights: ['ギブストン渓谷サイクリング', '元旦クイーンズタウン', 'ワナカ・ラベンダー畑', 'Wildwire 滝登り'],
    mapUrl: gm('Arrowtown New Zealand')
  },
  {
    id: 'mackenzie',
    order: 5,
    name: 'アオラキ＆テカポ',
    en: 'Aoraki, Tekapo & Fairlie',
    dates: '1/3 – 1/4',
    days: [11, 12],
    x: 50,
    y: 52,
    color: '#0D7D8C',
    driveToNext: '→ アカロアへ 約255km / 3.5時間',
    tagline: 'ターコイズ湖、最高峰アオラキのトレッキング＆ほぼ新月の満天の天の川！',
    highlights: ['旬チェリーの果樹園', 'アオラキ絶景ハイキング', 'フェアリー名物パイ', 'ほぼ新月の天の川鑑賞'],
    mapUrl: gm('Aoraki Mount Cook Village New Zealand')
  },
  {
    id: 'akaroa',
    order: 6,
    name: 'アカロア',
    en: 'Akaroa',
    dates: '1/5 – 1/7',
    days: [13, 14, 15],
    x: 74,
    y: 51,
    color: '#C85A32',
    driveToNext: '→ クライストチャーチ空港へ 約85km / 1.5時間',
    tagline: 'フランス薫る海辺の街でアルパカ・イルカ・チーズ＆最後のお土産探し',
    highlights: ['シャマラ・アルパカ牧場', 'Barrys Bay チーズ工場', 'ヘクターズイルカ・クルーズ', 'フィッシャーマンズ・ベイ庭園'],
    mapUrl: gm('Akaroa New Zealand')
  }
];

export const AREA_SIDENOTES = {
  chc: {
    areaName: 'クライストチャーチ',
    weather: '最高 21〜23℃ / 最低 11〜13℃',
    weatherNote: '夏の日差しは強烈ですが、朝晩や海風（Sumner Beach）はひんやり。12/25は祝日でお店が多く閉まるので要注意！',
    clothing: [
      '半袖＋UVカット長袖シャツ or 薄手カーディガン',
      '12/24夜のキャロル・12/25夜のライト鑑賞用に薄手ダウンかフリース',
      '南極センターの氷点下体験（防寒ジャケットは貸出あり、スニーカー推奨）',
      'サングラス・帽子・SPF50+日焼け止め（NZ紫外線は日本の約5〜7倍！）'
    ],
    supermarkets: [
      {
        name: 'FreshChoice City Market（中心部・最寄り）',
        hours: '7:00–22:00（※12/25クリスマス当日は休業！）',
        note: '12/24午後に必ず25日分のフルーツ・軽食・飲料を調達！',
        mapUrl: gm('FreshChoice City Market 71 Lichfield Street Christchurch')
      },
      {
        name: 'Woolworths Moorhouse',
        hours: '7:00–22:00（※12/25休業）',
        note: '車で行きやすい大型スーパー。品揃え豊富。',
        mapUrl: gm('Woolworths Moorhouse Christchurch')
      }
    ],
    rainyBackups: [
      { name: 'Tūranga（中央図書館）', note: '建築が圧巻・無料でゆっくり過ごせる（12/24 18時閉館、25・26休館）', mapUrl: gm('Turanga Library Christchurch') },
      { name: 'Riverside Market', note: '屋根付きグルメ＆雑貨マーケット。雨の日ランチ＆夕食に最強（26日営業）', mapUrl: gm('Riverside Market Christchurch') },
      { name: 'Quake City', note: '地震と復興を学ぶ屋内ミュージアム（12/26営業）', mapUrl: gm('Quake City Christchurch') }
    ]
  },
  dud: {
    areaName: 'ダニーデン',
    weather: '最高 18〜20℃ / 最低 10〜12℃',
    weatherNote: '南島東海岸の港町。天気が変わりやすく、海からの風が涼しいことが多いです。',
    clothing: [
      '長袖Tシャツ＋防風ジャケット（ウインドブレーカー）',
      'トンネル・ビーチやモエラキ海岸用に歩きやすいスニーカー（砂・坂道対応）',
      '晴れると一気に暖かくなるので重ね着スタイルがベスト'
    ],
    supermarkets: [
      {
        name: 'FreshChoice Roslyn（ロスリン地区・最寄り）',
        hours: '7:00–21:00',
        note: '宿のすぐ近くで便利！朝食やスナック調達にぴったり。',
        mapUrl: gm('FreshChoice Roslyn Dunedin')
      },
      {
        name: 'New World Centre City',
        hours: '7:00–22:00',
        note: 'ダニーデン駅近くの大型スーパー。デリカ・パンも充実。',
        mapUrl: gm('New World Centre City Dunedin')
      }
    ],
    rainyBackups: [
      { name: 'Tūhura Otago Museum（オタゴ博物館）', note: '入場無料！翡翠（ポウナム）や自然史展示が見応え抜群', mapUrl: gm('Tuhura Otago Museum Dunedin') },
      { name: 'Toitū Otago Settlers Museum', note: '無料の歴史博物館。ダニーデン駅すぐ横で雨宿りにも最高', mapUrl: gm('Toitu Otago Settlers Museum Dunedin') },
      { name: 'Dunedin Public Art Gallery', note: 'オクタゴン広場すぐの無料美術館', mapUrl: gm('Dunedin Public Art Gallery') }
    ]
  },
  teanau: {
    areaName: 'テアナウ＆ミルフォード',
    weather: '最高 17〜20℃ / 最低 7〜10℃',
    weatherNote: 'フィヨルドランドはNZ屈指の多雨エリア。でも「雨のミルフォードは100本の滝が出現する当たり日」とも言われます！サンドフライ（ブヨ）対策も必須。',
    clothing: [
      '防水レインジャケット（ミルフォードクルーズのデッキ＆滝しぶき必須！）',
      '長袖＋フリース（クルーズの風と土ボタル洞窟内は10℃前後で寒い）',
      'サンドフライ対策：長ズボン＋虫除けスプレー（現地スーパーや薬局の「Goodbye Sandfly」が効く！）',
      '濡れてもいい滑りにくいトレッキング靴 or スニーカー'
    ],
    supermarkets: [
      {
        name: 'FreshChoice Te Anau（街の中心・大型）',
        hours: '7:00–21:00',
        note: '12/28に必ず翌日ミルフォード用のお弁当・パン・フルーツ・スナックを調達！',
        mapUrl: gm('FreshChoice Te Anau')
      },
      {
        name: 'Four Square Te Anau',
        hours: '7:30–20:00',
        note: 'ちょっとした買い足しに便利。',
        mapUrl: gm('Four Square Te Anau')
      }
    ],
    rainyBackups: [
      { name: 'Fiordland National Park Visitor Centre', note: '無料展示＆絶景情報。雨でもフィヨルドの成り立ちが学べる', mapUrl: gm('Fiordland National Park Visitor Centre Te Anau') },
      { name: 'Sandfly Café / Miles Better Pies', note: '温かいパイとフラットホワイトでひと休み', mapUrl: gm('Miles Better Pies Te Anau') }
    ]
  },
  arrowtown: {
    areaName: 'アロータウン / QT / ワナカ',
    weather: '最高 22〜26℃ / 最低 9〜12℃',
    weatherNote: '内陸性気候で夏はカラッと暑く日差しが強い！でも朝晩は10℃近くまで冷え込み、日没はなんと21:30頃まで明るいです。',
    clothing: [
      '日中は半袖・涼しい服でOK（ただし紫外線対策の羽織り＆帽子必須）',
      'サイクリング（12/31）＆Wildwire滝登り（1/2）：動きやすい服装＋スニーカー（Wildwireは濡れ・擦れOKな運動服！）',
      '朝晩＆山の上（ゴンドラ・クラウンレンジ峠）用にライトダウンかパーカー'
    ],
    supermarkets: [
      {
        name: 'Four Square Arrowtown（徒歩圏・最寄り）',
        hours: '7:30–20:00',
        note: 'アロータウン村内でちょっとした朝食・飲み物・おやつ調達に便利！',
        mapUrl: gm('Four Square Arrowtown')
      },
      {
        name: 'New World Wakatipu（Frankton・大型）',
        hours: '7:00–22:00',
        note: 'アロータウンから車で15分。本格買い出しやお土産お菓子探しに最強。',
        mapUrl: gm('New World Wakatipu Frankton Queenstown')
      },
      {
        name: 'New World Three Parks（ワナカ・大型）',
        hours: '7:00–21:00',
        note: 'ワナカ滞在日に立ち寄りやすい綺麗な大型スーパー。',
        mapUrl: gm('New World Three Parks Wanaka')
      }
    ],
    rainyBackups: [
      { name: 'Lakes District Museum（アロータウン）', note: 'ゴールドラッシュ歴史展示＆屋内ギャラリー', mapUrl: gm('Lakes District Museum Arrowtown') },
      { name: 'O\'Connells Shopping Centre（QT中心部）', note: '屋内モールでお土産＆フードコート巡り', mapUrl: gm('OConnells Queenstown') },
      { name: 'Puzzling World（ワナカ）', note: '錯覚アート＆屋内パズルルームは雨でも大爆笑！', mapUrl: gm('Puzzling World Wanaka') }
    ]
  },
  mackenzie: {
    areaName: 'アオラキ / テカポ / フェアリー',
    weather: '最高 20〜24℃ / 最低 6〜10℃（夜間星空鑑賞時は 5〜8℃！）',
    weatherNote: '山岳エリアなので強風＆急変あり。夏でも夜の星空鑑賞は冬の日本並みに冷えるので防寒必須！',
    clothing: [
      'ハイキング：速乾インナー＋防風シェル＋歩きやすい靴＋サングラス＆帽子',
      '夜の星空鑑賞（22:15〜）：ライトダウン＋フリース＋ニット帽＋靴下重ね履き！',
      '日中のテカポ＆クロムウェルは半袖でも暑いほど日差しが強いです'
    ],
    supermarkets: [
      {
        name: 'Four Square Fairlie（フェアリー中心部・最寄り）',
        hours: '7:00–19:00（※夕方19時閉店に注意！）',
        note: '1/3にアオラキから戻る前に閉まりそうなら、途中のテカポで買い出しが安心！',
        mapUrl: gm('Four Square Fairlie')
      },
      {
        name: 'Four Square Tekapo（テカポ湖畔）',
        hours: '8:00–21:00',
        note: '夜21時まで開いていて頼れるスーパー！品揃えも◎。',
        mapUrl: gm('Four Square Tekapo')
      }
    ],
    rainyBackups: [
      { name: 'Aoraki/Mount Cook Visitor Centre（無料）', note: 'ヒラリー卿や登山史の充実展示＋巨大窓から山岳ビュー', mapUrl: gm('Aoraki Mount Cook National Park Visitor Centre') },
      { name: 'Dark Sky Project Experience（テカポ）', note: '曇りや雨でも星空とマオリ天文学を没入体験できる屋内施設', mapUrl: gm('Dark Sky Project Lake Tekapo') },
      { name: 'Governors Bush Walk（アオラキ）', note: '森の中なので小雨や強風でも比較的歩きやすい1時間ループ', mapUrl: gm('Governors Bush Walk Mount Cook') }
    ]
  },
  akaroa: {
    areaName: 'アカロア＆バンクス半島',
    weather: '最高 20〜23℃ / 最低 11〜14℃',
    weatherNote: '入り江に囲まれた穏やかな港町。ただしイルカクルーズの船上は海風で想像以上に冷えます！',
    clothing: [
      '街歩き：リラックスした夏服＋羽織りもの＋歩きやすい靴',
      'イルカクルーズ（1/6）：防風ジャケット＋パーカー（船上は体感マイナス5℃くらい冷えます）＋酔い止め',
      'Fishermans Bay Garden：坂道や芝生があるのでスニーカーが安心'
    ],
    supermarkets: [
      {
        name: 'Four Square Akaroa（街の中心・最寄り）',
        hours: '8:00–20:00',
        note: 'お土産用のWhittaker\'sチョコやCookie Time、飲み物の最終調達にも便利。',
        mapUrl: gm('Four Square Akaroa')
      }
    ],
    rainyBackups: [
      { name: 'Barrys Bay Traditional Cheese', note: '屋内チーズ試食＆ガラス越し見学（火曜は製造日！）', mapUrl: gm('Barrys Bay Traditional Cheese') },
      { name: 'Akaroa Museum', note: 'フランス人入植の歴史がわかる可愛い地元博物館', mapUrl: gm('Akaroa Museum') },
      { name: 'Rue Lavaud ＆ Beach Rd 雑貨・ギャラリー巡り', note: 'Lava GalleryやBlue Pearl Galleryなど個性派ショップが軒を連ねる', mapUrl: gm('Lava Gallery Akaroa') }
    ]
  }
};

// Trip-Wide Missions & Gourmet Stamp Card (Strictly NO lamb, NO Asian food!)
export const TRIP_MISSIONS = [
  {
    category: 'gourmet',
    catLabel: '必食NZグルメ（ラム＆アジア料理なし！）',
    items: [
      {
        id: 'm_whitebait',
        emoji: '🐟',
        title: 'ホワイトベイト・フリッター',
        desc: '透き通る稚魚をふわふわ卵で焼いたNZ名物！レモンを絞って。',
        where: 'ダニーデン(Best Café) / クライストチャーチ / アカロア',
        mapUrl: gm('Best Cafe Dunedin')
      },
      {
        id: 'm_fairlie_pie',
        emoji: '🥧',
        title: 'Fairlie Bakehouse の名物パイ',
        desc: 'NZ全国から行列ができる伝説のベーカリー！ポークベリー＆アップルやサーモン＆ベーコンが鉄板。',
        where: 'Day 12 朝（Fairlie Bakehouse）',
        mapUrl: gm('Fairlie Bakehouse')
      },
      {
        id: 'm_realfruit',
        emoji: '🍒',
        title: 'リアルフルーツ・アイスクリーム',
        desc: '旬のチェリーやベリーをその場でバニラアイスとブレンドする夏のNZ最強スイーツ！',
        where: 'Day 11（Mrs Jones\' Fruit Stall）',
        mapUrl: gm('Mrs Jones Fruit Stall Cromwell')
      },
      {
        id: 'm_hokeypokey',
        emoji: '🍦',
        title: 'ホーキーポーキー・アイス',
        desc: 'バニラにカリカリのハニーコム（キャラメル粒）がたっぷり入った国民的フレーバー。',
        where: 'Rollickin Gelato / Deep South / Patagonia',
        mapUrl: gm('Rollickin Gelato Cafe Christchurch')
      },
      {
        id: 'm_mussels',
        emoji: '🦪',
        title: 'グリーンリップド・マッスル',
        desc: '縁が鮮やかな緑色のNZ特産ムール貝。ぷりぷり大粒を白ワイン蒸しやガーリックバターで！',
        where: 'テアナウ / アカロア / クライストチャーチ',
        mapUrl: gm('Bully Hayes Restaurant Akaroa')
      },
      {
        id: 'm_cheeseroll',
        emoji: '🧀',
        title: 'サウスランド・チーズロール',
        desc: '「南島のお寿司」と呼ばれる名物！濃厚チーズソースを巻いてカリッと焼いたご当地パン。',
        where: 'ダニーデン〜テアナウのカフェ＆ベーカリー',
        mapUrl: gm('Miles Better Pies Te Anau')
      },
      {
        id: 'm_flatwhite',
        emoji: '☕',
        title: '本場のフラットホワイト',
        desc: 'NZ発祥のきめ細かいスチームミルク×エスプレッソ。カフェ巡りの定番！',
        where: 'C1 Espresso / Provisions / Astro Café',
        mapUrl: gm('C1 Espresso Christchurch')
      },
      {
        id: 'm_lp',
        emoji: '🍋',
        title: 'L&P（ご当地レモンソーダ）＆ Whittaker\'s チョコ',
        desc: '「World Famous in New Zealand」のレトロ炭酸＆スーパーで買える極上NZ板チョコ。',
        where: '各地のFreshChoice / Four Square / New World',
        mapUrl: gm('FreshChoice City Market Christchurch')
      },
      {
        id: 'm_cheese',
        emoji: '🧈',
        title: 'Barrys Bay 熟成チーズ食べ比べ',
        desc: '1895年創業の老舗工場で、製造風景を見ながらお気に入りチーズを発見！',
        where: 'Day 13（Barrys Bay Traditional Cheese）',
        mapUrl: gm('Barrys Bay Traditional Cheese')
      }
    ]
  },
  {
    category: 'nature',
    catLabel: '南島ネイチャー＆カルチャー体験',
    items: [
      {
        id: 'm_pounamu',
        emoji: '💚',
        title: 'お気に入りの「翡翠（ポウナム）」を見つける',
        desc: 'コル・ヘイマタウ・ツイストなど意味を知って選ぶと楽しさ倍増！（贈られると縁起が良い♪）',
        where: 'Arrowtown / QT The Jade Factory / Kura Gallery',
        mapUrl: gm('The Jade Factory Queenstown')
      },
      {
        id: 'm_milkyway',
        emoji: '🌌',
        title: '肉眼で天の川＆南十字星を見る',
        desc: '1/3〜1/4は月明かり10〜17%のほぼ新月！フェアリーの宿の裏庭が最高の特等席。',
        where: 'Day 11–12 夜（フェアリー）',
        mapUrl: gm('Fairlie New Zealand')
      },
      {
        id: 'm_dolphin',
        emoji: '🐬',
        title: '世界最小のヘクターズ・イルカに出会う',
        desc: '丸い背びれが特徴のNZ固有の希少なイルカをクルーズで探そう！',
        where: 'Day 14（Black Cat Cruises Akaroa）',
        mapUrl: gm('Black Cat Cruises Akaroa')
      },
      {
        id: 'm_alpaca',
        emoji: '🦙',
        title: 'もふもふアルパカとハグ＆記念撮影',
        desc: 'アカロア湾を見下ろす丘の上で、愛嬌たっぷりのアルパカに餌やり！',
        where: 'Day 13（Shamarra Alpaca Farm）',
        mapUrl: gm('Shamarra Alpacas Akaroa')
      },
      {
        id: 'm_moss',
        emoji: '🌿',
        title: 'もののけ姫みたいな「苔の森」を歩く',
        desc: 'レインボーリーチ吊り橋の先、緑の絨毯に包まれたブナの原生林へ！',
        where: 'Day 5 or Day 7（Rainbow Reach Swingbridge）',
        mapUrl: gm('Rainbow Reach Swingbridge Te Anau')
      },
      {
        id: 'm_penguins',
        emoji: '🐧',
        title: '本物のペンギンに会う（南極センター）',
        desc: '保護されたリトルブルーペンギンたちを間近で観察！家族アイコンのモデル♪',
        where: 'Day 1（International Antarctic Centre）',
        mapUrl: gm('International Antarctic Centre Christchurch')
      },
      {
        id: 'm_oneline',
        emoji: '🚗',
        title: 'NZ名物「1車線橋」を華麗にクリア',
        desc: '赤い小矢印は譲る、大きい矢印は優先！家族みんなで看板コールしよう。',
        where: '南島ドライブのあちこち！',
        mapUrl: gm('Lindis Pass Viewpoint New Zealand')
      }
    ]
  }
];

export const SURVIVAL_DICTIONARY = {
  kiwiEnglish: [
    { kiwi: 'Sweet as!', meaning: 'いいよ！最高！問題なし！', example: 'お礼を言われたときや「それでOK」の定番フレーズ。' },
    { kiwi: 'Cheers / Ta', meaning: 'ありがとう（カジュアル）', example: 'お店を出るときや道を譲ってもらったときにサラッと！' },
    { kiwi: 'Kia ora（キア・オラ）', meaning: 'こんにちは／ありがとう（マオリ語）', example: 'ホテル・カフェ・お店どこでも通じる温かい挨拶。' },
    { kiwi: 'No worries', meaning: 'どういたしまして／気にしないで', example: 'NZで1日10回は聞く魔法のひとこと。' },
    { kiwi: 'Takeaway', meaning: 'テイクアウト（お持ち帰り）', example: 'アメリカ英語の "To go" より "Takeaway" が自然！' },
    { kiwi: 'Jandals', meaning: 'ビーチサンダル', example: '実は "Japanese sandals" が語源のNZ英語！' },
    { kiwi: 'Chilly bin', meaning: 'クーラーボックス', example: '夏のドライブ＆ピクニックの必需品。' },
    { kiwi: 'Dairy（デイリー）', meaning: '街の小さなコンビニ・商店', example: '乳製品だけじゃなくアイスや日用品も売っています。' },
    { kiwi: 'Tramping', meaning: 'ハイキング／トレッキング', example: 'NZでは山歩きをハイキングより「トランピング」と呼ぶことも！' },
    { kiwi: 'Heaps', meaning: 'たくさん（a lot）', example: '"Thanks heaps!"（本当にありがとう！）' }
  ],
  practicalRules: [
    {
      badge: '祝日ルール',
      title: '12/25・12/26・1/1 の「15% サーチャージ」＆休業',
      body: 'ニュージーランドの祝日（特に 12/25 クリスマス・1/1 元旦・1/2）に営業しているカフェやレストランでは、スタッフへの祝日手当のため会計に **15%のパブリックホリデー・サーチャージ** が加算されるのが一般的です。また 12/25 はスーパーもほぼ全滅するため、**12/24の買い出しが超重要**です！'
    },
    {
      badge: '駐車ルール',
      title: 'アオラキ（Mt Cook）の DOC 有料駐車場（2026年12月〜）',
      body: '2026年12月中旬からアオラキの人気トレイル駐車場が有料化されています。**Tasman Valley（Blue Lakes）は1日上限 20 NZD、White Horse Hill（Hooker Valley）は1日上限 25 NZD**。一方、村の中心部（Old Mountaineers\' 周辺や Red Tarns / Governors Bush 入口）には無料駐車場もあります！'
    },
    {
      badge: 'ドライブ',
      title: '日本と同じ「左側通行・右ハンドル」＆ラウンドアバウト',
      body: '日本と同じ左側通行で運転しやすいですが、信号の代わりに**ラウンドアバウト（環状交差点）**が多用されます。ルールはシンプル：**「右から来る車が優先（Give Way to your right）」**！入る前に必ず右側を見て、空いていれば時計回りに進入します。'
    },
    {
      badge: '日照＆紫外線',
      title: '夏の日没は21:30頃＆紫外線は日本の5〜7倍！',
      body: '12月末〜1月初旬の南島は **21:30頃まで明るく**、夕食後もたっぷり散歩できます（その代わり星空鑑賞は **22:15以降** が本番！）。オゾン層が薄いため曇りでも日焼けするので、サングラスとSPF50+の日焼け止めを車に常備しましょう。'
    },
    {
      badge: 'CarPlay＆ナビ',
      title: 'Apple CarPlay × Googleマップ（オフライン地図を事前DL！）',
      body: 'このしおりの **「🧭 ナビ」** ボタンを iPhone でタップすると、Googleマップの車ルート画面が直接開いて CarPlay へそのまま案内を飛ばせます！さらに出発前に Googleマップアプリで **「ニュージーランド南島」のオフラインマップをダウンロード** しておくと、リンディス峠・アオラキ・バンクス半島などの圏外エリアでもナビが一切途切れず最強です！'
    },
    {
      badge: '決済＆チップ',
      title: '基本はチップ不要＆クレカ決済（一部のみ現金！）',
      body: 'NZは基本的に**チップ不要**です（サービス料も不要、祝日サーチャージのみ）。ほぼ全域でタッチ決済（Visa/Mastercard）が使えますが、今回の旅では **1/1 QTバス（往復5名＝40 NZD）** と **1/6 Fishermans Bay Garden（50 NZD 現金のみ）** 用に少し現金を持っておくと完璧です！'
    }
  ]
};

export const ONE_LANE_BRIDGE_SVG = `
<svg viewBox="0 0 640 220" class="bridge-svg" role="img" aria-label="ニュージーランドの1車線橋 優先ルール図解">
  <rect x="0" y="0" width="640" height="220" rx="16" fill="#F2EFE8"/>
  <!-- River -->
  <path d="M245 0 Q275 55 250 110 Q225 165 260 220 L385 220 Q355 165 378 110 Q400 55 370 0 Z" fill="#BCE3E6"/>
  <path d="M285 20 Q298 55 282 95 M335 125 Q350 165 332 205" stroke="#78BCC2" stroke-width="3" fill="none" stroke-linecap="round"/>
  <!-- Road Left & Right -->
  <rect x="20" y="84" width="215" height="52" rx="6" fill="#3B4542"/>
  <rect x="405" y="84" width="215" height="52" rx="6" fill="#3B4542"/>
  <!-- One-Lane Bridge Deck -->
  <rect x="225" y="92" width="190" height="36" fill="#525F5B" stroke="#D5CEC0" stroke-width="4"/>
  <line x1="225" y1="88" x2="415" y2="88" stroke="#9EA7A3" stroke-width="3" stroke-dasharray="10 6"/>
  <line x1="225" y1="132" x2="415" y2="132" stroke="#9EA7A3" stroke-width="3" stroke-dasharray="10 6"/>
  <!-- Left Sign: PRIORITY (Large White/Blue Arrow UP, Small Red Arrow DOWN) -->
  <g transform="translate(55, 16)">
    <rect x="0" y="0" width="54" height="54" rx="8" fill="#0B5ED7" stroke="#FFFFFF" stroke-width="2.5"/>
    <!-- Big white arrow (You have priority) -->
    <path d="M20 44 L20 18 L13 18 L23 7 L33 18 L26 18 L26 44 Z" fill="#FFFFFF"/>
    <!-- Small red arrow (Oncoming gives way) -->
    <path d="M39 14 L39 34 L34 34 L41 43 L48 34 L43 34 L43 14 Z" fill="#F87171"/>
    <text x="64" y="23" font-size="13" font-weight="700" fill="#183A2C">大きい白矢印＝優先！</text>
    <text x="64" y="42" font-size="11.5" fill="#4A5550">そのまま橋へ進入OK</text>
  </g>
  <!-- Right Sign: GIVE WAY (Small Red Arrow UP, Big Black Arrow DOWN) -->
  <g transform="translate(415, 16)">
    <rect x="0" y="0" width="54" height="54" rx="8" fill="#FFFFFF" stroke="#DC2626" stroke-width="3"/>
    <!-- Small red arrow (You give way) -->
    <path d="M18 42 L18 22 L13 22 L20 13 L27 22 L22 22 L22 42 Z" fill="#DC2626"/>
    <!-- Big black arrow (Oncoming has priority) -->
    <path d="M36 10 L36 36 L29 36 L39 47 L49 36 L42 36 L42 10 Z" fill="#1F2937"/>
    <text x="64" y="23" font-size="13" font-weight="700" fill="#B91C1C">赤い小矢印＝譲る！</text>
    <text x="64" y="42" font-size="11.5" fill="#4A5550">対向車が渡るまで待機</text>
  </g>
  <!-- Cars -->
  <g transform="translate(135, 97)">
    <rect x="0" y="0" width="52" height="24" rx="7" fill="#0B6E75"/>
    <rect x="30" y="4" width="12" height="16" rx="2" fill="#BAE6FD"/>
    <text x="26" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="#0B6E75">GO →</text>
  </g>
  <g transform="translate(455, 97)">
    <rect x="0" y="0" width="52" height="24" rx="7" fill="#C85A32"/>
    <rect x="10" y="4" width="12" height="16" rx="2" fill="#FED7AA"/>
    <text x="26" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="#B91C1C">← WAIT</text>
  </g>
  <!-- Bottom Tip -->
  <text x="320" y="205" text-anchor="middle" font-size="12.5" font-weight="700" fill="#183A2C">合言葉：「赤が自分（進行方向）なら止まる！大きい矢印なら進む！」</text>
</svg>
`;
