// Days 1–8 Itinerary Data (Christchurch, Dunedin, Te Anau & Milford, Arrowtown)
// Privacy-safe: zero personal names, zero booking refs, zero private street addresses.
// Every spot/cafe/restaurant/shop includes a clickable Google Maps link!
import { gm } from './data-extras.js';

export const DAYS_PART_1 = [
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
        desc: '1913年築のクラシカルな旧政府庁舎を改装した雰囲気抜群のバー＆レストラン。旅の幕開けに乾杯！',
        mapUrl: gm('OGB Bar Christchurch')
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
            desc: '歴史的な木造邸宅の素敵なカフェ（9:00–15:00・当日朝に営業確認）。',
            mapUrl: gm('Cook N With Gas Christchurch')
          },
          {
            id: 'd1_lunch_riverside',
            name: 'Riverside Market',
            tag: 'フードホール',
            desc: '地元ベーカリー、フィッシュ＆チップス、ピザ、スイーツまで各自好きなものを選べて安心！',
            mapUrl: gm('Riverside Market Christchurch')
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
        desc: '日本人建築家・坂茂氏による、紙管とステンドグラスの美しい仮設大聖堂。クリスマス礼拝の雰囲気も素敵です。',
        mapUrl: gm('Cardboard Cathedral Christchurch')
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
        desc: 'エドワード朝衣装の船頭さんが操る平底舟で、しだれ柳の揺れる植物園の中を優雅にクルーズ！',
        mapUrl: gm('Antigua Boat Sheds Christchurch')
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
        desc: 'クリスマス当日の特別な夜をゆっくり堪能！',
        mapUrl: gm('The Hoi Polloi Christchurch')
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
        desc: 'レトロな路面電車で市内をぐるっと巡り、車でゴンドラへ！山頂からはリトルトン港・太平洋・カンタベリー平原を一望する絶景クレーターリムを少し歩こう。',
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
            desc: '360度パノラマを眺めながらパイやサンドイッチで軽めランチ。',
            mapUrl: gm('Red Rock Cafe Christchurch Gondola')
          },
          {
            id: 'd3_lunch_riverside',
            name: 'Riverside Market（市内中心部）',
            tag: '選択肢豊富',
            desc: 'シーフード、ベーカリー、ハンバーガー、ホワイトベイト・フリッター探しにも◎！',
            mapUrl: gm('Riverside Market Christchurch')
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
            desc: '暗室で本物のキウイをほぼ確実に見られる自然公園！ワラビーやウナギへの餌やりも楽しい（車で約20分）。',
            mapUrl: gm('Willowbank Wildlife Reserve Christchurch')
          },
          {
            id: 'd3_act_quakecity',
            name: 'Quake City（地震＆復興ミュージアム）',
            tag: '学び＆屋内',
            desc: '紙の大聖堂や街の復興ストーリーがぐっと深まるコンパクトな展示館。中心部徒歩圏。',
            mapUrl: gm('Quake City Christchurch')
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
            desc: '行列のできる大人気ジェラート！ホーキーポーキー系や焼き菓子トッピングが最高。',
            mapUrl: gm('Rollickin Gelato Cafe 35 New Regent Street Christchurch')
          },
          {
            id: 'd3_cafe_quad',
            name: 'Quad Eatery & Grace Patisserie',
            tag: '極上パティスリー',
            desc: 'クロワッサンやタルトが宝石みたいに美しいおしゃれカフェ（Worcester Blvd）。',
            mapUrl: gm('Grace Patisserie Christchurch')
          },
          {
            id: 'd3_cafe_c1',
            name: 'C1 Espresso（名物チューブ配送カフェ！）',
            tag: 'エンタメ系',
            desc: 'ミニバーガーやポテトが天井のエアチューブを「シュッ！」と飛んでテーブルに届くユニークなカフェ！',
            mapUrl: gm('C1 Espresso Christchurch')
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
            desc: '家族それぞれが「今日は軽め」「がっつりフィッシュ＆チップス」「ピザ」と自由に選べる！',
            mapUrl: gm('Riverside Market Christchurch')
          },
          {
            id: 'd3_din_pomeroys',
            name: 'Pomeroy\'s Old Brewery Inn',
            tag: '英国風ガストロパブ',
            desc: 'クラフトビールと絶品パブ料理（ステーキ、フィッシュ＆チップス、パイなど）の名店。',
            mapUrl: gm('Pomeroys Old Brewery Inn Christchurch')
          },
          {
            id: 'd3_din_fiddlesticks',
            name: 'Fiddlesticks Restaurant & Bar',
            tag: 'モダン洋食',
            desc: 'アートセンター向かいの人気ビストロ。シーフードやシェアプレートが美味しい。',
            mapUrl: gm('Fiddlesticks Restaurant and Bar Christchurch')
          },
          {
            id: 'd3_din_curators',
            name: 'Curator\'s House（植物園内）',
            tag: 'スパニッシュタパス',
            desc: '歴史ある洋館で楽しむ本格タパス＆パエリア。雰囲気抜群！',
            mapUrl: gm('Curators House Restaurant Christchurch')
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
        desc: 'まさに完璧な干潮タイミング！6,000万年かけて海底で育った直径2m超の不思議なまん丸巨石が砂浜に転がる絶景。',
        mapUrl: gm('Moeraki Boulders Beach')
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
            desc: '「ジンジャーブレッド・ジョージ」と呼ばれるNZで最も美しい駅舎。モザイク床も必見！',
            mapUrl: gm('Dunedin Railway Station')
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
            desc: '1870年代に手掘りされた岩のトンネルを抜けると秘密の砂浜＆海食アーチが現れる！（往復約1時間・急坂あり）',
            mapUrl: gm('Tunnel Beach Track Dunedin')
          },
          {
            id: 'd4_spot_museum',
            name: 'Tūhura Otago Museum（入場無料・翡翠展示◎）',
            tag: '文化＆翡翠',
            desc: '南島のマオリ文化と美しい翡翠（ポウナム）コレクションが見応え抜群！',
            mapUrl: gm('Tuhura Otago Museum Dunedin')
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
            desc: '1932年創業のレトロなシーフード食堂！念願のホワイトベイト・フリッターやブルーコッドが絶品。',
            mapUrl: gm('Best Cafe Dunedin')
          },
          {
            id: 'd4_din_speights',
            name: 'Speight\'s Ale House（老舗ビール醸造所レストラン）',
            tag: 'ボリューム洋食',
            desc: 'ダニーデンの誇りSpeight\'sのレンガ造りパブ。ステーキ、パイ、シーフードチャウダーが人気。',
            mapUrl: gm('Speights Ale House Dunedin')
          },
          {
            id: 'd4_din_etrusco',
            name: 'Etrusco at the Savoy（本格イタリアン）',
            tag: 'ピザ＆パスタ',
            desc: '歴史的な元ダンスホールの広々とした店内で食べる絶品ピザ＆パスタ！ティーンにも大好評。',
            mapUrl: gm('Etrusco at the Savoy Dunedin')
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
        title: 'FreshChoice Te Anau で買い出し（翌日ミルフォード弁当も！）',
        type: 'important',
        desc: '明日のミルフォード・サウンド終日ツアー（08:00発）に持っていくランチ・パン・フルーツ・飲み物をここで必ず購入！今夜の自炊食材を一緒に買ってもOK。',
        mapUrl: gm('FreshChoice Te Anau')
      },
      {
        time: '14:30–16:45',
        title: 'テアナウ午後アクティビティ（投票でチョイス！）',
        type: 'vote',
        desc: 'イチオシはYouTubeでも話題の「Rainbow Reach 吊り橋」から歩く苔の森ハイク！（※Day 7朝に回すのもアリ）',
        mapUrl: gm('Rainbow Reach Swingbridge Te Anau')
      },
      {
        time: '17:25集合 / 17:45発',
        title: 'テアナウ土ボタル洞窟（日本語ツアー）【予約済】',
        type: 'booked',
        desc: '高速艇でテアナウ湖を渡り、真っ暗な鍾乳洞の奥を小舟で滑る幻想体験（〜20:00頃終了）。洞窟内はひんやりするので上着を忘れずに！',
        mapUrl: gm('RealNZ Visitor Centre Te Anau')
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
        title: 'Day 5 午後テアナウ・アクティビティ候補',
        options: [
          {
            id: 'd5_act_rainbow',
            name: 'Rainbow Reach Swingbridge 苔の森ハイク（ケプラー・トラック一部）',
            tag: 'イチオシ・苔の森',
            desc: 'テアナウ中心部から車で15分！吊り橋を渡った瞬間に広がる「一面フカフカの苔とシダに覆われたブナの原生林」。往復1〜1.5時間で平坦＆歩きやすく絶景！',
            mapUrl: gm('Rainbow Reach Swingbridge Te Anau')
          },
          {
            id: 'd5_act_bird',
            name: 'Punanga Manu o Te Anau（テアナウ鳥類保護区・無料）',
            tag: '希少なタカヘ',
            desc: '一度は絶滅したと思われていた幻の飛べない鳥「タカヘ」を間近で見られる保護区！湖畔散歩にも◎。',
            mapUrl: gm('Te Anau Bird Sanctuary')
          },
          {
            id: 'd5_act_lake',
            name: 'テアナウ湖畔チル ＆ DOCビジターセンター見学',
            tag: 'ゆったり',
            desc: '明日の大冒険に備えて、湖畔のカフェや無料展示でのんびり過ごす。',
            mapUrl: gm('Fiordland National Park Visitor Centre Te Anau')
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
            desc: '地元のベニソン（鹿肉）やシーフード、ステーキが評判の温かみある名店（予約推奨・20時台OKか確認）。',
            mapUrl: gm('The Redcliff Cafe Te Anau')
          },
          {
            id: 'd5_din_moose',
            name: 'The Moose Bar & Restaurant（湖畔）',
            tag: 'カジュアル洋食',
            desc: '土ボタル乗り場すぐ近く！バーガー、ステーキ、フィッシュ＆チップス、ピザなど家族みんなで入りやすい。',
            mapUrl: gm('The Moose Bar and Restaurant Te Anau')
          },
          {
            id: 'd5_din_ranch',
            name: 'The Ranch Cafe Bar & Grill',
            tag: 'パブ＆グリル',
            desc: 'ボリューム満点のグリル＆キッズフレンドリーな洋食メニューが豊富。',
            mapUrl: gm('The Ranch Bar and Grill Te Anau')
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
      { id: 'prep_d5_2', text: '防水レインジャケット、フリース、酔い止め、虫除け（サンドフライ対策）をリュックに詰める' },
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
        desc: 'DOCビジターセンター集合！ガラスルーフの大型バスで、ミラーレイク、ホマートンネル、チャズム滝など絶景スポットを巡りながらフィヨルドへ。',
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
        desc: 'テアナウで予約必須の大人気ガストロパブ！地元の新鮮素材を使った絶品洋食で乾杯しよう。',
        mapUrl: gm('The Fat Duck Te Anau')
      }
    ],
    voteGroups: [],
    cultureColumn: {
      title: '「世界8番目の不思議」ミルフォードは、実はサウンドではなくフィヨルド！',
      body: '「サウンド」は本来川が削った谷を指しますが、ミルフォードは1万5千年前の巨大な氷河が山をU字型にゴリゴリ削ってできた正真正銘の「フィヨルド」。しかも年間降水量が約7,000mm（東京の4倍以上！）あるおかげで、表層3〜5mが淡水・その下が海水という珍しい二層構造になっており、本来は深海にしかいない黒サンゴが浅い水深で見られる奇跡の海なんです。'
    },
    nextDayPrep: [
      { id: 'prep_d6_1', text: '明日はチェックアウト＆10:20 Woodstone Farm 集合！荷物パッキングを済ませよう' },
      { id: 'prep_d6_2', text: 'もしDay 5で Rainbow Reach 苔の森に行っていなければ、明日の午後アロータウン移動前に立ち寄れます！' }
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
        time: '10:20集合 / 10:30–12:00',
        title: 'Woodstone Farm Tour（羊の毛刈り＆牧羊犬ショー）【予約済】',
        type: 'booked',
        desc: 'ニュージーランドらしさ満点！賢いシープドッグが羊の群れを自在に操る圧巻のショー＆毛刈り体験（1.5時間）。',
        mapUrl: gm('Woodstone Farm Te Anau Mossburn Highway')
      },
      {
        time: '12:15–15:30',
        title: 'アロータウンへ絶景ドライブ ＆ 寄り道オプション（投票！）',
        type: 'vote',
        desc: 'ワカティプ湖畔を走るデビルズ・ステアケースは南島屈指の絶景ルート！途中 Rainbow Reach（未訪問なら）や Lake Hayes / Ayrburn へ寄り道も最高。',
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
        options: [
          {
            id: 'd7_det_rainbow',
            name: 'Rainbow Reach 苔の森ハイク（※Day 5で行かなかった場合）',
            tag: '苔の森',
            desc: '朝早め（08:00頃）か牧場後に立ち寄れる苔の原生林。急ぐ旅じゃないのでマイペースでOK！',
            mapUrl: gm('Rainbow Reach Swingbridge Te Anau')
          },
          {
            id: 'd7_det_ayrburn',
            name: 'Ayrburn（歴史的農園を改装した超おしゃれ複合ビレッジ）',
            tag: '話題のスポット',
            desc: 'アロータウンから車で5分！美しい庭園、ジェラート屋、ベーカリー、ワインバーが並ぶ大人気スポット。',
            mapUrl: gm('Ayrburn Arrowtown')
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
            desc: '博物館で砂金採り用の皿を借りて、本物の金が採れたアロー川で運試し！',
            mapUrl: gm('Lakes District Museum Arrowtown')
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
            desc: '広い中庭が最高に気持ちいい地元人気パブ！バーガー、ステーキ、ピザ、クラフトビール◎。',
            mapUrl: gm('The Fork and Tap Arrowtown')
          },
          {
            id: 'd7_din_postmasters',
            name: 'Postmasters Kitchen + Bar',
            tag: '歴史洋館ビストロ',
            desc: '1907年築の旧郵便局舎。テラス席で楽しむ地元食材のモダン洋食が絶品！',
            mapUrl: gm('Postmasters Kitchen and Bar Arrowtown')
          },
          {
            id: 'd7_din_slowcuts',
            name: 'Slow Cuts（絶品ロティサリー＆バーガー）',
            tag: 'カジュアル絶品',
            desc: 'じっくり焼いたローストチキンやプルドポークバーガーが大評判！気楽に入れる。',
            mapUrl: gm('Slow Cuts Arrowtown')
          },
          {
            id: 'd7_din_aosta',
            name: 'Aosta（北イタリア料理の名店）',
            tag: 'ご褒美ディナー',
            desc: 'オタゴ産食材×北イタリア料理の洗練レストラン（要事前予約）。',
            mapUrl: gm('Aosta Arrowtown')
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
        desc: 'コテージからすぐ！ヘルメットとルートマップを受け取って、気持ちいい「Arrow River Bridges Trail」へ出発！',
        mapUrl: gm('Arrowtown Bike Hire')
      },
      {
        time: '09:30–12:00',
        title: '見どころ①：吊り橋連続ルート ＆ カワラウ・バンジー橋！',
        type: 'activity',
        desc: 'アロー川に架かるいくつもの吊り橋（Southern Discoveries Bridge や Barfoot Bridge 等）を渡り、世界初の商業バンジージャンプ発祥地「Kawarau Gorge Suspension Bridge」へ！飛び降りる人々を橋の上から見学（無料）するだけで大盛り上がり！',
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
        desc: 'Arrow Lane の素敵なレストランで2026年を締めくくるディナー！（※QT中心部は大混雑なので行かず、アロータウンで優雅に年越し♪）',
        mapUrl: gm('Swiftsure Arrowtown')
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
            desc: 'サイクリストに大人気の開放的ガーデン！焼きたて薪窯ピザ＆ハンバーガーが最高。',
            mapUrl: gm('Gibbston Tavern')
          },
          {
            id: 'd8_stop_gvwinery',
            name: 'Gibbston Valley Winery & Cheesery（ワイン洞窟＆チーズ工房）',
            tag: 'チーズ＆ワイン',
            desc: '岩山をくり抜いた巨大ワインセラーと併設チーズ工房が名物！芝生エリアも広々。',
            mapUrl: gm('Gibbston Valley Winery')
          },
          {
            id: 'd8_stop_kinross',
            name: 'Kinross Bistro & Cellar Door',
            tag: 'おしゃれ庭園ランチ',
            desc: '5つの人気ワイナリーの試飲＆本格的な季節ランチが楽しめる緑豊かな庭園ビストロ。',
            mapUrl: gm('Kinross Gibbston')
          },
          {
            id: 'd8_stop_mtrosa',
            name: 'Mt Rosa Wines（のんびり系）',
            tag: '穴場＆景色◎',
            desc: '古い羊毛刈り小屋を改装した味のある空間で、プラッター（盛り合わせ）と景色を満喫。',
            mapUrl: gm('Mt Rosa Wines Gibbston')
          },
          {
            id: 'd8_stop_cargo',
            name: 'Cargo Cellar Door（歴史的教会跡のビア＆ワインガーデン）',
            tag: '開放感抜群',
            desc: '芝生でゴロゴロしながらノンアルドリンクや軽食も楽しめるリラックススポット。',
            mapUrl: gm('Cargo Cellar Door Waitiri Creek')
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
