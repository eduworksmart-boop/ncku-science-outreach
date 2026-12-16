# 專案進度交接（Handoff）

- **最後更新時間**：2026-12-16 16:14
- **作業電腦**：`M4690GWAPC2F`
- **目前階段**：已完成 99–115 年度（16 年 9 案）公開典藏、八大零肖像教具模型視覺圖鑑、四館數位典藏雙向互連閉環，以及 116 構想／簡報／校長領導佐證素材
- **線上互動策展網站（本館 ②）**：`https://ncku-science-outreach.eduworksmart.workers.dev/`（最新 Cloudflare Version ID：`7e70d798-6d47-4f46-9eaa-73d999d219bd`）
- **四館互連姊妹站**：
  - 館 ① 新東永續文資（2007–2013）：`https://xindong-sustainable-campus.eduworksmart.workers.dev/`
  - 館 ③ 後壁永續老屋（2015–2022）：`https://houbi-sustainable-campus.eduworksmart.workers.dev/`
  - 館 ④ 重溪 5G 新科技（112–115）：`https://chongxi-5g-new-tech.eduworksmart.workers.dev/`
- **GitHub 公開典藏庫**：`https://github.com/eduworksmart-boop/ncku-science-outreach`（`PUBLIC`）
- **遠端 Push 狀態**：已全數推送至 `origin/main`（`eduworksmart-boop/ncku-science-outreach`），並已完成 Cloudflare Workers 四館互連與視覺圖鑑線上部署

## 本日（2026-12-16）完成事項彙總
1. **歷年原件 SHA-256 去重與 99–115 年 16 年全脈絡典藏（`output/`）**：
   - 完成工作區 24 份原件指紋比對，新增解析 99、103、111、113、114–115 年度正式成果報告，產出 `00－原始檔案盤點與去重對照清冊.md`、16 年總覽、CSV 比較表與 `歷年專檔/` 9 份獨立年度深度專檔（100% 零個資稽核通過）。
2. **策展網站全面升級與八大零肖像教具模型視覺圖鑑（`docs/`）**：
   - 新增 `docs/images/` 8 張經人工逐張審核零人物肖像之代表影像（99 年五合一電子測溫板、綠建築概念屋、太陽能雙能源專利車、103 年《忍者村的遷移》繪本封面、104–107 年學童立體模型屋與日式宿舍 mBot 機器人、113–114 年重溪學童塗鴉轉譯 3D Enscape 建築與 VR 平台畫面），支援年度面板縮圖與 Lightbox 放大檢視。
   - 完成與新東、後壁、重溪三館一致之「**辦學與跨校共創四部曲：四館數位典藏互連**」雙向閉環並部署至 Cloudflare Workers。
3. **116 前瞻提案、15 頁簡報講稿與校長跨校領導佐證（`output/延伸應用與簡報素材/`）**：
   - `01－116年度國科會科普計畫延續構想書草稿.md`（多模態 AI 淨零建築診斷 × WebXR 雲端共遊 2.0）
   - `02－十六年科普成果簡報大綱與15頁逐頁講稿.md`
   - `03－校長辦學與跨校課程領導佐證摘要（四部曲整合論述）.md`

## 下一步待辦
1. 依國科會 116 年度徵件時程，將 `01－116年度國科會科普計畫延續構想書草稿.md` 擴寫為正式申請表件（CM01–CM03）並與成大賴啟銘教授、臺師大劉湘瑤教授、正修科大黃子凌教授團隊會商定稿。
2. 需要對外發表或參與獎項評選時，直接以 `02` 與 `03` 號延伸文件轉製為正式簡報（PPTX／互動簡報）或評選書面佐證。

## 已知阻礙與注意事項
- 無阻礙。
- 工作區所有原始 `.pdf`、`.doc`、`.docx`（含 `作品姓名.docx`）、`.skp`、`.skb` 與 `.cloudflare/` 建置目錄皆由 `.gitignore` 嚴格排除，不入 Git。
