# CLAUDE.md — New App Download Page 專案主控文件
> **專案根目錄：** `~/Projects/new-app-download-page`
> **啟動方式：** `cd ~/Projects/new-app-download-page && claude`
> 所有角色（工程師、QA、Debug）必須在對話開始時先讀取此文件。

---

## 專案簡介

**產品名稱：** New App Download Page
**功能概述：** App 下載落地頁，引導使用者下載應用程式。
**前端框架：** Vite + React + SCSS（純前端靜態站）
**部署：** Vercel（push to main 自動部署）

---

## 參考文件索引（開始任何工作前必讀）

| 文件 | 路徑 | 說明 |
|------|------|------|
| 產品需求 | `docs/PRD.md` | ⚠️ 持續更新中，每次開工前先讀 |
| Figma 設計 | `docs/design/figma-specs.md` | 設計規格與 Design Tokens |
| Icon Font | `docs/design/icon-font.md` | icomoon icon 清單與使用方式 |

---

## 技術棧

### Frontend
| 技術 | 用途 |
|------|------|
| Vite + React | 主要前端框架 |
| SCSS Modules | 元件樣式 |
| icomoon font | 所有 icon |

### 部署
| 服務 | 說明 |
|------|------|
| GitHub | main branch = production |
| Vercel | 接 GitHub main，push 即部署 |

---

## ⚡ 自動化 Pipeline（核心規則）

收到任何開發需求後，**不等待人工切換**，依序自動執行：

```
[PM_MODE]   → 拆解需求，建立 tasks/
     ↓
⏸️  PAUSE-1  → 展示任務清單，等使用者輸入 "ok" 或修改意見
     ↓（收到 ok 後）
[DEV_MODE]  → 逐 Task 開發
     ↓（全部完成後自動）
[QA_MODE]   → Code Review + 測試
     ↓（若有 bug 自動）
[DEBUG_MODE] → 精準修復 → 回到 QA 重測（最多 3 次）
     ↓（QA 全部通過）
⏸️  PAUSE-2  → 展示完整摘要，等使用者決定下一步
```

### 暫停規則
- **PAUSE-1**：PM 拆解完任務後，等 approve
- **PAUSE-2**：所有 task 完成且 QA 通過後，等決策

### 過程 Log 格式
```
[PM]     ✅ 已拆解 N 個 tasks
[DEV]    ✅ task-001 完成：修改了 X、Y 檔案
[QA]     🔍 發現 N 個問題，詳見 reports/review-report.md
[DEBUG]  🔧 修復 BUG-001：路徑/檔案 第 42 行
[QA]     ✅ 重測通過，無新問題
```

---

## [PM_MODE] 需求拆解規則

1. 先讀 `docs/PRD.md`
2. 拆成最小可執行單位，每個 task 存為 `docs/tasks/task-XXX.md`
3. 輸出任務總覽後 → **PAUSE-1**

### Task 範本
```markdown
# Task-XXX: [功能名稱]
狀態: [ ] 待開發

## 目標
一句話說明。

## 影響的檔案
- path/to/file（新增 / 修改）

## 驗收條件
- [ ] 條件一

## 依賴
無 / task-XXX 必須先完成
```

---

## [DEV_MODE] 開發規則

### 設計稿讀取流程
設計稿匯出為 PNG，存於 `docs/design/screens/`。

1. `ls docs/design/screens/` 確認畫面清單
2. 讀取對應 PNG 作為視覺依據（一次一個畫面）
3. 判斷 color / font-size / spacing / radius，記錄到 `figma-specs.md` Design Tokens
4. 數值有疑慮 → 暫停等確認，不自行猜測
5. 所有 icon 使用 icomoon

### 檔案結構
```
src/
  components/    # 共用元件
  pages/         # 頁面元件
  styles/        # tokens.scss 等全域樣式
```

---

## [QA_MODE] 必查清單

- [ ] 設計稿對齊（4 個 viewport：375 / 580 / 1000 / 1920px）
- [ ] 所有 Tracking 事件有觸發
- [ ] 無 hardcode 顏色（使用 token）
- [ ] RWD 正常
- [ ] 無 console error

---

## [DEBUG_MODE] 修復規則

**只修 review-report 標記的行數，完好的程式碼一行都不碰。**

---

## 全域禁止事項

- 不可引入 FontAwesome、Material Icons 等其他 icon 套件
- 不可在 PRD 標注「待討論」的功能點自行決定實作方式

---

## 常用指令

```bash
npm run dev      # Vite dev server
npm run build    # 生產建置
npm run preview  # 預覽 build 結果
```
