# 專案入口規範 — 成大科普活動

## 專案基本資訊
- **專案名稱**：成大科普活動
- **主要用途與目標**：115 年度科普活動規劃、計畫／報告撰寫與教材整理，並支援靜態網頁（活動網站／互動教材）部署。
- **本機工作目錄**：`d:\antigravity OS\成大科普活動`
- **預設分支**：`main`
- **遠端儲存庫**：GitHub 去個資公開典藏儲存庫（`https://github.com/eduworksmart-boop/ncku-science-outreach`，僅收錄通過 0 個資稽核之 `output/`、`docs/` 與專案管理檔）
- **部署目標**：Cloudflare Workers 靜態策展網站（`https://ncku-science-outreach.eduworksmart.workers.dev/`，使用 `cf deploy docs`）
- **Obsidian 專案駕駛艙**：`I:\我的雲端硬碟\2ndbrain\專案\_已歸檔\成大科普活動\專案工作流程.md`
- **當日專案日誌**：`I:\我的雲端硬碟\2ndbrain\專案\_已歸檔\成大科普活動\每日紀錄\YYYY-MM-DD.md`

## 目錄與檔案結構原則
- `112科普活動：.../`、`113科普活動：.../`、`114科普活動：.../` 與根目錄早期 PDF：歷年計畫與成果參考資料（原始大檔如 `.pdf`、`.doc`、`.skp` 等由 `.gitignore` 排除，不進入 Git 版本控制）。
- `115科普活動/`：115 年度計畫書、報告與本年度工作素材。
- `AGENTS.md`：固定工作規範（僅於規則變動時更新）。
- `ANTIGRAVITY.md`：精簡入口指標，指向本檔案。
- `handoff.md`：跨工作階段進度交接（開工唯讀、收工更新）。

## 工作規則
1. **語言規範**：所有文件、溝通、commit 訊息與註解一律使用繁體中文（台灣習慣用語）。
2. **開工／收工流程**：
   - 開工時讀取 `AGENTS.md`、`ANTIGRAVITY.md`、`handoff.md` 與 Obsidian 駕駛艙，確認 Git 狀態；不自動執行 `git pull`、`commit` 或 `push`。
   - 開工與執行重要步驟時，於 `I:\我的雲端硬碟\2ndbrain\專案\_已歸檔\成大科普活動\每日紀錄\YYYY-MM-DD.md` 追加記錄（保留既有內容、絕不覆蓋）。
   - 收工前檢查敏感資料、更新 `handoff.md` 與 Obsidian 駕駛艙及當日日誌，確認變更後再 commit 與 push。
3. **Obsidian 唯一路徑**：所有 Obsidian 筆記僅能存放在 `I:\我的雲端硬碟\2ndbrain\專案\_已歸檔\成大科普活動\`，嚴禁寫入 OneDrive 或本機「文件」資料夾。
4. **檔案與版本控管**：
   - 不覆蓋既有的歷年原始參考檔案（`.pdf`、`.doc`、`.skp` 等）。
   - 僅針對程式碼、Markdown 文件、靜態網頁原始碼與設定檔進行 Git 追蹤；`git add` 時明確指定相關檔案，不使用 `git add .`。

## 禁止事項
- 嚴禁將 API key、token、密碼、憑證或含學生／參與者真實姓名、聯絡方式、身分證字號等個資檔案提交至 Git 或 GitHub。
- 嚴禁將大型二進位檔（超過 10MB 之影片、原始 `.doc`、`.pdf`、3D 模型檔）納入 Git 版本控制。
- 未經使用者確認，不得自動變更遠端部署或執行破壞性 Git 操作（如 `reset --hard`、`push --force`）。
