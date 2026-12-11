# IPA 音標與發音練習

美式英語（General American）IPA 音標學習網頁。純靜態，雙擊 `index.html` 或放上 GitHub Pages 都能用，不需要後端。

## 功能

- **音標表**：41 個音（12 母音、5 雙母音、24 子音），可切換 KK 對照。標記不熟的音（★），聽辨正確率偏低的音會顯示紅點。
- **單音頁**：發音方法、台灣學習者常見問題、例字、常見拼字、最小對比（可連續比較），還有練習句。「▶ 標準單音」播放 Wikimedia Commons 的國際音標參考錄音，需要網路。
- **發音課程**（9 課）：IPA 與 KK、母音地圖、音節與重音、弱讀與 schwa、連音、美式 T、-s/-ed 字尾、字尾子音、台灣人常見問題。
- **練習**（5 種）：聽音辨字（可選 24 組對比）、看音標選單字、單字選音標、重音、-s/-ed 字尾。可以只複習答錯的題目。
- **紀錄**：存在瀏覽器 localStorage（`pron.*`），可以匯出或匯入 JSON 備份。
- **發音**：裝置的語音合成（Web Speech API），失敗會自動換下一個語音。沒有英文語音時，單字改用 Wikimedia Commons 的真人錄音。

## 檔案

| 檔案 | 內容 |
|---|---|
| `index.html` | 整個網頁（CSS 和 JS 都在這個檔案裡） |
| `data/phonemes-vowels.js` | `window.IPA_VOWELS`：母音與雙母音 |
| `data/phonemes-consonants.js` | `window.IPA_CONSONANTS`：子音 |
| `data/topics.js` | `window.IPA_TOPICS`：課程，section 格式與 grammar 相同（text/tip/pattern/table/examples/mistakes），examples 可以加 `ipa` |
| `data/drill-pairs.js` | `window.IPA_PAIRS`：最小對比 `{a, ai, b, bi, c}`，`c` 是對比名稱，例如 `"i/ɪ"` |
| `data/drill-ipa.js` | `window.IPA_WORDS`：`{word, ipa, wrong[3], focus, zh}` |
| `data/drill-stress.js` | `window.IPA_STRESS`：`{word, syll[], answer, ipa, zh, note?}`，`answer` 從 0 開始 |
| `data/drill-endings.js` | `window.IPA_ENDINGS`：`{word, base, kind:"ed"/"s", answer, ipa, zh}` |
| `tools/check_data.py` | 資料檢查：`python tools/check_data.py` |

## 音標規範

- 母音：i ɪ eɪ ɛ æ ɑ ɔ oʊ ʊ u ʌ ə ɚ ɝ aɪ aʊ ɔɪ
- 子音：p b t d k g f v θ ð s z ʃ ʒ h tʃ dʒ m n ŋ l r j w
- g 和 r 用一般英文字母。不用 ɾ、ʔ、ː。
- 兩個音節以上才標重音（ˈ ˌ）。
- 重讀用 ɝ，弱讀用 ɚ。

規範和 vocabulary 網站一致。
