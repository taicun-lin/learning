# TOEIC 練習本：給 agent 的說明

單一檔案網頁 `index.html` + 根目錄 `index.json`（題庫索引）+ `data/` 底下的題庫資料夾。完整格式規範見 README.md。

## 題庫資料夾結構

每份題庫一個資料夾，放在 `data/<類別>/[<子類別>/]<日期-名稱>/`，內含 test.json、q1–q6.jpg，選用 explanation.json 與 source/。

| 路徑 | 內容 |
|---|---|
| `data/samples/` | 歷史考題、網路範例考題（ETS 範例、補習班模考等既有題本） |
| `data/generated/` | 全 AI 生成考題，不根據特定外部文章 |
| `data/news/` | 以美國為主的新聞改寫考題 |
| `data/news/finance/` | 金融、股市新聞 |
| `data/news/general/` | 綜合新聞，不分類或橫跨多個子類 |
| `data/news/politics/` | 政治新聞 |
| `data/news/technology/` | 科技業新聞：公司動態、財報、併購、產品發表 |
| `data/technical/` | 技術文章：概念說明或教學，例如 VLA 是什麼、OpenVINO 教學 |

`news/technology` 講科技圈發生的事，`technical` 講某項技術是什麼、怎麼用。無法判斷時先問使用者。

## 新增題庫時

1. 依上表決定類別，建立 `data/<類別>/<YYYYMMDD-名稱>/`。
2. 在 index.json 的 `tests` 加一筆：`path`（含 `data/` 的完整路徑）、`category`（例如 `news/finance`）、`title`、`description`、`question_count`。
3. 新增類別時，同時在 index.json 的 `categories` 加 `{ "id", "title" }`，並更新本檔與 README 的類別表。
4. 出題依 README 第 8 節「AI 出題規範」；根據外部文章出題（news、technical）時，依第 7 節「來源標註規則」標註出處。
5. 在 README 第 10 節「題庫說明」加一段該題庫的說明。
6. 在 `toeic` 資料夾執行 `python tools/check_data.py`，結果要顯示 OK。修改既有題庫後也要執行。
