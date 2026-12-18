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
    lat: -43.5320,
    lng: 172.6362,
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
    lat: -45.8788,
    lng: 170.5028,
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
    lat: -45.4145,
    lng: 167.7180,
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
    lat: -44.9410,
    lng: 168.8360,
    color: '#B56E2A',
    driveToNext: '→ アオラキ＆フェアリーへ 約315km / 4時間15分',
    tagline: '金鉱の可愛い村を拠点に、サイクリング・買物・滝登り＆年越し！',
    highlights: ['ギブストン渓谷サイクリング', '元旦クイーンズタウン', 'ワナカ・ラベンダー畑', 'Wildwire 滝登り'],
    mapUrl: gm('Arrowtown New Zealand')
  },
  {
    id: 'mackenzie',
    order: 5,
    name: 'アオラキ＆テカポ・フェアリー',
    en: 'Aoraki, Tekapo & Fairlie',
    dates: '1/3 – 1/4',
    days: [11, 12],
    lat: -43.7340,
    lng: 170.0960,
    color: '#0D7D8C',
    driveToNext: '→ アカロアへ 約255km / 3.5時間',
    tagline: 'ターコイズ湖、最高峰アオラキ、絶景2時間乗馬＆ほぼ新月の満天の天の川！',
    highlights: ['旬チェリーの果樹園', 'アオラキ絶景ハイキング', 'フェアリー名物パイ＆2時間乗馬', 'ほぼ新月の天の川鑑賞'],
    mapUrl: gm('Aoraki Mount Cook Village New Zealand')
  },
  {
    id: 'akaroa',
    order: 6,
    name: 'アカロア',
    en: 'Akaroa',
    dates: '1/5 – 1/7',
    days: [13, 14, 15],
    lat: -43.8035,
    lng: 172.9685,
    color: '#C85A32',
    driveToNext: '→ クライストチャーチ空港へ 約85km / 1.5時間',
    tagline: 'フランス薫る海辺の街でアルパカ・イルカ・チーズ＆最後のお土産探し',
    highlights: ['シャマラ・アルパカ牧場', 'Barrys Bay チーズ工場', 'ヘクターズイルカ・クルーズ', 'フィッシャーマンズ・ベイ庭園'],
    mapUrl: gm('Akaroa New Zealand')
  }
];

export const ROUTE_PATHS = {
  mainLoop: [
    [-43.5320, 172.6362], // Christchurch
    [-43.9040, 171.7500], // Ashburton
    [-44.3970, 171.2540], // Timaru
    [-45.0970, 170.9700], // Oamaru
    [-45.3450, 170.8260], // Moeraki Boulders
    [-45.8788, 170.5028], // Dunedin
    [-46.1010, 168.9440], // Gore
    [-45.7410, 168.4420], // Lumsden
    [-45.4145, 167.7180], // Te Anau
    [-45.3320, 168.7160], // Kingston
    [-45.1880, 168.7580], // Devil's Staircase
    [-44.9410, 168.8360], // Arrowtown
    [-45.0450, 169.1980], // Cromwell
    [-44.5880, 169.6440], // Lindis Pass
    [-44.4910, 169.9700], // Omarama
    [-44.1810, 170.1570], // Lake Pukaki
    [-43.7340, 170.0960], // Aoraki / Mt Cook
    [-44.1810, 170.1570], // Lake Pukaki
    [-44.0046, 170.4771], // Lake Tekapo
    [-44.1010, 170.8290], // Fairlie
    [-44.0930, 171.2450], // Geraldine
    [-43.7700, 172.7890], // Little River
    [-43.8035, 172.9685]  // Akaroa
  ],
  returnLeg: [
    [-43.8035, 172.9685], // Akaroa
    [-43.7700, 172.7890], // Little River
    [-43.5320, 172.6362]  // Christchurch / Airport
  ],
  sideTrips: [
    // Day 6 Milford Sound excursion
    [
      [-45.4145, 167.7180],
      [-45.0280, 168.0090],
      [-44.7640, 167.9890],
      [-44.6710, 167.9260]
    ],
    // Day 10 Wanaka excursion via Crown Range
    [
      [-44.9410, 168.8360],
      [-44.9800, 168.9380],
      [-44.8780, 169.0050],
      [-44.7000, 169.1320]
    ]
  ]
};

export const ROUTE_SUBSPOTS = [
  { name: 'モエラキ奇岩', lat: -45.3450, lng: 170.8260, hubId: 'dud', day: 4 },
  { name: 'ミルフォード・サウンド', lat: -44.6710, lng: 167.9260, hubId: 'teanau', day: 6 },
  { name: 'ワナカ', lat: -44.7000, lng: 169.1320, hubId: 'arrowtown', day: 10 },
  { name: 'テカポ＆フェアリー', lat: -44.0046, lng: 170.4771, hubId: 'mackenzie', day: 12 }
];

export const AREA_SIDENOTES = {
  departure: {
    areaName: '出発日・成田空港（第1ターミナル）',
    weather: '東京 最高 10〜13℃ / 最低 3〜6℃ → NZ到着時 21〜23℃',
    weatherNote: '真冬の日本から真夏のニュージーランドへ一気に季節ワープ！厚手の冬コートはかさばるので、脱ぎ着しやすい重ね着がベストです。',
    clothing: [
      '機内は半袖Tシャツ＋パーカーや薄手フリース＋リラックスできる長ズボン（そのままNZ初日も動ける服装！）',
      '日本の防寒用ライトダウンは小さく畳んでスーツケースか機内持ち込みバッグへ（NZ夜の星空鑑賞でも大活躍！）',
      'NZ入国時のバイオセキュリティ検査が厳格：トレッキング靴・スニーカーの靴底に泥や草がついていないか出発前に必ずチェック！',
      '機内乾燥対策（のど飴・リップ・保湿）＆モバイルバッテリーは必ず「手荷物」へ（預け入れNG）'
    ],
    supermarkets: [
      {
        name: 'セブン-イレブン / ローソン（成田 第1ターミナル内）',
        hours: '7:00–21:00頃（店舗により異なる）',
        note: '飲み物・軽食・忘れた日用品の最終調達に。保安検査後の自販機・売店で機内用ペットボトル水を買うと◎。',
        mapUrl: gm('Narita International Airport Terminal 1')
      },
      {
        name: 'マツモトキヨシ（第1ターミナル 中央ビル4F）',
        hours: '8:00–20:00頃',
        note: '酔い止め（ミルフォードやバンクス半島の山道用！）・常備薬・日焼け止めの買い忘れチェックに。',
        mapUrl: gm('Narita Airport Terminal 1 Central Building')
      }
    ],
    rainyBackups: [
      { name: '第1ターミナル 5F 展望デッキ', note: '早く着きすぎたら離着陸する飛行機を眺めながら出発気分アップ！（無料）', webUrl: 'https://www.narita-airport.jp/ja/service/observation-deck/', mapUrl: gm('Narita Airport Terminal 1 Observation Deck') },
      { name: '成田P1駐車場 公式利用ガイド', note: '入庫ゲート・高層立駐（2F–4F）の緑コーン予約枠・出庫精算の手順を事前確認できます', webUrl: 'https://parking.narita-airport.jp/ja/guide', mapUrl: gm('Narita Airport P1 Parking') }
    ]
  },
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
      { name: 'Tūranga（中央図書館）', note: '建築が圧巻・無料でゆっくり過ごせる（12/24 18時閉館、25・26休館）', webUrl: 'https://my.christchurchcitylibraries.com/turanga/', mapUrl: gm('Turanga Library Christchurch') },
      { name: 'Riverside Market', note: '屋根付きグルメ＆雑貨マーケット。40以上の専門店が集結し雨の日ランチ＆夕食に最強（26日営業）', webUrl: 'https://riverside.nz/', mapUrl: gm('Riverside Market Christchurch') },
      { name: 'Quake City', note: '地震と復興を学ぶ屋内ミュージアム（12/26営業）', webUrl: 'https://quakecity.co.nz/', mapUrl: gm('Quake City Christchurch') }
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
      { name: 'Tūhura Otago Museum（オタゴ博物館）', note: '入場無料！翡翠（ポウナム）や自然史展示・プラネタリウムが見応え抜群', webUrl: 'https://otagomuseum.nz/', mapUrl: gm('Tuhura Otago Museum Dunedin') },
      { name: 'Toitū Otago Settlers Museum', note: '無料の歴史博物館。ダニーデン駅すぐ横で雨宿りにも最高', webUrl: 'https://www.dunedinnz.com/visit/see-and-do/culture/museums', mapUrl: gm('Toitu Otago Settlers Museum Dunedin') },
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
      { name: 'Fiordland National Park Visitor Centre', note: '無料展示＆絶景情報。雨でもフィヨルドの成り立ちが学べる', webUrl: 'https://www.doc.govt.nz/footer-links/contact-us/visitor-centres/fiordland-national-park-visitor-centre/', mapUrl: gm('Fiordland National Park Visitor Centre Te Anau') },
      { name: 'Sandfly Café / Miles Better Pies', note: '温かい焼きたてパイとフラットホワイトでひと休み', webUrl: 'https://southlandnz.com/listing/miles-better-pies/181/', mapUrl: gm('Miles Better Pies Te Anau') }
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
      { name: 'Lakes District Museum（アロータウン）', note: 'ゴールドラッシュ歴史展示＆屋内ギャラリー', webUrl: 'https://www.lakesdistrictmuseum.nz/', mapUrl: gm('Lakes District Museum Arrowtown') },
      { name: 'O\'Connells Shopping Centre（QT中心部）', note: '屋内モールでお土産＆フードコート巡り', mapUrl: gm('OConnells Queenstown') },
      { name: 'Puzzling World（ワナカ）', note: '錯覚アート＆屋内パズルルームは雨でも大爆笑！', webUrl: 'https://www.wanaka.co.nz/explore/puzzling-world/', mapUrl: gm('Puzzling World Wanaka') }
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
      { name: 'Aoraki/Mount Cook Visitor Centre（無料）', note: 'ヒラリー卿や登山史の充実展示＋巨大窓から山岳ビュー', webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/', mapUrl: gm('Aoraki Mount Cook National Park Visitor Centre') },
      { name: 'Dark Sky Project Experience（テカポ）', note: '曇りや雨でも星空とマオリ天文学を没入体験できる屋内施設', webUrl: 'https://www.darkskyproject.co.nz/experiences/', mapUrl: gm('Dark Sky Project Lake Tekapo') },
      { name: 'Governors Bush Walk（アオラキ）', note: '森の中なので小雨や強風でも比較的歩きやすい1時間ループ', webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/tracks/governors-bush-walk/', mapUrl: gm('Governors Bush Walk Mount Cook') }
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
      { name: 'Barrys Bay Traditional Cheese', note: '屋内チーズ試食＆ガラス越し見学（火曜は製造日！）', webUrl: 'https://barrysbaycheese.co.nz/', mapUrl: gm('Barrys Bay Traditional Cheese') },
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
        desc: '透き通った小さな稚魚（シラスに似た高級ご当地魚）を、つなぎ少なめのふわふわ卵で焼き上げたNZ南島名物！フレッシュレモンを絞って頬張るのが定番。',
        where: 'ダニーデン(Best Café) / クライストチャーチ / アカロア',
        webUrl: 'https://bestcafe.co.nz/',
        webLabel: '名店 Best Café を見る',
        mapUrl: gm('Best Cafe Dunedin')
      },
      {
        id: 'm_fairlie_pie',
        emoji: '🥧',
        title: 'Fairlie Bakehouse の名物パイ',
        desc: 'NZ全国からわざわざ買いに来る行列必至の伝説ベーカリー！カリカリ豚皮が乗った「ポークベリー＆アップル」や濃厚な「サーモン＆ベーコン」など毎朝焼き立てがずらり。',
        where: 'Day 12 朝（Fairlie Bakehouse）',
        webUrl: 'https://www.fairliebakehouse.co.nz/',
        webLabel: '公式サイト・メニューを見る',
        mapUrl: gm('Fairlie Bakehouse')
      },
      {
        id: 'm_realfruit',
        emoji: '🍒',
        title: 'リアルフルーツ・アイスクリーム',
        desc: '旬真っ盛りのセントラル・オタゴ産チェリーやベリーを、その場で専用マシンにかけてバニラアイスとブレンドする夏のNZ最強スイーツ！果樹園直営店が絶品。',
        where: 'Day 11（Mrs Jones\' Fruit Stall）',
        webUrl: 'https://suncrestorchard.co.nz/mrs-jones-fruit-stall/',
        webLabel: 'Mrs Jones\' 公式を見る',
        mapUrl: gm('Mrs Jones Fruit Stall Cromwell')
      },
      {
        id: 'm_hokeypokey',
        emoji: '🍦',
        title: 'ホーキーポーキー・アイス',
        desc: '濃厚なNZミルクのバニラアイスに、カリカリ＆ほろ苦いハニーコム（キャラメル粒）がたっぷり混ぜ込まれた国民的フレーバー！子どもから大人までハマる味。',
        where: 'Rollickin Gelato / Deep South / Patagonia',
        webUrl: 'https://www.rollickin.co.nz/',
        webLabel: 'Rollickin Gelato 公式',
        mapUrl: gm('Rollickin Gelato Cafe Christchurch')
      },
      {
        id: 'm_mussels',
        emoji: '🦪',
        title: 'グリーンリップド・マッスル',
        desc: '殻の縁が鮮やかなエメラルドグリーンをしたNZ固有の大粒ムール貝！身がぷりぷりで甘みが強く、白ワイン蒸しやガーリックバター、チャウダーで堪能しよう。',
        where: 'テアナウ / アカロア(Bully Hayes等) / クライストチャーチ',
        webUrl: 'https://www.bullyhayes.co.nz/',
        webLabel: 'Bully Hayes 公式を見る',
        mapUrl: gm('Bully Hayes Restaurant Akaroa')
      },
      {
        id: 'm_cheeseroll',
        emoji: '🧀',
        title: 'サウスランド・チーズロール',
        desc: '地元で「南島のお寿司（Southland Sushi）」の愛称で親しまれるソウルフード！濃厚チェダーチーズソースを食パンでくるっと巻いて表面をカリッと焼いたご当地パン。',
        where: 'ダニーデン〜テアナウのカフェ＆ベーカリー',
        webUrl: 'https://southlandnz.com/listing/miles-better-pies/181/',
        webLabel: 'Miles Better Pies 詳細',
        mapUrl: gm('Miles Better Pies Te Anau')
      },
      {
        id: 'm_flatwhite',
        emoji: '☕',
        title: '本場のフラットホワイト',
        desc: 'NZ発祥のカフェ定番ドリンク！カフェラテよりミルクの泡がきめ細かく、エスプレッソのコクとミルクの甘さが絶妙。名物チューブ配送カフェ C1 Espresso もおすすめ。',
        where: 'C1 Espresso / Provisions / Astro Café',
        webUrl: 'https://www.c1espresso.co.nz/',
        webLabel: 'C1 Espresso 公式を見る',
        mapUrl: gm('C1 Espresso Christchurch')
      },
      {
        id: 'm_lp',
        emoji: '🍋',
        title: 'L&P（ご当地レモンソーダ）＆ Whittaker\'s チョコ',
        desc: '「World Famous in New Zealand」が合言葉の甘酸っぱいレトロ炭酸 L&P と、1896年創業の極上NZ板チョコ Whittaker\'s（ピーナッツやホーキーポーキー味が人気！）。',
        where: '各地のFreshChoice / Four Square / New World',
        webUrl: 'https://www.whittakers.co.nz/',
        webLabel: 'Whittaker\'s 公式サイト',
        mapUrl: gm('FreshChoice City Market Christchurch')
      },
      {
        id: 'm_cheese',
        emoji: '🧈',
        title: 'Barrys Bay 熟成チーズ食べ比べ',
        desc: '1895年創業の老舗チーズ工場！バンクス半島の生乳で作るチェダーやゴーダ、マースダムを試食しながら、ガラス越しに製造風景を見学してお気に入りを見つけよう。',
        where: 'Day 13（Barrys Bay Traditional Cheese）',
        webUrl: 'https://barrysbaycheese.co.nz/',
        webLabel: 'Barrys Bay 公式を見る',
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
        desc: '南島西海岸で採れる神聖な緑の石。コル（成長）・ヘイマタウ（旅の安全）・ツイスト（家族の絆）などモチーフの意味を知って選ぶと楽しさ倍増！贈り合うと縁起◎。',
        where: 'Arrowtown Stonework / QT Kura Gallery',
        webUrl: 'https://kuragallery.co.nz/',
        webLabel: 'Kura Gallery 公式を見る',
        mapUrl: gm('Kura Gallery Queenstown')
      },
      {
        id: 'm_milkyway',
        emoji: '🌌',
        title: '肉眼で天の川＆南十字星を見る',
        desc: '1/3〜1/4は月明かり10〜17%のほぼ新月＆国際ダークスカイ保護区！フェアリーの宿の裏庭に出て目を慣らすと、天の川の濃い帯や大小マゼラン雲まで肉眼でくっきり。',
        where: 'Day 11–12 夜（フェアリー・マッケンジー星空保護区）',
        webUrl: 'https://www.darkskyproject.co.nz/',
        webLabel: 'Dark Sky Project 公式',
        mapUrl: gm('Fairlie New Zealand')
      },
      {
        id: 'm_dolphin',
        emoji: '🐬',
        title: '世界最小のヘクターズ・イルカに出会う',
        desc: '体長約1.4m、丸い背びれが特徴のNZ固有＆絶滅危惧種の希少なイルカ！アカロア湾の火山カルデラを巡るクルーズで、船のすぐそばを泳ぐ姿を探そう。',
        where: 'Day 14（Black Cat Cruises Akaroa）',
        webUrl: 'https://www.blackcat.co.nz/akaroa-harbour-nature-cruise/',
        webLabel: 'Black Cat クルーズ公式',
        mapUrl: gm('Black Cat Cruises Akaroa')
      },
      {
        id: 'm_alpaca',
        emoji: '🦙',
        title: 'もふもふアルパカとハグ＆記念撮影',
        desc: 'アカロア湾を見下ろす絶景の丘の上で、人懐っこくふわふわなアルパカたちに手から直接エサやり＆頬ずり記念撮影！ショップには上質アルパカニットも。',
        where: 'Day 13（Shamarra Alpaca Farm）',
        webUrl: 'https://www.shamarra-alpacas.co.nz/',
        webLabel: 'Shamarra Alpacas 公式',
        mapUrl: gm('Shamarra Alpacas Akaroa')
      },
      {
        id: 'm_moss',
        emoji: '🌿',
        title: 'もののけ姫みたいな「苔の森」を歩く',
        desc: 'レインボーリーチ吊り橋を渡った先に広がる、木々も地面もフカフカの緑の苔とシダに覆われた幻想的なブナの原生林！平坦で歩きやすく家族みんなで感動体験。',
        where: 'Day 5午後（第一候補）or Day 7（予備）どちらかで行く！',
        webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/tracks/kepler-track-rainbow-reach-to-shallow-bay-or-moturau-hut/',
        webLabel: 'DOC公式コース案内',
        mapUrl: gm('Rainbow Reach Swingbridge Te Anau')
      },
      {
        id: 'm_penguins',
        emoji: '🐧',
        title: '本物のペンギンに会う（南極センター）',
        desc: '空港すぐの南極体験施設！保護されたリトルブルーペンギン（世界最小のペンギン・家族アイコンのモデル♪）の観察に加え、雪上車乗車や氷点下ストーム体験も！',
        where: 'Day 1（International Antarctic Centre）',
        webUrl: 'https://www.iceberg.co.nz/',
        webLabel: '南極センター公式サイト',
        mapUrl: gm('International Antarctic Centre Christchurch')
      },
      {
        id: 'm_oneline',
        emoji: '🚗',
        title: 'NZ名物「1車線橋」を華麗にクリア',
        desc: '南島ドライブの名物・車1台幅の橋！進行方向が赤い小矢印なら譲る、大きい矢印なら優先。助手席や後部座席のみんなで看板コールして盛り上がろう！',
        where: '南島ドライブのあちこち！（NZ辞典に図解あり）',
        webUrl: 'https://www.nzta.govt.nz/roadcode/general-road-code/about-driving/giving-way/one-lane-bridges/',
        webLabel: 'NZ交通局の公式ルール解説',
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
      body: '各スポットの **「📍 Googleマップ」** をタップすると場所詳細が開き、そのまま「経路」1タップで CarPlay ナビを開始できます（日別ページ上部のルート引き出しからは1日の全経由地ルートも開けます！）。出発前に Googleマップアプリで **「ニュージーランド南島」のオフラインマップをダウンロード** しておくと、リンディス峠・アオラキ・バンクス半島などの圏外エリアでもナビが一切途切れず最強です！'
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
