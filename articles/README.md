# 英文文章閱讀

靜態網頁，用來讀英文新聞和技術文章。功能：

- 可以開關中英對照。開啟後每句英文下方會出現一句顏色較淡的中文。
- 點任何單字看中文解釋。
- 可以朗讀單一段落，也可以把整篇文章當廣播連續播放。

## 新增文章

把文章 JSON 放進對應的資料夾，再更新靜態索引。

| 資料夾 | 內容 |
|---|---|
| `data/news/` | 各種新聞（政治、科技、財經…不再細分） |
| `data/technical/` | 技術文章：技術介紹、教學、user guide |

檔名格式是 `日期-一個重點單字.json`，例如 `20261211-ollama.json`。只能用小寫英文、數字和 `-`。

新增、修改或刪除文章後，在 `articles/` 依序執行下列指令。驗證結果應顯示 OK，發布時一併提交更新後的 `data/index.json`。

```sh
python tools/build_index.py
python tools/check_articles.py
```

## 網頁怎麼找到文章

| 開啟方式 | 文章清單從哪裡來 |
|---|---|
| GitHub Pages 或本機 HTTP 伺服器 | 優先讀取 `data/index.json`。若索引無法讀取，改用 GitHub API 或伺服器目錄列表。 |
| 直接雙擊 `index.html` | 按「選擇 data 資料夾」匯入文章，或直接把個別文章 JSON 拖進頁面。 |

### 文章變多時的載入量

- 靜態索引包含標題、中文標題、摘要、標籤、難度與字數。文章列表和搜尋都直接讀取索引。
- 列表依檔名日期由新到舊排列，先顯示 20 篇。按「顯示更多」會從索引再顯示 20 篇。
- 在索引模式下，點開文章才下載該篇的全文 JSON。單字字庫（約 1.7 MB）在第一次打開文章時載入。
- 直接雙擊網頁並選擇整個資料夾時，網頁會讀取資料夾內的文章 JSON。

## 單字解釋從哪裡來

1. **文章自帶的 `glossary`**：依本文語境寫的中文，優先顯示。詞組（例如 continuing resolution）在文中會整組加上虛線。
2. **`../vocabulary/data/words.js`**：高中 6000 字庫，只讀取，不修改。會把字還原成原形再查，例如 running → run、studies → study、ran → run，並顯示 Level。
3. 兩邊都查不到時，提供劍橋英漢詞典的連結。

「進階字」按鈕會把字庫中 Level 5–6 的單字加上底線。

## 朗讀

- 使用瀏覽器內建語音（Web Speech API），一次唸一句，目前這句會加上螢光底色。失敗時自動改用下一個語音，語音引擎和單字網站相同。
- 每段左邊的 ▶ 只唸那一段。下方播放列可以播放或暫停全文，⏮⏭ 跳到上一句或下一句，也可以調語速，或勾選「播完接下一篇」。
- 點單字後可以選「▶ 唸這句」或「從這句播放」。
- 播放時會嘗試讓螢幕保持開啟（Wake Lock）。手機關掉螢幕後，瀏覽器通常會停止朗讀。
- 程式碼區塊不會朗讀。句子中用反引號標示的程式碼，會照字面唸出。
- 快捷鍵：空白鍵播放或暫停、←→ 上一句或下一句、C 開關中文、Esc 關閉解釋。

## 紀錄

生詞本、閱讀進度和設定存在 localStorage（`articles.*`）。可以在「📊 紀錄」匯出或匯入。

## JSON 格式

```json
{
  "title": "English title",
  "title_zh": "中文標題",
  "date": "2026-12-11",
  "category": "news",
  "summary_zh": "一兩句中文摘要",
  "tags": ["politics"],
  "level": "B2",
  "sources": [{"title": "...", "publisher": "...", "url": "https://...", "published_at": "2026-12-08"}],
  "note_zh": "本文依下列來源以英文改寫，非原文。",
  "blocks": [
    {"type": "p", "sentences": [{"en": "One sentence.", "zh": "一句翻譯。"}]},
    {"type": "h", "sentences": [{"en": "Subheading", "zh": "小標"}]},
    {"type": "list", "sentences": [{"en": "Each sentence is one bullet.", "zh": "每句是一個項目。"}]},
    {"type": "quote", "sentences": [{"en": "...", "zh": "..."}]},
    {"type": "code", "code": "ollama run gemma4:e2b", "zh": "選用的中文說明"}
  ],
  "glossary": [{"term": "veto", "zh": "否決", "pos": "n.", "ipa": "/ˈvitoʊ/"}]
}
```

- `category` 必須和所在資料夾相同。
- `h` 區塊只能有一句。
- `en` 不能有中文或換行。句中的程式碼用成對的反引號包起來。
- `glossary.term` 必須是文章中實際出現的寫法，大小寫不拘。
- `level`、`tags`、`sources`、`note_zh`、`glossary` 可以省略。

## 著作權

新聞和技術文章要依來源事實，用自己的話改寫成英文，不要貼原文全文。在 `sources` 列出出處和網址。直接引用只限有核對過的短句。

## 目前的文章

| 檔案 | 內容 |
|---|---|
| `news/20261229-farm.json` | 美國簽署五年期農業法案，延後州政府分攤 SNAP 補助費用（政治） |
| `news/20261229-offshoring.json` | 白宮下令評估白領工作外移與聯邦採購措施（政治） |
| `news/20261218-doral.json` | G20 邁阿密峰會與《多拉爾宣言》，聚焦經濟成長、能源安全及 AI 治理（政治） |
| `news/20261218-inflation.json` | 歐洲央行升息 25 個基點，英格蘭銀行維持利率 4%（金融） |
| `news/20261218-memory.json` | Apple 與 Micron 擴大合作，預計 2028 年在美國投產 5G 數據機用記憶體（科技） |
| `news/20261211-senate.json` | 歐加修-寇蒂茲宣布 2028 年參選紐約州聯邦參議員，接替將退休的舒默（政治） |
| `news/20261211-broadcom.json` | Broadcom 2026 財年第四季財報，AI 晶片營收成長 245%（科技） |
| `technical/20261211-isaacsim.json` | NVIDIA Isaac Sim 介紹（依 6.2 版官方文件） |
| `technical/20261211-ollama.json` | Ollama 使用指南：安裝、指令、REST API、Modelfile、環境變數、排錯 |
