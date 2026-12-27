// Days 1–8 Itinerary Data (Christchurch, Dunedin, Te Anau & Milford, Arrowtown)
// Privacy-safe: zero personal names, zero booking refs, zero private street addresses.
// Every spot/cafe/restaurant/shop includes a clickable Google Maps link!
import { gm } from './data-extras.js';

export const DAYS_PART_1 = [
  {
    day: 0,
    date: '2026年12月23日（水）',
    dateShort: '12/23 水',
    badge: '出発日・機内泊',
    areaId: 'departure',
    areaShort: '東京 → 成田 → 機内',
    title: 'いよいよNZへ出発！都内発 → 成田P1駐車 → オークランド経由で南島へ',
    driveInfo: '都内 → 成田空港 P1駐車場（約70km / 通常約1時間15分・渋滞時1時間45分）',
    stayLabel: '機内泊（成田 14:30発 → オークランド経由 → 翌08:10 CHC着）',
    stayMapUrl: gm('Narita International Airport Terminal 1'),
    highlight: '都内は 10:00〜10:30 出発目標（遅くとも 11:00 最終ライン）！車は成田P1高層立駐の予約枠（緑のコーン）へ。',
    timeline: [
      {
        time: '10:00–10:30目標（⚠️11:00最終ライン！）',
        title: '都内を出発 → 成田国際空港（P1駐車場）へ',
        type: 'important',
        desc: '14:30発の国際線（チェックイン締切は出発60分前＝13:30）。12/23（水）は年末直前の平日で首都高・湾岸線・東関東道が混みやすいため、最大1時間45分を見込んで【10:00〜10:30出発目標／遅くとも11:00までに出発】が安心ライン！出発前にパスポート5人分・NZeTA・NZTD・国際運転免許証＆日本の免許証を全員で最終指差し確認！',
        mapUrl: gm('Narita Airport P1 Parking')
      },
      {
        time: '11:45–12:30頃',
        title: '成田空港「P1駐車場（高層立駐 2F〜4F 予約枠）」へ入庫【予約済】',
        type: 'booked',
        desc: '予約枠：12/23 12:30 〜 1/7 21:00（※予約番号は右上の🔒親専用モード内）。入口ゲートで通常の駐車券を受け取り、高層立体駐車場（2F・3F・4F）へ進みます。予約専用スペースの「緑色のコーン」を外して駐車（番号指定なし・出庫時はコーンを戻す）。駐車券は帰国時まで絶対に失くさないよう保管！第1ターミナルへ直結（徒歩約5〜8分）。',
        mapUrl: gm('Narita Airport P1 Parking'),
        webUrl: 'https://parking.narita-airport.jp/ja/guide',
        webLabel: '成田P1駐車場 公式入庫ガイド'
      },
      {
        time: '12:15–13:00',
        title: '第1ターミナル 南ウイング 4F｜ニュージーランド航空 チェックイン＆手荷物預け',
        type: 'move',
        desc: 'ニュージーランド航空は「第1ターミナル 南ウイング 4F（Dゾーン付近）」。前日にオンラインチェックインを済ませておくと、自動チェックイン機でタグ印刷 → 自動手荷物預け入れ機で超スムーズ！日本用の厚手コートはスーツケースへしまうかコンパクトにまとめよう。',
        mapUrl: gm('Narita International Airport Terminal 1 South Wing'),
        webUrl: 'https://www.airnewzealand.jp/international-check-in',
        webLabel: 'NZ航空 国際線チェックイン案内'
      },
      {
        time: '13:00–14:00',
        title: '保安検査・出国審査 → ゲート前で軽食＆お水調達',
        type: 'meal',
        desc: '5人分の出国手続きを済ませて搭乗ゲートへ。離陸後の機内食まで少し時間があるので、軽めのランチやスナック、機内用のペットボトル水を制限エリア内で買っておくと快適！',
        mapUrl: gm('Narita International Airport Terminal 1')
      },
      {
        time: '14:30発 → 翌05:00着（NZ時間）',
        title: '成田国際空港（NRT）発 → オークランド空港（AKL）着【予約済】',
        type: 'booked',
        desc: 'ニュージーランド航空で真夏の南半球へ（飛行時間 約10時間30分／時差＋4時間）。機内エンターテインメントを楽しみつつ、到着が早朝5:00なので機内でしっかり睡眠をとっておくと初日から元気いっぱい！',
        mapUrl: gm('Auckland Airport'),
        webUrl: 'https://www.airnewzealand.jp/',
        webLabel: 'ニュージーランド航空 公式'
      },
      {
        time: '翌05:00–06:45（乗継 1時間45分）',
        title: '【重要】オークランド空港（AKL）入国審査・検疫 ＆ 国内線乗継',
        type: 'important',
        desc: '①NZ入国審査 → ②預け荷物を一度すべて受取 → ③世界一厳しいNZバイオセキュリティ検疫（食べ物・常備薬・ハイキング靴の泥チェック！迷ったら必ず「申告あり」へ）→ ④国内線トランスファーデスクで荷物再預け → ⑤無料シャトルバスまたは緑のライン沿い徒歩約10分で国内線ターミナルへ移動！',
        mapUrl: gm('Auckland Airport Domestic Terminal'),
        webUrl: 'https://www.aucklandairport.co.nz/information/terminal-transfer',
        webLabel: 'AKL 国際線→国内線 乗継ガイド'
      },
      {
        time: '翌06:45発 → 08:10着',
        title: 'オークランド（AKL）発 → クライストチャーチ（CHC）着（NZ519便）【予約済】',
        type: 'booked',
        desc: '国内線で約1時間25分のフライト。晴れていれば機窓から雪を頂いたサザンアルプスの絶景が見えてきます！到着したらそのまま Day 1（国際南極センター）へGO！',
        mapUrl: gm('Christchurch International Airport')
      }
    ],
    voteGroups: [],
    cultureColumn: {
      title: '世界一きびしい！NZ空港の「検疫ビーグル犬」とバイオセキュリティ',
      body: 'ニュージーランドは数千万年もの間ほかの大陸から離れて進化したため、固有の鳥（キーウィなど）や森を守るために世界最高レベルの検疫を行っています。オークランド空港では可愛いビーグル犬が荷物のにおいをチェック！食品（お菓子や常備薬も含む）やトレッキング靴を持っているときは、隠さず正直に「申告あり（Declare）」レーンに進むのが鉄則です。ちゃんと申告すれば問題ないものは笑顔で通してもらえますが、無申告で見つかると400 NZDの即罰金なので要注意！'
    },
    nextDayPrep: [
      { id: 'prep_d0_1', text: 'パスポート5人分・NZeTA承認済・NZTD（NZデジタル入国申告・出発24時間前〜登録可）を全員分完了！' },
      { id: 'prep_d0_2', text: '日本の運転免許証 ＋ 国際運転免許証（IDP） ＋ 予約クレカ（運転者名義）を手荷物に入れた！' },
      { id: 'prep_d0_3', text: 'オンラインチェックイン（出発24時間前〜）＆ Googleマップ「ニュージーランド南島」オフライン地図をiPhoneにDL済！' },
      { id: 'prep_d0_4', text: 'ハイキング靴・スニーカーの靴底に泥や草がついていないかチェック（NZ検疫対策）' },
      { id: 'prep_d0_5', text: '成田P1の駐車券は帰国日（1/7）まで財布や専用ポーチに厳重保管！' }
    ]
  },

  {
    day: 1,
    date: '2026年12月24日（木）',
    dateShort: '12/24 木',
    badge: 'クリスマスイブ',
    areaId: 'chc',
    areaShort: 'クライストチャーチ',
    title: '南極センターから始まる、真夏のクリスマスイブ',
    driveInfo: '空港 → 南極センター（徒歩）→ 市内中心部（約20分 / 11km）',
    stayLabel: 'クライストチャーチ中心部ホテル（3連泊）',
    stayMapUrl: gm('Cathedral Square Christchurch'),
    highlight: '真夏に南極の氷点下＆ペンギン体験！夜はキャンドルライト・キャロルでNZのクリスマスを実感',
    timeline: [
      {
        time: '08:10',
        title: 'クライストチャーチ空港 到着',
        type: 'move',
        desc: 'オークランド乗継を経ていよいよ南島上陸！まずはレンタカーを借りる前に、空港直結エリアの南極センターへ直行します。',
        mapUrl: gm('Christchurch International Airport')
      },
      {
        time: '09:00–11:15',
        title: '国際南極センター（International Antarctic Centre）',
        type: 'activity',
        desc: '空港からすぐ！荷物預かりもできて便利。雪上車ハグランド乗車、氷点下ストーム体験、保護されたリトルブルーペンギン🐧の観察を楽しもう！',
        mapUrl: gm('International Antarctic Centre Christchurch'),
        webUrl: 'https://www.iceberg.co.nz/'
      },
      {
        time: '11:30頃',
        title: 'レンタカー受取 ＆ 市内へ移動',
        type: 'move',
        desc: '空港カウンターでピックアップ（12:00前までに受取）。まずは左側通行とラウンドアバウトに慣れながら市内中心部へ！',
        mapUrl: gm('Christchurch Airport Rental Car Return')
      },
      {
        time: '12:15頃',
        title: 'ランチ（下の候補からみんなで投票！）',
        type: 'vote',
        desc: 'クリスマスイブ営業のカフェか、みんなで好きなものを選べるマーケットへ。',
        mapUrl: gm('Riverside Market Christchurch')
      },
      {
        time: '14:00頃【必須】',
        title: 'FreshChoice City Market で「25日分」の買い出し',
        type: 'important',
        desc: '明日12/25はスーパーや飲食店がほぼ休業！明日の軽ランチ用フルーツ・パン・軽食・飲み物を必ずここで確保しておきます。',
        mapUrl: gm('FreshChoice City Market 71 Lichfield Street Christchurch')
      },
      {
        time: '14:45–17:30',
        title: '中心部クリスマスイブ散策（タップで地図）',
        type: 'spot',
        desc: '美しい建築の中央図書館 Tūranga（18:00閉館、25・26日休館）、老舗百貨店 Ballantynes のクリスマスウィンドウ、大聖堂広場ツリー、パステルカラーの New Regent Street をぶらり散策。',
        links: [
          { label: 'Tūranga 図書館', mapUrl: gm('Turanga Library Christchurch') },
          { label: 'Ballantynes 百貨店', mapUrl: gm('Ballantynes Christchurch') },
          { label: '大聖堂広場', mapUrl: gm('Cathedral Square Christchurch') },
          { label: 'New Regent Street', mapUrl: gm('New Regent Street Christchurch') }
        ]
      },
      {
        time: '18:00',
        title: 'O.G.B でクリスマスイブ・ディナー【予約済】',
        type: 'booked',
        desc: '1913年築のクラシカルな旧政府庁舎を改装した雰囲気抜群のバー＆レストラン。大聖堂広場すぐそばで、グリル料理やシェアプレート、クラシックな空間を味わいながら旅の幕開けに乾杯！',
        mapUrl: gm('OGB Bar Christchurch'),
        webUrl: 'https://www.ogb.co.nz/'
      },
      {
        time: '21:00–22:00',
        title: 'Victoria Square キャンドルライト・キャロル',
        type: 'activity',
        desc: '夏の日没とともに灯るキャンドルと生演奏のクリスマスキャロル。ホテルから徒歩圏内なので無理なく楽しめます。',
        mapUrl: gm('Victoria Square Christchurch')
      }
    ],
    voteGroups: [
      {
        id: 'd1_lunch',
        title: 'Day 1 ランチ候補',
        note: '当日朝の営業状況と気分で決定！',
        options: [
          {
            id: 'd1_lunch_cook',
            name: 'Cook \'N\' With Gas Café',
            tag: 'おしゃれカフェ',
            desc: '1999年創業、歴史的な木造邸宅の温かみあるカフェ！自家製バーガー、ブランチプレート、本格コーヒーが評判（9:00–15:00・当日朝に営業確認）。',
            mapUrl: gm('Cook N With Gas Christchurch'),
            webUrl: 'https://cooknwithgas.nz/'
          },
          {
            id: 'd1_lunch_riverside',
            name: 'Riverside Market',
            tag: 'フードホール',
            desc: '40軒以上の専門店が集まる屋内マーケット！地元ベーカリー、フィッシュ＆チップス、焼きたてピザ、ジェラートまで家族5人それぞれ好きなものを選べて安心。',
            mapUrl: gm('Riverside Market Christchurch'),
            webUrl: 'https://riverside.nz/'
          }
        ]
      }
    ],
    cultureColumn: {
      title: 'なぜクライストチャーチに南極センターがあるの？',
      body: '実はクライストチャーチは、世界にたった5つしかない「南極への公式ゲートウェイ都市」のひとつ！アメリカやNZ、イタリアの南極観測隊の基地が空港のすぐ隣にあり、夏の間は大型輸送機が南極へ向かって飛び立っています。大航海時代の探検家スコット隊長もここから南極へ出発しました。'
    },
    nextDayPrep: [
      { id: 'prep_d1_1', text: 'FreshChoice City Market で「12/25の軽ランチ（フルーツ・パン・スナック・飲み物）」を買い忘れない！' },
      { id: 'prep_d1_2', text: '夜のキャロル用に羽織りもの（薄手フリース等）を準備' },
      { id: 'prep_d1_3', text: '明日は 13:25 パンティング集合＆夜は 19:30 クリスマスディナー！' }
    ]
  },

  {
    day: 2,
    date: '2026年12月25日（金）',
    dateShort: '12/25 金',
    badge: 'クリスマス当日',
    areaId: 'chc',
    areaShort: 'クライストチャーチ',
    title: '紙の大聖堂、エイボン川舟下り＆夏のクリスマスディナー',
    driveInfo: '市内中心部 ⇄ Sumner Beach（往復 約40分 / 24km）＋夜イルミドライブ',
    stayLabel: 'クライストチャーチ中心部ホテル（2泊目）',
    stayMapUrl: gm('Cathedral Square Christchurch'),
    highlight: '緑豊かな植物園を舟で進むパンティング＆食後は地元の家が本気で飾るクリスマスライト巡り！',
    timeline: [
      {
        time: '08:00頃',
        title: 'ホテル1階 Gumption Restaurant で朝食',
        type: 'meal',
        desc: '6:00–10:00 営業。クリスマス当日の朝はホテルでゆったり。',
        mapUrl: gm('Gumption Restaurant Christchurch')
      },
      {
        time: '10:00',
        title: '紙の大聖堂（Cardboard Cathedral）',
        type: 'spot',
        desc: '日本人建築家・坂茂氏による、98本の強化紙管と三角形のステンドグラスが美しい復興の象徴。光が差し込む空間とクリスマス礼拝の雰囲気が素敵です。',
        mapUrl: gm('Cardboard Cathedral Christchurch'),
        webUrl: 'https://www.cardboardcathedral.org.nz/'
      },
      {
        time: '12:00頃',
        title: '軽めランチ（前日購入のフルーツ・軽食）',
        type: 'meal',
        desc: '夜のビッグなクリスマスディナーに備えて、前日買った新鮮なNZフルーツやパンでお部屋や公園ピクニック。',
        mapUrl: gm('Christchurch Botanic Gardens')
      },
      {
        time: '13:25集合 / 13:40発',
        title: 'Punting on the Avon（エイボン川パンティング）【予約済】',
        type: 'booked',
        desc: 'エドワード朝衣装の船頭さんが長い竿で操る平底舟に乗り、しだれ柳や鴨が泳ぐ植物園のエイボン川を約30分間ゆったり巡る名物クルーズ！',
        mapUrl: gm('Antigua Boat Sheds Christchurch'),
        webUrl: 'https://www.christchurchattractions.nz/punting/'
      },
      {
        time: '14:30–17:30',
        title: 'クライストチャーチ植物園散策 ＆ Sumner Beach ドライブ',
        type: 'spot',
        desc: '夏のバラが咲き誇る植物園を歩いた後、海辺の町 Sumner Beach（Cave Rock）へ気持ちいい海風ドライブ。',
        links: [
          { label: 'クライストチャーチ植物園', mapUrl: gm('Christchurch Botanic Gardens') },
          { label: 'Sumner Beach / Cave Rock', mapUrl: gm('Cave Rock Sumner Beach Christchurch') }
        ]
      },
      {
        time: '19:30',
        title: 'The Hoi Polloi でクリスマスディナー【予約済】',
        type: 'booked',
        desc: 'カンタベリー産の新鮮な地元食材を使ったモダン・ビストロ料理で、夏のクリスマス当日の特別な夜を家族みんなでゆっくり堪能！',
        mapUrl: gm('The Hoi Polloi Christchurch'),
        webUrl: 'https://thehoipolloi.co.nz/'
      },
      {
        time: '21:30頃〜',
        title: 'クリスマスライト鑑賞ドライブ（投票でルート決定！）',
        type: 'vote',
        desc: 'NZでは一般のおうちがテーマパーク並みに電飾を飾るのが恒例！日没後の21:30頃からドライブで巡ろう。',
        mapUrl: gm('650 Shands Road Christchurch')
      }
    ],
    voteGroups: [
      {
        id: 'd2_lights',
        title: 'Day 2 食後クリスマスライト候補（行きたい場所をチョイス）',
        note: '650 Shands Rd は25日も20:30–23:30点灯確認済み！',
        options: [
          {
            id: 'd2_light_shands',
            name: '650 Shands Road（定番・25日点灯確認済）',
            tag: 'イチオシ',
            desc: '市内南西の超有名イルミ邸宅。車からも見やすく圧巻のスケール！',
            mapUrl: gm('650 Shands Road Christchurch')
          },
          {
            id: 'd2_light_kinsella',
            name: 'Kinsella Crescent ＆ 8 Dunluce Pl',
            tag: '住宅街イルミ',
            desc: '地元ファミリーに人気のイルミネーション通り。',
            mapUrl: gm('Kinsella Crescent Christchurch')
          },
          {
            id: 'd2_light_hoonhay',
            name: '190 Hoon Hay Rd ＆ 49 Landsdowne Tce',
            tag: '南側エリア',
            desc: 'ポートヒルズ麓の住宅街エリア。帰り道に立ち寄りやすいルート。',
            mapUrl: gm('190 Hoon Hay Road Christchurch')
          }
        ]
      }
    ],
    cultureColumn: {
      title: '地震の傷跡から世界が感動した「紙の大聖堂」',
      body: '2011年のカンタベリー地震で街の象徴だった石造りの大聖堂が大きく崩れたとき、「すぐ集まれる場所を」と名乗りを上げたのが日本の建築家・坂茂（ばん しげる）氏。地元の工場で作れる直径60cmの強化紙管（ボール紙の筒）を98本使い、2013年に完成させました。色鮮やかな三角形のステンドグラスは元の石造り大聖堂のデザインを受け継いでいます。'
    },
    nextDayPrep: [
      { id: 'prep_d2_1', text: '明日はゴンドラ＆ポートヒルズ展望ウォーク！風よけの上着とスニーカーを用意' },
      { id: 'prep_d2_2', text: '12/26はボクシングデー（大セール日）なので、街のお店も賑わいます' }
    ]
  },

  {
    day: 3,
    date: '2026年12月26日（土）',
    dateShort: '12/26 土',
    badge: 'ボクシングデー',
    areaId: 'chc',
    areaShort: 'クライストチャーチ',
    title: '絶景ゴンドラ、C1 Espresso、ボクシングデー買物＆トラム→Riverside Market',
    driveInfo: '市内 ⇄ ゴンドラ山麓駅（片道 約15分 / 10km・午後は完全徒歩＆トラム！）',
    stayLabel: 'クライストチャーチ中心部ホテル（3泊目）',
    stayMapUrl: gm('Cathedral Square Christchurch'),
    highlight: '10時発で絶景ゴンドラ→名物エアチューブC1 Espresso→ホテル周辺ボクシングデー一筆書き買物→夕方はレトロトラムでRiverside Marketへ！',
    timeline: [
      {
        time: '08:30–09:45',
        title: 'ホテル朝食（Gumption Restaurant）＆出発準備',
        type: 'meal',
        desc: 'ゆっくり朝食をとって10:00出発に向けて準備。',
        mapUrl: gm('Gumption Restaurant Christchurch')
      },
      {
        time: '10:00–12:15',
        title: 'Christchurch Gondola【予約済】＋ 展望ウォーク',
        type: 'booked',
        desc: '10:00ホテル発（車約15分）→ 標高約500mの山頂からリトルトン港・太平洋・サザンアルプスの360度絶景を満喫！軽めの展望ウォーク（Cavendish Bluffs Lookout 往復30分）やDiscovery Rideもおすすめ。12:00発 → 12:15ホテル帰着（バレー駐車に車を戻して午後は完全徒歩＆トラム！）。',
        webUrl: 'https://www.christchurchattractions.nz/christchurch-gondola/',
        webLabel: 'ゴンドラ公式を見る',
        links: [
          { label: 'Christchurch Gondola（山麓駅）', mapUrl: gm('Christchurch Gondola') },
          { label: 'Port Hills クレーターリム展望', mapUrl: gm('Crater Rim Walkway Christchurch Gondola') }
        ]
      },
      {
        time: '12:30–13:45',
        title: 'ランチ：C1 Espresso（名物エアチューブ配送カフェ！）',
        type: 'meal',
        desc: 'ホテルから徒歩約6分（土曜 07:00–17:00 営業）。1932年築の旧郵便局を改装した名物カフェで、注文したスライダーバーガーやカーリーポテトが天井のエアチューブを「シュッ！」と飛んでテーブルに届きます！本格コーヒーも絶品（※12/26は祝日サーチャージあり）。',
        webUrl: 'https://www.c1espresso.co.nz/',
        webLabel: 'C1 Espresso 公式を見る',
        mapUrl: gm('C1 Espresso Christchurch')
      },
      {
        time: '13:45–16:30',
        title: 'ボクシングデー・ショッピング一筆書きルート（ホテル徒歩圏）',
        type: 'activity',
        desc: '12/26はNZ最大のビッグセール「Boxing Day」！ほとんどのお店が17:00閉店なので、C1 Espresso（南）からホテル（北）へ一筆書きで巡ります：① High Street周辺（おしゃれセレクト系）→ ② The Crossing（H&M、Cotton On、Mecca、Country Road等の最新モール）→ ③ Cashel Mall（Icebreaker・Kathmandu・Macpac等のNZメリノウール＆アウトドア、書店Whitcoulls）→ ④ 老舗デパート Ballantynes（10:00–17:00）。16:30頃に徒歩3分のホテルへ戻り、買い物袋を部屋に置いて手ぶらに！',
        webUrl: 'https://www.ballantynes.co.nz/',
        webLabel: 'Ballantynes 公式を見る',
        links: [
          { label: 'High Street エリア', mapUrl: gm('High Street Christchurch') },
          { label: 'The Crossing（モール）', mapUrl: gm('The Crossing Christchurch') },
          { label: 'Cashel Mall（歩行者天国）', mapUrl: gm('Cashel Mall Christchurch') },
          { label: 'Ballantynes（老舗デパート）', mapUrl: gm('Ballantynes Christchurch') }
        ]
      },
      {
        time: '16:45–18:15',
        title: 'Christchurch Tram（レトロトラム）【予約済】＆ スイーツ休憩',
        type: 'booked',
        desc: '夏期は 20:00 まで運行（最終便は Stop 1 を 19:00 発・1周約50分・10〜15分間隔）。ホテル目の前の Stop 2（Cathedral Square）または Stop 1（Cathedral Junction）から乗車！途中で Stop 18（New Regent St）に降りて Rollickin Gelato で休憩も◎。最後は Stop 4（Riverside Market）で下車すればディナー会場の目の前に横付けできます！',
        webUrl: 'https://trammap.nz',
        webLabel: '🚃 トラム停留所＆ライブ地図 (trammap.nz)',
        links: [
          { label: 'Stop 2 Cathedral Square（ホテル前）', mapUrl: gm('Cathedral Square Christchurch') },
          { label: 'Stop 1 Cathedral Junction（発券所）', mapUrl: gm('Christchurch Tram Cathedral Junction') },
          { label: 'Rollickin Gelato（Stop 18 すぐ）', mapUrl: gm('Rollickin Gelato Cafe 35 New Regent Street Christchurch') }
        ]
      },
      {
        time: '18:15–20:00',
        title: 'ディナー：Riverside Market（トラム Stop 4 直結・22:00まで営業）',
        type: 'meal',
        desc: '12/26（土）は 07:30–22:00 営業！グルメバーガー、ギリシャ料理、ピザ、クラフトビール、スイーツなど家族それぞれ好きなものを買って2階席や川沿いでワイワイ。昨日のご馳走明けにもぴったりの自由スタイルです。夕食後は徒歩4分でホテルへ戻り、翌朝のダニーデン出発準備！',
        webUrl: 'https://riverside.nz/dine-drink',
        webLabel: 'Riverside Market お店一覧',
        mapUrl: gm('Riverside Market Christchurch')
      }
    ],
    voteGroups: [
      {
        id: 'd3_cafe',
        title: 'Day 3 スイーツ・休憩立ち寄り候補（トラム途中下車◎）',
        options: [
          {
            id: 'd3_cafe_rollickin',
            name: 'Rollickin Gelato Cafe（New Regent St / Stop 18）',
            tag: '名物ジェラート',
            desc: 'パステルカラーの可愛い通りにある地元No.1ジェラート店！濃厚ホーキーポーキーやブラウニー乗せが最高。',
            mapUrl: gm('Rollickin Gelato Cafe 35 New Regent Street Christchurch'),
            webUrl: 'https://www.rollickin.co.nz/'
          },
          {
            id: 'd3_cafe_quad',
            name: 'Quad Eatery & Grace Patisserie（Arts Centre / Stop 12）',
            tag: '極上パティスリー',
            desc: 'アートセンター内にある宝石みたいなフランス菓子店！サクサクのクロワッサンやプチガトーで優雅なティータイム。',
            mapUrl: gm('Grace Patisserie Christchurch'),
            webUrl: 'https://www.gracepatisserie.nz/'
          }
        ]
      }
    ],
    cultureColumn: {
      title: 'C1 Espresso の「空飛ぶポテト」＆ 12/26 ボクシングデーって何？',
      body: '12月26日の「Boxing Day」は、昔イギリスで使用人や郵便配達員にクリスマスプレゼントの箱（Box）を贈ったことに由来する祝日。今のNZでは「初売りセール」と「家族で海や公園へ出かける日」として親しまれています。ちなみに人気カフェ C1 Espresso の郵便気送管（チューブ）は、地震後の街を元気づけるために作られた遊び心なんです！'
    },
    nextDayPrep: [
      { id: 'prep_d3_1', text: '明日は南下360kmの大ドライブ！ガソリン残量とスーツケースの荷造りを済ませよう' },
      { id: 'prep_d3_2', text: 'モエラキ・ボルダーズの干潮は明日 12:42！遅くとも 08:30 にはホテル出発を目指そう' }
    ]
  },

  {
    day: 4,
    date: '2026年12月27日（日）',
    dateShort: '12/27 日',
    badge: '海岸線ドライブ',
    areaId: 'dud',
    areaShort: 'ダニーデン',
    title: '干潮狙いのモエラキ奇岩＆南半球のエディンバラへ',
    driveInfo: 'クライストチャーチ → オアマル → モエラキ → ダニーデン（計 約360km / 4.5〜5時間）',
    stayLabel: 'ダニーデン・ロスリン地区の一軒家（1泊）',
    stayMapUrl: gm('Roslyn Dunedin New Zealand'),
    highlight: '12:42の干潮ドンピシャで巨大な丸石モエラキ・ボルダーズへ！ダニーデンの歴史建築＆世界一の急坂も制覇',
    timeline: [
      {
        time: '08:15–08:30',
        title: 'クライストチャーチ出発（国道1号を南下）',
        type: 'move',
        desc: '広大なカンタベリー平原を爽快にドライブ！途中ティマルなどでトイレ休憩を挟みながらオアマルへ。',
        mapUrl: gm('Oamaru Victorian Precinct')
      },
      {
        time: '11:15–12:15',
        title: 'オアマル立ち寄り ＆ ランチ（下の5候補から家族投票！）',
        type: 'vote',
        desc: '白い石灰岩のビクトリア街並みが残る可愛い港町オアマル！日曜朝はちょうど Oamaru Farmers\' Market（09:30–13:00）も開催中。下の投票候補（すべて日曜営業確認済＆ビクトリア街・港周辺）からその日の気分でランチを選ぼう！',
        links: [
          { label: 'Oamaru Victorian Precinct（歴史街並み）', mapUrl: gm('Oamaru Victorian Precinct') },
          { label: 'Oamaru Farmers\' Market（日曜 09:30–13:00）', mapUrl: gm('Oamaru Farmers Market 1 Wansbeck Street Oamaru') }
        ]
      },
      {
        time: '12:45–13:45',
        title: 'モエラキ・ボルダーズ（Moeraki Boulders）★干潮 12:42！',
        type: 'activity',
        desc: 'まさに完璧な干潮タイミング！6,000万年かけて海底で育った直径2m超の不思議なまん丸巨石が砂浜に転がる世界有数の奇岩海岸。亀の甲羅みたいな模様や割れた石の断面も間近に観察できます。',
        mapUrl: gm('Moeraki Boulders Beach'),
        webUrl: 'https://www.newzealand.com/int/feature/moeraki-boulders/'
      },
      {
        time: '15:00–18:00',
        title: 'ダニーデン市内ハイライト巡り（投票で優先順決め！）',
        type: 'vote',
        desc: 'お城や夜ペンギンはパスして、ダニーデンならではの圧巻スポットを効率よく満喫！',
        links: [
          { label: 'ダニーデン駅', mapUrl: gm('Dunedin Railway Station') },
          { label: 'ボールドウィン・ストリート', mapUrl: gm('Baldwin Street Dunedin') },
          { label: 'トンネル・ビーチ', mapUrl: gm('Tunnel Beach Track Dunedin') },
          { label: 'Tūhura オタゴ博物館（無料）', mapUrl: gm('Tuhura Otago Museum Dunedin') }
        ]
      },
      {
        time: '18:30頃',
        title: 'ダニーデン夕食（下の候補から投票！）',
        type: 'vote',
        desc: 'ホワイトベイト・フリッターの名店や老舗醸造所パブ、レトロなイタリアンからチョイス！',
        mapUrl: gm('The Octagon Dunedin')
      }
    ],
    voteGroups: [
      {
        id: 'd4_lunch',
        title: 'Day 4 オアマル・ランチ候補（すべて日曜12/27営業＆歴史街・港すぐ！）',
        note: '※日曜 09:30–13:00 は Scotts Brewing すぐ隣で Oamaru Farmers\' Market も開催！',
        options: [
          {
            id: 'd4_lunch_scotts',
            name: 'Scotts Brewing Co.（港ビュー＆石窯ピザ）',
            tag: 'イチオシ・家族◎',
            desc: '日曜 10:00–21:00（予約不要）。Friendly Bay の港を望む明るいテラス＆広々店内！地元食材の石窯ピザやシェアプレートが家族5人で食べやすく大好評。隣がサンデーマーケット！',
            mapUrl: gm('Scotts Brewing Co 1 Wansbeck Street Oamaru'),
            webUrl: 'https://scottsbrewing.co.nz/eat/'
          },
          {
            id: 'd4_lunch_galley',
            name: 'The Galley（海辺のシーフード＆フィッシュ＆チップス）',
            tag: '港ビュー・海鮮',
            desc: '日曜 08:30–16:00。オアマル港のウォーターフロントに建つ人気カフェ食堂！揚げたて地元フィッシュ＆チップス、濃厚シーフードチャウダー、手作りパイやケーキが絶品。',
            mapUrl: gm('The Galley 1 Esplanade Oamaru'),
            webUrl: 'https://waitakinz.com/explore/the-galley-cafe'
          },
          {
            id: 'd4_lunch_tees',
            name: 'Tees Street Cafe（ビクトリア街のおしゃれブランチ）',
            tag: 'カフェ飯◎',
            desc: '日曜 08:30–15:00。歴史ある石灰岩の建物を使った人気カフェ（名店Cucinaの姉妹店）。エッグベネディクト、バーガー、サラダ、ショーケースの焼菓子＆本格コーヒーが美味しい！',
            mapUrl: gm('Tees Street Cafe 3 Tees Street Oamaru'),
            webUrl: 'https://www.teesstcafe.com/'
          },
          {
            id: 'd4_lunch_bakery',
            name: 'Harbour Street Bakery（歴史街ど真ん中の老舗パン＆パイ）',
            tag: 'サクッと軽食',
            desc: '日曜 09:00–15:00。ビクトリア街のメイン通りにある高評価ベーカリー！焼きたてサワードウ、絶品パイ、サンドイッチをテイクアウトしてモエラキ干潮へサクッと向かいたい時に最強。',
            mapUrl: gm('Harbour Street Bakery 4 Harbour Street Oamaru'),
            webUrl: 'https://neatplaces.co.nz/places/oamaru/eat-drink/harbour-street-bakery'
          },
          {
            id: 'd4_lunch_stargarter',
            name: 'Star & Garter Restaurant（オアマル最古の老舗レストラン）',
            tag: '王道キウイ料理',
            desc: '日曜 11:00–20:00。ビクトリア街の入口すぐにある老舗レストラン。地元産ブルーコッドや名物シーフードチャウダーなど、落ち着いたテーブル席でゆっくり食べたい時に◎。',
            mapUrl: gm('Star and Garter Restaurant 9 Itchen Street Oamaru'),
            webUrl: 'https://waitakinz.com/explore/star-and-garter-restaurant'
          }
        ]
      },
      {
        id: 'd4_spots',
        title: 'Day 4 午後ダニーデン立ち寄りスポット（優先度投票）',
        note: '回りきれなかった分は明日Day 5の朝に回せます！',
        options: [
          {
            id: 'd4_spot_station',
            name: 'ダニーデン駅（Dunedin Railway Station）',
            tag: '定番・写真映え',
            desc: '1906年完成、黒い玄武岩と白い石灰岩の対比が美しいNZ屈指の名建築！ロイヤル・ドルトン製の72万枚のモザイク床やステンドグラス、美しい前庭も必見。',
            mapUrl: gm('Dunedin Railway Station'),
            webUrl: 'https://www.dunedinnz.com/insiders/dunedin-railway-station'
          },
          {
            id: 'd4_spot_baldwin',
            name: 'ボールドウィン・ストリート（世界一の急坂）',
            tag: 'ギネス認定',
            desc: '最大傾斜34.8%！坂の途中で斜めに傾いた家のトリック写真を撮ると絶対盛り上がる！',
            mapUrl: gm('Baldwin Street Dunedin')
          },
          {
            id: 'd4_spot_tunnel',
            name: 'トンネル・ビーチ・トラック（2026年10月再オープン！）',
            tag: '絶景海岸',
            desc: '1870年代に手掘りされた岩のトンネルを抜けると、断崖と海食アーチに囲まれた秘密の砂浜が現れる絶景ウォーク！（往復約1時間・帰りはしっかり上り坂）。🎬 緑の牧草の丘×青い太平洋の景色はミセスCM『点描の唄（光篇）』風の注目ビュー！',
            mapUrl: gm('Tunnel Beach Track Dunedin'),
            webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/dunedin-area/things-to-do/tunnel-beach-walk/'
          },
          {
            id: 'd4_spot_museum',
            name: 'Tūhura Otago Museum（入場無料・翡翠展示◎）',
            tag: '文化＆翡翠',
            desc: '入場無料とは思えない充実度！南島マオリの貴重な翡翠（ポウナム）コレクション、絶滅巨鳥モアの骨格、自然史ギャラリーが見応え抜群（有料で蝶の熱帯館や科学館も）。',
            mapUrl: gm('Tuhura Otago Museum Dunedin'),
            webUrl: 'https://otagomuseum.nz/'
          }
        ]
      },
      {
        id: 'd4_dinner',
        title: 'Day 4 ダニーデン夕食候補（ラム＆アジア料理なし）',
        options: [
          {
            id: 'd4_din_bestcafe',
            name: 'Best Café（老舗シーフード＆ホワイトベイト！）',
            tag: 'ホワイトベイト名店',
            desc: '1932年創業、地元民に愛され続けるレトロな老舗シーフード食堂！名物のホワイトベイト・フリッターや南島特産の肉厚白身魚「ブルーコッド」が絶品。',
            mapUrl: gm('Best Cafe Dunedin'),
            webUrl: 'https://bestcafe.co.nz/'
          },
          {
            id: 'd4_din_speights',
            name: 'Speight\'s Ale House（老舗ビール醸造所レストラン）',
            tag: 'ボリューム洋食',
            desc: '1876年創業の老舗醸造所併設のレンガ造りレストラン！豪快なステーキ、ビーフパイ、濃厚シーフードチャウダーなど家族みんなが喜ぶ王道メニュー。',
            mapUrl: gm('Speights Ale House Dunedin'),
            webUrl: 'https://www.thealehouse.co.nz/'
          },
          {
            id: 'd4_din_etrusco',
            name: 'Etrusco at the Savoy（本格イタリアン）',
            tag: 'ピザ＆パスタ',
            desc: '歴史的な元ダンスホール（Savoyビル）の華やかで広々とした店内で楽しむ本格トスカーナ料理！窯焼きピザ＆手打ちパスタがティーンにも大好評。',
            mapUrl: gm('Etrusco at the Savoy Dunedin'),
            webUrl: 'https://www.etrusco.co.nz/'
          }
        ]
      }
    ],
    cultureColumn: {
      title: 'モエラキの丸石は「難破したカヌーのひょうたん」？＆世界一の急坂',
      body: 'マオリの伝説では、モエラキ・ボルダーズは約1,000年前に難破した巨大な航海カヌー「アライテウル号」から流れ着いた食料カゴやひょうたんが石になったものと言われています。またダニーデンはスコットランド移民が築いた街で、都市計画を「エディンバラの平面図のまま」山の斜面に当てはめた結果、ボールドウィン・ストリートのようなとんでもない急坂が誕生してしまいました！'
    },
    nextDayPrep: [
      { id: 'prep_d4_1', text: 'FreshChoice Roslyn で明日の朝食・ドライブおやつを調達しておくとスムーズ' },
      { id: 'prep_d4_2', text: '明日はテアナウへ移動＆17:25土ボタル集合！防水ジャケットと虫除けの支度を始めよう' }
    ]
  },

  {
    day: 5,
    date: '2026年12月28日（月）',
    dateShort: '12/28 月',
    badge: 'ゆったり観光＆移動',
    areaId: 'teanau',
    areaShort: 'テアナウ',
    title: '世界一の急坂・博物館・ダニーデン駅舎 → ゴア昼食 → 土ボタル洞窟へ',
    driveInfo: 'ダニーデン（急坂・博物館・駅舎）→ ゴア → ラムズデン → テアナウ宿（約305km / 約4時間05分）',
    stayLabel: 'Tasman Holiday Parks - Te Anau（128 Te Anau Terrace, Te Anau）',
    stayMapUrl: gm('Tasman Holiday Parks Te Anau 128 Te Anau Terrace'),
    highlight: '10時発で急坂・無料博物館・名建築ダニーデン駅舎をロスなく一筆書き！ハイクはDay 7朝へ確定移動し、ゴア昼食→テアナウ宿休憩→土ボタル洞窟へ',
    timeline: [
      {
        time: '10:00発 / 10:12–10:30',
        title: 'ボールドウィン・ストリート（世界一の急坂・宿から車約12分）',
        type: 'spot',
        desc: '10:00にダニーデン宿（120 Highgate, Roslyn, Dunedin）を出発！ギネス認定・最大傾斜34.8%の世界一の急坂へ車約12分。坂の下まで車で行けるので体力消耗ゼロ。斜めのトリック写真や坂体験をサクッと約18分で楽しみ、体調が優れない方は車内や坂の下から眺めるだけでもOK！',
        mapUrl: gm('Baldwin Street Dunedin')
      },
      {
        time: '10:38–11:15',
        title: 'Tūhura Otago Museum（オタゴ博物館・入場無料・屋内）',
        type: 'spot',
        desc: '急坂から車で約5〜7分（12/28も10:00–17:00営業確認済）。広くて綺麗な屋内施設でベンチも多く、体調優先の日にもぴったり！南島マオリの貴重な翡翠（ポウナム）や絶滅巨鳥モアの骨格を中心に約35〜40分見学。※万一お薬が必要な場合はすぐ近くに「Urgent Pharmacy Dunedin（祝日も10:00–22:00営業）」あり。',
        webUrl: 'https://otagomuseum.nz/',
        webLabel: 'オタゴ博物館 公式',
        links: [
          { label: 'Tūhura オタゴ博物館（無料）', mapUrl: gm('Tuhura Otago Museum Dunedin') },
          { label: 'Urgent Pharmacy Dunedin（祝日10:00–22:00）', mapUrl: gm('Urgent Pharmacy 18 Filleul Street Dunedin') }
        ]
      },
      {
        time: '11:20–11:45',
        title: 'ダニーデン駅舎（Dunedin Railway Station・博物館から車5分）',
        type: 'spot',
        desc: 'オタゴ博物館からそのままSH1南下方向へ車で約5分（ロス0分！）。1906年完成、黒い玄武岩と白い石灰岩の対比が美しいNZ屈指の名建築！正面外観・庭園に加え、ロビー内のロイヤル・ドルトン製72万枚のモザイク床や2階ステンドグラスも入場無料で見学できます（駐車場は駅前の Anzac Avenue 沿い）。※ゴアのCafe Ambience（14:00閉店）で座って食べたい場合は11:30頃出発が安心！',
        mapUrl: gm('Dunedin Railway Station 22 Anzac Avenue Dunedin'),
        webUrl: 'https://www.dunedinnz.com/insiders/dunedin-railway-station',
        webLabel: 'ダニーデン駅舎ガイド'
      },
      {
        time: '11:45–13:35',
        title: 'ダニーデン駅発 → ゴア（Gore）へドライブ（約1時間50分）',
        type: 'move',
        desc: '駅前からそのまま国道1号（SH1）で南下してゴアへ！途中トイレ休憩が欲しければ約1時間地点の Balclutha（バルクルーサ）で一息つけます。',
        mapUrl: gm('Main Street Gore New Zealand')
      },
      {
        time: '13:35–14:25',
        title: 'ゴア（Gore）でランチ（※12/28祝日！到着時間に合わせて選択）',
        type: 'vote',
        desc: '12/28（月）は祝日（Boxing Day振替）。13:15〜20頃に着ければ営業確定の「Cafe Ambience（14:00閉店）」でゆったりOK！13:35頃着ならCafe Ambienceでテイクアウト、または14時以降も開く「Howl at the Moon（要電話）」「The Stable Kitchen（15時迄・要電話）」「New World Gore（7:30–21:00営業確定）」が安心です。',
        links: [
          { label: 'Cafe Ambience（12/28 8:00–14:00確定）', mapUrl: gm('Cafe Ambience 51 Main Street Gore') },
          { label: 'Howl at the Moon（通し営業・要電話）', mapUrl: gm('Howl at the Moon 34 Medway Street Gore') },
          { label: 'The Stable Kitchen（15時迄・要電話）', mapUrl: gm('The Stable Kitchen 103 Main Street Gore') },
          { label: 'New World Gore（7:30–21:00確定）', mapUrl: gm('New World Gore 2-8 Irk Street Gore') }
        ]
      },
      {
        time: '14:25–16:10',
        title: '🎬 ゴア〜ラムズデン緑の大草原ドライブ ＆ SL展示（無料・ロス0分）→ テアナウへ',
        type: 'move',
        desc: '★【ここ注目！🎬 ミセスCM『青と夏（始篇）』風の大草原】ゴア（Gore）〜ラムズデン（Lumsden）間の国道94号沿いは、果てしなく続く緑の丘と羊の群れが広がる王道NZ草原ビュー！休憩地点ラムズデン中心部の「Lumsden Heritage Railway Precinct（無料・ルート上でロス0分）」には修復された1880年製の蒸気機関車＆木造客車が屋外展示されているので、トイレ休憩ついでに車からすぐ記念撮影できます♪',
        links: [
          { label: '🎬 Gore〜Lumsden 緑の大草原（SH94）', mapUrl: gm('Gore to Lumsden State Highway 94 New Zealand') },
          { label: '🚂 Lumsden 旧駅＆蒸気機関車展示（無料）', mapUrl: gm('Lumsden Heritage Trust Railway Precinct New Zealand') }
        ]
      },
      {
        time: '16:10–17:15【必須】',
        title: 'テアナウ宿チェックイン（128 Te Anau Terrace）＆ FreshChoice 買い出し',
        type: 'important',
        desc: '🏨 今夜の宿「Tasman Holiday Parks - Te Anau（住所：128 Te Anau Terrace, Te Anau）」へチェックイン＆ひと休み！（※苔の森ハイクはDay 7朝へ確定移動済み）。その後すぐ近くの FreshChoice Te Anau（5 Milford Crescent / 7:00–21:00営業）で【最重要①】NZ現地虫除け（Goodbye Sandfly / Bushman / Aerogard）と【最重要②】明日08:00発ミルフォード用ランチ・飲み物を必ず購入！',
        webUrl: 'https://tasmanholidayparks.com/south-island/southland/te-anau/',
        webLabel: 'テアナウ宿 公式',
        links: [
          { label: '🏨 Tasman Holiday Parks（128 Te Anau Terrace）', mapUrl: gm('Tasman Holiday Parks Te Anau 128 Te Anau Terrace') },
          { label: '🛒 FreshChoice Te Anau（虫除け＆弁当）', mapUrl: gm('FreshChoice Te Anau') },
          { label: '💊 Te Anau Pharmacy（薬局・虫除け◎）', mapUrl: gm('Te Anau Pharmacy') }
        ]
      },
      {
        time: '17:25集合 / 17:45発',
        title: 'テアナウ土ボタル洞窟（日本語ツアー）【予約済】',
        type: 'booked',
        desc: '双胴船でテアナウ湖を横断し、地下滝が流れる若い鍾乳洞の奥を真っ暗な小舟で進む幻想体験（約2時間15分・〜20:00頃終了）。頭上いっぱいの青い光は息をのむ美しさ！',
        mapUrl: gm('RealNZ Visitor Centre Te Anau'),
        webUrl: 'https://www.realnz.com/en/experiences/glowworm-caves/te-anau-glowworm-caves/'
      },
      {
        time: '20:10頃',
        title: '夕食（成り行きでスーパーごはん or 外食！投票あり）',
        type: 'vote',
        desc: '土ボタル終了が20時頃なので、スーパーで買った食材で気楽に食べるのも、湖畔レストランで外食もどちらもOK！',
        mapUrl: gm('Te Anau Town Centre')
      }
    ],
    voteGroups: [
      {
        id: 'd5_gore_lunch',
        title: 'Day 5 ゴア・ランチ候補（12/28祝日確認済・ラム＆アジア料理なし）',
        note: '※12/28（月）は祝日（Boxing Day振替）。Cafe Ambience は 8:00–14:00 営業確定（13:30過ぎ着ならテイクアウトか14時以降も開く店へ）！他店は11時頃に電話確認すると安心（祝日15%サーチャージの可能性あり）。',
        options: [
          {
            id: 'd5_gore_ambience',
            name: 'Cafe Ambience（★12/28 8:00–14:00 営業確定！）',
            tag: '12/28確定・14時迄',
            desc: '公式Instagramの2026年末年始スケジュールで12/28（月）8:00–14:00営業を確認済み！温かいスープ、トーストサンド、パイ、焼菓子、本格コーヒーなど体調に優しい軽食が評判（※14:00閉店なので13:20頃着ならイートイン、13:35頃着ならテイクアウトも◎／Tel: 03 208 5888）。',
            mapUrl: gm('Cafe Ambience 51 Main Street Gore'),
            webUrl: 'https://www.cafeambience.nz/'
          },
          {
            id: 'd5_gore_blazing',
            name: 'Blazing Copper Restaurant（Croydon Lodge Hotel内）',
            tag: 'ホテル直営・体調◎',
            desc: 'ホテル併設＆地域公社（MLT）運営で祝日営業の確度が高い安心レストラン（通常ランチ12:00–14:00）。落ち着いた席・広い駐車場・スープやキッズメニューあり（※念のため出発前に電話確認推奨／Tel: 03 208 9029）。',
            mapUrl: gm('Croydon Lodge Hotel 100 Waimea Street Gore'),
            webUrl: 'https://www.croydonlodge.co.nz/restaurant.html'
          },
          {
            id: 'd5_gore_thomas',
            name: 'The Thomas Green Public House & Dining Room',
            tag: 'MLT運営・予約推奨',
            desc: '毎日営業（ランチ10:00–14:00）・休業告知なし。暖炉のある素敵な洋食パブ＆ダイニング。公式でランチ予約推奨のため当日電話確認がベター（Tel: 03 208 9295）。',
            mapUrl: gm('The Thomas Green Public House 30 Medway Street Gore'),
            webUrl: 'https://www.thethomasgreen.co.nz/'
          },
          {
            id: 'd5_gore_howl',
            name: 'Howl at the Moon',
            tag: 'MLT運営・予約不要',
            desc: '毎日10:00〜営業・休業告知なしのカジュアル洋食バー＆ビストロ。The Thomas Green のすぐ隣なので予備候補にも便利（Tel: 03 208 3851）。',
            mapUrl: gm('Howl at the Moon 34 Medway Street Gore'),
            webUrl: 'https://www.mltgore.co.nz/howl-at-the-moon.html'
          },
          {
            id: 'd5_gore_stable',
            name: 'The Stable Kitchen（シーフードチャウダー＆リゾット）',
            tag: '要電話確認・優しい味',
            desc: '通常月曜7:30–15:00。名物シーフードチャウダーやリゾットが体調不良時にも嬉しい人気カフェ（※個人系のため年末年始休みでないか出発前に必ず電話確認／Tel: 03 208 9949）。',
            mapUrl: gm('The Stable Kitchen 103 Main Street Gore'),
            webUrl: 'https://southlandnz.com/listing/the-stable-kitchen/516/'
          },
          {
            id: 'd5_gore_newworld',
            name: 'New World Gore（スーパー・ベーカリー＆デリ）',
            tag: '12/28 7:30–21:00確定',
            desc: '12/28（月）7:30–21:00営業確定！体調的にレストランより軽くパン・スープ・フルーツだけ食べたい時の確実なバックアップ（2-8 Irk St / Tel: 03 208 4139）。',
            mapUrl: gm('New World Gore 2-8 Irk Street Gore')
          }
        ]
      },
      {
        id: 'd5_dinner',
        title: 'Day 5 夕食スタイル候補（土ボタル20:00帰着後）',
        options: [
          {
            id: 'd5_din_super',
            name: 'FreshChoice 調達でお部屋ごはん（ローストチキン＆サラダ等）',
            tag: '気楽＆時短',
            desc: '20時帰着＆翌朝07:50集合なので、スーパーのデリカやチーズ、ワインでのんびり食べるのも超快適！',
            mapUrl: gm('FreshChoice Te Anau')
          },
          {
            id: 'd5_din_redcliff',
            name: 'The Redcliff Restaurant & Bar',
            tag: '名店ビストロ',
            desc: '映画『ロード・オブ・ザ・リング』撮影隊も通った温かみある名店！フィヨルドランド産の鹿肉（ベニソン）、新鮮シーフード、ステーキが絶品（予約推奨）。',
            mapUrl: gm('The Redcliff Cafe Te Anau'),
            webUrl: 'https://theredcliff.co.nz/'
          },
          {
            id: 'd5_din_moose',
            name: 'The Moose Bar & Restaurant（湖畔）',
            tag: 'カジュアル洋食',
            desc: 'テアナウ湖の目の前＆土ボタル乗り場すぐ近く！バーガー、ステーキ、フィッシュ＆チップス、キッズメニューまで揃って家族みんなで入りやすい。',
            mapUrl: gm('The Moose Bar and Restaurant Te Anau'),
            webUrl: 'https://southlandnz.com/listing/the-moose-bar-%26-restaurant/668/'
          },
          {
            id: 'd5_din_ranch',
            name: 'The Ranch Cafe Bar & Grill',
            tag: 'パブ＆グリル',
            desc: '街の中心部にある1994年創業の陽気なグリル＆バー！ボリューム満点のステーキ・バーガー・シェアプレートが豊富で夜遅めでも入りやすい。',
            mapUrl: gm('The Ranch Bar and Grill Te Anau'),
            webUrl: 'https://theranchbar.co.nz/'
          }
        ]
      }
    ],
    cultureColumn: {
      title: '土ボタルの幻想的な青い光の正体は…実は「お腹がすいた合図」！',
      body: '「土ボタル（Glowworm）」という名前ですが、実はホタルではなくキノコバエの幼虫。真っ暗な洞窟の天井から粘液の釣り糸を何十本も垂らし、お尻を青白く光らせて虫をおびき寄せています。つまり、光が明るく輝くほど「今すごくお腹がすいている！」というサイン。洞窟内では音に驚くと光を消してしまうため、そっと静かに見上げるのがルールです。'
    },
    nextDayPrep: [
      { id: 'prep_d5_1', text: '【最重要】明日07:50集合のミルフォード用ランチ・飲み物・おやつを冷蔵＆準備！' },
      { id: 'prep_d5_2', text: '防水レインジャケット、フリース、酔い止め、テアナウで買った現地虫除け（Goodbye Sandfly等）をリュックに詰める！' },
      { id: 'prep_d5_3', text: 'スマホ＆カメラをフル充電（ミルフォードは電波ほぼ圏外なのでオフラインでも安心）' }
    ]
  },

  {
    day: 6,
    date: '2026年12月29日（火）',
    dateShort: '12/29 火',
    badge: '世界遺産ハイライト',
    areaId: 'teanau',
    areaShort: 'ミルフォード',
    title: '世界遺産ミルフォード・サウンド終日クルーズ＆名店ディナー',
    driveInfo: '専用バス送迎（テアナウ ⇄ ミルフォード 約11時間・運転お休み！）',
    stayLabel: 'テアナウ湖畔のホリデーパーク（2泊目）',
    stayMapUrl: gm('Te Anau Lakefront New Zealand'),
    highlight: '運転ゼロで絶景ハイウェイ＋垂直1,200mのマイターピークを仰ぐクルーズ＆滝しぶき体験！夜は予約済みの名店へ',
    timeline: [
      {
        time: '07:50集合 / 08:00発',
        title: 'Milford Sound Cruise & Track Walk 終日ツアー【予約済】',
        type: 'booked',
        desc: 'DOCビジターセンター集合！ガラスルーフの大型バスで、鏡のようなミラーレイク、岩山を貫くホマートンネル、大迫力の滝々を巡り、世界遺産フィヨルドのクルーズ＆トレイル散策を満喫。',
        webUrl: 'https://www.realnz.com/en/experiences/day-cruises/milford-sound-signature-cruise/',
        links: [
          { label: '集合：DOCビジターセンター', mapUrl: gm('Fiordland National Park Visitor Centre Te Anau') },
          { label: 'Mirror Lakes（途中立ち寄り）', mapUrl: gm('Mirror Lakes Fiordland') },
          { label: 'Milford Sound', mapUrl: gm('Milford Sound New Zealand') }
        ]
      },
      {
        time: '日中（船上＆散策）',
        title: 'フィヨルド・クルーズ ＆ ショートウォーク（持参ランチ）',
        type: 'activity',
        desc: '切り立つ崖、迫力のスターリング滝（船首が滝の真下まで接近！）、オットセイやイルカ探し、そしてミルフォード・トラックの一部を歩く特別体験！',
        mapUrl: gm('Milford Sound Wharf')
      },
      {
        time: '19:00頃',
        title: 'テアナウ帰着',
        type: 'move',
        desc: '11時間の大冒険お疲れさま！そのまま歩いてディナーへ。',
        mapUrl: gm('Te Anau Town Centre')
      },
      {
        time: '19:45',
        title: 'The Fat Duck でディナー【予約済】',
        type: 'booked',
        desc: 'テアナウで常に満席の大人気ガストロパブ！サウスランドの旬食材を使った洗練された洋食と温かいおもてなしで、ミルフォード帰りの夜に乾杯しよう。',
        mapUrl: gm('The Fat Duck Te Anau'),
        webUrl: 'https://www.thefatduck.co.nz/'
      }
    ],
    voteGroups: [],
    cultureColumn: {
      title: '「世界8番目の不思議」ミルフォードは、実はサウンドではなくフィヨルド！',
      body: '「サウンド」は本来川が削った谷を指しますが、ミルフォードは1万5千年前の巨大な氷河が山をU字型にゴリゴリ削ってできた正真正銘の「フィヨルド」。しかも年間降水量が約7,000mm（東京の4倍以上！）あるおかげで、表層3〜5mが淡水・その下が海水という珍しい二層構造になっており、本来は深海にしかいない黒サンゴが浅い水深で見られる奇跡の海なんです。'
    },
    nextDayPrep: [
      { id: 'prep_d6_1', text: '明日はチェックアウト＆朝イチ苔の森ハイク → 10:20 Woodstone Farm 集合！荷物パッキングを済ませよう' },
      { id: 'prep_d6_2', text: '明朝 08:15〜 は Rainbow Reach 苔の森ハイク【確定】！歩きやすい靴・虫除け（Goodbye Sandfly等）を準備しよう' }
    ]
  },

  {
    day: 7,
    date: '2026年12月30日（水）',
    dateShort: '12/30 水',
    badge: '苔の森＆牧場＆金鉱村',
    areaId: 'arrowtown',
    areaShort: 'アロータウン',
    title: '苔の森ハイク＆羊の毛刈りショーから、絵本みたいなアロータウンへ',
    driveInfo: 'テアナウ → Rainbow Reach 苔の森 → Woodstone Farm → キングストン（草原×線路）→ アロータウン（約205km / 約2時間50分）',
    stayLabel: 'アロータウン村中心部のコテージ（4連泊！）',
    stayMapUrl: gm('Buckingham Street Arrowtown'),
    highlight: '朝イチで「Rainbow Reach 苔の森ハイク」確定！→牧羊犬ショー→SH6沿いのミセスCM風「草原×線路＆キングストン駅」→金鉱の村アロータウンへ！',
    timeline: [
      {
        time: '08:15–09:45',
        title: '🌿 Rainbow Reach Swingbridge 苔の森ハイク【確定！】',
        type: 'activity',
        desc: 'Day 5からこちらへ移動して確定！テアナウ宿から車で約15分（08:00出発目安）、吊り橋を渡った瞬間に広がる「一面フカフカの苔とシダに覆われたブナの原生林」（ケプラー・トラックの一部・平坦で歩きやすい・往復約1時間〜1時間15分）。虫除けスプレーをして歩こう！09:50頃に駐車場を出発すれば、次の Woodstone Farm（車約20分・10:20集合）にも余裕で間に合います。',
        mapUrl: gm('Rainbow Reach Swingbridge Te Anau'),
        webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/tracks/kepler-track-rainbow-reach-to-shallow-bay-or-moturau-hut/',
        webLabel: 'DOC公式コース案内'
      },
      {
        time: '10:20集合 / 10:30–12:00',
        title: 'Woodstone Farm Tour（羊の毛刈り＆牧羊犬ショー）【予約済】',
        type: 'booked',
        desc: '100エーカーの本物の牧場でNZらしさ満点の体験！賢いシープドッグが羊の群れを自在に操る圧巻のショー、プロの毛刈り実演、動物たちとのふれあいを楽しめます（1.5時間）。',
        mapUrl: gm('Woodstone Farm Te Anau Mossburn Highway'),
        webUrl: 'https://woodstonefarm.nz/'
      },
      {
        time: '12:15–15:30',
        title: 'アロータウンへ絶景ドライブ（🎬 キングストン草原×線路 ＆ 寄り道）',
        type: 'vote',
        desc: '★【ここ注目！🎬 ミセスCM『青と夏（始篇）』そっくり区間（ロス0分！）】SH6で Fairlight 〜 Kingston へ北上すると、緑の大草原とアルプスの山々の中を「キングストン・フライヤー」の線路が真っ直ぐ伸びる絶景が車窓に広がります！水曜は列車運休ですが、ワカティプ湖畔の「Kingston Flyer 駅舎＆湖畔（221 Kent St）」に5〜10分立ち寄れば線路＆駅舎×山の記念撮影ができます（※Fairlight駅構内は乗客専用なのでSH6沿いから鑑賞）。その後はワカティプ湖畔のデビルズ・ステアケース、Lake Hayes、Ayrburn へ！',
        links: [
          { label: '🎬 Fairlight〜Kingston 草原×線路ビュー（SH6沿い）', mapUrl: gm('Fairlight New Zealand') },
          { label: '🚂 Kingston Flyer 駅舎＆湖畔（写真ストップ◎）', mapUrl: gm('The Kingston Flyer 221 Kent Street Kingston New Zealand') },
          { label: 'Devil\'s Staircase 展望', mapUrl: gm('Devils Staircase Lookout Lake Wakatipu') },
          { label: 'Lake Hayes', mapUrl: gm('Lake Hayes New Zealand') },
          { label: 'Ayrburn（おしゃれダイニング村）', mapUrl: gm('Ayrburn Arrowtown') }
        ]
      },
      {
        time: '15:30–18:00',
        title: 'アロータウン村散策＆お気に入りショップ巡り（全タップOK！）',
        type: 'spot',
        desc: '19世紀ゴールドラッシュの木造建築が並ぶ Buckingham Street を散策！翡翠のお店やレトロ菓子店、中国人居留地、展望丘まで歩いて回れます。',
        links: [
          { label: 'Arrowtown Chinese Settlement（中国人居留地）', mapUrl: gm('Arrowtown Chinese Settlement') },
          { label: 'Arrow River Trail / Wilcox Green', mapUrl: gm('Wilcox Green Arrowtown') },
          { label: 'Tobins Track（30分展望ウォーク）', mapUrl: gm('Tobins Track Arrowtown') },
          { label: 'Lakes District Museum（砂金採り体験も！）', mapUrl: gm('Lakes District Museum Arrowtown') },
          { label: 'The Remarkable Sweet Shop（お菓子屋）', mapUrl: gm('The Remarkable Sweet Shop Arrowtown') },
          { label: 'The Jade & Opal Factory（翡翠・ポウナム）', mapUrl: gm('The Jade and Opal Factory Arrowtown') },
          { label: 'Provisions of Arrowtown（人気カフェ）', mapUrl: gm('Provisions of Arrowtown') },
          { label: 'Arrowtown Bakery（名物パイ）', mapUrl: gm('Arrowtown Bakery') },
          { label: 'Fergbaker Arrowtown', mapUrl: gm('Fergbaker Arrowtown') },
          { label: 'The WoolPress / Te Huia（NZウール雑貨）', mapUrl: gm('The WoolPress Arrowtown') },
          { label: 'Patagonia Chocolates（アイス＆チョコ）', mapUrl: gm('Patagonia Chocolates Arrowtown') },
          { label: 'Dorothy Browns（レトロ映画館＆書店）', mapUrl: gm('Dorothy Browns Arrowtown') }
        ]
      },
      {
        time: '18:30頃',
        title: 'アロータウン夕食（下の候補から投票！）',
        type: 'vote',
        desc: '歩いて行ける名店揃い！コテージ周辺でゆっくり楽しもう。',
        mapUrl: gm('Buckingham Street Arrowtown')
      }
    ],
    voteGroups: [
      {
        id: 'd7_detour',
        title: 'Day 7 移動中＆午後寄り道オプション',
        note: '※朝イチの Rainbow Reach 苔の森ハイク（08:15–09:45）は確定済み！移動中＆午後の寄り道を選ぼう',
        options: [
          {
            id: 'd7_det_ayrburn',
            name: 'Ayrburn（歴史的農園を改装した超おしゃれ複合ビレッジ）',
            tag: '話題のスポット',
            desc: 'アロータウンから車で5分！1864年開拓の石造り農園を再生した大人気ビレッジ。美しい庭園、手作りジェラート店「The Dairy」、ベーカリー、ダイニングが勢ぞろい。',
            mapUrl: gm('Ayrburn Arrowtown'),
            webUrl: 'https://ayrburn.com/experience-ayrburn'
          },
          {
            id: 'd7_det_lakehayes',
            name: 'Lake Hayes 湖畔散歩',
            tag: '鏡張りの湖',
            desc: '風が穏やかな日は山がくっきり映り込む絵画のような小さな湖。',
            mapUrl: gm('Lake Hayes Pavilion')
          },
          {
            id: 'd7_det_goldpan',
            name: 'アロー川で「砂金採り」体験（Lakes District Museum でパン貸出）',
            tag: '子ども大興奮',
            desc: '歴史博物館で砂金採り用の皿（パン）を借りて、1860年代にゴールドラッシュが起きた本物のアロー川でキラキラの砂金探しにチャレンジ！',
            mapUrl: gm('Lakes District Museum Arrowtown'),
            webUrl: 'https://www.lakesdistrictmuseum.nz/'
          }
        ]
      },
      {
        id: 'd7_dinner',
        title: 'Day 7 アロータウン夕食候補（ラム＆アジア料理なし）',
        options: [
          {
            id: 'd7_din_forktap',
            name: 'The Fork & Tap（ガーデンパブ＆洋食）',
            tag: '家族に人気',
            desc: '築150年の歴史的建物＆開放的な芝生ガーデンが気持ちいい人気パブ！サクサクのフィッシュ＆チップス、ポークベリーバーガー、サラダ、地元クラフトビールが充実。',
            mapUrl: gm('The Fork and Tap Arrowtown'),
            webUrl: 'https://www.theforkandtap.co.nz/'
          },
          {
            id: 'd7_din_postmasters',
            name: 'Postmasters Kitchen + Bar',
            tag: '歴史洋館ビストロ',
            desc: '1907年築の旧郵便局舎を使った雰囲気抜群のガストロパブ！花咲くテラス席で、地元セントラル・オタゴ産食材を使ったモダン洋食を楽しめます。',
            mapUrl: gm('Postmasters Kitchen and Bar Arrowtown'),
            webUrl: 'https://www.postmasters.co.nz/'
          },
          {
            id: 'd7_din_slowcuts',
            name: 'Slow Cuts（絶品ロティサリー＆バーガー）',
            tag: 'カジュアル絶品',
            desc: 'じっくり低温調理したお肉やフライドチキン、絶品グルメバーガーが大評判！テイクアウトもイートインも気楽に楽しめるアロータウンの隠れた名店。',
            mapUrl: gm('Slow Cuts Arrowtown'),
            webUrl: 'https://slowcuts.co.nz/'
          },
          {
            id: 'd7_din_aosta',
            name: 'Aosta（北イタリア料理の名店）',
            tag: 'ご褒美ディナー',
            desc: '著名シェフ Ben Bayly が手がける、セントラル・オタゴ食材×北イタリア・アオスタ渓谷料理の洗練レストラン！姉妹店 Little Aosta の薪窯ピザも人気（要事前予約）。',
            mapUrl: gm('Aosta Arrowtown'),
            webUrl: 'https://aosta.nz/'
          },
          {
            id: 'd7_din_bake',
            name: 'Fergbaker / Arrowtown Bakery ＋ コテージで気楽ディナー',
            tag: 'おうち時間',
            desc: '長距離ドライブの疲れを癒やすため、名物パイやサラダを買い込んでのんびり！',
            mapUrl: gm('Four Square Arrowtown')
          }
        ]
      }
    ],
    cultureColumn: {
      title: 'アロータウン中国人居留地 ＆ 南島「翡翠（ポウナム）」の物語',
      body: '1860年代、アロー川で金が発見されると世界中から鉱夫が殺到し、のちに中国・広東省からも多くの鉱夫が招かれました。厳しい差別や冬の寒さに耐えながら、石を積んで小さな家々を建てた跡が今も川辺にそのまま残っています。\n\nまた南島はマオリ語で「テ・ワイポウナム（翡翠の島）」と呼ばれ、先住民マオリの人々が西海岸の川で採れる翡翠（ポウナム）を神聖な宝として大切にしてきました。お土産選びではモチーフの意味を知ると倍楽しいです！\n・コル（シダの渦巻き）：新しい命・成長・平和\n・ヘイマタウ（釣り針）：旅の安全・繁栄\n・ツイスト（ねじり）：家族や大切な人との永遠の絆\n・トキ（斧）：強さ・勇気・決断力\n※ポウナムは「自分で買うより誰かに贈られると幸運をもたらす」と言われているので、家族で贈り合うのも素敵です！'
    },
    nextDayPrep: [
      { id: 'prep_d7_1', text: '明日は09:00自転車受取！動きやすい服、スニーカー、日焼け止め、水分ボトルを用意' },
      { id: 'prep_d7_2', text: '自転車レンタルの現地精算用カード、大晦日ディナー(19:15)用の少しおしゃれな服もチェック' }
    ]
  },

  {
    day: 8,
    date: '2026年12月31日（木）',
    dateShort: '12/31 木',
    badge: '大晦日サイクリング',
    areaId: 'arrowtown',
    areaShort: 'アロータウン',
    title: '吊り橋と渓谷を駆け抜ける！ギブストン・サイクリング＆年越し',
    driveInfo: '車お休み！（自転車約15〜20km＋16:30専用シャトルで帰還）',
    stayLabel: 'アロータウン村中心部のコテージ（2泊目）',
    stayMapUrl: gm('Buckingham Street Arrowtown'),
    highlight: '大混雑のQTには行かず、エメラルド色の渓谷＆世界初のバンジー橋を自転車で巡る最高の大晦日！',
    timeline: [
      {
        time: '09:00',
        title: 'Arrowtown Bike Hire で自転車ピックアップ【予約済】',
        type: 'booked',
        desc: 'コテージからすぐ！ヘルメットとルートマップを受け取って、川沿いの吊り橋が続く絶景サイクリング道「Arrow River Bridges Trail」へ出発！',
        mapUrl: gm('Arrowtown Bike Hire'),
        webUrl: 'https://www.arrowtownbikehire.co.nz/'
      },
      {
        time: '09:30–12:00',
        title: '見どころ①：吊り橋連続ルート ＆ カワラウ・バンジー橋！',
        type: 'activity',
        desc: 'アロー川に架かるいくつもの吊り橋を渡り、世界初の商業バンジージャンプ発祥地「Kawarau Gorge Suspension Bridge」（高さ43m）へ！飛び降りる人々を展望デッキから無料で見学するだけで大盛り上がり！',
        webUrl: 'https://www.bungy.co.nz/queenstown/kawarau-bungy-centre/',
        links: [
          { label: 'Arrow River Bridges Trail', mapUrl: gm('Arrow River Bridges Trail Arrowtown') },
          { label: 'Edgar Suspension Bridge', mapUrl: gm('Edgar Suspension Bridge Arrowtown') },
          { label: 'Kawarau Bungy Centre（見学無料！）', mapUrl: gm('AJ Hackett Bungy Kawarau Bridge') }
        ]
      },
      {
        time: '12:00–16:00',
        title: '見どころ②：ギブストン渓谷のワイナリー＆ランチ巡り（投票！）',
        type: 'vote',
        desc: 'ぶどう畑の真ん中をサイクリング！子どもも楽しめる薪窯ピザやチーズ工房、ジェラート付きのワイナリーが点在しています。',
        mapUrl: gm('Gibbston Valley Winery')
      },
      {
        time: '16:30',
        title: '専用シャトルでアロータウンへ楽々帰還【予約済】',
        type: 'booked',
        desc: '帰りの上り坂を漕がずにシャトルでビューンと村まで戻れます！シャワー＆ひと休み。',
        mapUrl: gm('Arrowtown Bike Hire')
      },
      {
        time: '19:15',
        title: 'Swiftsure Arrowtown で大晦日ディナー【予約済】',
        type: 'booked',
        desc: '人気ワイナリー Man O\' War が手がける Arrow Lane の洗練されたビストロ＆テラスバーで、2026年を締めくくる特別な大晦日ディナー！（※大混雑のQT中心部は避けて優雅に年越し♪）',
        mapUrl: gm('Swiftsure Arrowtown'),
        webUrl: 'https://swiftsure.nz/pages/restaurant'
      }
    ],
    voteGroups: [
      {
        id: 'd8_stops',
        title: 'Day 8 サイクリング途中の立ち寄り＆ランチ候補',
        note: '大人もティーンも楽しめるスポットを厳選！',
        options: [
          {
            id: 'd8_stop_tavern',
            name: 'Gibbston Tavern（薪窯ピザ＆ビアガーデン）',
            tag: '家族全員◎',
            desc: 'サイクリストに一番人気の開放的なキウイスタイル・タバーン！香ばしい焼きたて薪窯ピザ、ハンバーガー、地元ドリンクで家族全員リラックス。',
            mapUrl: gm('Gibbston Tavern'),
            webUrl: 'https://www.gibbstontavern.co.nz/'
          },
          {
            id: 'd8_stop_gvwinery',
            name: 'Gibbston Valley Winery & Cheesery（ワイン洞窟＆チーズ工房）',
            tag: 'チーズ＆ワイン',
            desc: '岩山をくり抜いたNZ最大のワイン洞窟と、併設のチーズ工房＆デリが名物の老舗ワイナリー！広々とした芝生テラスでチーズや軽食も楽しめます。',
            mapUrl: gm('Gibbston Valley Winery'),
            webUrl: 'https://www.gibbstonvalley.com/'
          },
          {
            id: 'd8_stop_kinross',
            name: 'Kinross Bistro & Cellar Door',
            tag: 'おしゃれ庭園ランチ',
            desc: 'ぶどう畑に囲まれた緑豊かな庭園ビストロ！5つの名門ワイナリーのテイスティングに加え、季節の料理やピザ・シェアプレートで優雅なランチ。',
            mapUrl: gm('Kinross Gibbston'),
            webUrl: 'https://kinross.nz/'
          },
          {
            id: 'd8_stop_mtrosa',
            name: 'Mt Rosa Wines（のんびり系）',
            tag: '穴場＆景色◎',
            desc: '少し奥まった穴場の家族経営ワイナリー！古い羊毛刈り小屋を改装した趣あるテラスで、絶景ぶどう畑を眺めながらチーズ等の盛り合わせを満喫。',
            mapUrl: gm('Mt Rosa Wines Gibbston'),
            webUrl: 'https://mtrosa.co.nz/'
          },
          {
            id: 'd8_stop_cargo',
            name: 'Waitiri Creek / Cargo Cellar Door（ギブストン渓谷の隠れ家）',
            tag: '開放感抜群',
            desc: 'のどかなギブストン・バックロード沿いで、プラッターや軽食、ノンアルドリンクをゆったり楽しめるリラックススポット。',
            mapUrl: gm('Cargo Cellar Door Waitiri Creek'),
            webUrl: 'https://www.newzealand.com/in/plan/business/wine-tasting-2/'
          }
        ]
      }
    ],
    cultureColumn: {
      title: '世界初の商業バンジーはなぜここから始まった？',
      body: '1988年、NZの冒険家AJハケットが、1880年建造の古い吊り橋（カワラウ橋）から世界初の商業バンジージャンプをスタートさせました。実はルーツは南太平洋バヌアツ共和国の成人の儀式「ナゴール（足にツタを巻いて木造タワーから飛び降りる儀式）」。これを見たNZの若者たちが現代のアクティビティへと進化させ、クイーンズタウン周辺が「世界のアクティビティの首都」と呼ばれるきっかけになったんです！'
    },
    nextDayPrep: [
      { id: 'prep_d8_1', text: '明日は元旦クイーンズタウン！バスで行くなら現金（片道4 NZD×5名×往復＝40 NZD）を用意' },
      { id: 'prep_d8_2', text: '朝ゆっくりして11:35 or 12:35の直通バスがちょうどいいペース！' }
    ]
  }
];
