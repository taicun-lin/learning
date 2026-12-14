# 高中英文 6000 單字：給 agent 的說明

靜態網頁 `index.html` + `data/words.js`（6,012 個單字）+ `data/extra-examples.js`（補充例句）。完整說明見 README.md。只能修改 `vocabulary/` 內的檔案，其他資料夾（toeic、articles 等）只讀。

## 最常見的工作：擴充例句

使用者給一份不熟單字清單（從網頁「複製不熟單字清單」來，格式 `單字<Tab>次數`），替這些單字加例句：

1. 在 `data/words.js` 找出每個單字的 `id`（顯示字 `w` 可能含 `/` 或 `(ment)`，id 不一定等於單字本身）。
2. 在 `data/extra-examples.js` 的 `window.VOCAB_EXTRA` 加入 `"id": [{"en": "...", "zh": "..."}]`；已有的就接在陣列後面，不要重複 words.js 已有的例句。
3. 例句：自然、現代、高中程度，涵蓋不同詞性與常見搭配；中文用臺灣慣用詞。避免真實在世人物與政治敏感內容。
4. 等號後必須是合法 JSON。完成後執行 `python tools/check_data.py`，要顯示 OK。
5. 把 `index.html` 裡 `data/extra-examples.js?v=N` 的 N 加 1（避免瀏覽器快取）。

## 修正單字資料

直接改 `data/words.js` 對應那一行（一行一個單字，合法 JSON）。不要改 `id`：使用者的不熟紀錄用 id 存在 localStorage，改了會對不上。改完執行 `python tools/check_data.py`，並把 `data/words.js?v=N` 加 1。

## 網頁行為重點

- localStorage 鍵：`vocab6000.marks`（目前不熟）、`vocab6000.miss`（累計次數）、`vocab6000.state`（篩選與目前單字）、`vocab6000.voice`（語音設定）、`vocab6000.lastVoice`。
- 發音：Web Speech API，逐一嘗試候選語音（逾時或錯誤就換下一個），全部失敗時單字改用 Wikimedia Commons 錄音（`File:En-us-<word>.ogg` 的 mp3 轉檔）。
