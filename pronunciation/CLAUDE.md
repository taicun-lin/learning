# IPA 音標與發音練習：給 agent 的說明

只能修改 `pronunciation/` 內的檔案，其他資料夾只讀。資料在 `data/core.js`（核心內容：音標、課程、原有練習題）與 `data/extra-drills.js`（補充練習題）。格式與音標規範見 README.md。

## 最常見的工作：補充練習題

使用者想多練某些音時（通常是音標表上出現紅點、聽辨正確率偏低的對比），替那些對比或練習加題：

1. 寫在 `data/extra-drills.js` 對應的陣列（`pairs`、`words`、`stress`、`endings`），一行一筆。不要改 core.js。
2. 不要和 core.js 已有的題目重複（檢查工具會合併後一起檢查）。
3. 最小對比只能差一個音，而且必須是兩個不同發音的字。不要放同音字或一字多音（lead、wind、close、tear），語音合成會唸錯。`c` 必須是既有的 24 組對比之一。
4. 單字選音標的 `wrong` 不能是常見的美式變體發音。
5. 執行 `python tools/check_data.py`，結果要顯示 OK。
6. 把 `index.html` 裡 `data/extra-drills.js?v=N` 的 N 加 1，避免瀏覽器快取。

## 修正既有內容

直接改 `data/core.js` 那一筆。作答紀錄的 key 是 `模式:單字`，最小對比是 `模式:a|b:a或b`，修改既有題目的 `word`、`a` 或 `b` 會讓舊紀錄失效，盡量只改其他欄位。改完執行檢查，並把 `data/core.js?v=N` 加 1。
