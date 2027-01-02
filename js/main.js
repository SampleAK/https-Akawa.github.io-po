/* =========================================================
   Works データ
========================================================= */
const WORKS = [
  {
    id: "01",
    cat: "website",
    catLabel: "Website / 自主制作",
    title:
      "温泉旅館「月\u2060明\u2060か\u2060り\u2060の\u2060宿 湯\u2060の\u2060杜」公式サイト", // \u2060＝旅館名の途中で改行しない印
    img: "images/work-yunomori.webp",
    full: {
      pc: "images/full/yunomori-pc.jpg",
      sp: "images/full/yunomori-sp.jpg",
    },
    fit: "cover",
    featured: true, // 代表作品：一覧で大きく見せる
    target: "30〜60代の上質な旅行体験を求める夫婦。",
    purpose:
      "「灯りに導かれ、非日常へ」というコンセプトを視覚的に表現し、泊まってみたいと思っていただけるデザインを目指しました。",
    tools: "Figma / Photoshop / HTML / CSS / JavaScript",
    range: [
      "企画［2日］",
      "情報設計［4日］",
      "デザイン［7日］",
      "コーディング［2日］",
    ],
    coding: "AIにコードを書いてもらい、その後、自分で修正して仕上げました。",
    goal: "公式サイトからの予約数を増やす",
    issues: [
      [
        "他の宿との違いが伝わらない",
        "写真と情報が並ぶだけでは、どの旅館も同じに見えてしまい、この宿ならではの特別感が伝わらない。",
      ],
      [
        "泊まりたくても予約まで進まない",
        "魅力を感じても、空室の確認や予約の入口が分かりにくいと、他の予約サイトに流れてしまう。",
      ],
    ],
    approach: [
      [
        "夜の世界観で特別感を伝える",
        "深い紺と灯りの金色で全体を統一し、「大人の隠れ宿」の雰囲気をつくる。客室・食事・温泉を大きな写真で見せ、泊まった時間を想像させる。",
      ],
      [
        "予約までの道のりを短くする",
        "「ご予約へ」ボタンをヘッダーに固定し、宿泊プランとフッターにも予約の入口を置く。泊まりたいと思った瞬間に予約できるようにする。",
      ],
    ],
    rule: "Color：ベース #000D1D（70%）／メイン #F4EFE8（20%）／アクセント #C9A263・#8F0000（10%）　Font：Shippori Mincho / Noto Serif JP",
    intent: [
      [
        "夜の旅館の写真で、ひと目で非日常へ引き込む",
        "ファーストビューには、灯りがともる夜の旅館と紅葉の写真を、画面いっぱいに使いました。サイトを開いた瞬間に「ここで過ごしてみたい」と感じてもらえるよう、昼ではなく夜の写真を選び、静かで特別な時間を想像できるようにしています。",
      ],
      [
        "予約に関わるボタンだけを赤にして、迷わせない",
        "紺と金でまとめた落ち着いた画面の中で、「ご予約へ」などの大切なボタンに赤を使いました。ヘッダーはスクロールしてもついてくるので、どこを読んでいてもすぐに予約へ進めます。スマホでは、画面の下にも電話と空室確認のボタンを常に表示しています。",
      ],
      [
        "縦書きの言葉と余白で、静かな時間を感じさせる",
        "「何もしない贅沢を あなたに」を縦書きで大きく置き、ロビー・露天風呂・夕食の写真を、大きさと位置を変えて配置しました。写真の間に余白をたっぷり取り、ゆっくり読み進めてもらうことで、宿で過ごす時間の流れを表現しています。",
      ],
      [
        "宿泊プランは背景を明るくして、比べやすくする",
        "暗い背景が続く中で、宿泊プランだけを明るい背景に切り替えました。写真・特徴・口コミ・料金を3つのカードに同じ順番で並べ、違いがひと目で分かるようにしています。その下には「最低価格を保証」などの特典を添え、公式サイトで予約する理由も伝えています。",
      ],
      [
        "メニューを開いても世界観を途切れさせない",
        "メニューを開いた画面でも、左側に夜の旅館の写真を大きく残しました。右側には「宿泊予約」と「宿泊キャンセル」を並べ、予約のほうだけを目立たせることで、予約する前の人もした後の人も迷わないようにしています。",
      ],
    ],
    learned:
      "情報を詰め込まず、大きな写真と広い余白で見せることで、静かで落ち着いた高級感が生まれることを学びました。何を載せないかを決めることも、デザインの大切な判断だと実感しました。",
    next: "世界観を順番に味わってもらう構成にしたため、宿泊プランと料金がページの後半になりました。今後は、料金を早く知りたい人のために、ファーストビューの近くからもプランへ進める導線を考えたいです。",
    url: "https://sampleak.github.io/",
  },
  {
    id: "02",
    cat: "website",
    catLabel: "Website / 自主制作",
    title: "創作ツールのECサイト「DOCK\u00a077」",
    img: "images/work-dock77-v2.webp",
    full: {
      pc: "images/full/dock77-pc-v4.jpg",
      sp: "images/full/dock77-sp-v4.jpg",
    },
    fit: "cover",
    target:
      "模型製作が趣味で、作業するデスクまわりにもこだわりたい20〜40代の男女。",
    purpose:
      "模型製作の道具とデスク用品をそろえたセレクトショップとして、「この店で選べば間違いない」と感じてもらえる信頼感と、作業したくなる雰囲気を伝えるECサイトを目指しました。",
    tools: "Figma / Photoshop / HTML / CSS / JavaScript",
    range: [
      "企画［2日］",
      "情報設計［4日］",
      "デザイン［7日］",
      "コーディング［2日］",
    ],
    coding: "AIにコードを書いてもらい、その後、自分で修正して仕上げました。",
    operation: "今後、Shopifyで運営する予定です。",
    goal: "欲しい道具を見つけやすくし、購入数を増やす",
    issues: [
      [
        "商品が多く、目的の道具を探しにくい",
        "工具・塗料・デスク用品・ガジェットなど商品の種類が幅広く、並べるだけではどこに何があるのか分かりにくい。",
      ],
      [
        "道具だけを並べても魅力が伝わらない",
        "商品写真だけでは、使ったときの楽しさや作業する時間のイメージがわかず、購入の決め手になりにくい。",
      ],
    ],
    approach: [
      [
        "検索とカテゴリで、すぐに商品へたどり着ける",
        "ヘッダーに検索窓を置き、「模型製作用品」「塗装用品」「デスク用品」などのカテゴリをメニューに並べる。ファーストビューのすぐ下にも、写真付きのカテゴリ一覧を置く。",
      ],
      [
        "作業場の写真で「つくりたい」気持ちを高める",
        "道具が並ぶ作業机を、ライトに照らされた写真で大きく見せる。読みものや特集のコーナーも設け、道具を使う楽しさから商品につなげる。",
      ],
    ],
    rule: "Color：ベース 濃紺・黒（70%）／メイン 白（20%）／アクセント 赤（10%）　Font：Noto Serif JP",
    intent: [
      [
        "ライトに照らされた作業机で、ひと目で世界観を伝える",
        "ファーストビューには、デスクライトに照らされた作業机の写真を大きく使いました。暗い背景の中で道具が浮かび上がるようにし、「ここで何かつくってみたい」と感じてもらえるようにしています。",
      ],
      [
        "明朝体のキャッチコピーで、上質なセレクトショップらしさを出す",
        "「趣味と創作を支える道具と空間」を明朝体で配置し、「道具」と「空間」をひときわ大きくしてメリハリをつけました。英字の小さなサブコピーも添えて、量販店とは違う、こだわりのあるお店だと伝わるようにしています。",
      ],
      [
        "赤は目立たせたいところだけに使い、商品を探す行動へつなげる",
        "濃紺と白でまとめた画面の中で、赤は「アイテムを探す」ボタンやロゴ、ランキング1位の番号など、目立たせたいところに絞りました。ボタンが目に留まりやすく、迷わず商品一覧へ進めるようにしています。",
      ],
      [
        "よく使う機能をヘッダーにまとめる",
        "検索・ログイン・お気に入り・カートをヘッダーの右側にまとめ、パソコンではアイコンに文字を添えました。初めての人でも、どこで何ができるかすぐに分かるようにしています。",
      ],
      [
        "人気と新着の商品を、カテゴリで絞り込めるようにする",
        "「人気のアイテム」と「新着商品」にカテゴリのタブを付け、押すとその場で商品が切り替わるようにしました。ページを移動しなくても、興味のある商品だけを見比べられるようにしています。",
      ],
    ],
    learned:
      "ECサイトでは、雰囲気づくりと同じくらい「探しやすさ」が大切だと学びました。見た目の世界観を保ちながら、検索やメニューなどの使いやすさをどう両立させるかを考える良い経験になりました。",
    next: "トップページは世界観を優先したため、商品の価格やおすすめ商品がファーストビューでは見えません。今後は、ひと目で商品の魅力と価格が分かる見せ方も取り入れたいです。",
    url: null,
  },
  {
    id: "03",
    cat: "website",
    catLabel: "Website / 自主制作",
    title: "ガンプラ制作ブログ「HANGAR\u00a0NOTE」", // \u00a0＝名前の途中で改行しない空白
    img: "images/work-blog.webp",
    full: {
      pc: "images/full/blog-pc-v2.jpg",
      sp: "images/full/blog-sp-v2.jpg",
    },
    fit: "cover",
    target: "ガンプラやガンダムが好きな20〜40代の男性。",
    purpose:
      "ガンプラの制作記録を中心に、Web制作の学習や日常の旅まで、自分の「好き」と成長の記録をひとつの場所にまとめて発信するブログを目指しました。",
    tools: "Figma / HTML / CSS / JavaScript",
    range: [
      "企画［2日］",
      "情報設計［4日］",
      "デザイン［7日］",
      "コーディング［2日］",
    ],
    coding: "AIにコードを書いてもらい、その後、自分で修正して仕上げました。",
    operation: "今後、WordPressで運用する予定です。",
    goal: "読者に記事を続けて読んでもらい、また訪れたくなるブログにする",
    issues: [
      [
        "テーマが3つあり、内容が散らかって見える",
        "ガンプラ・Web制作・日常と話題が異なるため、そのまま並べると何のブログなのかが伝わりにくい。",
      ],
      [
        "趣味のブログは似た見た目になりやすい",
        "写真と文章を並べるだけでは他のブログとの違いが出ず、記憶に残りにくい。",
      ],
    ],
    approach: [
      [
        "カテゴリごとに色を分けて整理する",
        "ガンダムはオレンジ、Web制作は水色、日常は黄色と色を決め、どの記事がどのテーマかひと目で分かるようにする。",
      ],
      [
        "「格納庫（ハンガー）」の世界観で個性を出す",
        "モビルスーツを整備する格納庫をイメージし、濃紺の背景に方眼の線や角のフレームを入れて、機械的でかっこいい雰囲気をつくる。",
      ],
    ],
    rule: "Color：ベース 濃紺（70%）／メイン 白（20%）／アクセント オレンジ・水色・黄色（10%）　Font：英字は角ばったディスプレイ書体、和文はゴシック体",
    intent: [
      [
        "大きな英字見出しと完成写真で、ひと目でテーマを伝える",
        "ファーストビューに「MOBILE SUIT ARCHIVE」の大きな英字と、完成したガンプラの写真を並べました。サイトを開いた瞬間に、ガンプラのブログだと伝わるようにしています。",
      ],
      [
        "制作数を数字で見せる",
        "完成キット数・制作中の数・主に作るグレードを、オレンジの大きな数字で表示しました。活動の様子が数字で分かり、ブログを続けて見たくなるきっかけにしています。",
      ],
      [
        "3つのカテゴリの最新記事をまとめて紹介する",
        "ファーストビューの下に、ガンダム・Web制作・日常の最新記事を横に並べました。上の線の色をカテゴリと合わせて、興味のある記事をすぐに選べるようにしています。",
      ],
      [
        "方眼の背景と角のフレームで、格納庫の雰囲気をつくる",
        "背景にうすい方眼の線を入れ、写真や見出しを角のフレームで囲みました。設計図や整備場のような印象を出し、ガンダムの世界観と合わせています。",
      ],
      [
        "ナビゲーションに英語と日本語を並べる",
        "メニューは英語の下に日本語を小さく添え、カテゴリと同じ色をつけました。デザインの雰囲気を保ちながら、どこに何があるか迷わないようにしています。",
      ],
    ],
    learned:
      "好きなものをテーマにすることで、配色や形、言葉選びまで世界観をそろえる楽しさと大切さを学びました。テーマが複数あっても、色やルールを決めれば整理して見せられることも実感しました。",
    next: "世界観を重視したため、初めて訪れた人には文字が小さく読みにくい部分があります。今後は記事を増やしながら、読みやすさと検索のしやすさも高めていきたいです。",
    url: null,
  },
  {
    id: "04",
    cat: "website",
    catLabel: "Website / 自主制作",
    title: "ポートフォリオサイト（本サイト）",
    img: "images/work-portfolio-v2.webp",
    full: {
      pc: "images/full/portfolio-pc.jpg",
      sp: "images/full/portfolio-sp.jpg",
    },
    fit: "cover",
    target: "Web制作会社・事業会社の採用担当者やディレクター。",
    purpose:
      "作品だけでなく、考え方や人柄まで伝わるポートフォリオにし、「一緒に働いてみたい」と思っていただくことを目指しました。",
    tools: "Figma / HTML / CSS / JavaScript",
    range: [
      "企画［2日］",
      "情報設計［4日］",
      "デザイン［7日］",
      "コーディング［2日］",
    ],
    coding: "AIにコードを書いてもらい、その後、自分で修正して仕上げました。",
    goal: "「会って話を聞いてみたい」と思ってもらう",
    issues: [
      [
        "作品を並べるだけでは人柄が伝わらない",
        "完成した作品だけでは、どんな考え方で制作しているのか、どんな人なのかまでは伝わりにくい。",
      ],
      [
        "PDFのポートフォリオは見る環境を選ぶ",
        "スマホでは拡大しないと読めず、忙しい採用担当者に最後まで見てもらいにくい。",
      ],
    ],
    approach: [
      [
        "「育てて、届ける。」という軸で全体をつなぐ",
        "実家の農業で学んだ「育てて届ける」姿勢をコンセプトにし、制作の流れ・強み・目指すデザイナー像まで、同じ言葉でつながるようにする。",
      ],
      [
        "どの画面でも読みやすいWebサイトにする",
        "スマホからワイドモニターまで崩れずに読めるよう、画面幅ごとにレイアウトと文字の大きさを調整する。",
      ],
    ],
    rule: "Color：ベース #F1EDE4（70%）／メイン #27231F（20%）／アクセント #D9C9A3（10%）　Font：Noto Serif JP / Cormorant Garamond",
    intent: [
      [
        "ファーストビューで続きを見たくなる入口をつくる",
        "濃い色の背景に「育てて、届ける。」のコピーと、実をつけた植物のイラストを置きました。下には作品が流れる帯を入れ、スクロールしなくても制作物の雰囲気が伝わるようにしています。",
      ],
      [
        "制作の流れを農作業になぞらえて伝える",
        "Work Flowでは「調べる・設計する・形にする・見直す・届ける」の5つの工程を、種まきから出荷までの農作業と重ねて紹介しました。私らしい言葉で、仕事の進め方を覚えてもらうことをねらっています。",
      ],
      [
        "作品は一覧で見せ、詳しい内容は別画面で読ませる",
        "一覧では代表作品を大きく見せ、ほかの作品は画像とタイトルを中心に見やすく並べました。クリックするとターゲット・目的・デザインの意図などを読むことができ、気になる作品だけを深く見てもらえる構成です。",
      ],
      [
        "趣味や経歴で人柄を伝える",
        "仕事の話だけでなく、経歴・習慣・趣味も写真と一緒に載せました。どんな人なのかを想像してもらい、面接での会話のきっかけにもなるようにしています。",
      ],
      [
        "落ち着いた配色と明朝体で、上品な印象にまとめる",
        "ベージュとダークブラウンを基調に、金色を差し色として少しだけ使いました。文字は明朝体で統一し、余白を広く取ることで、丁寧さが伝わる見た目にしています。",
      ],
    ],
    learned:
      "自分自身を伝えるサイトをつくることで、「誰に、何を、どう届けるか」を考える大切さを改めて学びました。作品ごとに伝えたいことを整理する中で、自分の強みも言葉にできるようになりました。",
    next: "現在は自主制作の作品が中心です。今後は実際の案件も増やしながら、成果や改善の過程も載せて、より説得力のあるポートフォリオに育てていきたいです。",
    url: null,
  },
  {
    id: "05",
    cat: "banner",
    catLabel: "Banner / クライアントワーク",
    title: "美容サロン 歳末キャンペーン\u200bバナー", // \u200b＝ここで改行してよい印
    img: "images/work-salon.jpg",
    fit: "contain",
    target: "30〜40代の女性。",
    purpose:
      "「今年最後のご褒美」というきっかけを作り、年内の来店予約を後押しする。",
    tools: "Photoshop",
    range: ["企画［50分］", "情報設計［50分］", "デザイン［2時間］"],
    intent: [
      [
        "施術中の女性の表情で「癒される体験」を想像させる",
        "サロンの魅力は「ここで過ごす時間」なので、施術を受けながら目を閉じてくつろぐ女性の写真をメインにしました。ターゲットと同じ年代のモデルを選び、「自分もこんなふうに癒されたい」と思い浮かべられる見せ方にしています。",
      ],
      [
        "ベージュとゴールドで特別感を出し、予約へつなげる",
        "全体をベージュとゴールドでまとめ、「最高」の文字を大きくゴールドにして目を引くようにしました。落ち着いた色の中でボタンだけを深い赤にして、予約に自然に目が向くようにしています。",
      ],
    ],
    learned:
      "形のないサービスを宣伝するときは、何をしてもらえるかよりも「どんな気持ちになれるか」を見せることが大事だと学びました。",
    next: "割引や特典などの具体的なメリットが入っておらず、「なぜ今予約するべきか」の理由が弱くなってしまいました。今後は、特別感と具体的な情報（価格・特典・期限など）のバランスも考えて作りたいです。",
  },
  {
    id: "06",
    cat: "banner",
    catLabel: "Banner / 自主制作",
    title: "カメラ「LUMORA\u00a0X7」新製品予約バナー",
    img: "images/work-lumora.jpg",
    fit: "contain",
    target: "写真表現にこだわりたい20〜40代のカメラ愛好者。",
    purpose: "新製品（LUMORA X7）の予約促進を目的としたWeb広告用バナー。",
    tools: "Illustrator",
    range: ["企画［30分］", "情報設計［40分］", "デザイン［1時間30分］"],
    intent: [
      [
        "大きなキャッチコピーで一瞬で印象づける",
        "「NO LIMIT」を紙面の半分近くを占める大きさで配置しました。太い斜体の文字で力強さと前進するイメージを持たせ、スクロール中でも目が止まるようにしています。",
      ],
      [
        "斜めの分割で動きとスピード感を出す",
        "背景を赤と白で斜めに分け、静止画でも勢いと躍動感が伝わる構図にしました。「新しいものが登場した」という高揚感を演出しています。",
      ],
    ],
    learned:
      "バナーはスクロールの途中で一瞬しか見てもらえないため、伝えたいことを「NO LIMIT」の一言と商品写真に絞り込みました。媒体によって情報の量や見せ方を大きく変える必要があることを学びました。",
    next: "下部の特長アイコンの文字が小さく、スマートフォンでは読みにくくなってしまいました。今後は実際に表示されるサイズで確認し、小さくても伝わる文字の大きさや情報量を意識したいです。",
  },
  {
    id: "07",
    cat: "banner",
    catLabel: "Banner / 自主制作",
    title: "ハンバーガー店 夏季限定メニュー\u200bバナー",
    img: "images/work-burger-v3.jpg",
    fit: "contain",
    target: "仕事終わりや週末に、少し贅沢な食事を楽しみたい20〜40代の男女。",
    purpose:
      "夏季限定メニュー「トリュフアイオリエッグバーガー」の来店・注文を促すSNS広告用バナー。",
    tools: "Photoshop",
    range: ["企画［40分］", "情報設計［50分］", "デザイン［1時間30分］"],
    intent: [
      [
        "筆文字の「肉厚」を大きく見せ、食べごたえを一瞬で伝える",
        "一番の魅力である肉の厚みを、「肉厚」の2文字に絞って画面の左側に大きく配置しました。かすれのある力強い筆文字にすることで、スクロール中でも目が止まり、食べごたえが伝わるようにしています。",
      ],
      [
        "黒い背景とバーガーの写真で、シズル感を引き立てる",
        "背景を黒にして、とろけるチーズや半熟卵の色が引き立つようにしました。バーガーを画面の右側からはみ出すほど大きく配置し、思わず食べたくなる迫力を出しています。",
      ],
      [
        "一番上のコピーで、食べる理由をつくる",
        "最初に目に入る上部に「たまには罪悪感というご褒美を」というコピーを入れました。カロリーを気にする気持ちを「ご褒美」に言い換えて、注文の後押しをしています。",
      ],
      [
        "価格と「夏季限定」をゴールドにし、特別感を出す",
        "価格と「夏季限定」のラベルをゴールドでそろえ、贅沢な一品だと伝わるようにしました。販売開始日は下のワインレッドの帯にまとめ、メインのビジュアルを邪魔せずに、必要な情報が整理して伝わるようにしています。",
      ],
    ],
    learned:
      "食べ物のバナーは、説明よりも「おいしそう」と感じてもらえるかが大切だと学びました。写真の見せ方や背景の色ひとつで、シズル感が大きく変わることを実感しました。",
    next: "商品名は2行に分けて読みやすくしましたが、「肉厚」と比べると細く、小さい画面では目立ちにくくなってしまいました。今後は文字の太さや大きさのバランスを工夫し、スマートフォンでもすぐに読めるデザインを意識したいです。",
  },
  {
    id: "08",
    cat: "card",
    catLabel: "Business Card / 自主制作",
    title: "Webデザイナーの自己紹介名刺",
    img: "images/work-card-public.jpg",
    fit: "cover",
    target: "採用担当者様",
    purpose:
      "「育てて、届ける」という自分の姿勢を、ワインレッドと植物のモチーフで表現し、名刺1枚で人柄が伝わるデザインを目指しました。",
    tools: "Illustrator",
    range: ["企画［30分］", "情報設計［40分］", "デザイン［2時間］"],
    intent: [
      [
        "配色設計",
        "アイボリーとワインレッドを基調に、落ち着きと上品さを表現。視認性を確保しながら、信頼感と洗練された雰囲気を演出しています。",
      ],
      [
        "曲線と余白",
        "曲線を取り入れた大胆な配色で、シンプルなレイアウトに動きと柔らかさをプラス。余白を十分に確保し、視線が自然に流れる構成に仕上げています。",
      ],
    ],
    learned:
      "自分の名刺を作ることで、「自分はどんな人に見られたいか」を言葉にしてから形にする必要がありました。クライアントワークと同じように、まずコンセプトを決めることが大切だと学びました。",
    next: "デザインの雰囲気を優先して文字を小さく細めにしたため、印刷すると連絡先が少し読みにくくなりました。今後は印刷後のサイズで見やすさを確認したいです。",
  },
  {
    id: "09",
    cat: "flyer",
    catLabel: "Flyer / 自主制作",
    title: "学習塾「未来学習塾」夏期講習チラシ",
    img: "images/work-juku-clean.jpg",
    fit: "cover",
    target: "中学生とその保護者",
    purpose:
      "入会金0円などの特典と信頼性で申込みのハードルを下げ、複数導線で夏期講習の申込みへとつなげるチラシです。",
    tools: "Illustrator",
    range: ["企画［1日］", "情報設計［1日］", "デザイン［3日］"],
    intent: [
      [
        "情報の優先順位に沿った視線誘導設計",
        "「コピー→タイトル→特典→理由→詳細情報→問い合わせ」という順序で情報を配置し、読み手の疑問が読み進めるうちに自然に解消されるよう設計しました。",
      ],
      [
        "ターゲットの共感を得るためのビジュアル選定",
        "制服姿の生徒が考えるポーズの写真で生徒本人の共感を生みつつ、清潔感のある表情・服装で保護者にも安心感を与えられるよう配慮しました。",
      ],
    ],
    learned:
      "生徒には写真の明るい雰囲気で親しみを、保護者には「入会金0円」や日程・料金などの具体的な情報で安心感を伝えることを意識しました。誰に向けた情報かを分けて考える大切さを学びました。",
    next: "「まずは無料体験へ」のような一言のメッセージがあれば、問い合わせにつながりやすかったと感じています。今後は、次に何をしてほしいかを言葉でもはっきり示したいです。",
  },
];

const esc = (s = "") =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

/* ---------- Works カード生成 ---------- */
const grid = document.getElementById("worksGrid");
grid.innerHTML = WORKS.map(
  (w, i) => `
  <li class="works__card${w.featured ? " works__card--featured" : ""} fade" data-cat="${w.cat}">
    <button class="works__btn" type="button" data-index="${i}">
      <div class="works__thumb${w.fit === "contain" ? " works__thumb--contain" : ""}">
        ${w.img ? `<img src="${w.img}" alt="${esc(w.title)}" loading="lazy">` : '<div class="works__noimg">Now Printing</div>'}
      </div>
      <div class="works__body">
        ${w.featured ? '<p class="works__label">代表作品</p>' : ""}
        <p class="works__cat">${esc(w.catLabel)}</p>
        <h3 class="works__title">${esc(w.title)}</h3>
        ${w.featured ? `<p class="works__lead">${esc(w.purpose)}</p>` : ""}
        <p class="works__tools">${esc(w.tools)}</p>
        ${w.featured ? '<p class="works__more">詳しく見る</p>' : ""}
      </div>
    </button>
  </li>`,
).join("");

/* ---------- フィルター ---------- */
document.querySelectorAll(".works__tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const f = tab.dataset.filter;
    document.querySelectorAll(".works__tab").forEach((t) => {
      t.classList.toggle("is-active", t === tab);
      t.setAttribute("aria-selected", t === tab);
    });
    grid.querySelectorAll(".works__card").forEach((card) => {
      card.classList.toggle("is-hidden", f !== "all" && card.dataset.cat !== f);
      card.classList.add("is-in");
    });
  });
});

/* ---------- モーダル ---------- */
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
let lastFocus = null;

const pointList = (arr, sub) =>
  arr
    .map(
      ([h, p], i) => `
  <div class="detail__point${sub ? " detail__point--sub" : ""}">
    <h4>${sub ? "" : i + 1 + "｜"}${esc(h)}</h4><p>${esc(p)}</p>
  </div>`,
    )
    .join("");

/* デザイン全景（PC・スマホのページ全体） */
function renderFull(w) {
  const frame = (type, label, src) =>
    `<figure class="full__item full__item--${type}">
      <figcaption class="full__label">${label}</figcaption>
      <div class="full__frame" tabindex="0" aria-label="${label}のデザイン全景（スクロールできます）">
        <a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${esc(w.title)} ${label}のデザイン全景" loading="lazy"></a>
      </div>
    </figure>`;
  return `<h4 class="detail__h">デザイン全景</h4>
    <p class="full__note">枠の中をスクロールすると、ページ全体をご覧いただけます。画像をクリックすると大きく表示されます。</p>
    <div class="full">
      ${w.full.pc ? frame("pc", "PC", w.full.pc) : ""}
      ${w.full.sp ? frame("sp", "スマートフォン", w.full.sp) : ""}
    </div>`;
}

function renderDetail(w) {
  return `
    <p class="detail__num">${w.id}</p>
    <h3 class="detail__title" id="modalTitle">${esc(w.title)}</h3>
    <p class="detail__cat">${esc(w.catLabel)}</p>
    <div class="detail__visual">${w.img ? `<img src="${w.img}" alt="${esc(w.title)}">` : '<div class="works__noimg" style="aspect-ratio:16/9">Now Printing</div>'}</div>

    <h4 class="detail__h">概要</h4>
    <dl class="detail__table">
      <div class="detail__row"><dt>ターゲット</dt><dd>${esc(w.target)}</dd></div>
      <div class="detail__row"><dt>制作目的</dt><dd>${esc(w.purpose)}</dd></div>
      <div class="detail__row"><dt>使用ツール</dt><dd>${esc(w.tools)}</dd></div>
      ${w.range.length ? `<div class="detail__row"><dt>担当範囲</dt><dd><ul class="detail__range">${w.range.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></dd></div>` : ""}
      ${w.coding ? `<div class="detail__row"><dt>コーディング</dt><dd>${esc(w.coding)}</dd></div>` : ""}
      ${w.operation ? `<div class="detail__row"><dt>運用</dt><dd>${esc(w.operation)}</dd></div>` : ""}
      ${w.goal ? `<div class="detail__row"><dt>最終ゴール</dt><dd>${esc(w.goal)}</dd></div>` : ""}
      ${w.rule ? `<div class="detail__row"><dt>デザインルール</dt><dd>${esc(w.rule)}</dd></div>` : ""}
    </dl>

    ${
      w.issues
        ? `<h4 class="detail__h">課題</h4><div class="detail__box">${pointList(w.issues)}</div>
                  <h4 class="detail__h">解決アプローチ</h4><div class="detail__box">${pointList(w.approach)}</div>`
        : ""
    }
    ${w.intent.length ? `<h4 class="detail__h">デザイン制作意図</h4><div class="detail__box">${pointList(w.intent)}</div>` : ""}
    ${w.full ? renderFull(w) : ""}
    ${
      w.learned
        ? `<h4 class="detail__h">改善点・学び</h4><div class="detail__box">
        ${pointList(
          [
            ["制作を通じて学んだこと", w.learned],
            ["今後に活かしたいこと", w.next],
          ],
          true,
        )}</div>`
        : ""
    }
    ${w.url ? `<p class="detail__link"><a class="btn" href="${w.url}" target="_blank" rel="noopener">サイトを見る</a></p>` : ""}
  `;
}

function openModal(i) {
  lastFocus = document.activeElement;
  modalBody.innerHTML = renderDetail(WORKS[i]);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
  modal.querySelector(".modal__dialog").scrollTop = 0;
  modal.querySelector(".modal__close").focus();
}
function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
  if (lastFocus) lastFocus.focus();
}
grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".works__btn");
  if (btn) openModal(Number(btn.dataset.index));
});
modal.addEventListener("click", (e) => {
  if (e.target.closest("[data-close]")) closeModal();
});

/* ---------- ヘッダー ---------- */
const header = document.getElementById("header");
const toggle = document.getElementById("navToggle");
const navLinks = [
  ...document.querySelectorAll(".header__list a, .header__contact"),
];
const navSections = navLinks.map((a) =>
  document.querySelector(a.getAttribute("href")),
);
const darkAreas = [
  ...document.querySelectorAll(".hero, .section--dark, .footer"),
];
const onScroll = () => {
  header.classList.toggle(
    "is-scrolled",
    window.scrollY > window.innerHeight * 0.6,
  );
  // ヘッダーの真下が黒いセクションなら、ヘッダーも黒にする
  const h = header.offsetHeight;
  header.classList.toggle(
    "is-dark",
    darkAreas.some((el) => {
      const r = el.getBoundingClientRect();
      return r.top <= h && r.bottom > h;
    }),
  );
  // 今いるセクションのリンクに印をつける（画面の上から3割の位置で判定）
  const line = window.innerHeight * 0.3;
  let current = -1;
  navSections.forEach((sec, i) => {
    if (sec && sec.getBoundingClientRect().top <= line) current = i;
  });
  navLinks.forEach((a, i) => a.classList.toggle("is-current", i === current));
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const setNav = (open) => {
  header.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute(
    "aria-label",
    open ? "メニューを閉じる" : "メニューを開く",
  );
  document.body.classList.toggle("is-locked", open);
};
toggle.addEventListener("click", () =>
  setNav(!header.classList.contains("is-open")),
);
document
  .querySelectorAll(".header__nav a")
  .forEach((a) => a.addEventListener("click", () => setNav(false)));

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (modal.classList.contains("is-open")) closeModal();
  else if (header.classList.contains("is-open")) setNav(false);
});

/* ---------- スクロールフェード ---------- */
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      }
    });
  },
  { rootMargin: "0px 0px -10% 0px" },
);
document.querySelectorAll(".fade").forEach((el) => io.observe(el));

/* ---------- ファーストビュー：制作実績の流れる帯 ---------- */
const marquee = document.getElementById("heroMarquee");
if (marquee) {
  const withImg = WORKS.map((w, i) => ({ w, i })).filter(({ w }) => w.img);
  // 画像のある作品が少なくても、広い画面で帯が途切れないよう2周分並べる
  const items = [...withImg, ...withImg];
  const track = (hidden) =>
    `<div class="marquee__track"${hidden ? ' aria-hidden="true"' : ""}>${items
      .map(
        ({ w, i }) => `
      <button class="marquee__item" type="button" data-index="${i}"${hidden ? ' tabindex="-1"' : ""}>
        <img src="${w.img}" alt="${hidden ? "" : esc(w.title)}" loading="eager">
        <span>${esc(w.title)}</span>
      </button>`,
      )
      .join("")}</div>`;
  // 2本並べてつなぎ目なくループさせる
  marquee.innerHTML = track(false) + track(true);
  marquee.addEventListener("click", (e) => {
    const btn = e.target.closest(".marquee__item");
    if (btn) openModal(Number(btn.dataset.index));
  });
}
