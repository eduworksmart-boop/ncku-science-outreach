// 成大 × 臺南偏鄉科普十六年策展資料（99–115 年度・2010–2026）
// 資料來源：output/ 12 份去個資公開典藏檔

const GITHUB_REPO_URL = "https://github.com/eduworksmart-boop/ncku-science-outreach";
const GITHUB_OUTPUT_URL = `${GITHUB_REPO_URL}/tree/main/output`;
const SISTER_XINDONG_URL = "https://xindong-sustainable-campus.eduworksmart.workers.dev/";
const SISTER_HOUBI_URL = "https://houbi-sustainable-campus.eduworksmart.workers.dev/";
const SISTER_CHONGXI_URL = "https://chongxi-5g-new-tech.eduworksmart.workers.dev/";

// 十六年代表教具與跨齡共創視覺圖鑑（100% 零人物肖像・零個資）
const GALLERY_ITEMS = [
  {
    id: "g1",
    yearId: "y99",
    yearBadge: "99 年度（2010）",
    title: "五合一電子顯示溫度量測樣品板",
    src: "./images/01-y99-temp-board.jpg",
    caption: "成大綠建築團隊依新東、田子國小首輪教學回饋改良，整合草地、珍珠板、金屬、木材與透明壓克力五種建材與內建電子溫度計，供學童進行日照與噴霧散熱實驗。"
  },
  {
    id: "g2",
    yearId: "y99",
    yearBadge: "99 年度（2010）",
    title: "太陽能與雨水回收「綠建築概念模型屋」",
    src: "./images/02-y99-green-house.jpg",
    caption: "整合太陽能光電斜屋頂、小型風力發電、雨水收集管線、開窗通風與室內 LED 照明之實體示範教具。"
  },
  {
    id: "g3",
    yearId: "y99",
    yearBadge: "99 年度（國內專利申請）",
    title: "太陽能／鈕扣電池雙能源切換模型車教具",
    src: "./images/03-y99-solar-car-patent.png",
    caption: "南台科大與合作國小教師共同研發並申請國內專利之 DIY 四驅車大小教具，具備雙能源切換開關與可調傾角太陽能板。"
  },
  {
    id: "g4",
    yearId: "y103",
    yearBadge: "103 年度（科技大觀園推廣）",
    title: "原創綠建築科普繪本《忍者村的遷移》",
    src: "./images/04-y103-picture-book.jpg",
    caption: "團隊自編自繪之核心科普繪本，同步轉化為紙本、互動翻頁電子書與配音影音三種媒體，於勝利、新泰、新東國小推廣並上傳國科會科技大觀園。"
  },
  {
    id: "g5",
    yearId: "y104",
    yearBadge: "104–107 年度",
    title: "國小學童「我心中的綠建築」3D 立體模型屋",
    src: "./images/05-y104-107-student-model.png",
    caption: "學童從繪本閱讀與戶外建築踏查出發，將生態水池、植栽綠化、斜屋頂與自然採光理念由 2D 設計圖立體化為 3D 模型屋。"
  },
  {
    id: "g6",
    yearId: "y107",
    yearBadge: "107 年度（日式宿舍實境）",
    title: "智慧綠建築小創客「mBot 循跡導覽機器人」",
    src: "./images/06-y107-mbot-dorm.png",
    caption: "於後壁國小屋齡 77 年日式木造宿舍木地板上進行程式邏輯測試，結合「哆啦 A 夢時光機」故事腳本沿路線導覽綠建築聚落。"
  },
  {
    id: "g7",
    yearId: "y113",
    yearBadge: "112–113 年度",
    title: "重溪國小學童塗鴉轉譯之 3D Enscape 建築模型",
    src: "./images/07-y113-sketchup-3d-building.png",
    caption: "成大與正修科大科學志工運用 SketchUp 與 Enscape 即時渲染，將重溪國小學童充滿童趣的平面塗鴉忠實建構為藍天白雲下的立體 3D 數位建築。"
  },
  {
    id: "g8",
    yearId: "y114",
    yearBadge: "113–115 年度",
    title: "「我的房子・我的體驗」VR 平台與控制器介面",
    src: "./images/08-y114-vr-platform.jpg",
    caption: "將學生創作之 3D 建築與 GenAI 空間導入 VR 沉浸平台，學童可透過雙手控制器以足尺度走入室內、檢視門窗比例並互訪同學作品。"
  }
];

function getArchiveFileUrl(fileName) {
  return `${GITHUB_REPO_URL}/blob/main/output/${encodeURIComponent("歷年專檔")}/${encodeURIComponent(fileName)}`;
}

const PROJECT_META = {
  title: "成大 × 臺南偏鄉科普十六年策展",
  subtitle: "從綠建築教具、智慧物聯網走向 GenAI-VR 跨齡共創（99–115 年度）",
  stats: [
    {
      label: "連續深耕跨度",
      value: "2010–2026",
      unit: "16 年",
      detail: "99 至 115 年度・9 案 12 份去個資典藏"
    },
    {
      label: "跨齡跨校聯盟",
      value: "3 代小校+",
      unit: "9 校串聯",
      detail: "新東 → 後壁 → 重溪 × 高中・高教・技職"
    },
    {
      label: "教具專利與獎項",
      value: "專利+KDP",
      unit: "國家級肯定",
      detail: "太陽能雙能源車專利・KDP 國際認證獎・台灣科學節"
    },
    {
      label: "最新旗艦核定",
      value: "84",
      unit: "萬元",
      detail: "114–115 年度 GenAI-VR 跨齡共創（超額核定）"
    }
  ]
};

const PROJECTS_DATA = [
  {
    id: "y99",
    year: "99 年度（2010）",
    phase: "p1",
    phaseLabel: "第一期：綠建築與數位繪本",
    code: "NSC 99-3113-S-006-002",
    name: "綠建築與節能車輛之節能減碳課程內涵與推廣行動",
    enName: "Energy-saving and Carbon-reduction Curriculum on Green Building and Energy Efficient Vehicles",
    period: "99/06/01 ～ 100/03/31",
    budget: "節能減碳教育國家型計畫",
    schools: ["臺南後壁新東國小", "屏東高樹田子國小"],
    team: "賴啟銘（成大）、劉湘瑤（臺師大）、陳榮洪（南台科大）；參與含吳建邦、詹麗足等",
    tech: ["四材質巧拼模型屋", "電子顯示溫度樣品板", "綠建築概念屋", "雙能源切換太陽能模型車（申請專利）"],
    mode: "大學專業團隊 × 國小教師協同行動研究 ＋ 兩校移地交換教案教學（方案二）",
    archiveFile: "99年度－綠建築與節能車輛之節能減碳課程內涵與推廣行動.md",
    summary: "十六年合作源頭！從佔全國耗能 36% 的建築與交通民生部門切入，採「兩校移地交換教案」嚴謹驗證可推廣性，並自主研發四套實體科學教具，榮獲全國創意教學 KDP 國際認證獎與國內專利申請。",
    activities: [
      "新東國小與田子國小六年級導師共同研發《暖化綠藥丸—綠能屋》與《節能車輛》教案並移地交換授課",
      "操作透明壓克力、珍珠板、鋁板、木片四材質模型屋通風隔熱實驗，並改良電子顯示溫度量測樣品板",
      "DIY 組裝「太陽能／鈕扣電池雙能源切換模型車」及體驗南台科大實體節能車搭乘"
    ],
    outcomes: [
      "申請國內專利 1 件（太陽能模型車教具）、投稿 SCI 國際期刊並發表於 2011 低碳新願景國際論壇",
      "榮獲 2011 全國創意教學 KDP 國際認證獎",
      "產出學習成就測驗 2 套、教學模組與教具 2 套，舉辦 4 場教學實驗（親師生約 200 人次參與）"
    ]
  },
  {
    id: "y103",
    year: "103 年度（2014）",
    phase: "p1",
    phaseLabel: "第一期：綠建築與數位繪本",
    code: "MOST 103-2515-S-006-004",
    name: "科普活動：綠建築科普繪本之閱讀與探究式數位學習",
    enName: "Popular Science: Picture Book Reading and Inquiry-based E-learning on Green Building",
    period: "103/06/01 ～ 104/01/31",
    budget: "科技部大眾科學教育計畫",
    schools: ["臺南東區勝利國小", "新營區新泰國小", "後壁區新東國小"],
    team: "賴啟銘、劉湘瑤、李龍雨（正修應外）；博士生含黃子凌；參與含吳建邦、佘豐賜、陳雅麗等",
    tech: ["《忍者村的遷移》紙本＋翻頁電子書＋影音檔", "五向度綠建築學習問卷", "國科會科技大觀園網站整合"],
    mode: "都市型與鄉村型多校異質性數位教學實驗（低中高年級分齡評估）＋ 親子閱讀推廣",
    archiveFile: "103年度－綠建築科普繪本之閱讀與探究式數位學習.md",
    summary: "突破實體教具流通限制，將原創繪本《忍者村的遷移》轉化為紙本、翻頁電子書與配音影音三種媒體，上傳國科會「科技大觀園」全國共享；執行期間更由種子教師催生出為期一個月的「綠建築創造式學習模組」雛形。",
    activities: [
      "於勝利、新泰（都市型）與新東（鄉村型）三校低、中、高年級進行數位繪本導讀與課室觀察",
      "施測五向度《國小階段綠建築學習問卷》（中年級理解度達 7 成、高年級高達 9 成）",
      "勝利國小陳雅麗老師串聯《橘色奇蹟》《小房子》《忍者村的遷移》發展一個月親子模型屋創造式課程"
    ],
    outcomes: [
      "完成數位影音繪本 1 套、專屬網頁 1 個（整合至國科會科技大觀園）、五向度問卷 1 份",
      "辦理 6 場次異質學校實驗教學與親子推廣，參與達 300 人次（前期累積達 3 校 16 班 400 生）",
      "直接啟發並奠定 104 年度 Pop Up 綠建築創造式學習計畫架構"
    ]
  },
  {
    id: "y104",
    year: "104 年度（2015）",
    phase: "p1",
    phaseLabel: "第一期：綠建築與數位繪本",
    code: "MOST 104-2515-S-006-005",
    name: "科普活動：Pop Up 我的綠建築！「綠建築創造式學習」之設計與實踐",
    enName: "Pop Up My Green Building! Design and Practice of Creative Learning",
    period: "104/06/01 ～ 105/06/30",
    budget: "科技部大眾科學教育計畫",
    schools: ["臺南東區勝利國小", "後壁區後壁國小"],
    team: "賴啟銘、劉湘瑤（參與含後壁國小吳建邦校長、勝利國小佘豐賜及協同教師群）",
    tech: ["綠建築系列繪本", "2D 特綠屋設計圖", "3D 實體模型屋", "321 巷與綠色魔法學校參訪", "設計檢核表"],
    mode: "四階段創造式學習（探索 → 組織與想像 → 實現 → 反思）＋ 親子與小組協作",
    archiveFile: "104年度－Pop_Up我的綠建築創造式學習之設計與實踐.md",
    summary: "正式確立「2D 繪本與設計圖 → 3D 實體模型屋」創造式學習模組！後壁國小結合臺南 321 巷日式官邸與成大綠色魔法學校戶外踏查，成為後續後壁國小 105–108 年永續校園改造計畫的課程起點。",
    activities: [
      "導讀《忍者村的遷移》《三隻小豬的新家》《陽光之歌》並進行居家環境觀察",
      "105/03/25 後壁國小 42 名師生參訪 321 巷日式宿舍（魚鱗牆、通風散熱）與成大綠色魔法學校",
      "小組與親子攜手製作 3D 綠建築模型屋，並運用「設計檢核表」克服怯場自信上台發表"
    ],
    outcomes: [
      "產出《綠建築創造式學習模組》技術報告 1 篇，辦理 6 場次實作活動，參與達 300 人次",
      "勝利國小三年級模型完成度逾 8 成；後壁國小學童成功將參訪所見「魚鱗牆」轉化入模型設計並獲新聞報導"
    ]
  },
  {
    id: "y106",
    year: "106 年度（2017）",
    phase: "p2",
    phaseLabel: "第二期：3D 創客與機器人",
    code: "MOST 106-2515-S-006-006",
    name: "科普活動：綠建築小創客 2.0—跨齡創造式合作設計與 3D 列印實踐",
    enName: "Green Building Little Makers 2.0: Cross-Age Collaborative Design & 3D Printing",
    period: "106/06/01 ～ 107/06/30",
    budget: "科技部大眾科學教育計畫",
    schools: ["臺南東區勝利國小", "後壁區後壁國小（兩校 6 班）"],
    team: "賴啟銘、劉湘瑤（含成大建築所／臺師大科教所 3 名博士生指導；吳建邦校長等協同）",
    tech: ["自編綠建築設計繪本 2 本", "3D 列印技術", "實體模型自製", "設計思考學習單", "CIPP 評鑑"],
    mode: "首度轉型「跨齡創客營隊」：大學建築科系與研究生擔任小組指導員與組長，大手攜小手共創",
    archiveFile: "106年度－綠建築小創客2.0跨齡創造式合作設計與3D列印實踐.md",
    summary: "合作模式重大轉折！首度由大學建築科系與博碩士研究生擔任小組長，與小學生組成跨齡創客群體，導入 3D 列印技術自製綠建築模型，並建立 CIPP 課程評鑑回饋機制。",
    activities: [
      "繪本閱讀導入與校園綠建築實例踏查",
      "大學建築系與研究生跨齡同儕指導小學生進行設計思考與模型構思",
      "學習 3D 列印技術自製模型屋組件，舉辦成果展覽並執行 CIPP 評鑑"
    ],
    outcomes: [
      "產出設計思考學習單 1 份、跨齡合作設計模組 1 套、自編綠建築繪本 2 本",
      "辦理 6 場次創客活動，參與（閱聽）人數達 396 人次（含兩校 6 班學生與家長）"
    ]
  },
  {
    id: "y107",
    year: "107 年度（2018）",
    phase: "p2",
    phaseLabel: "第二期：3D 創客與機器人",
    code: "MOST 107-2515-S-006-005",
    name: "科普活動：機器人在我家—智慧綠建築小創客之學習設計與實踐（主題一）",
    enName: "Robots in My Home: Learning Design and Practice of Smart Green Building Makers",
    period: "107/07/01 ～ 108/06/30",
    budget: "科技部大眾科學教育計畫",
    schools: ["臺南東區勝利國小", "後壁區後壁國小"],
    team: "賴啟銘、劉湘瑤（博士生助理含黃子凌、游家旺；吳建邦校長等協同）",
    tech: ["mBot 機器人", "程式邏輯循跡腳本", "樂高積木綠建築", "日式木造宿舍實境舞台"],
    mode: "跨齡創客營隊 ＋「mBot 機器人」學生分組自學社群 ＋ 故事腳本實境導覽發表",
    archiveFile: "107年度－機器人在我家智慧綠建築小創客之學習設計與實踐.md",
    summary: "由「綠建築」正式升級為「智慧綠建築」！結合 mBot 程式機器人與樂高積木，並以校內日式木造宿舍大櫥櫃作為「哆啦 A 夢時光機」舞台，讓學童操控機器人沿路線講述綠建築故事。",
    activities: [
      "成立「mBot 機器人」學生分組自學社群，學習感測循跡與動作程式邏輯",
      "學童利用課餘與課堂以樂高積木合作搭建不同機能之綠建築模型聚落",
      "於日式宿舍場地設計「哆啦 A 夢時光機」情境劇，操控機器人導覽發表並接受電視台專訪"
    ],
    outcomes: [
      "完成《國小階段智慧綠建築課程模組》技術報告 1 篇，培育博士生研究人力 2 人次",
      "獲南天電視台實地採訪報導，並促成學校後續開設晨光與社團程式機器人課程"
    ]
  },
  {
    id: "y111",
    year: "111 年度（2022）",
    phase: "p3",
    phaseLabel: "第三期：物聯網與跨校雙軸",
    code: "MOST 111-2515-S-006-006",
    name: "科普活動：智慧生活家—跨齡合作學習活動之設計與實踐（主題四）",
    enName: "Cross-age Peer Mentoring for K-12 Students in Learning Smart Living Space",
    period: "111/08/01 ～ 112/07/31",
    budget: "國科會大眾科學教育計畫",
    schools: ["國立後壁高中", "後壁國中（科研社）", "後壁國小"],
    team: "賴啟銘、劉湘瑤（參與含吳建邦校長及後壁學區師長、外籍博士生 Sein Lae Yi Win）",
    tech: ["Webduino／Arduino 物聯網", "聲音感測（聲控）", "RFID 感測器", "伺服馬達門窗致動器"],
    mode: "後壁學區小中高一條龍：大學增能練功坊（3 場）→ 國高中科研社設計國小運動會全校科普闖關",
    archiveFile: "111年度－智慧生活家跨齡合作學習活動之設計與實踐.md",
    summary: "拓展至人本「智慧生活空間（Smart Living Space）」！國高中科研社以 Webduino＋RFID／聲控＋伺服馬達實作居家物聯網模型，並於後壁國小運動會擔任關主帶領 200 名親師生闖關；更首創「跨齡科技五層級解構—重新封裝矩陣」。",
    activities: [
      "112/03/17 於後壁高中辦理增能練功坊（全案共 3 場），國高中科研社實作聲控／RFID 自動門窗物聯網模型",
      "112/03/25 於後壁國小暨社區運動會舉辦「智慧生活空間知識王」全校科普闖關（國高中生擔任關主引導發想）",
      "建構「感測器—中央運算—致動器」五層級技術解構與各學制重新封裝方法論"
    ],
    outcomes: [
      "產出《跨齡學習內涵與學習模式》技術報告 1 篇、《智慧生活科技活動模組》1 套",
      "辦理 3 場增能練功坊與 1 場全校運動會闖關（親師生約 200 人參與）",
      "主持人參與「2022 第三屆台灣科學節」獲頒感謝狀"
    ]
  },
  {
    id: "y112",
    year: "112 年度（2023）",
    phase: "p3",
    phaseLabel: "第三期：物聯網與跨校雙軸",
    code: "申請條碼 112WFA0911766",
    name: "科普活動：智慧生活家—跨齡合作學習與 VR 空間初探（主題四）",
    enName: "Cross-age Peer Mentoring for K-12 and College Students in Learning Smart Living Space",
    period: "112/07/01 ～ 113/06/30",
    budget: "國科會大眾科學教育計畫",
    schools: ["後壁國小", "後壁國中", "後壁高中", "柳營重溪國小（VR 實踐）"],
    team: "賴啟銘（成大）、劉湘瑤（臺師大）、黃子凌（正修科大建築系）、吳建邦校長",
    tech: ["智慧生活空間", "Design Thinking「我的房子」塗鴉", "SketchUp 3D 建模", "Enscape VR 互動渲染"],
    mode: "國小課程學習軸 × 國高中社團學習軸雙軸交會 ＋ 成大／正修科大志工 VR 空間轉譯初探",
    archiveFile: "112年度－智慧生活家跨齡合作學習與VR空間初探.md",
    summary: "黃子凌博士正式以正修科大建築系共同主持人身分加入（高教＋技職雙引擎），並於重溪國小啟動「2D 蠟筆塗鴉 → SketchUp 3D 建模 → Enscape VR 頭盔漫遊」實踐，確立「看見自己的創作成為真實」核心模式。",
    activities: [
      "串聯國小課程學習軸與國高中科研社社團學習軸，共享高教與技職教學資源",
      "重溪國小學童完成「我的房子」平面塗鴉，由大學科學志工建置為 SketchUp 3D 模型與 Enscape VR 環境",
      "學童戴上 VR 頭盔足尺度走入自身作品並互訪同學房屋"
    ],
    outcomes: [
      "留存 13 件國小生手繪建築塗鴉與對應 SketchUp 3D 模型實作成果（已完成去識別化典藏）",
      "完成從實體物聯網邁向沉浸式 VR 空間創作之關鍵技術銜接"
    ]
  },
  {
    id: "y113",
    year: "113 年度（2024）",
    phase: "p4",
    phaseLabel: "第四期：VR 感知與 GenAI 共創",
    code: "NSTC 113-2515-S-006-011",
    name: "科普活動：小小 VR 創作家—跨齡合作學習之活動設計與實踐（主題四）",
    enName: "Cross-age Peer Mentoring for K-12 Students in Learning and Experiencing VR Technology",
    period: "113/08/01 ～ 114/07/31",
    budget: "核定 700,000 元",
    schools: ["臺南柳營重溪國小", "國立後壁高中", "成功大學", "正修科大", "高師大"],
    team: "賴啟銘、劉湘瑤、王仁俊（高師大工教系特聘教授）、黃子凌；重溪國小吳建邦校長與教師群",
    tech: ["SketchUp 3D 建模", "Enscape 互動渲染", "VR 頭盔足尺度漫遊", "VR 室內虛擬家具擺設"],
    mode: "重溪國小（5G 新科技示範校）創作 × 大學志工 3D 轉譯 ×「我的房子・我的體驗」× 大手攜小手",
    archiveFile: "113年度－小小VR創作家跨齡合作學習之活動設計與實踐.md",
    summary: "獲國科會核定 70 萬元，並邀集高師大工教系王仁俊特聘教授加入共同主持！於 5G 新科技示範學校重溪國小深化足尺度 VR 體驗（新增室內虛擬家具擺設互動），田野觀察證實偏鄉學童在 VR 控制器操作上已無城鄉差距。",
    activities: [
      "重溪國小繪本研討與「我的房子」Design Thinking 彩色塗鴉創作",
      "成大與正修科大科學志工於增能練功坊完成 SketchUp 建模、Enscape VR 轉檔與教學預演",
      "「我的房子・我的體驗」：足尺度檢視屋高與門窗比例、體驗將虛擬家具擺入室內空間、逛同學作品",
      "大手攜小手帶領國小生完整演練建模與 VR 創作流程（from tutoring to learning）"
    ],
    outcomes: [
      "核定補助 700,000 元（業務費 635,600 元、管理費 64,400 元），完成 11 頁正式結案成果報告",
      "實證偏鄉國小學童迅速掌握 VR 控制器操作，消弭科技體驗城鄉落差，並培育 115 年種子成員"
    ]
  },
  {
    id: "y114",
    year: "114–115 年度（2025–2026）",
    phase: "p4",
    phaseLabel: "第四期：VR 感知與 GenAI 共創",
    code: "NSTC 114-2515-S-006-008",
    name: "科普活動：小小創作家：GenAI-VR 跨齡共創模式之設計與實踐（主題二）",
    enName: "Cross-age Peer Mentoring for K-12 Students in Exploring GenAI-VR Technology",
    period: "114/08/01 ～ 115/07/31",
    budget: "核定 840,000 元（超額核定）",
    schools: ["臺南柳營重溪國小", "國立後壁高中", "國立成功大學", "正修科技大學"],
    team: "賴啟銘、劉湘瑤、黃子凌；重溪國小吳建邦校長、教師群與 3 名大專生助理",
    tech: ["國小端：Canva AI 圖像生成＋手繪比較", "高中大學端：Stable Diffusion・DALL-E", "SketchUp＋Enscape", "沉浸式 VR 頭盔"],
    mode: "「創作 — 數位轉譯 — 沉浸體驗 — 反思評估」四階段學習循環 × 雙向共創（Learning by Teaching）",
    archiveFile: "114至115年度－小小創作家GenAI-VR跨齡共創模式之設計與實踐.md",
    summary: "最新旗艦計畫（超額核定 84 萬元）！建構適齡分級 GenAI-VR 工具鏈：國小生以手繪塗鴉搭配 Canva AI 生成房屋並相互比較，高中與大學生運用 Stable Diffusion、DALL-E、SketchUp 與 Enscape 轉譯為 VR 空間，同時培養 AI 批判素養與三維空間認知。",
    activities: [
      "國小端創意與 AI 素養：手繪「我的房子」後以 Canva AI 生成圖像，並置比較人類畫作與機器生成差異",
      "高中／大學端科技轉譯：運用 Stable Diffusion、DALL-E、SketchUp 與 Enscape 建置立體 VR 虛擬環境",
      "沉浸式空間認知驗證：戴上 VR 頭盔走入作品檢視屋高、門窗尺度與室內外景觀，讓 VR 成為認知驗證工具",
      "大手攜小手雙向共創：國小生擔任「創作者與決策者」、大學生擔任「科技轉譯者與引導者」"
    ],
    outcomes: [
      "獲國科會超額核定 840,000 元（申請 836,050 元），完成 11 頁成果報告並培育 116 年種子成員",
      "確立跨齡共創、科技轉譯、空間素養與 learning-by-teaching 四重教育價值典範"
    ]
  }
];

const EVOLUTION_AXES = {
  theme: {
    title: "十六年科普主題演進：從節能減碳走向人本 AI 空間素養",
    subtitle: "始終以兒童最具直覺感受的「生活建築空間」為核心載體，隨時代科技持續進化",
    stages: [
      {
        period: "第一、二期（99–107）",
        heading: "節能綠建築 → 智慧綠建築",
        desc: "由建築與車輛節能減碳出發（99–104），結合繪本、3D 列印（106）與 mBot 機器人（107），在孩子心中種下永續環境與創客種子。"
      },
      {
        period: "第三期（111–112）",
        heading: "以人為本的「智慧生活空間」",
        desc: "融合 Webduino 物聯網、RFID／聲控感測與馬達致動，貫穿環境、健康、舒適與安全議題，建立三生一體的 Smart Living Space 素養。"
      },
      {
        period: "第四期（113–115）",
        heading: "VR 空間感知驗證 × GenAI 批判共創",
        desc: "以足尺度 VR 回應手機 2D 螢幕造成的兒童空間感知弱化，並以 Canva AI 對照手繪創作，兼顧創造力、空間感與 AI 判斷力。"
      }
    ]
  },
  tech: {
    title: "教學媒介與分級工具鏈演進",
    subtitle: "從申請專利的實體教具到分齡適性的生成式 AI 與虛擬實境工具鏈",
    stages: [
      {
        period: "99–104 年度",
        heading: "專利實體教具・科技大觀園電子書・手工模型",
        desc: "研發四材質隔熱模型屋、電子測溫板、雙能源太陽能車專利教具，以及《忍者村的遷移》紙本／翻頁電子書／影音三媒體。"
      },
      {
        period: "106–111 年度",
        heading: "3D 列印・mBot 機器人・Webduino 物聯網",
        desc: "依序引入 3D 列印自造、mBot 循跡導覽與樂高模型、Webduino＋聲控／RFID＋伺服馬達智慧門窗控制系統。"
      },
      {
        period: "112–115 年度",
        heading: "Canva AI × SD/DALL-E × SketchUp/Enscape VR",
        desc: "國小生用蠟筆與 Canva AI 發想比較；高中與大學生用 Stable Diffusion、DALL-E、SketchUp 與 Enscape 建置足尺度 VR 世界。"
      }
    ]
  },
  collab: {
    title: "跨齡合作與臺南偏鄉三校接棒生態",
    subtitle: "由單向推廣進化為「國小創作者 × 高中科研社 × 高教技職轉譯者」雙向共學社群",
    stages: [
      {
        period: "99–104 年度",
        heading: "新東國小 → 後壁國小 × 都會校異質對照",
        desc: "從後壁新東國小與屏東田子國小移地交換教學起步，串聯東區勝利國小、新營新泰國小與後壁國小，深化親子共讀與戶外建築踏查。"
      },
      {
        period: "106–111 年度",
        heading: "大學研究生營隊 → 後壁小中高一條龍",
        desc: "成大與臺師大博碩士生入校帶領跨齡營隊；111 年更串聯後壁高中、後壁國中科研社擔任後壁國小運動會 200 人科普闖關關主。"
      },
      {
        period: "112–115 年度",
        heading: "重溪國小（5G 示範校）× 後壁高中 × 成大 × 正修",
        desc: "結合高教（成大、臺師大、高師大）與技職（正修科大）能量，於重溪國小實踐雙向 learning-by-teaching 共創生態。"
      }
    ]
  }
};

// 111 年度核心方法論：跨齡科技五層級解構—重新封裝矩陣
const DECONSTRUCTION_MATRIX = [
  {
    level: "1. 可能的應用情境有哪些？",
    college: "◎ 熟悉並引導生活連結",
    highschool: "◎ 熟悉並套用生活情境",
    elemHigh: "◎ 熟悉並發想新情境",
    elemLow: "◎ 熟悉並連結日常經驗"
  },
  {
    level: "2. 系統如何作動？",
    college: "◎ 熟悉系統邏輯與描述",
    highschool: "◎ 熟悉作動並融入闖關",
    elemHigh: "◎ 熟悉作動流程",
    elemLow: "△ 理解直觀輸入與反應"
  },
  {
    level: "3. 技術環節間的 Input-Output 參數",
    college: "◎ 熟悉參數設計與除錯",
    highschool: "△ 理解（電磁 RFID／馬達可深究）",
    elemHigh: "△ 理解基本輸入輸出關係",
    elemLow: "—"
  },
  {
    level: "4. 元件的技術（感測器／渲染器）",
    college: "◎ 熟悉軟硬體實作轉譯",
    highschool: "△ 理解核心元件角色",
    elemHigh: "—",
    elemLow: "—"
  },
  {
    level: "5. 技術背後的科學／工程原理",
    college: "◎／△ 掌握學理基礎",
    highschool: "—",
    elemHigh: "—",
    elemLow: "—"
  }
];

const GENAI_VR_STEPS = [
  {
    step: "STAGE 01｜兒童創意構想",
    title: "手繪塗鴉 × Canva AI 生成比較",
    role: "重溪國小學生（創作者與決策者）",
    tools: "科普繪本・蠟筆／彩色筆・Canva AI",
    detail: "國小生以「我的房子」為題先進行 Design Thinking 手繪塗鴉，再輸入構想透過 Canva AI 生成房屋圖像，並將 AI 成品與自身畫作並置比較，同步啟發創造力與 AI 批判判斷素養。"
  },
  {
    step: "STAGE 02｜跨齡數位轉譯",
    title: "進階 AI 影像與 3D VR 建模渲染",
    role: "後壁高中・成功大學・正修科大志工（科技轉譯者）",
    tools: "Stable Diffusion・DALL-E・SketchUp・Enscape",
    detail: "高中與大學生於增能練功坊自主學習進階生成式影像工具、SketchUp 3D 建模與 Enscape 互動式渲染，將國小生的平面創意忠實轉譯為可漫遊之立體 VR 虛擬環境。"
  },
  {
    step: "STAGE 03｜沉浸空間體驗",
    title: "「我的房子・我的體驗」足尺度驗證",
    role: "重溪國小學生 × 大學志工引導",
    tools: "VR 頭戴式顯示器與控制器（零操作障礙）",
    detail: "學童戴上 VR 頭盔以真實比例（Full-scale）走入自己的作品，親身檢視房屋高度、門窗尺度、窗台高低、家具擺設與戶外景觀，並互訪同學作品，讓 VR 成為空間認知與設計驗證工具。"
  },
  {
    step: "STAGE 04｜反思與雙向共學",
    title: "大手攜小手演練（Learning by Teaching）",
    role: "國小・高中・大學三級團隊 ＋ 臺師大評量團隊",
    tools: "跨齡同儕教導・行動研究・CIPP 評鑑",
    detail: "大學生帶領國小生共同演練完整創作歷程，在「將專業工具轉譯為兒童可理解語言」的過程中深化自身學習（from tutoring to learning），並培育下年度（116 年）種子成員。"
  }
];

const TEACHER_INSIGHTS = {
  curriculum: [
    {
      tag: "分齡實證（103 報告）",
      title: "中年級理解度達 7 成、高年級高達 9 成",
      body: "低年級適合色彩人物導讀與校園實體觀察；三至六年級能自主連結日常經驗並進行小組探究、模型自造與程式／VR 操作。"
    },
    {
      tag: "跨科無縫融入",
      title: "自然、語文、社會、藝文與彈性課程皆宜",
      body: "無須排擠正課時間，可自然結合自然科（能源、熱對流、水循環）、國語（繪本閱讀）、社會（家鄉建築）、視覺藝術（立體模型）與晨光社團。"
    }
  ],
  pedagogy: [
    {
      tag: "黃金四步流程",
      title: "「繪本導入 → 實地踏查 → 立體實作 → 檢核表發表」",
      body: "從 321 巷日式宿舍魚鱗牆到成大綠色魔法學校，實體參訪能直接豐富學童設計語彙；發表前填寫「設計檢核表」更讓三年級學童也能自信上台不怯場。"
    },
    {
      tag: "偏鄉數位平權（113–114 報告）",
      title: "在 VR 與 GenAI 操作上，城鄉差距不再明顯",
      body: "重溪國小實證顯示國小生能迅速掌握 VR 控制器與 Canva AI 創作；只要透過適當的跨齡引導與資源共享，偏鄉小校同樣能站上新興科技教育最前線。"
    }
  ],
  support: [
    {
      tag: "跨校資源共享",
      title: "高教＋技職＋高中科研社，補足國小技術門檻",
      body: "透過成大、臺師大、高師大、正修科大與後壁高中科研社的「課堂學習—社團參與」聯盟，完美解決國小教師面對 3D 列印、IoT 與 VR 建模的技術支援需求。"
    },
    {
      tag: "數位公開典藏",
      title: "回應第一線教師對「主題網站與連貫教材庫」的期盼",
      body: "本策展網站與 GitHub 公開典藏庫完整收錄 99–115 年度 9 案課程脈絡與方法論，提供跨校教師與研究社群隨時查閱引用。"
    }
  ]
};
