import { DAYS_PART_1 } from './data-days-1.js?v=20261228a';
import { DAYS_PART_2 } from './data-days-2.js?v=20261228a';
import { gm, gmRoute, amRoute } from './data-extras.js?v=20261228a';

// One-tap multi-stop routes with coordinates & leg-by-leg travel times (privacy-safe public waypoints only)
const DAILY_DRIVE_ROUTES = {
  0: {
    mode: 'car',
    modeLabel: '🚗 出発日の空港アクセス（都内 → 成田P1）',
    totalTime: '車 約1時間15分〜1時間45分',
    totalKm: '約70 km',
    label: '都内発（10:00〜10:30目標／11:00最終）→ 成田P1駐車場 → 第1ターミナル南ウイング',
    stops: [
      'Tokyo Station',
      'Shisui PA Eastbound',
      'Narita Airport P1 Parking'
    ],
    points: [
      { name: '東京都心（首都高〜東関東道）', lat: 35.6812, lng: 139.7671 },
      { name: '酒々井PA（必要なら休憩）', lat: 35.7368, lng: 140.2896 },
      { name: '成田空港 P1駐車場（高層立駐 2F–4F予約枠）', lat: 35.7642, lng: 140.3847 },
      { name: '第1ターミナル 南ウイング 4F（NZ航空）', lat: 35.7653, lng: 140.3863 }
    ],
    path: [
      [35.6812, 139.7671],
      [35.6505, 139.8950], // 湾岸線・市川付近
      [35.6470, 140.0410], // 幕張・習志野付近
      [35.6910, 140.1550], // 四街道付近
      [35.7368, 140.2896], // 酒々井PA
      [35.7642, 140.3847], // 成田P1駐車場
      [35.7653, 140.3863]  // 第1ターミナル南ウイング
    ],
    legs: [
      { from: '① 都内（10:00〜10:30目標／11:00最終）', to: '② 酒々井PA（休憩目安）', duration: '約50分〜1時間15分', distance: '55 km', note: '12/23は年末直前の平日。首都高・京葉/湾岸線の渋滞を見込んで早め出発が安心！' },
      { from: '② 酒々井PA', to: '③ 成田空港 P1駐車場（高層立駐2–4F）', duration: '約15分', distance: '15 km', note: '入口で駐車券を取り、予約枠の「緑色のコーン」を外して駐車' },
      { from: '③ 成田P1駐車場', to: '④ 第1ターミナル 南ウイング 4F', duration: '徒歩 約5〜8分', distance: '連絡通路直結', note: 'NZ航空（Dゾーン付近）は13:30チェックイン締切！14:30発✈️' }
    ]
  },
  1: {
    mode: 'car',
    modeLabel: '🚗 今日の移動ルート',
    totalTime: '計 約25分',
    totalKm: '約12 km',
    label: '空港＆南極センター → スーパー → 市内中心部',
    stops: [
      'Christchurch International Airport',
      'FreshChoice City Market 71 Lichfield Street Christchurch',
      'Cathedral Square Christchurch'
    ],
    points: [
      { name: 'CHC空港・南極センター', lat: -43.4894, lng: 172.5322 },
      { name: 'FreshChoice（買出し）', lat: -43.5345, lng: 172.6368 },
      { name: '市内中心部（大聖堂広場）', lat: -43.5310, lng: 172.6366 }
    ],
    legs: [
      { from: '① 空港・南極センター', to: '② FreshChoice（25日分買出し）', duration: '約18分', distance: '10.5 km', note: '南極センターは空港から徒歩すぐ' },
      { from: '② FreshChoice', to: '③ 市内中心部ホテル周辺', duration: '約4分', distance: '1.0 km', note: '夕方は徒歩で街散策＆O.G.Bへ' }
    ]
  },
  2: {
    mode: 'car',
    modeLabel: '🚗 今日の移動ルート',
    totalTime: '計 約1時間05分',
    totalKm: '約46 km',
    label: '市内 → 紙の大聖堂 → 舟下り → Sumner Beach ⇄ イルミ',
    stops: [
      'Cathedral Square Christchurch',
      'Cardboard Cathedral Christchurch',
      'Antigua Boat Sheds Christchurch',
      'Cave Rock Sumner Beach Christchurch',
      '650 Shands Road Christchurch'
    ],
    points: [
      { name: '市内中心部', lat: -43.5310, lng: 172.6366 },
      { name: '紙の大聖堂', lat: -43.5315, lng: 172.6428 },
      { name: 'パンティング乗場', lat: -43.5335, lng: 172.6292 },
      { name: 'Sumner Beach', lat: -43.5698, lng: 172.7623 },
      { name: '650 Shands Rd（イルミ）', lat: -43.5754, lng: 172.4901 }
    ],
    legs: [
      { from: '① 市内中心部', to: '② 紙の大聖堂', duration: '徒歩約7分 / 車3分', distance: '0.8 km' },
      { from: '② 紙の大聖堂', to: '③ パンティング乗場', duration: '約5分', distance: '1.5 km', note: '植物園内も歩いてすぐ' },
      { from: '③ 市内中心部', to: '④ Sumner Beach（往復）', duration: '往復 約40分', distance: '24 km', note: '海沿いの気持ちいいドライブ' },
      { from: '⑤ 夕食後・市内', to: '⑥ 650 Shands Rd（イルミ）', duration: '片道 約18分', distance: '15 km', note: '21:30頃〜ライト巡り' }
    ]
  },
  3: {
    mode: 'car',
    modeLabel: '🚗 午前ゴンドラ往復（午後は完全徒歩＆トラム！）',
    totalTime: '車 計 約30分',
    totalKm: '約20 km',
    label: 'ホテル ⇄ ゴンドラ山麓駅 → 午後は C1 Espresso・買物・トラム・Riverside Market',
    stops: [
      'Cathedral Square Christchurch',
      'Christchurch Gondola',
      'C1 Espresso Christchurch',
      'Riverside Market Christchurch'
    ],
    points: [
      { name: 'ホテル（大聖堂広場・Stop 2）', lat: -43.5310, lng: 172.6366 },
      { name: 'Christchurch Gondola', lat: -43.5724, lng: 172.7073 },
      { name: 'C1 Espresso（ランチ）', lat: -43.5345, lng: 172.6396 },
      { name: 'Riverside Market（Stop 4）', lat: -43.5333, lng: 172.6344 }
    ],
    legs: [
      { from: '① ホテル（10:00発）', to: '② Christchurch Gondola', duration: '車 約15分', distance: '10 km', note: '山頂360度絶景＆Cavendish Bluffs展望ウォーク' },
      { from: '② ゴンドラ山麓駅（12:00発）', to: '① ホテル（バレー駐車）', duration: '車 約15分', distance: '10 km', note: '車を戻して午後は完全徒歩＆トラム！' },
      { from: '① ホテル', to: '③ C1 Espresso → The Crossing → Ballantynes', duration: '徒歩 2〜6分', distance: '市内徒歩圏', note: '一筆書きでボクシングデー買物→ホテルに荷物置き' },
      { from: '① Stop 2（トラム乗車）', to: '④ Riverside Market（Stop 4下車）', duration: 'トラム 1周約50分', distance: '乗降自由', note: 'Stop 18（Rollickin Gelato）途中下車も◎' }
    ]
  },
  4: {
    mode: 'car',
    modeLabel: '🚗 今日の長距離ドライブ',
    totalTime: '計 約4時間40分',
    totalKm: '約360 km',
    label: 'クライストチャーチ → オアマル → モエラキ奇岩 → ダニーデン',
    stops: [
      'Cathedral Square Christchurch',
      'Oamaru Victorian Precinct',
      'Moeraki Boulders Beach',
      'Dunedin Railway Station',
      'Roslyn Dunedin New Zealand'
    ],
    points: [
      { name: 'クライストチャーチ', lat: -43.5310, lng: 172.6366 },
      { name: 'オアマル（ビクトリア街・ランチ）', lat: -45.0975, lng: 170.9708 },
      { name: 'モエラキ奇岩', lat: -45.3452, lng: 170.8261 },
      { name: 'ダニーデン駅', lat: -45.8752, lng: 170.5089 },
      { name: 'ロスリン地区（宿）', lat: -45.8648, lng: 170.4892 }
    ],
    path: [
      [-43.5310, 172.6366],
      [-43.9040, 171.7500], // Ashburton
      [-44.3970, 171.2540], // Timaru
      [-45.0975, 170.9708], // Oamaru
      [-45.3452, 170.8261], // Moeraki
      [-45.4830, 170.7150], // Palmerston
      [-45.8752, 170.5089], // Dunedin Station
      [-45.8648, 170.4892]  // Roslyn
    ],
    legs: [
      { from: '① クライストチャーチ', to: '② オアマル（ビクトリア街・ランチ）', duration: '約3時間05分', distance: '248 km', note: '途中ティマル周辺でトイレ休憩◎' },
      { from: '② オアマル', to: '③ モエラキ・ボルダーズ', duration: '約30分', distance: '38 km', note: '★12:42干潮ドンピシャ狙い！' },
      { from: '③ モエラキ奇岩', to: '④ ダニーデン駅', duration: '約55分', distance: '72 km' },
      { from: '④ ダニーデン中心部', to: '⑤ ロスリン地区（宿）', duration: '約8分', distance: '3 km' }
    ]
  },
  5: {
    mode: 'car',
    modeLabel: '🚗 今日のドライブ（急坂＋博物館＋駅舎・ハイクなし）',
    totalTime: '計 約4時間05分',
    totalKm: '約305 km',
    label: 'ロスリン宿 → 世界一の急坂 → オタゴ博物館 → ダニーデン駅舎 → ゴア（ランチ）→ 🎬 ラムズデンSL → テアナウ宿 → 土ボタル',
    stops: [
      '120 Highgate, Roslyn, Dunedin, New Zealand',
      'Baldwin Street Dunedin',
      'Tuhura Otago Museum Dunedin',
      'Dunedin Railway Station 22 Anzac Avenue Dunedin',
      'Main Street Gore New Zealand',
      'Lumsden Heritage Trust Railway Precinct New Zealand',
      'Tasman Holiday Parks Te Anau 128 Te Anau Terrace',
      'RealNZ Visitor Centre Te Anau'
    ],
    points: [
      { name: 'ロスリン宿（120 Highgate, Roslyn）', lat: -45.8648, lng: 170.4892 },
      { name: 'ボールドウィン・ストリート（急坂）', lat: -45.8492, lng: 170.5345 },
      { name: 'Tūhura オタゴ博物館（無料・屋内）', lat: -45.8656, lng: 170.5110 },
      { name: 'ダニーデン駅舎（22 Anzac Ave）', lat: -45.8752, lng: 170.5089 },
      { name: 'ゴア（ランチ・13:35着目安）', lat: -46.1010, lng: 168.9440 },
      { name: '🎬 Lumsden 旧駅＆SL展示（緑の大草原）', lat: -45.7410, lng: 168.4420 },
      { name: 'テアナウ宿（128 Te Anau Tce）＆スーパー', lat: -45.4150, lng: 167.7186 },
      { name: 'RealNZ 土ボタル乗場（17:25集合）', lat: -45.4143, lng: 167.7145 }
    ],
    path: [
      [-45.8648, 170.4892], // Roslyn (120 Highgate)
      [-45.8492, 170.5345], // Baldwin Street
      [-45.8656, 170.5110], // Otago Museum
      [-45.8752, 170.5089], // Dunedin Railway Station
      [-46.2350, 169.7440], // Balclutha
      [-46.1010, 168.9440], // Gore
      [-45.7410, 168.4420], // Lumsden
      [-45.6760, 168.2480], // Mossburn
      [-45.4150, 167.7186], // Tasman Holiday Parks & FreshChoice Te Anau
      [-45.4143, 167.7145]  // RealNZ
    ],
    legs: [
      { from: '① ロスリン宿（120 Highgate / 10:00発）', to: '② ボールドウィン・ストリート（急坂）', duration: '約10〜12分', distance: '5 km', note: '10:12–10:30 車で坂の下までOK！無理せず写真＆体験' },
      { from: '② ボールドウィン・ストリート', to: '③ Tūhura オタゴ博物館（10:38–11:15）', duration: '約5〜7分', distance: '3 km', note: '入場無料・屋内！翡翠＆モア中心に約35〜40分' },
      { from: '③ オタゴ博物館', to: '④ ダニーデン駅舎（11:20–11:45）', duration: '約5分', distance: '1.7 km', note: 'SH1南下方向でロス0分！外観＆モザイク床を見学' },
      { from: '④ ダニーデン駅舎（11:45発）', to: '⑤ ゴア（ランチ・13:35着目安）', duration: '約1時間50分', distance: '148 km', note: '11:30発に巻けばCafe Ambience(14時迄)で座ってOK！' },
      { from: '⑤ ゴア（14:25発）', to: '⑥ Lumsden 旧駅＆SL展示', duration: '約40分', distance: '58 km', note: '🎬 Gore〜LumsdenはミセスCM風の緑の大草原！無料SL展示あり' },
      { from: '⑥ Lumsden', to: '⑦ テアナウ宿（128 Te Anau Tce / 16:10着）', duration: '約1時間00分', distance: '78 km', note: 'Tasman Holiday Parksチェックイン＋すぐ横FreshChoiceで虫除け＆弁当！' },
      { from: '⑦ テアナウ宿', to: '⑧ RealNZ 乗場（17:25集合）', duration: '約3分', distance: '1.5 km', note: '17:45発 日本語土ボタル洞窟ツアー' }
    ]
  },
  6: {
    mode: 'bus',
    modeLabel: '🚌 専用バス送迎ルート（運転お休み！）',
    totalTime: '片道 約2時間（観光停車込み 終日約11時間）',
    totalKm: '往復 約240 km',
    label: 'テアナウ ⇄ ミラーレイク ⇄ ホマートンネル ⇄ ミルフォード・サウンド',
    stops: [
      'Fiordland National Park Visitor Centre Te Anau',
      'Mirror Lakes Fiordland',
      'Milford Sound Wharf'
    ],
    points: [
      { name: '集合：DOCビジターセンター', lat: -45.4201, lng: 167.7146 },
      { name: 'Mirror Lakes', lat: -45.0282, lng: 168.0093 },
      { name: 'ホマートンネル', lat: -44.7644, lng: 167.9889 },
      { name: 'ミルフォード・サウンド', lat: -44.6716, lng: 167.9255 }
    ],
    legs: [
      { from: '① DOCビジターセンター（08:00発）', to: '② Mirror Lakes', duration: '約50分', distance: '56 km', note: '絶景ハイウェイを大型ガラスルーフバスで北上' },
      { from: '② Mirror Lakes', to: '③ ホマートンネル', duration: '約45分', distance: '44 km', note: '岩山を貫く長さ1.2kmのトンネル' },
      { from: '③ ホマートンネル', to: '④ ミルフォード・サウンド桟橋', duration: '約25分', distance: '18 km', note: 'クルーズ＆ショートウォーク後、19:00頃テアナウ帰着' }
    ]
  },
  7: {
    mode: 'car',
    modeLabel: '🚗 今日のドライブ（朝イチ苔の森確定！）',
    totalTime: '計 約2時間50分',
    totalKm: '約205 km',
    label: 'テアナウ → 🌿 Rainbow Reach苔の森（確定）→ Woodstone牧場 → 🎬 キングストン（草原×線路）→ アロータウン',
    stops: [
      'Te Anau New Zealand',
      'Rainbow Reach Swingbridge Te Anau',
      'Woodstone Farm Te Anau Mossburn Highway',
      'The Kingston Flyer 221 Kent Street Kingston New Zealand',
      'Lake Hayes New Zealand',
      'Buckingham Street Arrowtown'
    ],
    points: [
      { name: 'テアナウ', lat: -45.4145, lng: 167.7180 },
      { name: '🌿 Rainbow Reach 苔の森（08:15確定）', lat: -45.4956, lng: 167.6484 },
      { name: 'Woodstone 牧場（10:20集合）', lat: -45.4235, lng: 167.7850 },
      { name: '🎬 Kingston駅（草原×線路フォト）', lat: -45.3322, lng: 168.7165 },
      { name: "Devil's Staircase 展望", lat: -45.1880, lng: 168.7580 },
      { name: 'Lake Hayes', lat: -44.9776, lng: 168.8108 },
      { name: 'アロータウン中心部', lat: -44.9410, lng: 168.8360 }
    ],
    path: [
      [-45.4145, 167.7180],
      [-45.4956, 167.6484], // Rainbow Reach (confirmed morning hike!)
      [-45.4235, 167.7850], // Woodstone Farm
      [-45.6760, 168.2480], // Mossburn
      [-45.5050, 168.5740], // Athol
      [-45.4320, 168.6780], // Fairlight (SH6沿い草原×線路)
      [-45.3322, 168.7165], // Kingston Station
      [-45.1880, 168.7580], // Devil's Staircase
      [-45.0150, 168.7440], // Frankton
      [-44.9776, 168.8108], // Lake Hayes
      [-44.9410, 168.8360]  // Arrowtown
    ],
    legs: [
      { from: '① テアナウ（08:00発）', to: '② Rainbow Reach 苔の森（確定ハイク）', duration: '約15分', distance: '12 km', note: '🌿 08:15–09:45 吊り橋＆苔の森ブナ原生林を満喫！' },
      { from: '② Rainbow Reach（09:50発）', to: '③ Woodstone Farm（10:20集合）', duration: '約20分', distance: '19 km', note: '10:30〜12:00 羊の毛刈り＆牧羊犬ショー' },
      { from: '③ Woodstone Farm', to: '④ Kingston駅（Fairlight経由）', duration: '約1時間15分', distance: '102 km', note: '🎬 Fairlight〜Kingston間は草原×真っ直ぐな線路のCM風ビュー！駅舎で5分写真◎' },
      { from: '④ Kingston駅', to: "⑤ Devil's Staircase 展望", duration: '約15分', distance: '18 km', note: 'ワカティプ湖畔の絶景ロード！' },
      { from: "⑤ Devil's Staircase", to: '⑥ Lake Hayes → ⑦ アロータウン', duration: '約48分', distance: '58 km' }
    ]
  },
  8: {
    mode: 'bike',
    modeLabel: '🚲 サイクリング＆シャトルルート（車お休み！）',
    totalTime: '自転車 のんびり3〜4時間 ＋ シャトル20分',
    totalKm: '自転車 約16〜20 km',
    label: 'アロータウン → 吊り橋ルート → カワラウ橋 → ギブストン渓谷 → シャトル帰還',
    stops: [
      'Arrowtown Bike Hire',
      'AJ Hackett Bungy Kawarau Bridge',
      'Gibbston Valley Winery'
    ],
    points: [
      { name: 'Arrowtown Bike Hire', lat: -44.9415, lng: 168.8358 },
      { name: 'カワラウ・バンジー橋', lat: -45.0085, lng: 168.8980 },
      { name: 'ギブストン渓谷ワイナリー群', lat: -45.0218, lng: 168.9485 }
    ],
    legs: [
      { from: '① Arrowtown Bike Hire（09:00発）', to: '② カワラウ・バンジー橋', duration: '自転車 約45〜60分', distance: '約8 km', note: 'アロー川の吊り橋が連続する爽快トレイル！' },
      { from: '② カワラウ・バンジー橋', to: '③ ギブストン渓谷（ランチ＆散策）', duration: '自転車 約30〜45分', distance: '約7 km', note: 'ぶどう畑の間を気持ちよく走行' },
      { from: '③ ギブストン渓谷（16:30発）', to: '① アロータウン帰還', duration: 'シャトル 約20分', distance: '約14 km', note: '上り坂は漕がずに専用シャトルで楽々帰還！' }
    ]
  },
  9: {
    mode: 'bus',
    modeLabel: '🚌 直通バス / 🚗 車Alt ルート',
    totalTime: '片道 約21〜30分（車 約25分）',
    totalKm: '片道 約20 km',
    label: 'アロータウン ⇄ クイーンズタウン中心部（車Alt時は Frankton 寄り道可）',
    stops: [
      'Buckingham Street Arrowtown',
      'Boundary Street Car Park Queenstown',
      'Five Mile Shopping Centre Frankton',
      'Buckingham Street Arrowtown'
    ],
    points: [
      { name: 'アロータウン（Ramshaw Ln）', lat: -44.9417, lng: 168.8342 },
      { name: 'Frankton モール（車Alt）', lat: -45.0150, lng: 168.7440 },
      { name: 'クイーンズタウン中心部', lat: -45.0312, lng: 168.6626 }
    ],
    legs: [
      { from: '① アロータウン', to: '③ クイーンズタウン中心部（往路）', duration: 'バス 21〜30分 / 車 25分', distance: '20 km', note: 'Orbus Route 4 は約1時間おき運行' },
      { from: '③ クイーンズタウン中心部', to: '② Frankton モール（車Alt帰り道）', duration: '約12分', distance: '8 km', note: 'スーパー New World や大型モールあり' },
      { from: '② Frankton', to: '① アロータウン', duration: '約15分', distance: '12 km' }
    ]
  },
  10: {
    mode: 'car',
    modeLabel: '🚗 今日のワナカ往復ドライブ',
    totalTime: '計 約2時間50分',
    totalKm: '約165 km',
    label: 'アロータウン → クラウンレンジ峠 → ラベンダー → Wildwire → ワナカツリー → 帰還',
    stops: [
      'Buckingham Street Arrowtown',
      'Crown Range Summit Lookout',
      'Wanaka Lavender Farm',
      'Wildwire Wanaka Twin Falls',
      'That Wanaka Tree',
      'Bistro Gentil Wanaka'
    ],
    points: [
      { name: 'アロータウン', lat: -44.9410, lng: 168.8360 },
      { name: 'クラウンレンジ峠展望台', lat: -44.9803, lng: 168.9380 },
      { name: 'Wānaka Lavender Farm', lat: -44.7068, lng: 169.1726 },
      { name: 'Wildwire 滝登り', lat: -44.5446, lng: 169.0056 },
      { name: '#ThatWanakaTree / 夕食', lat: -44.6992, lng: 169.1180 }
    ],
    path: [
      [-44.9410, 168.8360],
      [-44.9803, 168.9380], // Crown Range Summit
      [-44.8780, 169.0050], // Cardrona
      [-44.7068, 169.1726], // Lavender Farm
      [-44.6992, 169.1180], // Wanaka town
      [-44.5446, 169.0056], // Wildwire Twin Falls
      [-44.6992, 169.1180]  // Back to ThatWanakaTree & Bistro Gentil
    ],
    legs: [
      { from: '① アロータウン', to: '② クラウンレンジ峠展望台', duration: '約20分', distance: '16 km', note: '標高1,121m・NZ最高地点の幹線道路！' },
      { from: '② クラウンレンジ峠', to: '③ Wānaka Lavender Farm', duration: '約40分', distance: '42 km', note: 'Cardrona Hotel通過・1月初旬満開ピーク💜' },
      { from: '③ ワナカ中心部', to: '④ Wildwire Twin Falls（13:50集合）', duration: '約25分', distance: '22 km', note: '13:15出発厳守！' },
      { from: '④ Wildwire', to: '⑤ #ThatWanakaTree ＆ Bistro Gentil', duration: '約22分', distance: '19 km', note: '夕暮れのベストタイム！' },
      { from: '⑤ ワナカ（夕食後）', to: '① アロータウン帰還', duration: '約1時間05分', distance: '65 km', note: 'クラウンレンジ峠経由で帰還' }
    ]
  },
  11: {
    mode: 'car',
    modeLabel: '🚗 今日の絶景アルプス・ドライブ',
    totalTime: '計 約4時間15分',
    totalKm: '約315 km',
    label: 'アロータウン → 果樹園 → リンディス峠 → プカキ湖 → アオラキ → フェアリー',
    stops: [
      'Buckingham Street Arrowtown',
      'Mrs Jones Fruit Stall Cromwell',
      'Lindis Pass Viewpoint',
      'Peters Lookout Lake Pukaki',
      'The Old Mountaineers Cafe Mount Cook',
      'Fairlie New Zealand'
    ],
    points: [
      { name: 'アロータウン', lat: -44.9410, lng: 168.8360 },
      { name: "Mrs Jones' 果樹園", lat: -45.0445, lng: 169.1740 },
      { name: 'リンディス峠展望台', lat: -44.5880, lng: 169.6440 },
      { name: "Peter's Lookout", lat: -44.0793, lng: 170.1190 },
      { name: 'アオラキ（Mt Cook）', lat: -43.7347, lng: 170.0962 },
      { name: 'フェアリー（宿）', lat: -44.1010, lng: 170.8290 }
    ],
    path: [
      [-44.9410, 168.8360],
      [-45.0218, 168.9485], // Gibbston
      [-45.0445, 169.1740], // Mrs Jones
      [-44.8350, 169.4120], // Tarras
      [-44.5880, 169.6440], // Lindis Pass
      [-44.4910, 169.9700], // Omarama
      [-44.2580, 170.0980], // Twizel
      [-44.1810, 170.1570], // Pukaki South
      [-44.0793, 170.1190], // Peter's Lookout
      [-43.7347, 170.0962], // Aoraki
      [-44.1810, 170.1570], // Back to Pukaki South
      [-44.0046, 170.4771], // Lake Tekapo
      [-44.1010, 170.8290]  // Fairlie
    ],
    legs: [
      { from: '① アロータウン', to: "② Mrs Jones' 果樹園（クロムウェル）", duration: '約35分', distance: '42 km', note: '旬チェリー＆リアルフルーツアイス！' },
      { from: "② Mrs Jones'", to: '③ リンディス峠展望台', duration: '約50分', distance: '68 km', note: '黄金のタソック草原峠' },
      { from: '③ リンディス峠', to: "④ Peter's Lookout（プカキ湖）", duration: '約55分', distance: '76 km', note: 'ターコイズ湖×雪山の絵画ビュー' },
      { from: "④ Peter's Lookout", to: '⑤ アオラキ（昼食＆ハイキング）', duration: '約30分', distance: '38 km' },
      { from: '⑤ アオラキ', to: '⑥ フェアリー（宿・星空特等席）', duration: '約1時間25分', distance: '115 km', note: '途中テカポのスーパー（21時迄）で夕飯調達も◎' }
    ]
  },
  12: {
    mode: 'car',
    modeLabel: '🚗 今日の乗馬＆テカポ往復ドライブ',
    totalTime: '計 約1時間50分',
    totalKm: '約130 km',
    label: 'フェアリー → Real Kiwi乗馬 → バークスパス → Mt John → 教会 → フェアリー',
    stops: [
      'Fairlie Bakehouse',
      'Real Kiwi Horse Trekking 23 Awarima Road Fairlie',
      'Burkes Pass New Zealand',
      'Astro Cafe Mount John Lake Tekapo',
      'Church of the Good Shepherd Lake Tekapo'
    ],
    points: [
      { name: 'フェアリー＆パイ店', lat: -44.1010, lng: 170.8290 },
      { name: 'Real Kiwi 乗馬牧場（09:45集合）', lat: -43.9630, lng: 170.8580 },
      { name: 'バークス・パス', lat: -44.0933, lng: 170.6050 },
      { name: 'Mt John 山頂カフェ（15時迄）', lat: -43.9854, lng: 170.4648 },
      { name: '善き羊飼いの教会・湖畔', lat: -44.0033, lng: 170.4824 }
    ],
    path: [
      [-44.1010, 170.8290], // Fairlie Bakehouse
      [-44.0400, 170.8600], // Clayton Road
      [-43.9630, 170.8580], // Real Kiwi Horse Trekking
      [-44.0400, 170.8600], // back toward SH8
      [-44.1010, 170.8290], // Fairlie
      [-44.0933, 170.6050], // Burkes Pass
      [-43.9854, 170.4648], // Mt John
      [-44.0033, 170.4824]  // Church of the Good Shepherd
    ],
    legs: [
      { from: '① フェアリー（Fairlie Bakehouse・09:15頃発）', to: '② Real Kiwi 乗馬牧場（09:45集合）', duration: '約15〜20分', distance: '17 km', note: 'SH79→Clayton Rd→Clayton Settlement Rd経由' },
      { from: '② Real Kiwi 乗馬牧場（12:15頃発）', to: '③ バークス・パス', duration: '約30分', distance: '36 km', note: '2時間乗馬（10:00–12:00）後にテカポ方面へ！' },
      { from: '③ バークス・パス', to: '④ Mt John 山頂 / Astro Café', duration: '約22分', distance: '24 km', note: '⚠️カフェ15:00閉店・山頂道16:00迄なので最優先！' },
      { from: '④ Mt John 山頂', to: '⑤ 善き羊飼いの教会・テカポ湖畔', duration: '約12分', distance: '8 km', note: 'フリスビーゴルフも湖畔すぐ' },
      { from: '⑤ テカポ湖畔', to: '① フェアリー（宿）へ戻る', duration: '約32分', distance: '43 km', note: '22:15〜裏庭で月10%の天の川鑑賞！' }
    ]
  },
  13: {
    mode: 'car',
    modeLabel: '🚗 今日のバンクス半島ドライブ',
    totalTime: '計 約3時間35分',
    totalKm: '約255 km',
    label: 'フェアリー → ジェラルディン → アルパカ牧場 → チーズ工場 → アカロア',
    stops: [
      'Fairlie New Zealand',
      'Barkers Foodstore and Eatery Geraldine',
      'Shamarra Alpacas Akaroa',
      'Barrys Bay Traditional Cheese',
      'Akaroa New Zealand'
    ],
    points: [
      { name: 'フェアリー', lat: -44.1010, lng: 170.8290 },
      { name: "Barker's（ジェラルディン）", lat: -44.0928, lng: 171.2452 },
      { name: 'Shamarra アルパカ牧場', lat: -43.8165, lng: 172.9006 },
      { name: 'Barrys Bay チーズ工場', lat: -43.7662, lng: 172.9125 },
      { name: 'アカロア中心部', lat: -43.8035, lng: 172.9685 }
    ],
    path: [
      [-44.1010, 170.8290],
      [-44.0928, 171.2452], // Geraldine
      [-43.9040, 171.7500], // Ashburton
      [-43.7550, 172.0230], // Rakaia
      [-43.6400, 172.4850], // Lincoln
      [-43.7700, 172.7890], // Little River
      [-43.7490, 172.8720], // Hilltop
      [-43.8165, 172.9006], // Shamarra
      [-43.7662, 172.9125], // Barrys Bay
      [-43.8035, 172.9685]  // Akaroa
    ],
    legs: [
      { from: '① フェアリー（09:00発）', to: "② Barker's（ジェラルディン）", duration: '約35分', distance: '43 km', note: 'ジャム試食＆ブランチ休憩' },
      { from: '② ジェラルディン', to: '③ Shamarra アルパカ（12:50集合）', duration: '約2時間35分', distance: '192 km', note: '10:45頃出発で余裕到着！' },
      { from: '③ Shamarra アルパカ', to: '④ Barrys Bay チーズ工場', duration: '約12分', distance: '9 km', note: '火曜はチーズ製造日！' },
      { from: '④ Barrys Bay', to: '⑤ アカロア（2連泊）', duration: '約12分', distance: '11 km' }
    ]
  },
  14: {
    mode: 'car',
    modeLabel: '🚗 今日のドライブ（庭園往復）',
    totalTime: '往復 約40分',
    totalKm: '約26 km',
    label: 'アカロア中心部 ⇄ Fishermans Bay Garden 往復',
    stops: [
      'Akaroa New Zealand',
      'Fishermans Bay Garden Akaroa',
      'Akaroa New Zealand'
    ],
    points: [
      { name: 'アカロア中心部・イルカ桟橋', lat: -43.8058, lng: 172.9680 },
      { name: 'Fishermans Bay Garden', lat: -43.8355, lng: 173.0638 }
    ],
    legs: [
      { from: '① アカロア中心部', to: '② Fishermans Bay Garden（14:00）', duration: '約20分', distance: '13 km', note: '絶景の峠＆海沿いワインディング（現金50 NZD必須！）' },
      { from: '② Fishermans Bay Garden', to: '① アカロア中心部（お土産巡り）', duration: '約20分', distance: '13 km', note: '15:50街着→17:00閉店前にお土産コンプリート！' }
    ]
  },
  15: {
    mode: 'car',
    modeLabel: '🚗 帰国日ドライブ（空港へ）',
    totalTime: '計 約1時間35分',
    totalKm: '約88 km',
    label: 'アカロア → 空港手前給油 → クライストチャーチ空港返却',
    stops: [
      'Akaroa New Zealand',
      'Z Sawyers Arms Road Christchurch',
      'Christchurch Airport Rental Car Return'
    ],
    points: [
      { name: 'アカロア中心部', lat: -43.8035, lng: 172.9685 },
      { name: 'Z Sawyers Arms（給油）', lat: -43.4810, lng: 172.5675 },
      { name: 'CHC空港 レンタカー返却', lat: -43.4894, lng: 172.5322 }
    ],
    path: [
      [-43.8035, 172.9685],
      [-43.7662, 172.9125], // Barrys Bay
      [-43.7700, 172.7890], // Little River
      [-43.6580, 172.5560], // Tai Tapu
      [-43.4810, 172.5675], // Z Sawyers Arms
      [-43.4894, 172.5322]  // CHC Airport
    ],
    legs: [
      { from: '① アカロア（07:30目標発）', to: '② Z Sawyers Arms（満タン給油）', duration: '約1時間25分', distance: '83 km', note: 'バンクス半島の峠道はカーブ多めなので早め出発が安心' },
      { from: '② ガソリンスタンド', to: '③ CHC空港 レンタカー返却（09:30頃）', duration: '約7分', distance: '4.5 km', note: '12:05 成田直行便へ余裕チェックイン✈️' }
    ]
  }
};

const STAYS_BY_GROUP = {
  chc: {
    name: 'Distinction Christchurch Hotel',
    type: 'ホテル',
    address: '14 Cathedral Square, Christchurch Central',
    desc: '大聖堂広場すぐの4.5つ星ホテル！1階 Gumption 朝食付き（6:00–10:00）。トラム・大聖堂・エイボン川まで徒歩圏の超好立地。',
    webUrl: 'https://www.distinctionhotelschristchurch.co.nz/',
    webLabel: 'ホテル公式を見る',
    mapUrl: gm('Distinction Christchurch Hotel 14 Cathedral Square Christchurch')
  },
  dud: {
    name: 'Spacious 3-Bedroom Home in Roslyn with Views',
    type: 'Airbnb（一軒家）',
    address: '120 Highgate, Roslyn, Dunedin',
    desc: 'ダニーデン市街と海を見渡す高台・Roslyn地区の広々3ベッドルーム一軒家。スーパーやカフェもすぐ近くで家族みんなでのんびり！',
    webUrl: 'https://www.airbnb.jp/rooms/1024026467147398610',
    webLabel: 'Airbnbで宿を見る',
    mapUrl: gm('120 Highgate, Roslyn, Dunedin, New Zealand')
  },
  teanau: {
    name: 'Tasman Holiday Parks - Te Anau',
    type: 'ホリデーパーク',
    address: '128 Te Anau Terrace, Te Anau',
    desc: 'テアナウ湖畔すぐ目の前＆FreshChoiceスーパー徒歩圏！自炊設備も充実していて、ミルフォード＆土ボタルの拠点に最高。',
    webUrl: 'https://tasmanholidayparks.com/south-island/southland/te-anau/',
    webLabel: '公式サイトを見る',
    mapUrl: gm('Tasman Holiday Parks Te Anau 128 Te Anau Terrace')
  },
  arrowtown: {
    name: 'Cute 60s Cottage right in the village',
    type: 'Airbnb（コテージ）',
    address: '72 Buckingham Street, Arrowtown',
    desc: '絵本みたいなアロータウンのメイン通り沿い！自転車レンタル店・カフェ・パブまで徒歩1分の可愛い60年代コテージ。',
    webUrl: 'https://www.airbnb.jp/rooms/1257010637789732015',
    webLabel: 'Airbnbで宿を見る',
    mapUrl: gm('72 Buckingham Street, Arrowtown, New Zealand')
  },
  mackenzie: {
    name: 'Casa Sol',
    type: 'Airbnb（一軒家）',
    address: '2 School Road, Fairlie',
    desc: 'フェアリー中心部＆名物パイ店すぐ近くのモダンな3ベッドルーム一軒家。夜は裏庭から光害ほぼゼロの満天の天の川！',
    webUrl: 'https://www.airbnb.jp/rooms/1338540359955233518',
    webLabel: 'Airbnbで宿を見る',
    mapUrl: gm('2 School Road, Fairlie, New Zealand')
  },
  akaroa: {
    name: 'Beaufort House Akaroa',
    type: 'ブティック B&B',
    address: '42 Rue Grehan, Akaroa',
    desc: '1878年築の歴史あるエレガントなブティックB&B！緑豊かな庭園と海景色、夕方のワイン＆カナッペ＆手作り朝食が自慢。',
    webUrl: 'https://www.beauforthouse.co.nz/',
    webLabel: 'B&B公式を見る',
    mapUrl: gm('Beaufort House 42 Rue Grehan Akaroa')
  }
};

export const STAY_GROUPS = [
  { id: 'departure', label: '出発（成田）',       overviewLabel: '出発日（都内 → 成田P1 → 機内泊）',     nights: '機内泊', dates: '12/23',       color: '#4B5B6B', days: [0] },
  { id: 'chc',       label: 'クライストチャーチ', overviewLabel: 'クライストチャーチ（3連泊）',          nights: '3泊',    dates: '12/24–12/26', color: '#0B6E75', days: [1, 2, 3] },
  { id: 'dud',       label: 'ダニーデン',         overviewLabel: 'ダニーデン（1泊）',                    nights: '1泊',    dates: '12/27',       color: '#2E6F5E', days: [4] },
  { id: 'teanau',    label: 'テアナウ',           overviewLabel: 'テアナウ（2連泊・ミルフォード拠点）',  nights: '2泊',    dates: '12/28–12/29', color: '#1E7E6C', days: [5, 6] },
  { id: 'arrowtown', label: 'アロータウン',       overviewLabel: 'アロータウン（4連泊・QT/ワナカ拠点）', nights: '4泊',    dates: '12/30–1/2',   color: '#B56E2A', days: [7, 8, 9, 10] },
  { id: 'mackenzie', label: 'フェアリー',         overviewLabel: 'フェアリー（2連泊・アオラキ/テカポ拠点）', nights: '2泊', dates: '1/3–1/4',    color: '#1F5E85', days: [11, 12] },
  { id: 'akaroa',    label: 'アカロア',           overviewLabel: 'アカロア（2連泊）',                    nights: '2泊',    dates: '1/5–1/6',     color: '#A84A57', days: [13, 14] },
  { id: 'return',    label: '帰国',               overviewLabel: '帰国日（CHC → 成田P1出庫）',           nights: '帰国日', dates: '1/7',         color: '#6B5E52', days: [15] }
].map((g) => ({
  ...g,
  stay: STAYS_BY_GROUP[g.id] || null
}));

export const ACCOMMODATIONS = STAY_GROUPS
  .filter((g) => g.stay)
  .map((g, idx) => ({
    order: idx + 1,
    groupId: g.id,
    areaLabel: g.label,
    nights: g.nights,
    dates: g.dates,
    color: g.color,
    days: g.days,
    firstDay: g.days[0],
    ...g.stay
  }));

export const TRIP_DAYS = [...DAYS_PART_1, ...DAYS_PART_2].map((d) => {
  const route = DAILY_DRIVE_ROUTES[d.day];
  const stayGroup = STAY_GROUPS.find((g) => g.stay && g.days.includes(d.day));
  const stayInfo = stayGroup
    ? {
        ...stayGroup.stay,
        nights: stayGroup.nights,
        nightIndex: stayGroup.days.indexOf(d.day) + 1,
        totalNights: stayGroup.days.length,
        dates: stayGroup.dates
      }
    : null;
  return {
    ...d,
    ...(stayInfo ? { stayInfo, stayMapUrl: stayInfo.mapUrl } : {}),
    ...(route
      ? {
          driveRouteUrl: gmRoute(route.stops),
          appleDriveRouteUrl: amRoute(route.stops),
          driveRouteLabel: route.label,
          driveRouteDetail: route
        }
      : {})
  };
});

export const TRIP_SUMMARY = {
  title: 'NZ南島 家族ロードトリップ',
  subtitle: 'Aotearoa South Island Journal',
  dates: '2026.12.23 Wed – 2027.01.07 Thu',
  nights: '15泊16日（機内1泊＋NZ14泊）',
  totalKm: '約 1,550 km',
  areas: 6
};
