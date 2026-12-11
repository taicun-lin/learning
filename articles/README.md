# 英文文章閱讀

靜態網頁，用來讀英文新聞和技術文章。功能：

- 可以開關中英對照。開啟後每句英文下方會出現一句顏色較淡的中文。
- 點任何單字看中文解釋。
- 可以朗讀單一段落，也可以把整篇文章當廣播連續播放。

## 新增文章

只要把 JSON 檔放進對應的資料夾，不需要修改其他檔案。

| 資料夾 | 內容 |
|---|---|
| `passages/news/` | 各種新聞（政治、科技、財經…不再細分） |
| `passages/technical/` | 技術文章：技術介紹、教學、user guide |

檔名格式是 `日期-一個重點單字.json`，例如 `20261211-ollama.json`。只能用小寫英文、數字和 `-`。

新增後執行 `python tools/check_articles.py`，結果要顯示 OK。

## 網頁怎麼找到文章

| 開啟方式 | 文章清單從哪裡來 |
|---|---|
| GitHub Pages（`*.github.io`） | 用 GitHub API 自動列出資料夾，push 新檔案後重新整理就會出現。清單會快取 5 分鐘。未登入的 API 每小時上限 60 次，一般使用不會超過。 |
| 本機 `python -m http.server`（在 v016 目錄執行） | 讀伺服器的目錄列表，自動列出。 |
| 直接雙擊 `index.html` | 瀏覽器不允許網頁自己讀資料夾，要按「選擇 passages 資料夾」。也可以直接把 JSON 拖進頁面。 |
| 其他主機（沒有目錄列表） | 執行 `python tools/build_index.py` 產生 `passages/index.json` 清單。 |

GitHub 自動列出有一個前提：repo 是公開的，而且 Pages 直接發布 repo 的檔案（根目錄或 `/docs`）。

### 文章變多時的載入量

- 列表只依檔名排序（日期新到舊），不需要先下載文章。
- 一次只下載畫面上 20 篇的標題和摘要，按「顯示更多」才載入下 20 篇。
- 輸入搜尋時，才在背景補齊該類別所有文章的標題。
- 在 GitHub Pages 上，標題會依檔案版本（sha）存在瀏覽器裡。之後再開，只下載新增或修改過的檔案。
- 打開一篇文章只下載那一篇。單字字庫（約 1.7 MB）在第一次打開文章時下載一次，之後由瀏覽器快取。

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
| `news/20261211-senate.json` | 歐加修-寇蒂茲宣布 2028 年參選紐約州聯邦參議員，接替將退休的舒默（政治） |
| `news/20261211-broadcom.json` | Broadcom 2026 財年第四季財報，AI 晶片營收成長 245%（科技） |
| `technical/20261211-isaacsim.json` | NVIDIA Isaac Sim 介紹（依 6.2 版官方文件） |
| `technical/20261211-ollama.json` | Ollama 使用指南：安裝、指令、REST API、Modelfile、環境變數、排錯 |
