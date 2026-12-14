# 英文文法練習本：給 agent 的說明

靜態網頁 `index.html` + `data/units.js`（核心內容：單元目錄、32 個單元的講解與原有題目）+ `data/extra-questions.js`（補充題目）。格式規範見 README.md。只能修改 `grammar/` 內的檔案，其他資料夾只讀。

## 最常見的工作：補充題目

使用者想針對某些單元多練習時（通常是錯題本裡常出現的單元），替那些單元加題：

1. 題目寫在 `data/extra-questions.js` 的 `window.GRAMMAR_EXTRA`：`"單元id": [題目...]`。已有的單元就接在陣列後面。不要改 units.js。
2. id 接續該單元目前最後一題的編號（units.js 原有題目加上 extra 已有的題目），例如 `present-perfect` 原有 01–16，補充題從 `present-perfect-17` 開始。不要重用既有 id，作答紀錄用 id 存在使用者的 localStorage。
3. 出題標準：每題只有一個說得通的答案；時態題要有明確時間線索；解析用臺灣中文，說明為什麼對、其他選項為什麼錯；找錯題剛好 4 個 `[...]`，只有一段有錯；正確答案位置要平均分散；不要和該單元既有題目重複。
4. 執行 `python tools/check_data.py`，要顯示 OK。
5. 把 `index.html` 裡 `data/extra-questions.js?v=N` 的 N 加 1。

## 修正題目或講解

直接改 `data/units.js`（或 extra-questions.js）裡那一題，id 不變。該題舊的作答紀錄會保留。改完執行 `python tools/check_data.py`，並把對應檔案的 `?v=N` 加 1。

## 新增單元（很少需要）

在 units.js 的 `units` 加一筆（`category` 用既有類別 id，`level` 1 基礎／2 高中／3 進階），再在 `content` 加同 id 的單元內容，`title` 兩邊必須相同。
