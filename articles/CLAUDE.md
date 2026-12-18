# 英文文章閱讀：給 agent 的說明

這個網站只有 `index.html` 和 `data/` 底下的文章 JSON。只能修改 `articles/` 裡的檔案，其他資料夾只讀（`../vocabulary/data/words.js` 會被網頁讀取當作字庫）。格式見 README.md。

## 新增文章

1. 決定類別：
   - 新聞（政治、科技業動態、財經等，不細分）放 `data/news/`。
   - 技術介紹、教學、user guide 放 `data/technical/`。
   - 科技公司發生的事算新聞，某項技術是什麼、怎麼用算技術文章。
2. 檔名用 `YYYYMMDD-keyword.json`，keyword 是一個小寫英文重點單字。日期用新增當天。
3. 內容規範：
   - 依來源事實用自己的話改寫英文，不要複製原文。
   - 新聞至少要有兩個可靠來源互相印證，來源說法不一致的細節不寫。
   - 每句英文都要有一句臺灣用語的中文翻譯，一對一對齊。
   - 一句只講一件事，方便逐句朗讀。
   - glossary 放 15–30 個依本文語境解釋的詞彙，`term` 要是文中實際出現的寫法。
   - 難度大約是 B2。新聞約 400–550 字，技術文章約 650–1000 字。
4. 在 `articles/` 執行 `python tools/build_index.py` 產生 `data/index.json`，再執行 `python tools/check_articles.py`，結果要顯示 OK。
5. 在 README.md 的「目前的文章」表格加一行。

發布文章時一併提交更新後的索引。新增文章可沿用既有的網頁程式。
