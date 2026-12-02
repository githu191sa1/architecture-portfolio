const projects = [
  {
    id: "proj-urban-waystation",
    title: "Urban Waystation",
    subtitle: "東協廣場 13 層建築活化",
    year: 2026,
    season: "Fall",
    type: "Urban Regeneration",
    category: "Architecture",
    coverImage: "./assets/images/projects/urban-waystation/cover.webp",
    description: "以「中繼站」為概念，活化台中中區東協廣場 13 層建築，串起地下街與地面兩套步行網絡。",
    tags: ["舊城活化", "都市再生", "步行網絡"],
    tools: [],
    details: {
      overview: {
        text: "台中中區東協廣場（原第一廣場）13 層建築活化改造。高速公路通車與商業外移讓舊城人流流失，封閉的廣場切斷了周邊巷弄。設計以『中繼站』為概念，用都市立體綠化、景觀化動線、主題式商場、中繼站節點、舊市場空間復刻五個策略，串起地下街與地面兩套步行網絡，讓中區重新成為人會停留的地方。",
        sections: [
          {
            heading: "設計論述：讓停擺的中區心臟重新跳動",
            text: "中區的步行網絡如一套停擺的循環系統，東協廣場正是它的心臟：兩站人流像靜脈回流，在 B1 心房匯集，由商場心室泵向各層，經立體花園換氣，再以市場記憶維持心跳。"
          },
          {
            heading: "五個設計策略",
            text: "1. 立體花園（肺）：中區綠地零碎、缺乏大面積公共空間，所以往上長出立體綠化，補足公共綠地。\n2. 景觀動線（血管）：騎樓不連續、量體切斷巷弄，人流不進來，所以以立體通廊重新接上各層與地下街。\n3. 主題商場（心室）：周邊缺少現代百貨、次文化客群集中，所以在 5–7F 設主題式商場，補足機能缺口。\n4. 中繼站節點（心房）：基地位於藍線 B18、B19 兩站之間，接應大車站計畫；以地下街串連兩站，讓基地 B1 成為中繼站節點。\n5. 舊市場復刻（心跳）：第一市場原址被稀釋，成為歷史軸線空白，所以在 B1–1F 找回第一市場，服務在地人與移工。"
          }
        ],
        wide: true, // 設計說明圖版含小字，一列一張
        images: [
          "./assets/images/projects/urban-waystation/overview/overview-1.webp",
          "./assets/images/projects/urban-waystation/overview/overview-2.webp"
        ]
      },
      plans: {
        images: [
          "./assets/images/projects/urban-waystation/plans/plan-1f.webp",
          "./assets/images/projects/urban-waystation/plans/plan-7f.webp",
          "./assets/images/projects/urban-waystation/plans/plan-12f.webp"
        ]
      },
      sections: { images: [] },
      elevations: { images: [] },
      renders: { images: [] }
    }
  },
  {
    id: "proj-weaver",
    title: "Weaver",
    subtitle: "舊城社會生活支點",
    year: 2026,
    season: "Fall",
    type: "Social Housing",
    category: "Architecture",
    coverImage: "./assets/images/projects/weaver/cover.webp",
    detailImage: "./assets/images/projects/weaver/renders/render-0.webp",
    tags: ["社會住宅", "都市縫合", "公共機能"],
    tools: ["Archicad", "ComfyUI"],
    details: {
      overview: {
        text: "DESIGN STRATEGY\n\n1. 重新定義社會住宅:打造舊城的「社會生活支點」\n呼應「生產之地,居住之所」的題目精神,設計拒絕讓社會住宅成為一棟封閉排外的居住機器,而是將其轉化為服務公眾,牽動城市鄰里互動的「空間裝置」與社會生活樞紐。\n\n2. 立體量體劃分:「巨型社福底座」與「居住空間」\n在量體構成上,將建築明確切分為兩大系統:上方是提供安居的「住宅空間」,下方則是整合了長照、托育等公共機能的「巨型社福底座」。這個龐大的底座在垂直向度上形成一種「圍繞」的保護感,守護著內部的居住者。\n\n3. 場所的重寫:「圍繞與穿插」消弭排外性\n為了回應彰化舊稱「半線」的歷史紋理與彎曲巷弄記憶,地面層(1樓)極度通透。刻意利用「虛空間(挑空)」作為面對20M大馬路的都市緩衝,並透過「穿插」的景觀動線,將都市人流平順地引導至後方的寧靜巷弄與警察宿舍區。這不僅消弭了巨大建築量體的排外性,更完美地將新舊都市邊界「交織(Weave)」在一起.",
        images: [
          "./assets/images/projects/weaver/overview/overview-1.webp",
          "./assets/images/projects/weaver/overview/overview-2.webp",
          "./assets/images/projects/weaver/overview/overview-3.webp"
        ]
      },
      plans: {
        images: [
          "./assets/images/projects/weaver/plans/plan-1f.webp",
          "./assets/images/projects/weaver/plans/plan-2f.webp",
          "./assets/images/projects/weaver/plans/plan-3f.webp",
          "./assets/images/projects/weaver/plans/plan-odd-floor.webp",
          "./assets/images/projects/weaver/plans/plan-even-floor.webp"
        ]
      },
      sections: {
        images: [
          "./assets/images/projects/weaver/sections/section-1.webp",
          "./assets/images/projects/weaver/sections/section-2.webp"
        ]
      },
      elevations: {
        images: [
          "./assets/images/projects/weaver/elevations/elevation-1.webp",
          "./assets/images/projects/weaver/elevations/elevation-2.webp",
          "./assets/images/projects/weaver/elevations/elevation-3.webp"
        ]
      },
      renders: {
        images: [
          "./assets/images/projects/weaver/renders/render-0.webp",
          "./assets/images/projects/weaver/renders/render-1.webp",
          "./assets/images/projects/weaver/renders/render-2.webp",
          "./assets/images/projects/weaver/renders/render-3.webp"
        ]
      }
    }
  },
  {
    id: "proj-green-grass",
    title: "Green, Green Grass of Knowledge",
    subtitle: "食農教育圖書館",
    year: 2025,
    season: "Fall",
    type: "Library / Education",
    category: "Architecture",
    coverImage: "./assets/images/projects/green-grass-of-knowledge/cover.webp",
    description: "順應光照分區種植,融合生產、休憩、學習與身心療癒的食農教育空間。",
    tags: ["食農教育", "永續農場", "身心療癒"],
    tools: ["Archicad"],
    details: {
      overview: {
        text: "這份順應光照發展的分區種植計畫,最美妙之處在於溫柔地看待每一塊土地。我們順應自然的條件,讓陽光充足或陰涼的角落都能適得其所,不再有空間被浪費,也不再有作物勉強生長。從全日照到耐陰植物的巧妙錯落,讓這座農場一年四季都有收成的喜悅與綻放的花景,為來到這裡的人帶來深刻的體驗與啟發。\n\n這樣的規劃,賦予了農場更具韌性的生命力,讓這裡不再只是流汗耕作的田地,而是一個融合了生產、休憩、學習與身心療癒的多元空間。我們深信,食農教育的本質是帶領孩子踏出課本,親眼見證生命的成長軌跡;而這份課堂外的感動,同樣能觸動渴望回歸自然的成年人。知識就像大地的養分,灌溉了植物,也滋養了我們的心靈。",
        images: [
          "./assets/images/projects/green-grass-of-knowledge/overview/overview-1.webp"
        ]
      },
      plans: { images: [] },
      sections: { images: [] },
      elevations: { images: [] },
      renders: { images: [] }
    }
  },
  {
    id: "proj-the-nexus",
    title: "The Nexus",
    subtitle: "共同租賃住宅",
    year: 2024,
    season: "Fall",
    type: "Student Housing",
    category: "Architecture",
    coverImage: "./assets/images/projects/the-nexus/cover.webp",
    description: "以低限卻充實的生活美學,設計平衡私領域與公領域的共同租賃住宅。",
    tags: ["共居", "學生宿舍", "社交鏈結"],
    tools: ["Archicad"],
    details: {
      overview: {
        text: "本次設計課題受電影《我的完美日常》啟發。片中主角平山先生的生活雖然簡約,但其單車通勤的城市日常,以及功能單純卻緊湊實用的二樓居所(如晨間盥洗與夜間閱讀空間的分區),皆體現了低限卻充實的生活美學。\n\n承此概念,本次題目旨在挑戰設計一套「共同租賃住宅」。設計核心在於運用創新的空間佈局,完美平衡住戶的私領域隱私與公領域互動,進而創造出一個能促進同儕學習與社交鏈結的共享生活空間。",
        images: [
          "./assets/images/projects/the-nexus/overview/overview-1.webp",
          "./assets/images/projects/the-nexus/overview/overview-2.webp",
          "./assets/images/projects/the-nexus/overview/overview-3.webp"
        ]
      },
      plans: { images: [] },
      sections: { images: [] },
      elevations: { images: [] },
      renders: { images: [] }
    }
  },
  {
    id: "proj-chained-tempest",
    title: "Chained Tempest",
    subtitle: "主題旅店",
    year: 2025,
    season: "Fall",
    type: "Hospitality",
    category: "Architecture",
    coverImage: "./assets/images/projects/chained-tempest/cover.webp",
    description: "以開放介面連結社區與人,將共享創意能量注入主題旅店,點亮城市文化角落。",
    tags: ["文創旅店", "都市紋理", "永續設計"],
    tools: ["Archicad"],
    details: {
      overview: {
        text: "這是一場關於都市紋理、文創與永續的空間實踐。我們嘗試打破邊界,用開放的介面拉近社區與人的距離,並將共享的創意能量注入主題旅店中,點亮城市的文化角落。在這裡,工作、學習、策展與休憩不再有界線,旅店本身就是在地文化與創意社群的載體;流暢的人行動線與永續設計,則為環境留下了溫柔而長遠的價值。\n\n穿梭其間,廊道、平台與量體正進行著一場空間的對話。為了讓旅宿體驗更純粹,我們理出了更清晰、高效的動線,卻也在轉角細節處留下驚喜,拉長了空間的層次。面對戶外動線與私密性的微妙張力,我們透過巧妙的介面過渡,在「坦然開放」與「安心隱密」之間找到了交集,創造出一個既理性實用、又充滿情感溫度的旅人居所。",
        images: [
          "./assets/images/projects/chained-tempest/overview/overview-1.webp",
          "./assets/images/projects/chained-tempest/overview/overview-2.webp",
          "./assets/images/projects/chained-tempest/overview/overview-3.webp"
        ]
      },
      plans: {
        images: [
          "./assets/images/projects/chained-tempest/plans/plan-1.webp",
          "./assets/images/projects/chained-tempest/plans/plan-2.webp",
          "./assets/images/projects/chained-tempest/plans/plan-3.webp",
          "./assets/images/projects/chained-tempest/plans/plan-4.webp",
          "./assets/images/projects/chained-tempest/plans/plan-5.webp",
          "./assets/images/projects/chained-tempest/plans/plan-6.webp",
          "./assets/images/projects/chained-tempest/plans/plan-7.webp"
        ]
      },
      sections: {
        images: [
          "./assets/images/projects/chained-tempest/sections/section-1.webp",
          "./assets/images/projects/chained-tempest/sections/section-2.webp"
        ]
      },
      elevations: {
        images: [
          "./assets/images/projects/chained-tempest/elevations/elevation-1.webp",
          "./assets/images/projects/chained-tempest/elevations/elevation-2.webp"
        ]
      },
      renders: { images: [] }
    }
  }
];

// ==================== AI Project ====================
// Same shape as `projects`. Each key in `details` becomes a tab (in this order);
// `title` names the tab, `sections` are small-heading paragraphs.
// Image entries starting with "圖待補" are shown as labelled placeholders until real images are added.
const aiProjects = [
  {
    id: "ai-little-helper",
    title: "Little Helper",
    year: 2026,
    type: "Archicad 插件",
    category: "AI Project",
    coverImage: "./assets/images/projects/ai-little-helper/cover.webp",
    coverNote: "圖待補：Little Helper 封面",
    details: {
      overview: {
        title: "設計說明",
        text: "Archicad 插件，源自實習的重複工作，目前提供事務所試用。",
        sections: [
          {
            heading: "已知限制",
            text: "・磁磚目前以外框計算，只適用矩形範圍；門檻、柱、落水頭等避讓還沒處理。\n・面積依區域「類別」自動歸類，類別沒設好時會全部算入容積；免計比例是預設值，要依法規與案件條件核對。\n・下一步：完成 Archicad 23 版交付試用；建蔽率改為自動抓地面層投影；磁磚加入非矩形與開口避讓。"
          }
        ]
      },
      area: {
        title: "面積計算",
        sections: [
          { heading: "遇到的問題", text: "每改一次平面，各層面積、建蔽率、容積率就要重新彙整；把區域面積手抄進 Excel，容易漏也容易抄錯。" },
          { heading: "我定的規則", text: "讀取所有區域的樓層、名稱、類別與面積，依類別歸類（容積、陽台、梯廳、機電等），計算免計與容積樓地板面積，輸出 Excel 並標出超標項目。" },
          { heading: "成果", text: "65 個區域、5 個樓層，按一次就產出面積計算表；總樓地板面積 2,169.80 m²。" },
          { heading: "怎麼驗證", text: "容積率 2,169.80 ÷ 800 ＝ 271.2%，與插件結果一致；各層面積與 Archicad 區域面積逐一核對。" }
        ],
        images: ["./assets/images/projects/ai-little-helper/area/area-1.webp"]
      },
      tile: {
        title: "磁磚計畫",
        sections: [
          { heading: "遇到的問題", text: "排磚要先手算起鋪點，牆邊常出現過窄的切磚；改一次尺寸就得重畫、重算片數。" },
          { heading: "我定的規則", text: "選取填充或區域，輸入磚寬、磚長、縫寬與最小切磚。比較四種起鋪方式（牆邊、對側、磚置中、縫置中），取邊磚最大者，直接畫線並列出數量。" },
          { heading: "成果", text: "2081 × 3200 mm 立面自動選「縫置中」，最小邊磚 436 mm（最差的起鋪方式只剩 134 mm）。整磚 8、切磚 16、過小 0，訂購 26 片（含損耗）。" },
          { heading: "怎麼驗證", text: "橫向 436＋600＋600＋436（含 3 道縫）＝2081 mm，縱向 6 片，共 24 片，其中整磚 8、切磚 16，與插件結果一致。" }
        ],
        images: [
          "./assets/images/projects/ai-little-helper/tile/tile-1.webp",
          "./assets/images/projects/ai-little-helper/tile/tile-2.webp"
        ]
      },
      facade: {
        title: "立面抽卡",
        sections: [
          { heading: "遇到的問題", text: "討論立面材質時，每個方案都要重新設定材質、重新算圖；想多比較幾種，時間就不夠。（源自實務單位的需求）" },
          { heading: "我定的規則", text: "在 Archicad 目前視窗按一下就輸出圖片，交給本機顯卡（ComfyUI＋ControlNet）依多組提示詞批次生成。每張都記錄提示詞與種子，選中的可以重現，圖面不上傳雲端。" },
          { heading: "成果", text: "1 個方案 × 6 張；每張約 48 秒，全部 5 分鐘完成。" },
          { heading: "怎麼驗證", text: "用線條保留率篩選：6 張中有 2 張高於 90%，開口位置沒有跑掉；挑中的那張用同一個種子重現成功。" }
        ],
        images: [
          "./assets/images/projects/ai-little-helper/facade/facade-1.webp",
          "./assets/images/projects/ai-little-helper/facade/facade-2.webp",
          "./assets/images/projects/ai-little-helper/facade/facade-3.webp",
          "./assets/images/projects/ai-little-helper/facade/facade-4.webp",
          "./assets/images/projects/ai-little-helper/facade/facade-5.webp"
        ]
      }
    }
  }
];

// ==================== 實習經歷 ====================
// Same shape as `projects`: one card per internship, opened from its own landing-page entrance.
// An image entry can be a path, or { src, caption } to put one line of explanation under a photo.
const internships = [
  {
    id: "intern-hoyi",
    title: "禾亦建築師事務所",
    year: "2026 暑假",
    type: "旅館新建案",
    category: "Practice",
    coverImage: "./assets/images/projects/internship/hoyi-cover.webp",
    details: {
      overview: {
        title: "實習內容",
        text: "旅館新建案\n\n以 Archicad 繪製平面、立面、細部大樣施工圖，透過 BIMcloud 多人協作；到工地核對鋼筋綁紮數量並拍照記錄。",
        images: [
          "./assets/images/projects/internship/hoyi/hoyi-01.webp",
          "./assets/images/projects/internship/hoyi/hoyi-02.webp",
          "./assets/images/projects/internship/hoyi/hoyi-03.webp",
          "./assets/images/projects/internship/hoyi/hoyi-04.webp",
          "./assets/images/projects/internship/hoyi/hoyi-05.webp",
          "./assets/images/projects/internship/hoyi/hoyi-06.webp",
          "./assets/images/projects/internship/hoyi/hoyi-07.webp",
          "./assets/images/projects/internship/hoyi/hoyi-08.webp",
          "./assets/images/projects/internship/hoyi/hoyi-09.webp"
        ]
      }
    }
  },
  {
    id: "intern-wu",
    title: "吳威德建築師事務所",
    year: "2025 暑假",
    type: "建築設計兼室內裝修",
    category: "Practice",
    coverImage: "./assets/images/projects/internship/wu-cover.webp",
    details: {
      overview: {
        title: "實習內容",
        text: "SketchUp 建模、工廠廠辦方案擬稿與提案、現場測量與記錄。",
        images: [
          "./assets/images/projects/internship/wu/wu-01.webp",
          "./assets/images/projects/internship/wu/wu-02.webp",
          "./assets/images/projects/internship/wu/wu-03.webp",
          "./assets/images/projects/internship/wu/wu-04.webp",
          "./assets/images/projects/internship/wu/wu-05.webp",
          "./assets/images/projects/internship/wu/wu-06.webp",
          "./assets/images/projects/internship/wu/wu-07.webp",
          "./assets/images/projects/internship/wu/wu-08.webp",
          "./assets/images/projects/internship/wu/wu-09.webp",
          "./assets/images/projects/internship/wu/wu-10.webp",
          "./assets/images/projects/internship/wu/wu-11.webp",
          "./assets/images/projects/internship/wu/wu-12.webp",
          "./assets/images/projects/internship/wu/wu-13.webp",
          "./assets/images/projects/internship/wu/wu-14.webp",
          "./assets/images/projects/internship/wu/wu-15.webp",
          "./assets/images/projects/internship/wu/wu-16.webp",
          "./assets/images/projects/internship/wu/wu-17.webp",
          "./assets/images/projects/internship/wu/wu-18.webp",
          "./assets/images/projects/internship/wu/wu-19.webp",
          "./assets/images/projects/internship/wu/wu-20.webp"
        ]
      }
    }
  }
];

// 匯出資料，供瀏覽器環境或模組使用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { projects, aiProjects, internships };
}
