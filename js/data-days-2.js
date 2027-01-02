// Days 9–15 Itinerary Data (Queenstown NYD, Wanaka, Aoraki, Tekapo & Fairlie, Akaroa, Departure)
// Privacy-safe: zero personal names, zero booking refs, zero private street addresses.
// Every spot/cafe/restaurant/shop/trail includes a clickable Google Maps link!
import { gm } from './data-extras.js';

export const DAYS_PART_2 = [
  {
    day: 9,
    date: '2027年1月1日（金・元旦）',
    dateShort: '1/1 金',
    badge: '元旦ショッピング',
    areaId: 'arrowtown',
    areaShort: 'クイーンズタウン',
    title: 'バスで楽々！元旦クイーンズタウン・ショッピング＆お楽しみ',
    driveInfo: 'メイン：Orbus Route 4 直通バス（21〜30分）／ Alt：車（約25分）',
    stayLabel: 'アロータウン村中心部のコテージ（3泊目）',
    stayMapUrl: gm('Buckingham Street Arrowtown'),
    highlight: '元旦でもお店は夜21〜22時まで営業！駐車ストレスゼロの直通バスで、買い物・翡翠探し・お好みアクティビティを満喫',
    transportGuide: {
      title: '🚌 アロータウン ⇄ クイーンズタウン 移動完全ガイド（元旦1/1）',
      bus: {
        label: 'メイン推奨：Orbus Route 4 直通バス',
        fare: '現金 片道 4 NZD / 人（子ども・大人共通現金運賃／Bee Cardなら2 NZD）',
        boardStop: '乗り場：Ramshaw Lane（アロータウン中心・徒歩すぐ）',
        boardMapUrl: gm('Ramshaw Lane Bus Stop Arrowtown'),
        dropStop: '降り場：Stanley Street Bus Hub（QT中心部・徒歩すぐ）',
        dropMapUrl: gm('Stanley Street Bus Hub Queenstown'),
        returnStop: '帰り乗り場：Stanley Street Bus Hub「Hub C」乗り場',
        scheduleNote: '1/1元旦も通常ダイヤ運行（約1時間おき・所要21〜30分）',
        outboundTimes: ['08:35', '09:35', '10:35', '11:35（ゆったり狙い目！）', '12:35', '13:35', '14:35'],
        returnTimes: ['16:30', '17:30', '18:30', '19:30', '20:30', '21:30', '22:30（終バス）']
      },
      carAlt: {
        label: 'Altプラン：車で行く場合',
        pros: '1/1元旦はクイーンズタウンの QLDC 市営駐車場が終日無料！帰り道に Frankton の大型ショッピングモール（Five Mile / Queenstown Central）や New World Wakatipu に寄って買い出しできるのも魅力。',
        cons: '元旦の昼前後（11:00–15:00）は中心部駐車場が満車になりやすく、駐車場探しに時間がかかる可能性あり。',
        links: [
          { label: 'Boundary St 市営駐車場', mapUrl: gm('Boundary Street Car Park Queenstown') },
          { label: 'Man St 立体駐車場', mapUrl: gm('Man Street Car Park Queenstown') },
          { label: 'Five Mile モール（Frankton）', mapUrl: gm('Five Mile Shopping Centre Frankton') }
        ]
      }
    },
    shoppingRoute: {
      title: '🛍️ 元旦クイーンズタウン・おすすめショッピング回り方',
      hoursNote: '独立ブティック：18:00–19:00閉店 ／ アウトドア店：19:00–21:00 ／ お土産店・スイーツ：21:00–22:00まで開いているので、まずブティック→夕方以降にお土産＆スイーツの順が最強！',
      stops: [
        { step: '① Camp St ＆ Rees St（まず18時までに！）', desc: 'おしゃれ雑貨、NZメリノウール衣料、ローカルブティックが集まるエリア。', mapUrl: gm('Rees Street Queenstown') },
        { step: '② The Mall ＆ Shotover St（19時頃まで）', desc: 'Icebreaker / Kathmandu / Macpac などNZ発アウトドアブランド＆翡翠アートの Kura Gallery や The Jade Factory！', links: [
          { label: 'The Mall', mapUrl: gm('Queenstown Mall') },
          { label: 'The Jade Factory（翡翠）', mapUrl: gm('The Jade Factory Queenstown') },
          { label: 'Kura Gallery（上質NZアート＆翡翠）', mapUrl: gm('Kura Gallery Queenstown') }
        ]},
        { step: '③ O\'Connells ＆ Beach St（21〜22時までOK！）', desc: '定番お土産の Aotea Gifts、BONZ、屋内モール O\'Connells、そして焼きたてクッキーの Cookie Time ＆ Patagonia Chocolates！', links: [
          { label: 'O\'Connells モール', mapUrl: gm('OConnells Queenstown') },
          { label: 'Aotea Gifts', mapUrl: gm('Aotea Gifts Queenstown') },
          { label: 'BONZ（上質ウール＆シープスキン）', mapUrl: gm('BONZ Queenstown') },
          { label: 'Cookie Time Cookie Bar', mapUrl: gm('Cookie Time Cookie Bar Queenstown') },
          { label: 'Patagonia Chocolates QT', mapUrl: gm('Patagonia Chocolates Queenstown') }
        ]}
      ]
    },
    timeline: [
      {
        time: '11:35頃（または12:35）',
        title: '朝はゆっくり！Orbus Route 4 でクイーンズタウンへ',
        type: 'move',
        desc: '元旦の朝はコテージでのんびりしてから出発。バスなら駐車場探しのストレスゼロ！（車Altも選択可）',
        mapUrl: gm('Ramshaw Lane Bus Stop Arrowtown')
      },
      {
        time: '12:15–17:30',
        title: 'アクティビティ（投票でチョイス！）＆ ショッピング散策',
        type: 'vote',
        desc: 'ゴンドラ＆ルージュ（未予約オプション・パスは家族内シェアOK！）や湖畔の公園散策、街のショッピングを自由に組み合わせ！',
        mapUrl: gm('Queenstown Mall')
      },
      {
        time: '18:00頃',
        title: '元旦ディナー（QTで食べるか、アロータウンに戻るか投票！）',
        type: 'vote',
        desc: '名物バーガーから湖畔ダイニング、絶品リブグリルまで人気店勢ぞろい（※元旦は15%祝日サーチャージあり）。',
        mapUrl: gm('Steamer Wharf Queenstown')
      },
      {
        time: '20:30 or 21:30',
        title: 'Stanley St Hub C からバスでアロータウン帰還',
        type: 'move',
        desc: 'お土産袋を抱えてのんびり帰宅！',
        mapUrl: gm('Stanley Street Bus Hub Queenstown')
      }
    ],
    voteGroups: [
      {
        id: 'd9_act',
        title: 'Day 9 元旦アクティビティ候補（ショッピング＋α）',
        note: '※TSS蒸気船クルーズ＆ジェットボート＆QTフリスビーゴルフは不採用確定済み',
        options: [
          {
            id: 'd9_act_luge',
            name: 'Skyline Gondola & Luge（絶景ゴンドラ＋カート滑走）',
            tag: '未予約オプション',
            desc: '標高450mからワカティプ湖を一望＆重力カートで駆け下りる！当日直前予約も可。複数回パスは家族内で滑りたい人へシェアOK！',
            mapUrl: gm('Skyline Queenstown'),
            webUrl: 'https://www.skyline.co.nz/queenstown/'
          },
          {
            id: 'd9_act_gardens',
            name: 'Queenstown Gardens 湖畔半島ウォーク（無料）',
            tag: '絶景＆無料',
            desc: '中心部から歩いてすぐの緑豊かな半島！バラ園や大樹の小道を歩きながら、リマーカブルズ山脈とワカティプ湖の絶景を無料で満喫。',
            mapUrl: gm('Queenstown Gardens'),
            webUrl: 'https://www.queenstownnz.co.nz/listing/queenstown-gardens-trail/9100/'
          },
          {
            id: 'd9_act_kiwi',
            name: 'Kiwi Park Queenstown（ゴンドラ麓の鳥類園）',
            tag: 'キウイ＆野生鳥',
            desc: 'ゴンドラ乗り場すぐ横の自然保護園！キウイ鑑賞保証＆20種以上のNZ固有の野鳥やトゥアタラに出会える（日本語オーディオガイドあり）。',
            mapUrl: gm('Kiwi Park Queenstown'),
            webUrl: 'https://kiwibird.co.nz/'
          },
          {
            id: 'd9_act_shoponly',
            name: 'アクティビティは軽めにして、ショッピング＆カフェ全振り！',
            tag: 'お買い物派',
            desc: '翡翠探し、NZウール、Patagoniaアイス、Cookie Time、湖畔チルをゆっくり堪能。',
            mapUrl: gm('Steamer Wharf Queenstown')
          }
        ]
      },
      {
        id: 'd9_dinner',
        title: 'Day 9 元旦夕食候補（ラム＆アジア料理なし）',
        options: [
          {
            id: 'd9_din_flame',
            name: 'Flame Bar & Grill（湖畔の絶品ポークリブ＆ステーキ）',
            tag: 'がっつり肉系',
            desc: 'Steamer Wharf 湖畔の超人気ステーキハウス！秘伝の南アフリカ流BBQソースで香ばしく焼き上げるホロホロのポークリブと肉厚ステーキが絶品（予約推奨）。',
            mapUrl: gm('Flame Bar and Grill Queenstown'),
            webUrl: 'https://www.flamegrill.co.nz/'
          },
          {
            id: 'd9_din_ferg',
            name: 'Fergburger（伝説の超巨大グルメバーガー！）',
            tag: 'QT名物',
            desc: '世界中からファンが並ぶクイーンズタウン名物！顔ほどの大きさの焼きたてバンズ×NZビーフの絶品バーガーをテイクアウトして湖畔の芝生で頬張るのも最高。',
            mapUrl: gm('Fergburger Queenstown'),
            webUrl: 'https://www.fergburger.com/'
          },
          {
            id: 'd9_din_public',
            name: 'Public Kitchen & Bar（Steamer Wharf 湖畔）',
            tag: '湖畔おしゃれ',
            desc: 'ワカティプ湖の目の前にテラス席が広がる人気店！手打ちパスタ、NZ産シーフード＆グリル、シェアプレートが充実して家族全員で楽しみやすい。',
            mapUrl: gm('Public Kitchen and Bar Queenstown'),
            webUrl: 'https://www.publickitchen.co.nz/'
          },
          {
            id: 'd9_din_rata',
            name: 'Rata（有名シェフのNZモダン料理）',
            tag: '特別感◎',
            desc: 'NZを代表するシェフ、ジョシュ・エメット監修の受賞歴多数ダイニング！南部産食材を活かした華やかな料理と落ち着いた中庭の雰囲気が抜群（要予約）。',
            mapUrl: gm('Rata Dining Queenstown'),
            webUrl: 'https://www.ratarestaurant.com/'
          },
          {
            id: 'd9_din_arrowtown',
            name: '早めにアロータウンへ戻って地元ディナー（Fork & Tap 等）',
            tag: '混雑回避',
            desc: '元旦夜のQTの賑わいを避け、落ち着いたアロータウンのガーデンパブ等でゆっくりご飯！',
            mapUrl: gm('The Fork and Tap Arrowtown'),
            webUrl: 'https://www.theforkandtap.co.nz/'
          }
        ]
      }
    ],
    cultureColumn: {
      title: '湖が「呼吸」している？ワカティプ湖の不思議な潮汐伝説',
      body: 'クイーンズタウンの目の前に広がるワカティプ湖は、なんと約27分ごとに水位が約10〜20cm上がったり下がったりする不思議な現象（セイシュ／定常波）が起きています。マオリの伝説では、湖底に眠る巨大な怪物マタウの心臓が今もドクン、ドクンと脈打っているからだと言い伝えられているんですよ！'
    },
    nextDayPrep: [
      { id: 'prep_d9_1', text: '明日は 09:00発でワナカ日帰り！11:45集合ジェットボート→13:50集合Wildwireのため、動きやすい速乾ウェア・スニーカー・撥水ジャケット・タオル・替え靴下・水筒を用意！' },
      { id: 'prep_d9_2', text: '19:00 Bistro Gentil ディナー用の着替え＆車内おやつも車に積んでおくと快適！' }
    ]
  },

  {
    day: 10,
    date: '2027年1月2日（土）',
    dateShort: '1/2 土',
    badge: 'ジェット＆滝登り',
    areaId: 'arrowtown',
    areaShort: 'ワナカ',
    title: '満開ラベンダー、12時ジェットボート、大冒険Wildwire＆夕暮れワナカツリー',
    driveInfo: 'アロータウン ⇄ ワナカ（クラウンレンジ峠経由 片道 約65km / 1時間05〜10分）',
    stayLabel: 'アロータウン村中心部のコテージ（4泊目・最終夜）',
    stayMapUrl: gm('Buckingham Street Arrowtown'),
    highlight: '09:00発で満開ラベンダー→桟橋前ランチ→12:00 Lakelandジェットボート【予約済】→14:00 Wildwire滝登り【予約済】→夕暮れ #ThatWanakaTree ＆ 名店フレンチ！',
    timeline: [
      {
        time: '09:00発',
        title: 'クラウンレンジ峠（Crown Range Rd）絶景ドライブ出発',
        type: 'move',
        desc: 'アロータウン宿（72 Buckingham St）を 09:00 出発！NZ最高標高の幹線道路（1,121m）を越えてワナカへ（約1時間05〜10分）。Crown Range Summit 展望台で5分ほど絶景写真を撮っても10:10〜10:15にラベンダー農園へ到着できます（※Cardrona Hotel 等は車窓または帰路に）。',
        links: [
          { label: 'Crown Range Summit 展望台', mapUrl: gm('Crown Range Summit Lookout') },
          { label: 'Cardrona Bra Fence（車窓）', mapUrl: gm('Cardrona Bra Fence') },
          { label: 'Cardrona Hotel（車窓）', mapUrl: gm('Cardrona Hotel') }
        ]
      },
      {
        time: '10:10–10:55',
        title: 'Wānaka Lavender Farm（満開ピーク💜・予約不要）',
        type: 'activity',
        desc: '住所：36 Morris Road, Wanaka（9:00–17:00営業）。1月初旬はちょうど満開のベストシーズン！一面紫色のラベンダー畑と雪山、アルパカやハイランドカウ、名物ラベンダーアイスを約45分で満喫 → 10:55出発でワナカ中心部へ（車約5分）！',
        mapUrl: gm('Wanaka Lavender Farm 36 Morris Road Wanaka'),
        webUrl: 'https://www.wanakalavenderfarm.com/'
      },
      {
        time: '11:00–11:40',
        title: 'ワナカ湖畔で早めランチ（※11:45ジェットボート集合の目の前！）',
        type: 'vote',
        desc: 'ジェットボート終了（13:00）からWildwire（13:50集合）まで座って食べる時間がないため、必ずここでランチを済ませます！おすすめは11:00ランチ開始＆提供爆速＆桟橋から徒歩1〜2分の「Big Fig Wanaka（105 Ardmore St）」！',
        mapUrl: gm('Big Fig Wanaka 105 Ardmore Street Wanaka')
      },
      {
        time: '11:45集合 / 12:00–13:00',
        title: '🚤 Lakeland Wanaka Jet Boat（ワナカ湖＆クルサ川・60分）【予約済】',
        type: 'booked',
        desc: '集合場所：Wanaka Waterfront（メイン桟橋横 / 100 Ardmore Street, Wanaka・15分前集合厳守／Tel: 03 443 7495）。最大10名の少人数艇でワナカ湖を疾走し、NZ最速のクルサ川で360度ハミルトンスピン＆浅瀬走行を満喫！★そのままWildwireで登れる速乾服＋撥水ジャケット着用がおすすめ（万一濡れた時用にタオル＆替え靴下を車に！）。',
        mapUrl: gm('Lakeland Wanaka 100 Ardmore Street Wanaka'),
        webUrl: 'https://www.lakelandwanaka.com/jetboat',
        webLabel: 'Lakeland Jet Boat 公式'
      },
      {
        time: '13:15発（厳守！）',
        title: 'ワナカ湖畔発 → Wildwire Twin Falls へ車で移動（約20〜25分）',
        type: 'move',
        desc: '13:00下船後、トイレ＆荷物を整えて13:15までに車で出発！ワナカ湖畔沿い（Wanaka-Mount Aspiring Rd）を約19km北西へ。移動中に車内でつまめる軽食＆水分補給をしておくと3時間の滝登りも万全！',
        mapUrl: gm('Wildwire Wanaka Twin Falls')
      },
      {
        time: '13:50集合 / 14:00–17:00',
        title: 'Wildwire Wanaka Level 1（滝の横を登るヴィア・フェラータ）【予約済】',
        type: 'booked',
        desc: 'ハーネス＆安全ケーブルを装着し、轟音を立てて流れ落ちる滝のすぐ横の岩壁・鉄梯子・ワイヤー吊り橋をガイド付きで登る世界唯一無二の大冒険！Google Maps は「WILDWIRE, TWIN FALLS」。',
        mapUrl: gm('Wildwire Wanaka Twin Falls'),
        webUrl: 'https://www.wildwire.co.nz/'
      },
      {
        time: '17:15–18:30',
        title: '#ThatWanakaTree（Wildwire後！）＆ Ardmore St 湖畔散策',
        type: 'spot',
        desc: '滝登りの後、車に積んだ着替えでリフレッシュして、光が柔らかくなる夕方に湖に浮かぶ一本の柳 #ThatWanakaTree へ！帰りに湖畔の Ardmore Street をぶらり。',
        links: [
          { label: '#ThatWanakaTree', mapUrl: gm('That Wanaka Tree') },
          { label: 'Ardmore Street 湖畔', mapUrl: gm('Ardmore Street Wanaka') }
        ]
      },
      {
        time: '19:00',
        title: 'Bistro Gentil でワナカ・ディナー【予約済】',
        type: 'booked',
        desc: '自家菜園のハーブやセントラル・オタゴの旬食材を使うワナカ屈指のフレンチ・ビストロ（76A Golf Course Rd, Wanaka）！ジェットボート＆滝登りの大冒険を締めくくるご褒美ディナーを満喫（食後はクラウンレンジ峠経由でアロータウンへ約1時間05分）。',
        mapUrl: gm('Bistro Gentil 76A Golf Course Road Wanaka'),
        webUrl: 'https://bistrogentil.co.nz/'
      }
    ],
    voteGroups: [
      {
        id: 'd10_lunch',
        title: 'Day 10 ワナカ早めランチ候補（11:00–11:40・Lakeland桟橋すぐ目の前！）',
        note: '※11:45集合（100 Ardmore St）に間に合わせるため、桟橋から徒歩1〜2分・提供が早いお店を厳選！',
        options: [
          {
            id: 'd10_lun_bigfig',
            name: 'Big Fig Wanaka（105 Ardmore St・11時ランチ開始！）',
            tag: 'イチオシ・徒歩1分',
            desc: 'Lakeland桟橋のほぼ真向かい！彩り豊かな温菜やサラダをショーケースから盛ってもらう超人気スローフード店。予約不要＆提供スピードが爆速なので11:00〜11:40の早めランチに最強！',
            mapUrl: gm('Big Fig Wanaka 105 Ardmore Street Wanaka'),
            webUrl: 'https://www.bigfig.co.nz/'
          },
          {
            id: 'd10_lun_kai',
            name: 'Relishes Cafe / Kai Whakapai（99・121 Ardmore St）',
            tag: '桟橋すぐ・カフェ飯',
            desc: 'Big Figが混んでいた時のすぐ隣バックアップ（どちらも7:00〜営業・徒歩1分）。バーガー、ピザ、カフェブランチ、コーヒーが充実！',
            mapUrl: gm('Kai Whakapai 121 Ardmore Street Wanaka'),
            webUrl: 'https://www.kaiwhakapai.com/'
          },
          {
            id: 'd10_lun_pata',
            name: 'The Doughbin Bakery（123 Ardmore St）＋ Patagonia 湖畔軽食',
            tag: '超時短テイクアウト',
            desc: 'ワナカ老舗ベーカリーの焼きたてパイ・サンドイッチを買って、湖畔ベンチや車内でサクッと食べる最速スタイル！',
            mapUrl: gm('The Doughbin Bakery 123 Ardmore Street Wanaka'),
            webUrl: 'https://www.patagoniachocolates.co.nz/'
          }
        ]
      }
    ],
    cultureColumn: {
      title: 'なぜ湖の中に1本だけ生えているの？「#ThatWanakaTree」の奇跡',
      body: '今やニュージーランドで最も写真を撮られる木になったワナカツリー。実は約80年前、農夫が湖畔にフェンスの杭（くい）として打ち込んだヤナギの枝が、奇跡的に根を生やして育ったものなんです！毎年冬の雪解け水に浸かりながらも枯れずに芽吹く姿は、地元で「希望のシンボル」として大切に守られています。'
    },
    nextDayPrep: [
      { id: 'prep_d10_1', text: '明日は4泊したアロータウンをチェックアウト！08:30–09:00出発でアオラキへ' },
      { id: 'prep_d10_2', text: 'ハイキング靴、防風上着、そして夜（22:15〜）の極上星空鑑賞用にライトダウン＆ニット帽をすぐ出せる位置に！' }
    ]
  },

  {
    day: 11,
    date: '2027年1月3日（日）',
    dateShort: '1/3 日',
    badge: 'アオラキ＆星空',
    areaId: 'mackenzie',
    areaShort: 'アオラキ・フェアリー',
    title: '旬のチェリー、最高峰アオラキ6大ハイク、そして新月前の天の川！',
    driveInfo: 'アロータウン → クロムウェル → アオラキ → フェアリー（計 約315km / 4時間15分・無駄な往復ゼロ！）',
    stayLabel: 'フェアリーの宿（2連泊・裏庭が星空特等席！）',
    stayMapUrl: gm('Fairlie New Zealand'),
    highlight: 'クロムウェル果樹園で旬のチェリー＆リアルフルーツアイス→アオラキで氷河ハイク→夜は月16.9%の極上天の川！',
    aorakiTrails: [
      {
        id: 'trail_tasman',
        name: '① Blue Lakes & Tasman Glacier View（＋Tasman Lake）',
        time: '往復 40分〜1.5時間',
        level: '初級〜中級（石段あり）',
        crowd: '中（分散しやすい）',
        parking: '有料（Tasman Valley 1日上限 20 NZD）',
        desc: '氷河が溶けてできた氷山浮かぶタスマン湖とNZ最大のタスマン氷河を一望！Glacier Explorers の代わりに大満足できるイチオシコース。',
        mapUrl: gm('Tasman Glacier Viewpoint Track'),
        webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/tracks/tasman-glacier-view-track/'
      },
      {
        id: 'trail_redtarns',
        name: '② Red Tarns Track（静かな穴場・絶景！）',
        time: '往復 1.5〜2時間',
        level: '中級（階段しっかり）',
        crowd: '少ない（超穴場！）',
        parking: '無料（村内駐車場利用OK）',
        desc: 'アオラキ山頂を正面に見据え、山頂の小さな池（ターン）に山が鏡張りになる穴場名コース！混雑回避したいならここ！',
        mapUrl: gm('Red Tarns Track Mount Cook'),
        webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/tracks/red-tarns-track/'
      },
      {
        id: 'trail_keapoint',
        name: '③ Kea Point Track（平坦＆静か）',
        time: '往復 1時間',
        level: '初級（ほぼ平坦）',
        crowd: '少なめ',
        parking: '無料（村内から）or 有料（White Horse Hill）',
        desc: 'ミューラー氷河湖と切り立つセフトン山の氷壁が目の前！歩きやすく家族全員でサクッと絶景。',
        mapUrl: gm('Kea Point Track Mount Cook'),
        webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/tracks/kea-point-track/'
      },
      {
        id: 'trail_govbush',
        name: '④ Governors Bush Walk（強風・小雨の救世主）',
        time: '周回 1時間',
        level: '初級（森のループ）',
        crowd: '非常に少ない',
        parking: '無料（村内駐車場）',
        desc: '銀ブナの森に囲まれた静かな周回トレイル。アオラキは風が強い日も多いので、風よけになる嬉しい選択肢！',
        mapUrl: gm('Governors Bush Walk Mount Cook'),
        webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/tracks/governors-bush-walk/'
      },
      {
        id: 'trail_hooker',
        name: '⑤ Hooker Valley Track（王道・3つの吊り橋）',
        time: '往復 約3時間',
        level: '初級（平坦・距離長め）',
        crowd: '大混雑（※14:30以降は空き始める！）',
        parking: '有料（White Horse Hill 1日上限 25 NZD）',
        desc: 'アオラキ一番人気の王道平坦ルート。真昼は大混雑するため、歩くならランチ後の14:30〜が快適！',
        mapUrl: gm('Hooker Valley Track Mount Cook'),
        webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/tracks/hooker-valley-track/'
      },
      {
        id: 'trail_sealy',
        name: '⑥ Sealy Tarns Track（2,200段の天空の階段）',
        time: '往復 3〜4時間',
        level: '上級（健脚向け）',
        crowd: '中',
        parking: '有料（White Horse Hill）',
        desc: '「天国への階段」と呼ばれる2,200段の急登！体力自慢なら圧巻のパノラマが待っています。',
        mapUrl: gm('Sealy Tarns Track Mount Cook'),
        webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/tracks/sealy-tarns-track/'
      }
    ],
    alternativePlan: {
      title: 'B案｜ゆったり景観プラン（1/2更新）',
      note: '1/2 23:42 NZDT時点の予報：プカキ湖21℃、マウントクック20〜22℃で晴れ間、フェアリー22時頃14℃で快晴予報。フッカーバレーは省略し、タスマン氷河も混雑時は省略。A案のハイキング候補・従来の投票は下にそのまま残しています。',
      timeline: [
      {
        time: '08:30',
        title: 'アロータウン出発 → クロムウェル果樹園へ',
        type: 'move',
        desc: '朝は晴れ、8〜12℃予報。上着を持って出発！時刻はNZ現地時間。',
        mapUrl: gm('Mrs Jones Fruit Stall Cromwell')
      },
      {
        time: '09:30–10:00',
        title: 'Mrs Jones’ Fruit Stall（クロムウェル）',
        type: 'activity',
        desc: '旬のチェリーや名物リアルフルーツアイスを楽しむ。営業は当日確認。',
        mapUrl: gm('Mrs Jones Fruit Stall Cromwell'),
        webUrl: 'https://suncrestorchard.co.nz/mrs-jones-fruit-stall/'
      },
      {
        time: '11:00頃',
        title: 'リンディス峠展望台',
        type: 'spot',
        desc: '晴れ間、18℃予報。黄金色の草原を写真に残して短い休憩。',
        mapUrl: gm('Lindis Pass Viewpoint')
      },
      {
        time: '12:00頃',
        title: 'プカキ湖 × Peter’s Lookout',
        type: 'spot',
        desc: '晴れ間、21℃予報。青い湖と遠くにそびえるアオラキの絶景！12:10頃には村へ向けて出発。混雑や遅れがあれば帰路に立ち寄る。',
        mapUrl: gm('Peters Lookout Lake Pukaki'),
        webUrl: 'https://www.hermitage.co.nz/webcam?view=Wide+View',
        webLabel: 'アオラキのライブカメラ'
      },
      {
        time: '12:45–13:45',
        title: 'マウントクック村で絶景ランチ',
        type: 'meal',
        desc: '20℃前後、晴れ予報。Old Mountaineers または Sir Edmund Hillary Café（10:00–16:00、温かい料理11:00–15:30、カード決済）。昼の混雑時は軽食・テイクアウトも。',
        webUrl: 'https://www.hermitage.co.nz/dine/the-sir-edmund-hillary-cafe',
        links: [
          { label: 'The Old Mountaineers’ Cafe', mapUrl: gm('The Old Mountaineers Cafe Mount Cook') },
          { label: 'Sir Edmund Hillary Café', mapUrl: gm('Sir Edmund Hillary Cafe Mount Cook') }
        ]
      },
      {
        time: '13:45–14:15',
        title: 'アオラキ国立公園ビジターセンター',
        type: 'activity',
        desc: '入館無料、夏季8:30–17:00。大きな窓から山を眺め、自然や登山の展示を見学。マウントクックリリーが咲いている、長く歩かずに行ける場所をレンジャーに確認。22℃前後の予報。',
        mapUrl: gm('Aoraki Mount Cook National Park Visitor Centre'),
        webUrl: 'https://www.doc.govt.nz/footer-links/contact-us/visitor-centres/aoraki-mount-cook-national-park-visitor-centre/'
      },
      {
        time: '14:15–15:15',
        title: 'タスマン氷河展望台（任意）',
        type: 'activity',
        desc: '村から車約10分、Tasman Glacier car parkから展望台往復約30分（石段あり）。湖の奥に氷河を望む。夏は団体客も多いため、混雑時は無理せず省略。駐車は30分NZ$2.50、10分未満無料・カードのみ。携帯電波なし、地図を事前保存。21〜22℃予報。',
        mapUrl: gm('Tasman Glacier Car Park'),
        webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/tracks/tasman-glacier-view-track/'
      },
      {
        time: '15:30',
        title: 'フェアリーへ出発',
        type: 'move',
        desc: '約1時間40分〜2時間を目安に、ナビと道路状況を確認。タスマンを省く場合は早めに出発してもOK。',
        mapUrl: gm('Fairlie New Zealand')
      },
      {
        time: '17:15–17:45頃',
        title: 'フェアリーで買い出し＆宿へ',
        type: 'move',
        desc: '晴れ、24℃予報。Four Square Fairlieは日曜19:00閉店。買い出し後は宿でゆっくり過ごす。',
        mapUrl: gm('Four Square Fairlie'),
        webUrl: 'https://www.foursquare.co.nz/south-island/canterbury/fairlie'
      },
      {
        time: '22:15頃〜',
        title: '宿の庭で星空観察（天候次第）',
        type: 'activity',
        desc: '22時頃は快晴・14℃予報（1/2 23:42時点）。夜はフリースや薄手ダウンを用意。天候を見て、無理せず楽しもう。',
        mapUrl: gm('Fairlie New Zealand')
      }
      ]
    },
    timeline: [
      {
        time: '08:30–09:00',
        title: 'アロータウン出発 → クロムウェル果樹園へ！',
        type: 'move',
        desc: '今日は無駄な運転ゼロでアオラキ→フェアリーへ抜ける神ルート！',
        mapUrl: gm('Mrs Jones Fruit Stall Cromwell')
      },
      {
        time: '09:30–10:15',
        title: '【メイン立ち寄り】Mrs Jones\' Fruit Stall（クロムウェル）',
        type: 'activity',
        desc: '8:30–18:00営業。果樹園直営の超人気フルーツ直売所！1月初旬はセントラル・オタゴ産チェリー🍒・ネクタリン・白桃のど真ん中ベストシーズン。英国式バラ園を眺めながら、旬フルーツをその場でブレンドする名物「リアルフルーツ・アイスクリーム」を味わおう！',
        mapUrl: gm('Mrs Jones Fruit Stall Cromwell'),
        webUrl: 'https://suncrestorchard.co.nz/mrs-jones-fruit-stall/'
      },
      {
        time: '10:30–12:30',
        title: 'リンディス峠〜プカキ湖 ドライブバイ寄り道（投票！）',
        type: 'vote',
        desc: '車窓だけでも息をのむ絶景ルート。お気に入りの展望台（Peter\'s Lookout 等）で写真ストップ！',
        links: [
          { label: 'Lindis Pass Viewpoint', mapUrl: gm('Lindis Pass Viewpoint') },
          { label: 'Peter\'s Lookout（プカキ湖×アオラキ）', mapUrl: gm('Peters Lookout Lake Pukaki') }
        ]
      },
      {
        time: '12:45–13:45',
        title: '【ランチメイン】The Old Mountaineers\' Cafe（日曜営業！）',
        type: 'meal',
        desc: '9:30–17:30営業。エベレスト初登頂のヒラリー卿が開業式を行った歴史ある絶景カフェ！大きな窓からアオラキを正面に眺めながら、手作りバーガーやピザ、スープ＆有機コーヒーでランチ（村の無料DOC駐車場が使えて便利）。',
        webUrl: 'https://www.mackenzienz.com/visit/old-mountaineers-cafe-bar-and-restaurant/',
        links: [
          { label: 'The Old Mountaineers\' Cafe', mapUrl: gm('The Old Mountaineers Cafe Mount Cook') },
          { label: '予備：Sir Edmund Hillary Café', mapUrl: gm('Sir Edmund Hillary Cafe Mount Cook') }
        ]
      },
      {
        time: '14:00–16:45',
        title: 'アオラキ絶景ハイキング（6コースから当日の天気＆投票で決定！）',
        type: 'vote',
        desc: '氷河クルーズの代わりに、自分たちの足で氷河と雪山に大接近！混雑を避けたい場合は Red Tarns や Tasman Glacier View が狙い目。',
        mapUrl: gm('Aoraki Mount Cook Village')
      },
      {
        time: '17:00–18:30',
        title: 'フェアリーの宿「Casa Sol」へ移動（途中 Four Square Tekapo で夜ごはん調達も◎）',
        type: 'move',
        desc: '2 School Road, Fairlie にある3ベッドルーム一軒家へチェックイン！フェアリーのスーパーは19:00閉店なので、少し遅くなりそうならテカポ（21:00まで）で食材・軽食を買っておくと安心！',
        mapUrl: gm('2 School Road, Fairlie, New Zealand'),
        webUrl: 'https://www.airbnb.jp/rooms/1338540359955233518',
        webLabel: 'Airbnbで宿を見る',
        links: [
          { label: 'Four Square Tekapo（21:00まで）', mapUrl: gm('Four Square Tekapo') },
          { label: 'Four Square Fairlie（19:00まで）', mapUrl: gm('Four Square Fairlie') }
        ]
      },
      {
        time: '22:15頃〜',
        title: '🌌 自力で極上の天の川＆南十字星鑑賞！（無料・運転なし！）',
        type: 'activity',
        desc: '今夜の月明かりはわずか 16.9%（新月目前！）という奇跡の条件！羊飼いの教会は観光客の車のライトで意外と明るいので、一番暗くて安全な「フェアリーの宿の裏庭」から夜空を見上げるのが最強です！',
        mapUrl: gm('Fairlie New Zealand')
      }
    ],
    voteGroups: [
      {
        id: 'd11_driveby',
        title: 'Day 11 アオラキ道中・ドライブバイ立ち寄り候補',
        options: [
          {
            id: 'd11_db_peters',
            name: 'Peter\'s Lookout（プカキ湖とアオラキの絵画ビュー）',
            tag: '5分停車・鉄板',
            desc: '国道沿いにパッと停められる最強フォトスポット！ターコイズ色の湖の向こうに雪山がそびえます。',
            mapUrl: gm('Peters Lookout Lake Pukaki')
          },
          {
            id: 'd11_db_lindis',
            name: 'Lindis Pass Viewpoint（黄金の草原峠）',
            tag: '5分停車',
            desc: '標高971mの峠道。黄金色のタソック草原が波打つNZならではのスケール！',
            mapUrl: gm('Lindis Pass Viewpoint')
          },
          {
            id: 'd11_db_cromwell',
            name: 'Cromwell Heritage Precinct（湖畔の歴史集落）',
            tag: 'レトロ散歩',
            desc: '1860年代ゴールドラッシュ期の建物をダム湖畔に移築保存した可愛い歴史エリア！アートギャラリーやカフェが並び、Mrs Jonesから車5分。',
            mapUrl: gm('Cromwell Heritage Precinct'),
            webUrl: 'https://www.cromwellheritageprecinct.co.nz/about/'
          },
          {
            id: 'd11_db_claycliffs',
            name: 'Omarama Clay Cliffs（奇岩の渓谷・未舗装寄り道）',
            tag: '秘境（10 NZD/台）',
            desc: '100万年前の氷河堆積物が雨風に削られてできた圧巻の尖塔＆狭い渓谷！まるで異世界のような絶景（往復約40分の寄り道＋未舗装路あり）。',
            mapUrl: gm('Omarama Clay Cliffs'),
            webUrl: 'https://waitakinz.com/explore/clay-cliffs'
          },
          {
            id: 'd11_db_salmon',
            name: 'Mt Cook Alpine Salmon（プカキ湖畔） or High Country Salmon',
            tag: 'おやつサーモン',
            desc: '氷河の冷たい雪解け水で育った脂のり抜群のフレッシュ・キングサーモンを、青いプカキ湖の目の前でお刺身パックでつまみ食い！（9:00–17:00）',
            mapUrl: gm('Mt Cook Alpine Salmon Lake Pukaki'),
            webUrl: 'https://alpinesalmon.co.nz/visit-us/'
          }
        ]
      },
      {
        id: 'd11_hike',
        title: 'Day 11 アオラキ・ハイキングどれを歩きたい？（6候補比較表参照！）',
        options: [
          {
            id: 'd11_hk_tasman',
            name: '① Blue Lakes & Tasman Glacier View（氷河＆氷山湖）',
            tag: 'イチオシ・40分〜1.5h',
            desc: 'NZ最大のタスマン氷河と氷山が浮かぶ湖を間近に望む大迫力コース！石段を登った展望台からの眺めは圧巻。',
            mapUrl: gm('Tasman Glacier Viewpoint Track'),
            webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/tracks/tasman-glacier-view-track/'
          },
          {
            id: 'd11_hk_redtarns',
            name: '② Red Tarns Track（静かな絶景池・駐車無料）',
            tag: '混雑回避◎・1.5〜2h',
            desc: '人が少なく、風のない日は山頂の小さな池に映る「逆さアオラキ」が見られる穴場！村の無料駐車場から出発OK。',
            mapUrl: gm('Red Tarns Track Mount Cook'),
            webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/tracks/red-tarns-track/'
          },
          {
            id: 'd11_hk_keapoint',
            name: '③ Kea Point Track（平坦1時間・氷壁ビュー）',
            tag: 'サクッと絶景',
            desc: '急坂が少なく歩きやすいのに、ミューラー氷河湖とセフトン山の切り立つ氷壁が迫る大満足の1時間コース。',
            mapUrl: gm('Kea Point Track Mount Cook'),
            webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/tracks/kea-point-track/'
          },
          {
            id: 'd11_hk_govbush',
            name: '④ Governors Bush Walk（森のループ・強風時◎）',
            tag: '穏やか・駐車無料',
            desc: '銀ブナの原生林に囲まれて鳥の声を聞きながら歩く1時間ループ。強風や小雨の日でも安心の救世主コース！',
            mapUrl: gm('Governors Bush Walk Mount Cook'),
            webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/tracks/governors-bush-walk/'
          },
          {
            id: 'd11_hk_hooker',
            name: '⑤ Hooker Valley Track（王道3時間・14:30〜狙い）',
            tag: '王道フラット',
            desc: '3つの吊り橋を渡り、氷河湖の真正面にそびえるアオラキを目指すNZ屈指の定番フラットコース。14:30以降は空き始めて快適！',
            mapUrl: gm('Hooker Valley Track Mount Cook'),
            webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/tracks/hooker-valley-track/'
          },
          {
            id: 'd11_hk_sealy',
            name: '⑥ Sealy Tarns Track（2,200段チャレンジ！）',
            tag: '体力勝負・3〜4h',
            desc: '「天国への階段」と呼ばれる2,200段の急登！登り切った人だけが見られるフッカー谷と氷河の大パノラマ。',
            mapUrl: gm('Sealy Tarns Track Mount Cook'),
            webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/aoraki-mount-cook-national-park/things-to-do/tracks/sealy-tarns-track/'
          }
        ]
      }
    ],
    cultureColumn: {
      title: '「雲を貫く山」アオラキの兄弟神話 ＆ なぜプカキ湖はミルキーブルーなの？',
      body: 'マオリ神話では、天空の父の子・アオラキと3人の兄弟が乗ったカヌーが嵐でひっくり返り、石となって生まれたのが南島（サザンアルプス）、一番背の高い兄アオラキが最高峰（3,724m）になったと伝わります。\nまた、プカキ湖やテカポ湖が絵の具を溶かしたようなミルキー・ターコイズブルーなのは、氷河が岩をすり潰した超微細な石の粉「ロックフラワー」が水中に漂い、太陽の青い光だけを反射しているからなんです！'
    },
    nextDayPrep: [
      { id: 'prep_d11_1', text: '星空鑑賞アプリ（Star Walk 2 や SkyView）を入れておくと、南十字星やマゼラン雲がすぐ見つかる！' },
      { id: 'prep_d11_2', text: '【重要】明日は 09:45 集合で2時間乗馬（10:00–12:00）！長ズボン・かかとが閉じた靴（スニーカー等）・帽子・日焼け止め・飲み水・防風上着を準備しよう' },
      { id: 'prep_d11_3', text: '朝イチ（08:15頃）に行列必至の Fairlie Bakehouse で焼きたてパイを食べて、09:15頃に牧場へ出発するとスムーズ！' }
    ]
  },

  {
    day: 12,
    date: '2027年1月4日（月）',
    dateShort: '1/4 月',
    badge: '乗馬＆テカポ・星空',
    areaId: 'mackenzie',
    areaShort: 'テカポ・フェアリー',
    title: '名物フェアリー・パイ、2時間絶景乗馬、テカポ湖＆月10%の奇跡の星空',
    driveInfo: 'フェアリー ⇄ 乗馬牧場（片道15–20分）→ テカポ（約45分）→ フェアリー（約32分）',
    stayLabel: 'フェアリーの宿（2泊目）',
    stayMapUrl: gm('Fairlie New Zealand'),
    highlight: '朝イチで名物パイ→09:45集合でサザンアルプス絶景の2時間乗馬【予約済】！午後は青いテカポ湖、夜は月明かりわずか10%の天の川！',
    timeline: [
      {
        time: '08:15–09:05頃',
        title: '【必食】Fairlie Bakehouse で焼きたて名物パイ！',
        type: 'meal',
        desc: '毎日 6:00–16:30 営業。NZ全土から行列ができる伝説のグルメパイ専門店！カリカリの豚皮クラックリングが乗った名物「ポークベリー＆アップルソース」、濃厚クリーミーな「サーモン＆ベーコン」、王道「ステーキ＆チーズ」など毎朝店内で焼き上げる絶品パイがずらり。乗馬の 09:45 集合に間に合うよう、朝イチ訪問 → 09:15頃出発がベスト！',
        mapUrl: gm('Fairlie Bakehouse'),
        webUrl: 'https://www.fairliebakehouse.co.nz/',
        webLabel: '公式サイト・メニューを見る'
      },
      {
        time: '09:45集合 / 10:00–12:00',
        title: '🐴 Real Kiwi Horse Trekking（2時間ホース・トレッキング）【予約済】',
        type: 'booked',
        desc: 'サザンアルプスとカンタベリー平野の絶景を見渡す、家族5人の2時間乗馬トレッキング！Fairlie 中心部から車で約15〜20分（23 Awarima Road・入口の「Real Kiwi Horse Trekking」看板が目印）。開始15分前（09:45）集合。初心者でも一人ひとりのレベルに合う馬・ポニーを地元ガイドが選んでくれる少人数ツアーです。服装・持ち物：長ズボン、かかとが閉じた靴（スニーカー等）、帽子、日焼け止め、飲み水、カメラ、防風・防寒の上着（※予約番号は右上の🔒親専用モード内）。',
        mapUrl: gm('Real Kiwi Horse Trekking 23 Awarima Road Fairlie'),
        webUrl: 'https://www.realkiwihorsetrekking.com/',
        webLabel: '公式サイトを見る'
      },
      {
        time: '12:15頃',
        title: 'バークス・パス（Burkes Pass）経由でテカポ湖へ！',
        type: 'spot',
        desc: '乗馬牧場からフェアリー経由でテカポ湖へドライブ（約45分）。途中のノスタルジックな小さな村 Burkes Pass で軽く写真ストップも◎。',
        mapUrl: gm('Burkes Pass New Zealand')
      },
      {
        time: '13:00–17:00',
        title: 'テカポ湖エリア満喫！（下のアクティビティから投票！）',
        type: 'vote',
        desc: '⚠️ Mt John 山頂カフェ（Astro Café）は 15:00 閉店・山頂道路は 16:00 までのため、テカポ着いたらまず Mt John 山頂へ上がる順番がベスト！その後、善き羊飼いの教会＆湖畔散歩や無料フリスビーゴルフを家族のペースで満喫！',
        mapUrl: gm('Lake Tekapo New Zealand')
      },
      {
        time: '18:00頃',
        title: '夕食（テカポで外食 or フェアリーで気楽ごはん・投票！）',
        type: 'vote',
        desc: '石焼きステーキや湖畔ビストロ、または宿で自炊＆ローカルパブから選択。',
        mapUrl: gm('Lake Tekapo Village')
      },
      {
        time: '22:15頃〜',
        title: '🌌 天の川＆南十字星鑑賞・本番！（月明かりわずか約10%！）',
        type: 'activity',
        desc: '新月（1/8）の4日前で真っ暗なベストコンディション！暗い夜道を運転せずに済む「フェアリーの宿の裏庭」が一番暗くて快適。（もし車で出る場合の穴場予備：Lake Opuha や Burkes Pass）',
        links: [
          { label: '予備暗空スポット：Lake Opuha（車15分）', mapUrl: gm('Lake Opuha New Zealand') },
          { label: '予備暗空スポット：Burkes Pass（車15分）', mapUrl: gm('Burkes Pass New Zealand') }
        ]
      }
    ],
    voteGroups: [
      {
        id: 'd12_tekapo',
        title: 'Day 12 テカポ・アクティビティ候補（複数選択OK！）',
        note: '※SUP・カヤック・ホットプール等の水着が必要なアクティビティ＆農場ツアーは除外済み',
        options: [
          {
            id: 'd12_act_discgolf',
            name: 'Tekapo Family 9 フリスビーゴルフ（コース無料！）',
            tag: '家族対抗戦◎',
            desc: 'テカポ湖畔の松林に設けられた初心者・家族向け9ホールコース！専用ゴールをめがけてフリスビーを投げる爽快スポーツ（コース無料・ディスクは街で安くレンタルOK）。',
            webUrl: 'https://www.vorticadiscgolf.co.nz/lake-tekapo-family-nine',
            links: [
              { label: 'コース場所', mapUrl: gm('Lake Tekapo Disc Golf Course') },
              { label: 'レンタル：Kiwi Treasures', mapUrl: gm('Kiwi Treasures Lake Tekapo') }
            ],
            mapUrl: gm('Lake Tekapo Disc Golf Course')
          },
          {
            id: 'd12_act_mtjohn',
            name: 'Mt John 山頂展望台 ＆ Astro Café（360度ターコイズ絶景！）',
            tag: 'イチオシ絶景',
            desc: '車で標高1,029mの天文台山頂まで登れる絶景スポット（道路9:00–16:00・通行料14 NZD/台、カフェ10:00–15:00）。全面ガラス張りの「宇宙に一番近いカフェ」から青いテカポ湖を一望！',
            mapUrl: gm('Astro Cafe Mount John Lake Tekapo'),
            webUrl: 'https://www.darkskyproject.co.nz/dine/astro-cafe/'
          },
          {
            id: 'd12_act_church',
            name: '善き羊飼いの教会（Church of the Good Shepherd）＆湖畔散歩',
            tag: '定番＆ルピナス探し',
            desc: '1935年築の石造りの可愛い教会と牧羊犬のブロンズ像。祭壇の窓からターコイズ湖と雪山が額縁のように広がります。1月初旬は湖畔に名残りのルピナスも！',
            mapUrl: gm('Church of the Good Shepherd Lake Tekapo'),
            webUrl: 'https://www.mackenzienz.com/visit/church-of-the-good-shepherd/'
          },
          {
            id: 'd12_act_cowans',
            name: 'Cowans Hill Walkway（湖を見下ろす45分ウォーク）',
            tag: '静かな展望',
            desc: '観光客が少なく、テカポ湖のミルキーブルーと周囲の山々を静かに見渡せる気持ちいい丘のハイキング道。',
            mapUrl: gm('Cowans Hill Walkway Lake Tekapo'),
            webUrl: 'https://www.doc.govt.nz/parks-and-recreation/places-to-go/canterbury/places/lake-tekapo-area/things-to-do/cowans-hill-track/'
          },
          {
            id: 'd12_act_darksky',
            name: 'Dark Sky Project Experience（屋内・雨天バックアップ◎）',
            tag: '星空エンタメ',
            desc: 'マオリ天文学と最新の宇宙科学を迫力の没入映像＆125年前の巨大な歴史的望遠鏡で見学できる屋内体験（約45分・昼間や曇天時にも◎）。',
            mapUrl: gm('Dark Sky Project Lake Tekapo'),
            webUrl: 'https://www.darkskyproject.co.nz/experiences/'
          }
        ]
      },
      {
        id: 'd12_dinner',
        title: 'Day 12 夕食候補（ラム＆アジア料理なし）',
        options: [
          {
            id: 'd12_din_mackenzies',
            name: 'Mackenzies Cafe Bar & Grill（熱々ストーン・グリル！）',
            tag: '盛り上がる洋食',
            desc: '湖と山を望む人気店！熱々の火山石プレートの上で、ステーキやサーモンを自分好みの焼き加減にジュージュー焼くストーン・グリルが家族で大盛り上がり。',
            mapUrl: gm('Mackenzies Cafe Bar and Grill Lake Tekapo'),
            webUrl: 'https://mackenziescafebarandgrill.co.nz/'
          },
          {
            id: 'd12_din_bluelake',
            name: 'Blue Lake Eatery & Bar',
            tag: 'カジュアル洋食',
            desc: 'テカポ村中心部のアットホームな定番レストラン！グルメバーガー、ピザ、フィッシュ＆チップス、デザートまで家族みんなで選びやすい。',
            mapUrl: gm('Blue Lake Eatery and Bar Lake Tekapo'),
            webUrl: 'https://bluelake.kiwi/'
          },
          {
            id: 'd12_din_darksky',
            name: 'Dark Sky Diner（湖畔の全面ガラス張りダイニング）',
            tag: '絶景レストラン',
            desc: 'テカポ湖を真正面に望む開放的な全面ガラス張りレストラン！地元マッケンジー産の旬食材を使った洋食と夕暮れの湖ビューが格別。',
            mapUrl: gm('Dark Sky Diner Lake Tekapo'),
            webUrl: 'https://www.darkskyproject.co.nz/dine/'
          },
          {
            id: 'd12_din_fairlie',
            name: 'フェアリーへ戻って自炊 or Fairlie Hotel (Top Pub)',
            tag: '星空に備える',
            desc: '暗くなる前に宿へ戻ってゆっくり食事→22:15からの天の川鑑賞に万全の体制！',
            mapUrl: gm('Fairlie Hotel Top Pub')
          }
        ]
      }
    ],
    cultureColumn: {
      title: 'なぜこの一帯は「世界一の星空」を守れるの？アオラキ・マッケンジー星空保護区',
      body: 'フェアリーからテカポ、アオラキを含む広大なエリアは、南半球初の「国際ダークスカイ・リザーブ（ゴールド認定）」！1981年から街灯の光をすべて下向き・暖色系に規制する条例があり、なんと町の光害を徹底的に抑えています。だから特別な山奥へ車で走らなくても、フェアリーの家の庭に出るだけで天の川の濃い帯や大小マゼラン雲まで肉眼でくっきり見られるんです！'
    },
    nextDayPrep: [
      { id: 'prep_d12_1', text: '明日は 09:00–09:15 フェアリー出発！12:50 Shamarra Alpaca 集合なので時間配分バッチリでいこう' },
      { id: 'prep_d12_2', text: 'ジェラルディンでジャムやチーズを買うならエコバッグ＆保冷バッグを車に積んでおこう' }
    ]
  },

  {
    day: 13,
    date: '2027年1月5日（火）',
    dateShort: '1/5 火',
    badge: 'アルパカ＆チーズ',
    areaId: 'akaroa',
    areaShort: 'アカロア',
    title: 'もふもふアルパカ、製造日のチーズ工場、フランス薫る港町へ',
    driveInfo: 'フェアリー → ジェラルディン → Shamarra → Barrys Bay → アカロア（計 約255km / 約3.5時間）',
    stayLabel: 'アカロアのヒストリックB&B（2連泊・夕方ワイン＆カナッペ付！）',
    stayMapUrl: gm('Rue Grehan Akaroa'),
    highlight: '絶景の丘でアルパカとハグ！火曜は老舗 Barrys Bay のチーズ製造日！夕方は海辺散歩＆スイーツ巡り',
    timeline: [
      {
        time: '09:00–09:15',
        title: 'フェアリー出発 → ジェラルディンへ',
        type: 'move',
        desc: 'のどかなカンタベリーの田園風景を抜けて、ジャムとクラフトの町ジェラルディンへ（約35分）。',
        mapUrl: gm('Geraldine New Zealand')
      },
      {
        time: '09:45–10:45',
        title: 'Barker\'s Foodstore & Eatery（ブランチ＆名物ジャム試食）＋ チーズ店',
        type: 'meal',
        desc: '1969年創業のNZ定番フルーツブランド Barker\'s の本店カフェ＆巨大試食バー！フルーツソースやチャツネをたっぷり使ったブランチ＆お土産探しに最高（徒歩1分にチーズ専門店もあり）。',
        webUrl: 'https://www.barkersfoodstore.nz/',
        links: [
          { label: 'Barker\'s Foodstore & Eatery', mapUrl: gm('Barkers Foodstore and Eatery Geraldine') },
          { label: 'オプショナル：The Geraldine Cheese Co.', mapUrl: gm('The Geraldine Cheese Company') }
        ]
      },
      {
        time: '12:50集合 / 13:00–14:00',
        title: 'Shamarra Alpaca Farm Tours【予約済】',
        type: 'booked',
        desc: 'アカロア湾の絶景を見下ろす丘の牧場で、100頭以上のふわふわアルパカたちとハグ＆手から直接エサやり＆記念撮影！上質なアルパカニットショップも併設。',
        mapUrl: gm('Shamarra Alpacas Akaroa'),
        webUrl: 'https://www.shamarra-alpacas.co.nz/'
      },
      {
        time: '14:15–14:45',
        title: '【メインチーズ】Barrys Bay Traditional Cheese（火曜は製造日！）',
        type: 'activity',
        desc: '1895年創業、バンクス半島の新鮮な生乳だけで手作りする老舗チーズ工場！火曜日は実際の製造日に当たるため、大きなガラス越しに職人技を見ながら熟成チェダーやゴーダ等の試食＆お土産購入ができます。',
        mapUrl: gm('Barrys Bay Traditional Cheese'),
        webUrl: 'https://barrysbaycheese.co.nz/'
      },
      {
        time: '15:00頃',
        title: 'Beaufort House Akaroa チェックイン（ワイン＆カナッペ付♪）',
        type: 'move',
        desc: 'フランス風のかわいい港町アカロアに到着！42 Rue Grehan にある1878年築の歴史あるブティックB&Bのガーデンやラウンジでひと息。',
        mapUrl: gm('Beaufort House 42 Rue Grehan Akaroa'),
        webUrl: 'https://www.beauforthouse.co.nz/',
        webLabel: 'B&B公式を見る'
      },
      {
        time: '15:45–17:45',
        title: '午後オプション：買い物下見＆海辺の素敵散歩＋スイーツ（投票！）',
        type: 'vote',
        desc: '明日の本番ショッピングに向けて Rue Lavaud〜Beach Rd をお散歩下見しつつ、灯台やソフトクリーム・ワッフルを満喫！',
        links: [
          { label: 'Rue Lavaud（メイン通り）', mapUrl: gm('Rue Lavaud Akaroa') },
          { label: 'Daly\'s Wharf（絵になる白い桟橋）', mapUrl: gm('Dalys Wharf Akaroa') },
          { label: 'Akaroa Lighthouse（歴史的灯台）', mapUrl: gm('Akaroa Lighthouse') },
          { label: 'Garden of Tane（海見え森林公園）', mapUrl: gm('Garden of Tane Akaroa') },
          { label: 'Deep South Ice Cream', mapUrl: gm('Deep South Ice Cream Akaroa') },
          { label: 'Waffle Haus Akaroa', mapUrl: gm('Waffle Haus Akaroa') },
          { label: 'La Fruity（リアルフルーツアイス）', mapUrl: gm('La Fruity Akaroa') },
          { label: 'Pot Pourri（手作りファッジ＆雑貨）', mapUrl: gm('Pot Pourri Akaroa') }
        ]
      },
      {
        time: '18:30頃',
        title: 'アカロア火曜ディナー（下の営業確認済み候補から投票！）',
        type: 'vote',
        desc: '※The Seafood Kitchen は火曜定休なので要注意！火曜も開いている人気店から選ぼう。',
        mapUrl: gm('Beach Road Akaroa')
      }
    ],
    voteGroups: [
      {
        id: 'd13_pm',
        title: 'Day 13 午後アカロアの過ごし方オプション',
        options: [
          {
            id: 'd13_pm_walk',
            name: '買い物下見＆海辺散歩＋スイーツ巡り（おすすめルート！）',
            tag: 'イチオシ',
            desc: 'Rue Lavaud → Beach Rd → Daly\'s Wharf → アカロア灯台 → Garden of Tane を歩きながら、ソフトクリーム・ワッフル・手作りファッジを満喫！',
            mapUrl: gm('Dalys Wharf Akaroa')
          },
          {
            id: 'd13_pm_giants',
            name: 'The Giant\'s House（カラフルなモザイク彫刻庭園・16:00閉園）',
            tag: 'アート映え',
            desc: 'アーティスト Josie Martin が手がけた、ガウディの世界のようにカラフルなモザイク彫刻＆花々があふれるアカロア名物庭園！行くなら15:00直後にサクッと。',
            mapUrl: gm('The Giants House Akaroa'),
            webUrl: 'https://www.thegiantshouse.co.nz/'
          }
        ]
      },
      {
        id: 'd13_dinner',
        title: 'Day 13 火曜アカロア夕食候補（ラム＆アジア料理なし）',
        note: '※The Seafood Kitchen は火曜定休',
        options: [
          {
            id: 'd13_din_bully',
            name: 'Bully Hayes Restaurant & Bar（海辺の王道ダイニング）',
            tag: '火曜営業・海見え',
            desc: 'アカロア湾の目の前にある王道ウォーターフロント店！名物グリーンリップド・マッスル、濃厚シーフードチャウダー、ステーキ、ピザまで幅広く家族全員◎。',
            mapUrl: gm('Bully Hayes Restaurant Akaroa'),
            webUrl: 'https://www.bullyhayes.co.nz/'
          },
          {
            id: 'd13_din_aihe',
            name: 'Aihe Restaurant & Bar（モダンNZビストロ）',
            tag: 'おしゃれ洋食',
            desc: '店名はマオリ語で「ヘクターズ・イルカ」！海辺のスタイリッシュな空間で、クラシックな欧州料理にモダンなひねりを加えた地元魚介＆グリルが絶品。',
            mapUrl: gm('Aihe Restaurant Akaroa'),
            webUrl: 'https://www.aiherestaurant.co.nz/'
          },
          {
            id: 'd13_din_kaimoana',
            name: 'Kaimoana Takeaways / Akaroa Fish & Chips（海辺で夕日ピクニック）',
            tag: '気楽＆絶品魚',
            desc: '宿のワイン＆カナッペの後なので、揚げたてフィッシュ＆チップスを海辺のベンチで食べるのも最高！',
            mapUrl: gm('Akaroa Fish and Chips')
          },
          {
            id: 'd13_din_butchery',
            name: 'Akaroa Butchery & Deli ＋ Barrys Bay チーズで軽めディナー',
            tag: 'グルメ軽食',
            desc: '昼に買った熟成チーズ＆シャルキュトリーで優雅なフランス風アペロディナー！',
            mapUrl: gm('Akaroa Butchery and Deli')
          }
        ]
      }
    ],
    cultureColumn: {
      title: 'なぜNZにフランス風の街があるの？「タッチの差」のアカロア歴史ドラマ',
      body: 'アカロアの道路標識が「Rue Lavaud」「Rue Jolie」とフランス語なのは、1840年にフランス人入植者が「ここをフランス領にしよう！」と船でやって来たから。ところがなんと、フランス船が到着するわずか数日前にイギリス側が先回りしてユニオンジャックを掲げていたんです！結局イギリス領になりましたが、入植したフランス人たちはそのまま暮らし続け、今でもパンやワイン、街並みにフランスの面影が色濃く残っています。'
    },
    nextDayPrep: [
      { id: 'prep_d13_1', text: '【超重要！】明日 Fishermans Bay Garden 用の「50 NZD 現金（カード不可！）」を必ず財布に用意！' },
      { id: 'prep_d13_2', text: '明日のイルカクルーズ(10:30集合)用に、防風ジャケット・パーカー・酔い止めを準備' },
      { id: 'prep_d13_3', text: '水曜午前だけ開く幻のパン屋 A la baguette（7:30–12:00）も要チェック！' }
    ]
  },

  {
    day: 14,
    date: '2027年1月6日（水）',
    dateShort: '1/6 水',
    badge: 'イルカ＆最後のお土産',
    areaId: 'akaroa',
    areaShort: 'アカロア',
    title: '世界最小のイルカ、絶景の秘密花園、最後のお土産ラストスパート！',
    driveInfo: 'アカロア ⇄ Fishermans Bay Garden（片道 約20分・絶景ワインディング）',
    stayLabel: 'アカロアのヒストリックB&B（2泊目・NZ最終夜！）',
    stayMapUrl: gm('Rue Grehan Akaroa'),
    highlight: '絶滅危惧種ヘクターズイルカと遭遇→海を見下ろす天空の花園→17時前に最後のお土産巡り→Ma Maisonで最後の晩餐！',
    shoppingRoute: {
      title: '🎁 Day 14 最後のお土産ショッピング完全回り方（⚠️17:00閉店が多い！）',
      hoursNote: 'Fishermans Bay Garden を 15:30頃に出て 15:50 街着 → 17:00閉店までの約70分で Rue Lavaud → Beach Rd を一気に回る黄金ルート！（※一部はクルーズ前の朝にも買えます）',
      stops: [
        { step: '朝イチ限定：A la baguette（水曜 7:30–12:00 のみ！）', desc: 'Google★5.0の本格フランスパン屋！クルーズ前の朝散歩でクロワッサンやバゲットをゲット。', mapUrl: gm('A la baguette Akaroa') },
        { step: '① Rue Lavaud（街のメイン通り）', desc: 'お土産雑貨、手作りファッジ、NZ産メリノウールウェア、ローカル食材が勢ぞろい！', links: [
          { label: 'Pot Pourri（雑貨＆ファッジ）', mapUrl: gm('Pot Pourri Akaroa') },
          { label: 'Glowing Sky（NZメリノウール）', mapUrl: gm('Glowing Sky Akaroa') },
          { label: 'The Good Story（おしゃれ本＆雑貨）', mapUrl: gm('The Good Story Akaroa') },
          { label: 'Akaroa Butchery & Deli', mapUrl: gm('Akaroa Butchery and Deli') }
        ]},
        { step: '② Beach Road（海辺のギャラリー通り）', desc: 'アカロアならではのブルーパール（パウア貝真珠）やNZアート、ウール製品で旅の記念品を！', links: [
          { label: 'Lava Gallery（★4.9 NZアート＆翡翠）', mapUrl: gm('Lava Gallery Akaroa') },
          { label: 'The Blue Pearl Gallery（12–17時・パウア真珠）', mapUrl: gm('The Blue Pearl Gallery Akaroa') },
          { label: 'Fire & Ice（ジュエリー＆雑貨）', mapUrl: gm('Fire and Ice Akaroa') },
          { label: 'Akaroa Woolshed Gallery', mapUrl: gm('Akaroa Woolshed Gallery') }
        ]}
      ]
    },
    timeline: [
      {
        time: '08:00–10:00',
        title: '宿の朝食 ＆ 水曜限定 A la baguette 朝散歩',
        type: 'meal',
        desc: 'ゆっくり朝食を楽しんだら、水曜午前（7:30–12:00）だけ開いている評判のフランスパン屋を覗いて桟橋へ！',
        mapUrl: gm('A la baguette Akaroa')
      },
      {
        time: '10:30集合 / 10:45–12:45',
        title: 'Black Cat Cruises アカロア・イルカクルーズ【予約済】',
        type: 'booked',
        desc: '火山カルデラの絶壁に囲まれたアカロア湾へ出航（約2時間）！世界最小＆NZ固有の希少な「ヘクターズ・イルカ」やオットセイ、海食洞、リトルペンギンを間近に探す大人気エコクルーズ。',
        mapUrl: gm('Black Cat Cruises Akaroa'),
        webUrl: 'https://www.blackcat.co.nz/akaroa-harbour-nature-cruise/'
      },
      {
        time: '12:55–13:40',
        title: 'サクッとランチ（投票でチョイス！）',
        type: 'vote',
        desc: '14:00の庭園に向けて、桟橋周辺で美味しいカフェランチ。',
        mapUrl: gm('Beach Road Akaroa')
      },
      {
        time: '14:00–15:30',
        title: 'Fishermans Bay Garden（海を見下ろす天空の秘密花園）【予約済】',
        type: 'booked',
        desc: '太平洋の断崖絶壁の上に広がる花と緑のプライベートガーデン！海を見下ろす絶景ベンチで紅茶・コーヒーをいただきながらゆったり散策（🎬 キラキラの海を見下ろす緑の丘と木陰は、ミセスCM『点描の唄（光篇）』そっくりの注目絶景！／⚠️現地現金 50 NZD のみ・18歳未満無料）。',
        mapUrl: gm('Fishermans Bay Garden Akaroa'),
        webUrl: 'https://www.fishermansbay.nz/'
      },
      {
        time: '15:50–17:15',
        title: '最後のお土産ラストスパート（上のショッピング回り方参照！）',
        type: 'spot',
        desc: '17:00閉店のお店が多いので、Rue Lavaud → Beach Rd の順で取りこぼしゼロでお土産コンプリート！',
        mapUrl: gm('Lava Gallery Akaroa')
      },
      {
        time: '18:30（⚠️時間厳守！）',
        title: 'Ma Maison で旅の最後の晩餐【予約済】',
        type: 'booked',
        desc: '穏やかな海辺に佇むアカロア屈指のフレンチ×NZシーフード名店！開放的な窓から夕暮れの湾を眺めながら、15日間の思い出を語り合う最後の晩餐（※15分遅刻で自動キャンセル注意・18:20到着目標）。',
        mapUrl: gm('Ma Maison Akaroa'),
        webUrl: 'https://www.mamaison.co.nz/'
      }
    ],
    voteGroups: [
      {
        id: 'd14_lunch',
        title: 'Day 14 イルカクルーズ後ランチ候補（12:55–13:40）',
        options: [
          {
            id: 'd14_lun_common',
            name: 'The Common（おしゃれローカル・カフェ）',
            tag: 'イチオシ',
            desc: '緑あふれるガーデン席が気持ちいい人気カフェ＆デリ！手作りのサンドイッチ、新鮮サラダ、焼き菓子、コーヒーが評判でクルーズ後のランチにぴったり。',
            mapUrl: gm('The Common Akaroa'),
            webUrl: 'https://thecommon.nz/'
          },
          {
            id: 'd14_lun_crater',
            name: 'Crater Cafe（桟橋すぐ・早い！）',
            tag: '桟橋すぐ',
            desc: 'Black Cat クルーズ乗り場からすぐ近くで移動ロスゼロ！サクッと食べられるパイ、バーガー、スムージーや焼き菓子が充実。',
            mapUrl: gm('Crater Cafe Akaroa'),
            webUrl: 'https://www.cratercafe.co.nz/'
          },
          {
            id: 'd14_lun_escargot',
            name: 'L\'Escargot Rouge（フランス風カフェ）',
            tag: 'フレンチ気分',
            desc: '海沿い Beach Rd の可愛いフレンチ・デリカフェ！バター香るクロワッサン、クロックムッシュ、キッシュ、Kāpitiアイスでアカロア気分満点。',
            mapUrl: gm('LEscargot Rouge Akaroa'),
            webUrl: 'https://akaroa.com/directory/lescargot-rouge-deli-cafe/'
          },
          {
            id: 'd14_lun_brasserie',
            name: 'The Brasserie Akaroa（庭園テラス）',
            tag: 'ゆったり',
            desc: '花と緑に包まれた静かなガーデンテラスが心地よい人気ビストロ！名物シーフードチャウダーや地元食材のランチが評判。',
            mapUrl: gm('The Brasserie Akaroa'),
            webUrl: 'https://www.thebrasserie.co.nz/'
          }
        ]
      }
    ],
    cultureColumn: {
      title: '世界最小の「ヘクターズ・イルカ」と、火山がつくったバンクス半島',
      body: 'アカロアのあるバンクス半島は、数百万年前の巨大な火山の噴火口（カルデラ）に海水が流れ込んでできた天然の良港。ここに暮らす「ヘクターズ・イルカ」は体長わずか1.4mほどの世界最小クラスのイルカで、ミッキーマウスの耳のように丸い背びれが特徴です。NZの海にしか生息しないとっても貴重な生き物なので、出会えたら大ラッキー！'
    },
    nextDayPrep: [
      { id: 'prep_d14_1', text: '【最重要】明朝は 07:30出発目標（08:00最終ライン）！今夜のうちに全スーツケース荷造り＆車へ積む準備を完了！' },
      { id: 'prep_d14_2', text: 'パスポート全員分・航空券・免税品・お土産の液体類（ハチミツ・ワイン・ジャムは必ず預け入れスーツケースへ！）を再確認' },
      { id: 'prep_d14_3', text: 'チーズや食品の日本持ち込みルール（肉類・生フルーツはNG！ハードチーズ・市販ジャム・チョコはOK）をチェック' }
    ]
  },

  {
    day: 15,
    date: '2027年1月7日（木）',
    dateShort: '1/7 木',
    badge: '帰国日',
    areaId: 'akaroa',
    areaShort: '帰国（CHC→成田）',
    title: 'ありがとうニュージーランド！早朝出発＆直行便で日本へ',
    driveInfo: 'アカロア → クライストチャーチ空港（約85km / 約1時間30分・峠道あり）',
    stayLabel: '19:40 成田空港到着・おつかれさまでした！',
    stayMapUrl: gm('Christchurch International Airport'),
    highlight: '余裕をもって 07:30 すぎに出発すれば、給油・返却・国際線チェックインまで完璧スムーズ！',
    timeline: [
      {
        time: '07:00頃',
        title: '早めの朝食 ＆ チェックアウト準備',
        type: 'meal',
        desc: '12:05国際線直行便に余裕を持つため、早朝スケジュールで行動！忘れ物チェックを全員で。',
        mapUrl: gm('Akaroa New Zealand')
      },
      {
        time: '07:30目標（08:00最終ライン！）',
        title: 'アカロア出発 → クライストチャーチ空港へ',
        type: 'important',
        desc: 'バンクス半島の峠道はカーブが多く、前の車が遅いと時間がかかるため、07:30過ぎの出発が安心のゴールデンタイム！',
        mapUrl: gm('State Highway 75 New Zealand')
      },
      {
        time: '09:15頃',
        title: '空港手前で満タン給油（Z Sawyers Arms Rd 等）',
        type: 'move',
        desc: '空港から車5分圏内のガソリンスタンドで満タンに！（レシート保管しておくと安心）',
        mapUrl: gm('Z Sawyers Arms Road Christchurch')
      },
      {
        time: '09:30–09:40',
        title: 'クライストチャーチ空港 レンタカー返却',
        type: 'move',
        desc: '15日間お疲れさまの相棒を返却し、国際線出発カウンターへ！',
        mapUrl: gm('Christchurch Airport Rental Car Return')
      },
      {
        time: '12:05発 → 19:40着',
        title: 'クライストチャーチ空港 発 → 成田国際空港 着（直行便）',
        type: 'activity',
        desc: '保安検査後は最後のお土産＆ニュージーランド・フラットホワイトで乾杯！たくさんの思い出を胸に帰国✈️',
        mapUrl: gm('Christchurch International Airport')
      },
      {
        time: '20:20–21:00頃',
        title: '成田空港 P1駐車場（高層立駐 2F〜4F）精算・出庫 → 帰宅',
        type: 'booked',
        desc: '予約枠は 21:00 まで！事前精算機で入庫時の駐車券を精算し、出庫時は予約スペースの「緑色のコーン」を元の位置に戻して出発。安全運転で都内へ帰ろう！',
        mapUrl: gm('Narita Airport P1 Parking'),
        webUrl: 'https://parking.narita-airport.jp/ja/guide',
        webLabel: '成田P1駐車場 公式ガイド'
      }
    ],
    voteGroups: [],
    cultureColumn: {
      title: 'Ka kite anō!（カ・キテ・アノー／また会おうね！）',
      body: 'マオリ語で「さようなら」は "Ka kite anō"（またお会いしましょう）。15日間で走った距離は約1,500km以上！夏のクリスマス、南極の風、氷河のターコイズブルー、苔の森、満開のラベンダー、そして新月前の天の川——南島の大自然がくれた最高の思い出は、きっと一生の宝物になります。'
    },
    nextDayPrep: [
      { id: 'prep_d15_1', text: 'レンタカー返却前に車内忘れ物（サングラス・充電器・ETCならぬ駐車券・後部座席下）を全員で確認！' },
      { id: 'prep_d15_2', text: '日本帰国時の Visit Japan Web 登録を事前に済ませておくと成田到着が超スムーズ' }
    ]
  }
];
