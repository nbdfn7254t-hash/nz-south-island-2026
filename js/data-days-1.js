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
    title: 'レトロトラム＆絶景ゴンドラ、気分で選ぶカフェ＆ディナー',
    driveInfo: '市内 ⇄ ゴンドラ山麓駅（片道 約15分 / 10km）',
    stayLabel: 'クライストチャーチ中心部ホテル（3泊目）',
    stayMapUrl: gm('Cathedral Square Christchurch'),
    highlight: '海とサザンアルプスを一望するポートヒルズ展望ウォーク＆昨日のご馳走の後は自由にグルメ選び！',
    timeline: [
      {
        time: '08:00頃',
        title: 'ホテル朝食（Gumption Restaurant）',
        type: 'meal',
        desc: 'ゆっくり朝ごはんを食べて出発。',
        mapUrl: gm('Gumption Restaurant Christchurch')
      },
      {
        time: '09:30–13:30',
        title: 'Christchurch Tram & Gondola Combo【予約済】＋ Port Hills 展望ウォーク',
        type: 'booked',
        desc: 'レトロな路面電車（全18駅乗り降り自由）で市内を巡り、車でゴンドラへ！標高約500mの山頂からはリトルトン港・太平洋・サザンアルプスを一望する360度絶景が広がります。',
        webUrl: 'https://www.christchurchattractions.nz/christchurch-gondola/',
        links: [
          { label: 'Christchurch Tram（乗り場）', mapUrl: gm('Christchurch Tram Cathedral Junction') },
          { label: 'Christchurch Gondola', mapUrl: gm('Christchurch Gondola') },
          { label: 'Port Hills クレーターリム', mapUrl: gm('Crater Rim Walkway Christchurch Gondola') }
        ]
      },
      {
        time: '12:30頃',
        title: 'ランチ（投票で決めよう！）',
        type: 'vote',
        desc: 'ゴンドラ山頂の景色を見ながら食べるか、市内の Riverside Market で軽めに食べるか選択。',
        mapUrl: gm('Red Rock Cafe Christchurch Gondola')
      },
      {
        time: '14:00–17:30',
        title: '午後アクティビティ＆カフェ・スイーツ巡り（投票！）',
        type: 'vote',
        desc: 'キウイに会える自然公園や地震ミュージアム、人気のジェラート＆ベーカリーからその日の体力でチョイス！',
        mapUrl: gm('New Regent Street Christchurch')
      },
      {
        time: '18:30頃',
        title: '夕食（昨日のBig Dinner明けなので軽め＆自由系も◎）',
        type: 'vote',
        desc: '最有力は夜22時まで開いている Riverside Market！他にも洋食ガストロパブなど充実。',
        mapUrl: gm('Riverside Market Christchurch')
      }
    ],
    voteGroups: [
      {
        id: 'd3_lunch',
        title: 'Day 3 ランチ候補',
        options: [
          {
            id: 'd3_lunch_redrock',
            name: 'Red Rock Cafe（ゴンドラ山頂）',
            tag: '絶景カフェ',
            desc: 'ゴンドラ山頂駅に併設された絶景カフェ！海と山並みの360度パノラマを眺めながら、パイやサンドイッチ、フラットホワイトで気軽にランチ。',
            mapUrl: gm('Red Rock Cafe Christchurch Gondola'),
            webUrl: 'https://www.christchurchattractions.nz/christchurch-gondola/'
          },
          {
            id: 'd3_lunch_riverside',
            name: 'Riverside Market（市内中心部）',
            tag: '選択肢豊富',
            desc: 'シーフード、焼きたてベーカリー、グルメバーガー、ホワイトベイト・フリッター探しにも◎！食べたいものが分かれても全員満足できる屋内フードホール。',
            mapUrl: gm('Riverside Market Christchurch'),
            webUrl: 'https://riverside.nz/dine-drink'
          }
        ]
      },
      {
        id: 'd3_pm_act',
        title: 'Day 3 午後アクティビティ候補（自由時間）',
        options: [
          {
            id: 'd3_act_willowbank',
            name: 'Willowbank Wildlife Reserve（キウイ鑑賞＆動物ふれあい）',
            tag: '国鳥キウイ',
            desc: 'NZ固有の「ビッグ5」（国鳥キウイ、ケア、カカ、タカヘ、古代爬虫類トゥアタラ）に会える自然公園！ガラスなしの暗室でキウイ鑑賞＆ワラビーや大ウナギへの餌やりも楽しい（車で約20分）。',
            mapUrl: gm('Willowbank Wildlife Reserve Christchurch'),
            webUrl: 'https://willowbank.co.nz/'
          },
          {
            id: 'd3_act_quakecity',
            name: 'Quake City（地震＆復興ミュージアム）',
            tag: '学び＆屋内',
            desc: 'カンタベリー博物館が運営する地震と復興の体験型ミュージアム。大聖堂の尖塔の実物展示や液状化実験など、紙の大聖堂とセットで見ると街の物語がぐっと深まります。',
            mapUrl: gm('Quake City Christchurch'),
            webUrl: 'https://quakecity.co.nz/'
          },
          {
            id: 'd3_act_chill',
            name: '街歩き＆ボクシングデー・ショッピングを満喫',
            tag: 'のんびり',
            desc: 'The Terrace や Cashel Street 周辺でおしゃれ雑貨・アウトドアブランドを見て回る。',
            mapUrl: gm('The Crossing Christchurch')
          }
        ]
      },
      {
        id: 'd3_cafe',
        title: 'Day 3 カフェ・スイーツ候補',
        options: [
          {
            id: 'd3_cafe_rollickin',
            name: 'Rollickin Gelato Cafe（New Regent St）',
            tag: '名物ジェラート',
            desc: 'パステルカラーの可愛い通りにある行列必至の地元No.1ジェラート店！毎日店内で作る濃厚ジェラート＆ホーキーポーキーやブラウニー乗せが最高。',
            mapUrl: gm('Rollickin Gelato Cafe 35 New Regent Street Christchurch'),
            webUrl: 'https://www.rollickin.co.nz/'
          },
          {
            id: 'd3_cafe_quad',
            name: 'Quad Eatery & Grace Patisserie',
            tag: '極上パティスリー',
            desc: 'アートセンター内にある宝石みたいなフランス菓子店！サクサクのクロワッサン、季節のプチガトー、マカロンと本格コーヒーで優雅なティータイム。',
            mapUrl: gm('Grace Patisserie Christchurch'),
            webUrl: 'https://www.gracepatisserie.nz/'
          },
          {
            id: 'd3_cafe_c1',
            name: 'C1 Espresso（名物チューブ配送カフェ！）',
            tag: 'エンタメ系',
            desc: '1932年築の旧郵便局を改装した名物カフェ！注文したスライダーバーガーやカーリーポテトが天井のエアチューブを「シュッ！」と飛んでテーブルに届く仕掛けに大盛り上がり。',
            mapUrl: gm('C1 Espresso Christchurch'),
            webUrl: 'https://www.c1espresso.co.nz/'
          },
          {
            id: 'd3_cafe_sumner',
            name: 'The Beach Sumner / Scarborough Fare',
            tag: '海辺カフェ',
            desc: 'ゴンドラ後に海辺へ抜けるなら、波音を聞きながらのんびりティータイム。',
            mapUrl: gm('The Beach Sumner Christchurch')
          }
        ]
      },
      {
        id: 'd3_dinner',
        title: 'Day 3 夕食候補（ラム＆アジア料理なし）',
        note: '昨日のクリスマスディナーの翌日なので軽め・自由選択が人気！',
        options: [
          {
            id: 'd3_din_riverside',
            name: 'Riverside Market（最有力・22:00まで営業）',
            tag: 'イチオシ',
            desc: '2階テラスや川沿い席も開放的！家族それぞれが「今日は軽め」「揚げたてフィッシュ＆チップス」「本格ピザ」と自由に選べて、昨日のご馳走明けにぴったり。',
            mapUrl: gm('Riverside Market Christchurch'),
            webUrl: 'https://riverside.nz/dine-drink'
          },
          {
            id: 'd3_din_pomeroys',
            name: 'Pomeroy\'s Old Brewery Inn',
            tag: '英国風ガストロパブ',
            desc: '旧醸造所の歴史ある空間で30種以上のクラフトビールと絶品パブ料理（ステーキ、フィッシュ＆チップス、手作りパイなど）が楽しめる地元の名店。',
            mapUrl: gm('Pomeroys Old Brewery Inn Christchurch'),
            webUrl: 'https://neatplaces.co.nz/places/christchurch/eat-drink/pomeroys-old-brewery-inn'
          },
          {
            id: 'd3_din_fiddlesticks',
            name: 'Fiddlesticks Restaurant & Bar',
            tag: 'モダン洋食',
            desc: 'アートセンター向かいの洗練された人気ビストロ！地元産シーフード、グリル料理、みんなで取り分けやすいシェアプレートが美味しい。',
            mapUrl: gm('Fiddlesticks Restaurant and Bar Christchurch'),
            webUrl: 'https://fiddlesticksbar.co.nz/'
          },
          {
            id: 'd3_din_curators',
            name: 'Curator\'s House（植物園内）',
            tag: 'スパニッシュタパス',
            desc: 'クライストチャーチ植物園の緑に囲まれた1920年築チューダー様式の洋館レストラン！魚介たっぷりのパエリアやスパニッシュ・タパスを庭のテラスで。',
            mapUrl: gm('Curators House Restaurant Christchurch'),
            webUrl: 'https://www.curatorshouse.co.nz/'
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
        title: 'オアマル立ち寄り ＆ Fat Kiwi Cafe ランチ',
        type: 'meal',
        desc: '白い石灰岩のビクトリア街並みが残る可愛い町オアマル。地元で評判の Fat Kiwi Cafe でブランチ・ランチ！',
        links: [
          { label: 'Fat Kiwi Cafe', mapUrl: gm('Fat Kiwi Cafe Oamaru') },
          { label: 'Oamaru Victorian Precinct', mapUrl: gm('Oamaru Victorian Precinct') }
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
            desc: '1870年代に手掘りされた岩のトンネルを抜けると、断崖と海食アーチに囲まれた秘密の砂浜が現れる絶景ウォーク！（往復約1時間・帰りはしっかり上り坂）。',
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
    badge: 'フィヨルドランド突入',
    areaId: 'teanau',
    areaShort: 'テアナウ',
    title: '苔むすブナの原生林と、青い光の土ボタル洞窟へ',
    driveInfo: 'ダニーデン → テアナウ（約290km / 3.5〜4時間）',
    stayLabel: 'テアナウ湖畔のホリデーパーク（2連泊）',
    stayMapUrl: gm('Te Anau Lakefront New Zealand'),
    highlight: 'もののけ姫の世界みたいな「Rainbow Reach 苔の森」＆夜は神秘の青い光が瞬く土ボタル洞窟クルーズ！',
    timeline: [
      {
        time: '09:00頃',
        title: 'ダニーデン出発（午前少しだけ寄り道もOK）',
        type: 'move',
        desc: '昨日行けなかったダニーデンのスポットがあれば朝サクッと寄ってから、緑の牧草地を抜けてテアナウへドライブ！途中 Gore（ゴア）や Lumsden で休憩。',
        mapUrl: gm('Lumsden New Zealand')
      },
      {
        time: '13:30頃【必須】',
        title: 'FreshChoice Te Anau で買い出し（🦟現地虫除け＆翌日ミルフォード弁当！）',
        type: 'important',
        desc: '【最重要①】日本の虫除けはフィヨルドの吸血ブヨ（サンドフライ）に効きにくいため、ここで必ずNZ現地の強力虫除け（天然系なら「Goodbye Sandfly」、強力DEET系なら「Bushman」や「Aerogard」）を購入！直後の苔の森＆明日のミルフォードで大活躍します。【最重要②】明日のミルフォード終日ツアー（08:00発）用ランチ・パン・フルーツ・飲み物も一緒に購入！（今夜の自炊食材もここでOK）',
        mapUrl: gm('FreshChoice Te Anau'),
        links: [
          { label: 'Te Anau Pharmacy（薬局・虫除け品揃え◎）', mapUrl: gm('Te Anau Pharmacy') }
        ]
      },
      {
        time: '14:30–16:45',
        title: '🌿 Rainbow Reach Swingbridge 苔の森ハイク【Day 5 or Day 7 どちらかで行く・第一候補】',
        type: 'activity',
        desc: 'テアナウ中心部から車で15分！吊り橋を渡った瞬間に広がる「一面フカフカの苔とシダに覆われたブナの原生林」（ケプラー・トラックの一部・往復1〜1.5時間・平坦で歩きやすい）。まずはここDay 5の午後が第一候補！もし移動疲れや雨天なら、予備枠のDay 7（朝イチ 08:15〜 または牧場後）にスライドして、どちらかでは必ず行こう！',
        mapUrl: gm('Rainbow Reach Swingbridge Te Anau'),
        webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/things-to-do/tracks/kepler-track-rainbow-reach-to-shallow-bay-or-moturau-hut/',
        webLabel: 'DOC公式コース案内'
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
        id: 'd5_pm',
        title: 'Day 5 午後 テアナウ＋α寄り道候補（苔の森の前後・または雨天時）',
        note: '※Rainbow Reach 苔の森は「Day 5午後（第一候補）or Day 7（予備）」のどちらかで行く予定に組み込み済み！',
        options: [
          {
            id: 'd5_act_bird',
            name: 'Punanga Manu o Te Anau（テアナウ鳥類保護区・無料）',
            tag: '希少なタカヘ',
            desc: '一度は絶滅したと思われていた幻の飛べない鳥「タカヘ」やNZ固有の野鳥を湖畔の散歩道沿いで観察できる保護区！入場無料。',
            mapUrl: gm('Te Anau Bird Sanctuary'),
            webUrl: 'https://www.doc.govt.nz/teanaubirdsanctuary'
          },
          {
            id: 'd5_act_lake',
            name: 'テアナウ湖畔チル ＆ DOCビジターセンター見学',
            tag: 'ゆったり',
            desc: '明日のミルフォード大冒険に備えて、フィヨルド国立公園の自然・動物展示（無料）や湖畔のカフェでのんびり過ごすプラン。',
            mapUrl: gm('Fiordland National Park Visitor Centre Te Anau'),
            webUrl: 'https://www.doc.govt.nz/footer-links/contact-us/visitor-centres/fiordland-national-park-visitor-centre/'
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
      { id: 'prep_d6_1', text: '明日はチェックアウト＆10:20 Woodstone Farm 集合！荷物パッキングを済ませよう' },
      { id: 'prep_d6_2', text: 'Day 5で Rainbow Reach 苔の森に行けなかった場合は、明朝 08:15〜（または牧場後）の予備枠で立ち寄ろう！' }
    ]
  },

  {
    day: 7,
    date: '2026年12月30日（水）',
    dateShort: '12/30 水',
    badge: '牧場＆金鉱の村',
    areaId: 'arrowtown',
    areaShort: 'アロータウン',
    title: '羊の毛刈り＆牧羊犬ショーから、絵本みたいなアロータウンへ',
    driveInfo: 'テアナウ → Woodstone Farm → アロータウン（約185km / 約2.5時間）',
    stayLabel: 'アロータウン村中心部のコテージ（4連泊！）',
    stayMapUrl: gm('Buckingham Street Arrowtown'),
    highlight: '目の前で大迫力のシープドッグショー！午後は4泊する可愛い金鉱の村アロータウンをのんびり探検',
    timeline: [
      {
        time: '08:15–09:45（または牧場後）',
        title: '🌿【予備枠】Rainbow Reach 苔の森ハイク（※Day 5未訪問ならここ！）',
        type: 'spot',
        desc: 'Day 5（12/28）とDay 7（12/30）のどちらかでは必ず行きたい苔の森！Day 5で行けていればここはスキップして朝ゆっくり出発OK。未訪問なら宿から車15分の Rainbow Reach へ朝イチ（または12:00の牧場後）に立ち寄ろう！',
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
        title: 'アロータウンへ絶景ドライブ ＆ 寄り道オプション（投票！）',
        type: 'vote',
        desc: 'ワカティプ湖畔を走るデビルズ・ステアケースは南島屈指の絶景ルート！途中 Lake Hayes や Ayrburn へ寄り道も最高（※Rainbow Reach 未訪問なら牧場後に立ち寄りもOK）。',
        links: [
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
        note: '※Rainbow Reach 苔の森は「Day 5（第一候補）or Day 7（予備）」のどちらかで行く予定に組み込み済み！',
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
