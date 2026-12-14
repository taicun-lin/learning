# 英文文法練習本

靜態網頁，不需要後端。32 個文法單元，涵蓋國中基礎到學測、多益常考的難點。每個單元有中文講解、句型公式、對照表、可朗讀的例句、常見錯誤和考試技巧，另附 16 題練習（12 題選擇、4 題找錯），全站共 512 題。

## 開啟方式

- 直接雙擊 `index.html`（離線可用；資料檔用 `<script>` 載入，不需要選資料夾）。
- GitHub Pages：整個 `grammar/` 資料夾上傳，網址是 `…/grammar/`。

## 功能

| 頁面 | 說明 |
|---|---|
| 首頁 | 依類別列出單元，顯示程度（基礎／高中／進階）、已讀、答對題數與錯題數。可依程度、「★ 需要加強」篩選，也可以搜尋單元。 |
| 單元 | 講解內容，例句與正確句旁有 🔊 可朗讀。可標記「需要加強」，底部有「開始練習」「只練這單元的錯題」與上一個／下一個單元。 |
| 練習 | 作答後立即顯示對錯、完整正確句（可朗讀）、中文翻譯與解析。選擇題的選項順序每次隨機（含 both、all of the above 等選項的題目除外）。結束後可「再練一次答錯的」。 |
| 🎯 綜合練習 | 自選單元（全選、已讀、需要加強、有錯題的單元）與題數，可優先出沒做過和答錯過的題目。 |
| 📕 錯題本 | 最近一次答錯的題目。複習時答對就自動移出，也可以手動移出。 |
| 📊 紀錄 | 各單元作答狀況，以及匯出、匯入、清除紀錄。 |

練習快捷鍵：`1`–`4` 或 `A`–`D` 作答、`Enter` 下一題、`S` 朗讀正確句子。

## 發音

跟單字網頁用同一套語音引擎：依序嘗試指定語音、上次成功的語音、符合口音的英文語音，最後是瀏覽器預設語音，某個語音沒反應或出錯就自動換下一個。「🔊 語音設定」可以選口音、語音、語速，設定作答後自動朗讀正確句，逐一測試所有語音，並提供各平台的安裝步驟。句子沒有線上錄音備援，裝置必須有英文語音。

## 紀錄

存在瀏覽器的 localStorage（鍵名以 `grammar.` 開頭），不會上傳。換裝置或清除瀏覽資料前，請先從「📊 紀錄」匯出備份。

## 檔案

```
grammar/
├─ index.html                 網頁（單一檔案）
├─ data/
│  ├─ units.js                核心內容：單元目錄、32 個單元的講解與原有 512 題（不太需要修改）
│  └─ extra-questions.js      補充題目（之後加題都放這裡）
└─ tools/check_data.py        格式檢查
```

### units.js 格式

```js
window.GRAMMAR_DATA = {
"categories": [{"id": "tenses", "title": "時態"}, ...],
"units": [
  {"id": "present-perfect", "category": "tenses", "level": 2, "title": "現在完成式與完成進行式", "en": "Present Perfect (Continuous)"},
  ...
],
"content": {
"present-perfect": {
  "id": "present-perfect",
  "title": "現在完成式與完成進行式",
  "summary": "一兩句說明",
  "sections": [ ... ],
  "questions": [ ... ]
},
...
}
};
```

- `units` 是單元目錄，網頁依這個順序顯示；`level` 1 基礎、2 高中、3 進階。
- `content` 的鍵是單元 id，`title` 必須和目錄相同。
- 等號後面必須是合法 JSON（整行的 `//` 註解可以）。

### extra-questions.js 格式

```js
window.GRAMMAR_EXTRA = {
  "present-perfect": [
    {"id": "present-perfect-17", "type": "choice", "q": "...", "options": [...], "answer": 0, "explain": "...", "zh": "..."}
  ]
};
```

鍵是單元 id，題目格式和 units.js 相同，會接在該單元原有題目後面。id 接續該單元最後一題的編號。

**sections**（每個都可以加 `title`）：

| type | 欄位 | 顯示 |
|---|---|---|
| `text` | `body` | 段落；支援 `**粗體**`，`- ` 開頭的行會變成清單 |
| `pattern` | `items: [{form, note}]` | 句型公式 |
| `table` | `columns`, `rows` | 表格（每列格數必須等於欄數） |
| `examples` | `items: [{en, zh, note?}]` | 例句，可朗讀；`**...**` 標出重點結構 |
| `mistakes` | `items: [{wrong, right, why}]` | 常見錯誤（✗／✓） |
| `tip` | `body` | 考試技巧框 |

**questions**：

```json
{"id":"present-perfect-01","type":"choice","q":"She ___ in Taipei since 2018.","options":["lives","has lived","is living","lived"],"answer":1,"explain":"中文解析","zh":"中文翻譯"}
{"id":"present-perfect-13","type":"error","q":"He [have lived] in Taipei [since] 2010 and [likes] it [very much].","answer":0,"fix":"has lived","explain":"中文解析","zh":"中文翻譯"}
```

- `choice`：`___` 代表空格，3–4 個選項，`answer` 是正確選項的索引（從 0 開始）。
- `error`：剛好 4 個 `[...]`，`answer` 是有錯那一段的索引，`fix` 是改正後的寫法。
- 題目 `id` 格式為 `<單元id>-<兩位數>`，全站唯一。作答紀錄用 id 記錄，已發布的題目不要改 id。

## 新增或修改內容

1. 加題目：寫在 `data/extra-questions.js`，不用動 units.js。
2. 修正既有內容或題目：直接改 `data/units.js` 那一段，題目 id 不變。
3. 新單元（很少需要）：在 units.js 的 `units` 加一筆（`id`、`category`、`level` 1–3、`title`、`en`），再在 `content` 加同 id 的單元內容。
4. 在 `grammar` 資料夾執行 `python tools/check_data.py`，要顯示 OK。
5. 把 `index.html` 裡改過的那個檔的 `?v=N` 加 1（`data/units.js?v=N` 或 `data/extra-questions.js?v=N`），避免瀏覽器使用舊快取。

## 內容來源與檢查

講解與題目由 AI 撰寫，有三道檢查：

1. 格式由 `check_data.py` 檢查。
2. 出題的 agent 自己重做過全部題目。
3. 另由兩個沒看過答案與解析的 agent 盲測作答全部 512 題，答案不一致或被標為有疑義的題目都人工複核並修正。

即使如此仍可能有疏漏，發現錯誤請直接修改 `data/units.js`。

## 已知限制

- 已在 Windows Chrome（桌面與手機尺寸）自動測試過瀏覽、練習、錯題本、綜合練習與重新整理後保留紀錄；iPhone、Android 實機尚未測試。
- 題型只有選擇與找錯，沒有填寫或重組句子。
