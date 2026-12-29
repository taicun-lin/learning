# TOEIC 練習本

單一檔案的多益 L&R 練習網頁。`index.html` 讀取根目錄的 `index.json`（題庫索引），再依索引載入 `data/` 底下的題庫。聽力用瀏覽器 TTS 朗讀，作答紀錄存在瀏覽器。

## 1. 開啟方式

| 方式 | 說明 |
|---|---|
| 網站（GitHub Pages） | 自動讀取 index.json，直接從選單選題庫。建議使用。 |
| 直接雙擊 index.html | 按「載入題庫索引」，選擇含 index.json 的根目錄（`toeic/` 資料夾）。Chrome / Edge 使用唯讀目錄授權，每次重開頁面可能要重新授權。 |
| 設定 → 題庫管理 → 相容資料夾匯入 | 瀏覽器不支援目錄授權時使用，會列舉資料夾內全部檔案。 |
| 設定 → 題庫管理 → 匯入單一 test.json | 只讀題目本身，讀不到同資料夾的圖片和解析檔。 |

右上角「設定」分三頁：語音設定（來源、口音、男女聲、語速）、題庫管理、紀錄管理（匯出、匯入、清除）。

## 2. 資料夾結構

```
toeic/
├─ index.html                 網頁（單一檔案）
├─ index.json                 題庫索引與類別清單
├─ README.md                  本文件
├─ CLAUDE.md                  給 AI agent 的工作說明
├─ tools/check_data.py        題庫格式檢查（見下方）
└─ data/                      所有考題
   ├─ samples/                歷史考題、網路範例考題（ETS 範例、補習班模考等既有題本）
   ├─ generated/              全 AI 生成考題（不根據特定外部文章）
   ├─ news/                   以美國為主的新聞改寫考題
   │  ├─ finance/             金融、股市新聞
   │  ├─ general/             綜合新聞，不分類或跨多類
   │  ├─ politics/            政治新聞
   │  └─ technology/          科技業新聞（公司動態、財報、產品發表）
   └─ technical/              技術文章（概念或教學，例如 VLA 是什麼、OpenVINO 教學）
```

### 分類判斷

- 題目主體來自既有題本或網路範例 → `samples`。混入部分 AI 補題也放這裡。
- 根據新聞事件出題 → `news/<子類>`。一份題庫的新聞橫跨多個子類時放 `general`。
- `news/technology` 與 `technical` 的差別：前者講「科技圈發生了什麼事」（Nvidia 財報、併購、新品），後者講「某項技術是什麼、怎麼用」（VLA 模型原理、OpenVINO 安裝與推論）。
- 沒有外部來源、完全由 AI 編寫的情境題 → `generated`。

### 單一題庫資料夾

資料夾命名 `YYYYMMDD-名稱`，例如 `data/samples/20261210-faustacademy01/`。

| 檔案 | 必要 | 內容 |
|---|---|---|
| `test.json` | 是 | 題目、選項、答案、題組素材 |
| `q1.jpg` – `q6.jpg` | 有 Part 1 時 | Part 1 照片，對應題號 1–6 |
| `explanation.json` | 否 | 中文解析與學習建議（見第 6 節） |
| `source/` | 否 | 原始資料：PDF、轉錄稿、來源清單、新聞摘要。網頁不讀取。目前網站上的題庫都沒有附。 |

test.json 內的圖片、音檔、解析檔路徑都以題庫資料夾為基準，搬移資料夾時不必修改。

### 格式檢查

新增或修改題庫後，在 `toeic` 資料夾執行：

```
python tools/check_data.py                   檢查 index.json 與全部題庫
python tools/check_data.py data/news/...     只檢查指定的題庫資料夾
```

結果要顯示 OK。檢查項目：

- index.json：path 合法且找得到 test.json、類別有列在 categories、`question_count` 與實際題數相同、`data/` 底下沒有漏列的題庫。
- test.json：與網頁載入時的檢查相同（題號唯一、選項與答案、題組引用、素材格式）；另外檢查圖片檔存在、題組的 `question_numbers`、Part 6 文章裡的 `{{題號}}`、`parts.question_numbers` 涵蓋全部題目。
- explanation.json：`test_id`、`test_version` 與 test.json 相同（不同時網頁不顯示解析）、題號與題組都存在、`sections` 格式正確、沒有 HTML。

## 3. index.json

```json
{
  "categories": [
    { "id": "samples", "title": "歷史・範例考題" },
    { "id": "news", "title": "新聞（美國為主）" },
    { "id": "news/general", "title": "新聞・綜合" }
  ],
  "tests": [
    {
      "path": "data/news/general/20261211-news01",
      "category": "news/general",
      "title": "顯示在選單的名稱",
      "description": "載入時顯示的簡介",
      "question_count": 200
    }
  ]
}
```

- `path`：從根目錄起算的完整路徑（含 `data/`），每段只能用英數、空白、`.`、`_`、`-`。
- `category`：類別 id。省略時由路徑推得（去掉 `data/` 和最後一層）。
- `categories`：網頁類別選單的順序與名稱。id 是路徑前綴，選 `news` 會列出所有 `news/...` 題庫；沒有題庫的類別顯示 (0) 並停用；tests 用到但沒列出的類別會自動補上，以 id 當名稱。網頁會記住上次選的類別。
- `tests` 也接受純字串（只有路徑），選單會直接顯示路徑。
- 索引只是預覽，題數、標題等實際內容以 test.json 為準。網頁選擇題庫後才讀 test.json，顯示圖片時才讀圖檔。

## 4. test.json 格式

完整範例：`data/samples/20261209-ets-sample/test.json`。

- `schema_version`：1–3。版本 3 使用 `test_id`、`test_version`、`metadata`（title、description、type、tags、difficulty、created_at、sources）。`metadata.sources` 每筆可含 title、publisher、url、published_at，網頁會在題庫介紹顯示並附「來源」連結。
- `parts`：各 Part 的名稱、作答說明（directions）、question_numbers。
- `questions`：題號 `number` 唯一；`part` 為 1–7；Part 2 選項為 ABC，其餘 ABCD；`answer` 必須是選項鍵；`group_id` 指向 `groups` 的鍵；可有 `materials`。
- `groups`：題組共用素材（`materials`）與聽力開場（`introduction`）。
- `assets`：素材清單，題目以 `asset_id` 引用，例如 `"q1": {"type": "image", "path": "q1.jpg"}`。

### 素材類型

image、audio、transcript、text、email、article、notice、ad、letter、memo、webpage、chat、table、chart（bar / line / pie）、map、calendar、form、receipt、ticket、schedule、menu、invoice、composite（多個素材組合）。未知類型提供 `text` 會以純文字顯示。Part 6 文章用 `{{題號}}` 標示空格。

### 聽力

- `transcript`：`turns` 每句含 `speaker`、`text`、`pause_seconds`（朗讀後停頓秒數）；`speakers` 定義角色，例如 `{"s1": {"gender": "female", "locale": "en-US"}}`。舊式 `W-Am` 等角色名稱仍支援。
- `audio`：用 `path` 或 `asset_id`，也可用題目的 `listening.audio_path`。有錄音先播錄音，失敗時改用逐字稿 TTS。錄音應涵蓋當題所需內容。
- Part 1 用 `listening.cue`，Part 3–4 可用 `listening.spoken_prompt` 覆寫朗讀的題目文字。

## 5. 作答紀錄

- 存在瀏覽器 localStorage，鍵為 `test_id` + `test_version`；沒有 test_id 的舊題庫以內容雜湊為鍵。
- 修改題目語意（答案、題目內容）時要把 `test_version` 加 1，避免沿用舊作答；舊紀錄不會自動轉移。
- 設定 → 紀錄管理可匯出成 `toeic-backup.json` 備份，換電腦或瀏覽器時匯入。

## 6. explanation.json（選用解析）

與 test.json 放在同一層。

- `schema_version` 為 1；`test_id`、`test_version` 必須與 test.json 相同，否則不顯示；`explanation_version` 獨立遞增。
- `questions`：題號字串 → 解析物件；`groups`：group_id → 解析物件。
- 每個解析物件可含 `topic`（考點）、`summary`、`sections`，都是選填。
- `sections` 元件：`text` / `quote`（content）、`example`（content、translation）、`list`（items 字串陣列）、`table`（columns、rows 等長字串陣列），各可有 `title`。不合法的元件會被忽略。不可包含 HTML 或 JavaScript。

網頁行為：作答確認後手動展開「答案解析與學習建議」才載入檔案，每份題庫只讀一次。缺檔或版本不符不影響作答。題組解析與英文逐字稿要等該題組全部作答後才顯示，避免洩漏後面題目的答案。

## 7. 來源標註規則

根據外部文章出題的題庫（news、technical）要標出處，test.json 的題目結構不變。沒有外部來源的題庫省略以下欄位。

- explanation.json 最上層 `sources`：列出實際引用的文章，每筆含 `id`（S01、S02…）、`title`、`publisher`、`author`、`published_at`、`url`。網頁不讀這個欄位，留給程式或日後工具使用。
- 題目或題組解析的 `sections` 加一段 `{"type": "list", "title": "原文新聞來源", "items": ["S01｜標題 — 媒體（日期）｜網址"]}`，網頁以純文字顯示。
- test.json 的 `metadata.sources` 放同一份清單（title、publisher、published_at、url），網頁會顯示可點擊的連結。
- `source/` 放 `sources.json`（來源清單）與 `notes.md`（各篇重點的改寫摘要；news01 沿用舊名 `news_notes.md`），不放文章全文。技術文章題庫的解析清單標題用「原文資料來源」。
- 官方文件等沒有發布日期的頁面，`published_at` 填 null，清單寫「無日期頁面，存取日 YYYY-MM-DD」。

## 8. AI 出題規範

標準完整題庫 200 題：

| Part | 題號 | 題數 | 題組規則 |
|---|---|---:|---|
| 1 | 1–6 | 6 | 每題一張照片 |
| 2 | 7–31 | 25 | 每題三個選項 |
| 3 | 32–70 | 39 | 13 組，每組 3 題 |
| 4 | 71–100 | 30 | 10 組，每組 3 題 |
| 5 | 101–130 | 30 | 單題句子填空 |
| 6 | 131–146 | 16 | 4 組，每組 4 題 |
| 7 | 147–200 | 54 | 單篇 29 題；雙篇 10 題；三篇 15 題 |

- 只有 Part 1 用圖片（q1–q6.jpg，assets 鍵 q1–q6）。Part 2–7 的素材一律用 JSON 素材卡，不另外產圖；聽力用文字 + TTS，不產 MP3。
- 題號唯一、題組引用一致、答案唯一且在選項中；Part 6 的空格與文章內 `{{題號}}` 一致。
- 聽力文字要能直接朗讀，角色性別與口音明確。圖表用結構化資料，題目不可依賴沒提供的素材。
- AI 生成的題目不得標示為 ETS 官方題庫。
- 解析分批生成：每題依原文、選項與答案撰寫；Part 1 要實際看照片；題組要參考原始素材。合併後檢查題號與版本。
- 完成後更新 `parts.question_numbers`、metadata、index.json，並在第 10 節加一段題庫說明，最後執行 `python tools/check_data.py` 確認 OK。

## 9. 已知限制

- TTS、錄音播放、手機版與 GitHub Pages 尚未完整實機驗證；不是 PWA。
- 素材缺少時會顯示提示，但題目仍可作答，這類結果不應視為有效測驗。
- 模考分數依 IIBC 200 題換算表外推，僅供練習參考。

## 10. 題庫說明

### samples/20261209-ets-sample

60 題 ETS ST-05 範例題 + 140 題 AI 原創練習題，含四張 AI 照片，`test_version` 2。不是 ETS 官方完整試卷。附 200 題個別解析與部分翻譯，尚未完成全題逐字翻譯與獨立審查。

### samples/20261210-faustacademy01

Faust Academy TOEIC Practice Test 01（非 ETS 出版），200 題，附中文解析與各題組情境摘要。原始 PDF、音檔轉錄稿和來源連結沒有放在網站上。

- 原 PDF 沒有照片，只有文字描述；q1–q6.jpg 是依描述繪製的扁平插圖，畫面避開錯誤選項描述的情境。
- 逐字稿已修正人名、數字與說話者分段；聽力用 TTS，沒有附 MP3。
- 原題本沒有答案卷，答案依逐字稿與文章判定，請以 Faust 線上答案核對。

### samples/20261210-faustacademy02 ～ 07

Faust Academy Practice Test 02–07（非 ETS 出版），格式與 01 相同，每份 200 題並附完整中文解析。

- 逐字稿用 faster-whisper（medium.en）從原始 MP3 轉出，再依題本修正人名、數字、拼字並切分說話者；少數漏聽處依前後文補齊。
- q1–q6.jpg 同樣是依題本描述繪製的插圖。答案依逐字稿與文章判定，請以 Faust 線上答案核對。
- 原始 PDF、MP3 與轉錄稿沒有放在網站上。

### news/general/20261211-news01

AI 根據 2026/12/2–12/10 共 11 篇美股與科技新聞出題（非 ETS 出版），200 題，附中文解析。主題：12/10 美股大跌（道瓊 −3.13%）、12/9 聯準會升息 1 碼、Nvidia 延遲提交季報、Broadcom 財報、Tesla 與 SpaceX 終止合併談判。

- 真實公司、人物、數字以新聞為準；對話中的人物、券商、客戶公司等是虛構情境。
- 每個引用新聞的題目或題組，解析最後附「原文新聞來源」。完成後由兩個 agent 獨立核對事實與答案。
- q1–q6.jpg 是依題目描述繪製的插圖。
- 來源清單與新聞摘要沒有放在網站上；來源列在各題解析最後的「原文新聞來源」。

### news/general/20261229-yearend-news

- 12/21–12/27 美國與國際新聞 Part 1 聽力練習，共六題。政治涵蓋美國農業法案與白領工作外移備忘錄，金融涵蓋美國 PCE 物價指數與平安夜美股，科技涵蓋 Intel AI 晶片採購承諾與 NASA 月球基地任務控制構想。每題附一張 AI 情境圖、英文聽力選項、中文解析與新聞來源。

### news/general/20261218-weekly-news

12/14–12/18 綜合新聞 Part 1 聽力練習，共六題。政治涵蓋 G20 邁阿密峰會與法國預算案，金融涵蓋歐洲央行升息與英格蘭銀行維持利率，科技涵蓋 Apple 與 Micron 的記憶體合作及 Rocket Lab 衛星發射。每題各有一張 AI 情境圖、四句英文聽力選項、中文解析與新聞來源。

### 2026-12-11 新增的五份題庫（共同說明）

以下五份由 AI agent 依同一份規範平行製作，結構與 news01 相同：200 題、中文解析、q1–q6 依題目繪製的扁平插圖。製作時用 build 腳本產生 test.json 與 explanation.json，腳本和插圖原稿沒有放在網站上，要修改題目時直接改 JSON。每份都通過結構驗證，出題 agent 也逐組以考生角度重新作答。有外部來源的四份（finance、politics、technology、openvino）另由未參與出題的 agent 獨立核對：回到原文網址逐一比對真實事實，先不看答案自行作答 200 題，並修正有問題的題目與解析（答案字母未變動）。office 為全 AI 原創，沒有做事實核對。

### news/finance/20261211-yields

12/4–12/10 美國金融新聞，11 篇來源。主軸是美國公債殖利率突破 5%，另有 11 月非農就業意外減少、比特幣下跌、房貸利率高於 7%、JPMorgan 2027 費用展望、Verizon 收購 Fidium、Costco 與 Adobe 財報、油價與金價。

- JPMorgan（MarketBeat 自動產生的文章）與金價（泰國 The Nation）兩則來源較弱；AP 就業報導部分付費，只用了可見的數據。
- 與 news01 的重疊僅限於背景提到 12/9 升息。

### news/politics/20261211-funding

12/6–12/10 美國政治新聞，10 篇來源。主軸是國會趕在 12/11 期限前通過短期撥款案，另有農業法案（E15 全年販售、SNAP）、聯邦大麻 THC 禁令生效、Connected Vehicle Security Act、16 州 1/1 調漲基本工資。

- 資料截至 12/10，題目只說「預期不會停擺」，沒有寫參議院最後表決結果。
- 眾議院票數無可靠來源，只寫「高票通過」；基本工資來源沒有列出各州，題目不提個別州的金額。

### news/technology/20261211-glasses

12/4–12/10 科技業新聞，12 篇來源。主軸是 Google 與 Warby Parker、Gentle Monster、Samsung 合作推出 Intelligent Eyewear 智慧眼鏡，另有 Meta Muse 整合、Apple HomeView 27.3 與 App Store 排行、YouTube 書籍專區、Cloudflare 撤出比利時 DNS、DoorDash 與 FBI 資料外洩、微軟 12 月 Patch Tuesday、台積電加碼亞利桑那 1,000 億美元。

- 刻意避開 news01 的 Nvidia 新聞；S02 是 Google 官方部落格，只用於產品規格。
- 來源說法不一致的數字（台積電園區面積、HomeView 售價）不出題。

### technical/20261211-openvino

依 Intel OpenVINO 2026.5（2026-11-30 發布）的官方文件、GitHub 與 Intel 新聞稿出題，15 篇來源，情境是虛構公司導入 OpenVINO 的日常工作（會議、教育訓練、IT 公告、技術支援）。解析對量化、IR、NPU、AUTO 等術語附中文說明。

- 多數文件頁面沒有日期，來源標為「無日期頁面，存取日 2026-12-11」。
- 跑分、檔案大小、價格、公司與人物是虛構情境，解析標示「情境虛構」。

### generated/20261211-office

全 AI 原創，一般商務職場情境：辦公室與會議、出差、招募與人事、客服、採購、設施、行銷、財務、公司活動、商務餐廳與飯店。沒有外部來源，公司與人物皆為虛構。
