# 專案進度交接（Handoff）

- **最後更新時間**：2026-12-14 16:00
- **作業電腦**：`M4690GWAPC2F`
- **目前階段**：已完成專案初始化、歷年科普活動整理（`output/`）與互動式靜態網頁初版（`docs/`）
- **遠端 Push 狀態**：待確認提交並推送至 `origin/main`（`eduworksmart-boop/ncku-science-outreach`）

## 今日已完成事項
1. **專案初始化與版本控管**：
   - 建立 `AGENTS.md`、`ANTIGRAVITY.md`、`handoff.md`、`README.md`、`.gitignore`。
   - 初始化本地 Git（`main` 分支，初始 commit `2614fea`）並建立私有 GitHub 儲存庫。
   - 建立 Obsidian 專案駕駛艙（`H:\我的雲端硬碟\2ndbrain\成大科普活動\專案工作流程.md`）與開工日誌（`2026-12-14.md`）。
2. **歷年科普活動整理（103–115 年度）**：
   - 完整解析工作區內 8 份 PDF 與 2 份 `賴啟銘-NSC報告.doc`，嚴格去識別化（不含任何身分證字號、手機號碼與學生姓名）。
   - 產出 `output/歷年科普活動總覽與演進脈絡.md` 與 `output/歷年科普活動比較表.csv`（UTF-8 with BOM）。
   - 檢核確認：`114科普活動` 與 `115科普活動` 的核定清單均為 `NSTC 114-2515-S-006-008`（執行期 114/08/01 ～ 115/07/31，核定 84 萬元）；112 與 115 的 `賴啟銘-NSC報告.doc` 文字相同。
3. **互動式靜態網頁建置（「成大科普十年歷程館」）**：
   - 於 `docs/` 建立純 HTML／CSS／JS 靜態網站（`index.html`、`styles.css`、`data.js`、`app.js`），含互動時間軸、三大演進主軸、114–115 GenAI-VR 四步驟專區、教師實務回饋與即時搜尋比較表。
   - 已通過 `node --check` 語法驗證並更新 `README.md`。

## 下一步待辦
1. 在瀏覽器即時預覽 `docs/index.html` 並依需求微調視覺或補充活動照片／影片連結。
2. 決定靜態網頁部署平台（GitHub Pages `/docs`、Cloudflare Pages 或 Firebase Hosting）並執行上線發布。
3. 確認 115 年度是否有新提申請案需補充，並規劃 114–115 年度 GenAI-VR 期末成果報告或簡報架構。

## 已知阻礙與注意事項
- 無阻礙。
- 歷年原始 `.pdf`、`.doc`、`.docx`、`.skp`、`.skb` 等大檔與學生作品清單僅保留於本機工作區，由 `.gitignore` 排除，不入 Git。
