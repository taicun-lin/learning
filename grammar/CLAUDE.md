# 英文文法練習本：給 agent 的說明

靜態網頁 `index.html` + `data/index.js`（單元目錄）+ `data/units/<id>.js`（各單元講解與題目）。格式規範見 README.md。只能修改 `grammar/` 內的檔案，其他資料夾只讀。

## 新增單元或加題目

1. 新單元：在 `data/index.js` 加一筆（`category` 用既有類別 id，`level` 1 基礎／2 高中／3 進階），再建立 `data/units/<id>.js`。`title` 兩邊必須相同。
2. 加題目：接在 `questions` 後面，id 延續編號（例如 `present-perfect-17`）。不要改或重用既有題目 id，作答紀錄用 id 存在使用者的 localStorage。
3. 出題標準：每題只有一個說得通的答案；時態題要有明確時間線索；解析用臺灣中文，說明為什麼對、其他選項為什麼錯；找錯題剛好 4 個 `[...]`，只有一段有錯；正確答案位置要平均分散。
4. 執行 `python tools/check_data.py`，要顯示 OK。
5. 把 `index.html` 裡的 `DATA_VER` 加 1。

## 修正題目

改答案或題意時直接改那一題，id 不變。該題舊的作答紀錄會保留，不影響使用。
