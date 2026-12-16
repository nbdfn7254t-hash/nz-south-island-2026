import { DAYS_PART_1 } from './data-days-1.js?v=20261216c';
import { DAYS_PART_2 } from './data-days-2.js';
import { gmRoute } from './data-extras.js?v=20261216c';

// One-tap multi-stop driving routes for Google Maps / Apple CarPlay (privacy-safe public waypoints)
const DAILY_DRIVE_ROUTES = {
  1: {
    label: '空港 → スーパー → 中心部ルート',
    stops: [
      'Christchurch International Airport',
      'FreshChoice City Market 71 Lichfield Street Christchurch',
      'Cathedral Square Christchurch'
    ]
  },
  2: {
    label: '市内 → 紙の大聖堂 → 舟下り → Sumner → イルミ',
    stops: [
      'Cathedral Square Christchurch',
      'Cardboard Cathedral Christchurch',
      'Antigua Boat Sheds Christchurch',
      'Cave Rock Sumner Beach Christchurch',
      '650 Shands Road Christchurch'
    ]
  },
  3: {
    label: '市内 ⇄ ゴンドラ → Riverside Market',
    stops: [
      'Cathedral Square Christchurch',
      'Christchurch Gondola',
      'Riverside Market Christchurch'
    ]
  },
  4: {
    label: 'CHC → オアマル → モエラキ奇岩 → ダニーデン',
    stops: [
      'Cathedral Square Christchurch',
      'Fat Kiwi Cafe Oamaru',
      'Moeraki Boulders Beach',
      'Dunedin Railway Station',
      'Roslyn Dunedin New Zealand'
    ]
  },
  5: {
    label: 'ダニーデン → テアナウ → 苔の森 → 土ボタル集合場所',
    stops: [
      'Roslyn Dunedin New Zealand',
      'FreshChoice Te Anau',
      'Rainbow Reach Swingbridge Te Anau',
      'RealNZ Visitor Centre Te Anau'
    ]
  },
  7: {
    label: 'テアナウ → Woodstone牧場 → Lake Hayes → アロータウン',
    stops: [
      'Te Anau New Zealand',
      'Woodstone Farm Te Anau Mossburn Highway',
      'Lake Hayes New Zealand',
      'Buckingham Street Arrowtown'
    ]
  },
  9: {
    label: '【車Alt用】アロータウン → QT無料駐車場 → Frankton',
    stops: [
      'Buckingham Street Arrowtown',
      'Boundary Street Car Park Queenstown',
      'Five Mile Shopping Centre Frankton',
      'Buckingham Street Arrowtown'
    ]
  },
  10: {
    label: 'アロータウン → 峠 → ラベンダー → Wildwire → ワナカツリー → 夕食',
    stops: [
      'Buckingham Street Arrowtown',
      'Crown Range Summit Lookout',
      'Wanaka Lavender Farm',
      'Wildwire Wanaka Twin Falls',
      'That Wanaka Tree',
      'Bistro Gentil Wanaka'
    ]
  },
  11: {
    label: 'アロータウン → 果樹園 → 展望台 → アオラキ → フェアリー',
    stops: [
      'Buckingham Street Arrowtown',
      'Mrs Jones Fruit Stall Cromwell',
      'Lindis Pass Viewpoint',
      'Peters Lookout Lake Pukaki',
      'The Old Mountaineers Cafe Mount Cook',
      'Fairlie New Zealand'
    ]
  },
  12: {
    label: 'フェアリー → パイ店 → バークスパス → Mt John → 教会',
    stops: [
      'Fairlie New Zealand',
      'Fairlie Bakehouse',
      'Burkes Pass New Zealand',
      'Astro Cafe Mount John Lake Tekapo',
      'Church of the Good Shepherd Lake Tekapo'
    ]
  },
  13: {
    label: 'フェアリー → ジェラルディン → アルパカ → チーズ工場 → アカロア',
    stops: [
      'Fairlie New Zealand',
      'Barkers Foodstore and Eatery Geraldine',
      'Shamarra Alpacas Akaroa',
      'Barrys Bay Traditional Cheese',
      'Akaroa New Zealand'
    ]
  },
  14: {
    label: 'アカロア ⇄ Fishermans Bay Garden 往復',
    stops: [
      'Akaroa New Zealand',
      'Fishermans Bay Garden Akaroa',
      'Akaroa New Zealand'
    ]
  },
  15: {
    label: 'アカロア → 空港手前給油 → レンタカー返却',
    stops: [
      'Akaroa New Zealand',
      'Z Sawyers Arms Road Christchurch',
      'Christchurch Airport Rental Car Return'
    ]
  }
};

export const TRIP_DAYS = [...DAYS_PART_1, ...DAYS_PART_2].map((d) => {
  const route = DAILY_DRIVE_ROUTES[d.day];
  return route
    ? { ...d, driveRouteUrl: gmRoute(route.stops), driveRouteLabel: route.label }
    : d;
});

export const TRIP_SUMMARY = {
  title: 'NZ南島 家族ロードトリップ',
  subtitle: 'Aotearoa South Island Journal',
  dates: '2026.12.24 Thu – 2027.01.07 Thu',
  nights: '14泊15日',
  totalKm: '約 1,550 km',
  areas: 6
};
