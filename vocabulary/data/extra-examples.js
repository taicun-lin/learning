// 補充例句：常常不熟的單字在這裡加例句，網頁會顯示在該單字的「補充例句」區塊。
// 鍵是單字 id（網址 # 後面那一段，也就是 data/words.js 裡的 "id"），值是例句陣列。
// 每句：{"en": "英文例句", "zh": "中文翻譯"}。改完執行 python tools/check_data.py 檢查格式。
window.VOCAB_EXTRA = {
  "abandon": [
    {"en": "The kitten had been abandoned in a box near the station.", "zh": "那隻小貓被丟在車站附近的箱子裡。"},
    {"en": "They had to abandon the game because of heavy rain.", "zh": "因為下大雨，他們只好放棄比賽。"}
  ]
};
