# 英文學習工具箱

純靜態的英文學習網頁，不需要後端也不需要安裝，用 GitHub Pages 託管，也可以在本機直接開檔案。

線上網址：<https://taicun-lin.github.io/learning/>（這個資料夾就是 `learning` repo 的內容）

## 工具

| 工具 | 功能 | 說明文件 |
|---|---|---|
| [發音 IPA 音標](https://taicun-lin.github.io/learning/pronunciation/index.html) | 學 41 個美式 IPA 音標，用最小對比聽辨、重音和字尾練習來練耳朵 | [pronunciation](https://github.com/taicun-lin/learning/tree/main/pronunciation) |
| [單字 6000](https://taicun-lin.github.io/learning/vocabulary/index.html) | 依大考中心高中 6000 字，按字母或隨機背單字，可以發音、看例句，也能標記不熟的字 | [vocabulary](https://github.com/taicun-lin/learning/tree/main/vocabulary) |
| [文法練習本](https://taicun-lin.github.io/learning/grammar/index.html) | 32 個文法單元，有重點講解、512 題選擇題與找錯題，答錯的題目會自動收進錯題本 | [grammar](https://github.com/taicun-lin/learning/tree/main/grammar) |
| [英文文章閱讀](https://taicun-lin.github.io/learning/articles/index.html) | 讀英文新聞和技術文章，可以切換中英對照、點單字查中文，也能逐段或整篇朗讀 | [articles](https://github.com/taicun-lin/learning/tree/main/articles) |
| [TOEIC 練習本](https://taicun-lin.github.io/learning/toeic/index.html) | 多益聽力與閱讀模擬測驗，聽力用語音朗讀，附中文解析 | [toeic](https://github.com/taicun-lin/learning/tree/main/toeic) |

網站首頁是 [index.html](index.html)（線上是 <https://taicun-lin.github.io/learning/>），裡面列出各工具的連結、建議的學習順序，以及你在這個瀏覽器的學習進度。

## 使用方式

| 方式 | 說明 |
|---|---|
| GitHub Pages | 打開 <https://taicun-lin.github.io/learning/>。所有功能都可以用。push 到 `learning` repo 後，Pages 會自動更新。 |
| 本機直接開檔案 | 發音、單字、文法可以直接使用。文章閱讀和 TOEIC 要先選資料夾，瀏覽器才允許讀取檔案。 |

## 共通說明

- **新聞選題**：新聞文章、TOEIC 新聞題庫及其他以新聞為素材的英文練習，以美國或國際新聞為主。
- **學習紀錄**：存在各自瀏覽器的 localStorage，不會上傳。換電腦或換手機前，請在各工具的「紀錄」裡匯出備份，再到新裝置匯入。
- **發音**：使用裝置內建的語音合成。沒有聲音時，打開各工具的「語音設定」：可以查看偵測到哪些語音、逐一測試，也有排錯步驟。各工具都會自動改用下一個可用的語音。
- **新增內容**：各工具資料夾裡的 `CLAUDE.md` 寫了新增資料的規則，例如加文章、加文法題、加例句。只要把 `CLAUDE.md` 交給 AI agent 照著做就可以。
