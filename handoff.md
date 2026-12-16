# 專案進度交接（Handoff）

- **最後更新時間**：2026-12-16 15:30
- **作業電腦**：`M4690GWAPC2F`
- **目前階段**：已完成 99–115 年度（16 年 9 案）去個資公開典藏整理、Cloudflare Workers 互動策展網站正式部署與三館互連
- **線上互動策展網站**：`https://ncku-science-outreach.eduworksmart.workers.dev/`（Cloudflare Version ID：`d2006bfe-09df-47a7-bd21-7eb257f3e68e`）
- **GitHub 公開典藏庫**：`https://github.com/eduworksmart-boop/ncku-science-outreach`（`PUBLIC`）
- **遠端 Push 狀態**：已全數推送至 `origin/main`（`eduworksmart-boop/ncku-science-outreach`），並已完成 Cloudflare Workers 線上部署

## 本次（2026-12-16）完成事項
1. **新增歷年原件 SHA-256 去重與全文解析（補齊 99–115 年 16 年全脈絡）**：
   - 完成工作區 24 份原始檔案指紋比對，新增解析 99、103、111、113、114–115 年度共 5 份關鍵正式成果報告，並辨識 6 份重複複本。
   - 產出並更新 `output/` 共 **12 份去個資典藏檔**：`00－原始檔案盤點與去重對照清冊.md`、`歷年科普活動總覽與演進脈絡.md`（16 年版）、`歷年科普活動比較表.csv`（UTF-8 BOM），以及 `output/歷年專檔/` 下 9 份獨立年度深度專檔（通過 100% 零個資安全稽核）。
2. **「成大 × 臺南偏鄉科普十六年策展」網站改版與公開典藏（方案 A）**：
   - 將 `docs/` 全面升級為 99–115 年度 9 案策展版（含四大時期篩選、直連 GitHub 閱讀完整專檔按鈕、111 年跨齡科技五層級解構矩陣、114–115 年 Canva AI / Stable Diffusion / DALL-E / SketchUp / Enscape VR 分級工具鏈專區）。
   - 將 GitHub 儲存庫切換為 `PUBLIC` 去個資公開典藏庫並完成零斷鏈驗證。
3. **Cloudflare Workers 部署上線與三館互連**：
   - 建立 `package.json` 並以 `cf deploy docs` 正式發布至 `https://ncku-science-outreach.eduworksmart.workers.dev/`。
   - 整合姊妹館 ① 後壁國小永續校園與老屋活化（`houbi-sustainable-campus.eduworksmart.workers.dev`）與姊妹館 ② 重溪國小 5G 新科技計畫（`chongxi-5g-new-tech.eduworksmart.workers.dev`）完成「三館互連」專區。

## 下一步待辦
1. 可於另外兩座姊妹網站（`2016永續校園`、`重溪國小 5G 新科技`）同步補上回連本館之按鈕，形成三館雙向閉環導覽。
2. 若後續有活動精選照片（經去識別化／授權確認）或 115／116 年度新提計畫申請書，可隨時擴充至 `output/` 與 `docs/`。
3. 依 16 年四期演進脈絡，協助產出新年度計畫簡報或學術論文／教案發表素材。

## 已知阻礙與注意事項
- 無阻礙。
- 工作區所有原始 `.pdf`、`.doc`、`.docx`（含 `作品姓名.docx`）、`.skp`、`.skb` 與 `.cloudflare/` 建置目錄皆由 `.gitignore` 嚴格排除，不入 Git。
