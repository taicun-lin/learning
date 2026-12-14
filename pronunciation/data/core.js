// 發音核心內容：音標、課程與各練習的原有題目。
// 這個檔案之後不太需要修改。補充練習題請加在 data/extra-drills.js。
window.IPA_DATA = {
// 母音與雙母音
"vowels": [
{"id":"iy","ipa":"i","kk":"i","type":"vowel","group":"front","commons":"Close front unrounded vowel.ogg","name":"長音 ee（緊）",
"how":"舌前部抬到最高，幾乎貼近上顎前方，但不碰到。嘴角向兩側拉開，像微笑一樣，嘴唇不圓。這是緊音（tense），肌肉要用力，聲音拉得比 ɪ 長。對著鏡子看，嘴型應該是扁而寬的。",
"tips":"台灣學習者常把 i 唸得太短，變成 ɪ，結果 sheep 聽起來像 ship。練習時刻意微笑、把聲音拉長一拍，再和 ɪ 交替唸 seat–sit、feet–fit。注意 i 在句尾（me、see）要保持穩定，不要滑成雙母音。",
"spellings":[{"pattern":"ee","words":["see","green","feet"]},{"pattern":"ea","words":["eat","team","sea"]},{"pattern":"e","words":["me","he","we"]},{"pattern":"ie / ei","words":["piece","field","receive"]}],
"examples":[{"word":"see","ipa":"/si/","zh":"看見"},{"word":"green","ipa":"/grin/","zh":"綠色"},{"word":"feet","ipa":"/fit/","zh":"腳（複數）"},{"word":"eat","ipa":"/it/","zh":"吃"},{"word":"key","ipa":"/ki/","zh":"鑰匙"},{"word":"people","ipa":"/ˈpipəl/","zh":"人們"},{"word":"teacher","ipa":"/ˈtitʃɚ/","zh":"老師"},{"word":"me","ipa":"/mi/","zh":"我（受格）"}],
"pairs":[{"a":"sheep","ai":"/ʃip/","b":"ship","bi":"/ʃɪp/","vs":"ɪ"},{"a":"seat","ai":"/sit/","b":"sit","bi":"/sɪt/","vs":"ɪ"},{"a":"feel","ai":"/fil/","b":"fill","bi":"/fɪl/","vs":"ɪ"},{"a":"feet","ai":"/fit/","b":"fit","bi":"/fɪt/","vs":"ɪ"},{"a":"heat","ai":"/hit/","b":"hit","bi":"/hɪt/","vs":"ɪ"}],
"sentence":{"en":"We see three green trees.","zh":"我們看見三棵綠色的樹。"}},
{"id":"ih","ipa":"ɪ","kk":"ɪ","type":"vowel","group":"front","commons":"Near-close near-front unrounded vowel.ogg","name":"短音 i（鬆）",
"how":"舌位比 i 稍低、稍後，下巴微微放鬆。嘴型接近自然放鬆，只略微向兩側打開，不需要用力微笑。這是鬆音（lax），發得短而輕。",
"tips":"最常見的問題是把 ɪ 唸成 i，讓 ship 變 sheep、live 變 leave。記得不要笑、不要拉長，聲音要短。可以用 sit–seat、bit–beat 成對練習，感受嘴型從放鬆到拉開的差別。另外 ɪ 和 ɛ 也容易混（pin 與 pen），ɪ 的舌頭位置比較高。",
"spellings":[{"pattern":"i","words":["sit","big","fish"]},{"pattern":"y","words":["gym","myth","system"]},{"pattern":"ui","words":["build","guilt","guitar"]}],
"examples":[{"word":"sit","ipa":"/sɪt/","zh":"坐"},{"word":"big","ipa":"/bɪg/","zh":"大的"},{"word":"fish","ipa":"/fɪʃ/","zh":"魚"},{"word":"give","ipa":"/gɪv/","zh":"給"},{"word":"it","ipa":"/ɪt/","zh":"它"},{"word":"children","ipa":"/ˈtʃɪldrən/","zh":"孩子們"},{"word":"English","ipa":"/ˈɪŋglɪʃ/","zh":"英文"},{"word":"build","ipa":"/bɪld/","zh":"建造"}],
"pairs":[{"a":"ship","ai":"/ʃɪp/","b":"sheep","bi":"/ʃip/","vs":"i"},{"a":"sit","ai":"/sɪt/","b":"seat","bi":"/sit/","vs":"i"},{"a":"bit","ai":"/bɪt/","b":"bet","bi":"/bɛt/","vs":"ɛ"},{"a":"pin","ai":"/pɪn/","b":"pen","bi":"/pɛn/","vs":"ɛ"},{"a":"lick","ai":"/lɪk/","b":"leak","bi":"/lik/","vs":"i"}],
"sentence":{"en":"Six big fish swim in this little pond.","zh":"六條大魚在這個小池塘裡游泳。"}},
{"id":"eh","ipa":"ɛ","kk":"ɛ","type":"vowel","group":"front","commons":"Open-mid front unrounded vowel.ogg","name":"短音 e",
"how":"舌前部在中間偏低的位置，比 ɪ 低一級。嘴巴張開約一指寬，嘴角略向兩側，嘴唇不圓。聲音短而清楚，下巴有一點往下放。",
"tips":"台灣學習者常把 ɛ 唸成 æ（bed 變 bad），或唸得太接近 ɪ。ɛ 的嘴巴開度只有 æ 的一半，下巴不要掉太多。練習時用 pen–pan、bed–bad 成對唸，看鏡子確認 æ 時嘴巴張得更大。",
"spellings":[{"pattern":"e","words":["bed","red","pen"]},{"pattern":"ea","words":["head","bread","weather"]},{"pattern":"a","words":["many","any"]},{"pattern":"ai","words":["said","says"]}],
"examples":[{"word":"bed","ipa":"/bɛd/","zh":"床"},{"word":"red","ipa":"/rɛd/","zh":"紅色"},{"word":"get","ipa":"/gɛt/","zh":"得到"},{"word":"pen","ipa":"/pɛn/","zh":"筆"},{"word":"head","ipa":"/hɛd/","zh":"頭"},{"word":"many","ipa":"/ˈmɛni/","zh":"許多"},{"word":"friend","ipa":"/frɛnd/","zh":"朋友"},{"word":"said","ipa":"/sɛd/","zh":"說（過去式）"}],
"pairs":[{"a":"pen","ai":"/pɛn/","b":"pan","bi":"/pæn/","vs":"æ"},{"a":"bed","ai":"/bɛd/","b":"bad","bi":"/bæd/","vs":"æ"},{"a":"men","ai":"/mɛn/","b":"man","bi":"/mæn/","vs":"æ"},{"a":"bet","ai":"/bɛt/","b":"bit","bi":"/bɪt/","vs":"ɪ"},{"a":"pen","ai":"/pɛn/","b":"pin","bi":"/pɪn/","vs":"ɪ"}],
"sentence":{"en":"My best friend said she will send ten red pens.","zh":"我最好的朋友說她會寄十支紅筆。"}},
{"id":"ae","ipa":"æ","kk":"æ","type":"vowel","group":"front","commons":"Near-open front unrounded vowel.ogg","name":"短音 a（開口前母音）",
"how":"舌前部放低，但舌尖輕靠下牙。嘴巴張得比 ɛ 更大，下巴明顯往下掉，嘴角稍微向兩側拉。聲音偏長、偏寬，有點像「欸」和「啊」混在一起。",
"tips":"常見錯誤是把 æ 唸成 ɛ（bad 聽起來像 bed），或唸成中文的「阿」ɑ。要記得下巴放低、嘴角橫拉，像在笑著張大嘴。可以先唸 ɛ，再慢慢把嘴巴張大成 æ，用 pen–pan、bed–bad 來感受差別。",
"spellings":[{"pattern":"a","words":["cat","map","bag"]},{"pattern":"and / ack","words":["hand","land","black"]},{"pattern":"au / alf","words":["laugh","half"]}],
"examples":[{"word":"cat","ipa":"/kæt/","zh":"貓"},{"word":"hand","ipa":"/hænd/","zh":"手"},{"word":"black","ipa":"/blæk/","zh":"黑色"},{"word":"apple","ipa":"/ˈæpəl/","zh":"蘋果"},{"word":"family","ipa":"/ˈfæməli/","zh":"家庭"},{"word":"happy","ipa":"/ˈhæpi/","zh":"快樂的"},{"word":"map","ipa":"/mæp/","zh":"地圖"},{"word":"bag","ipa":"/bæg/","zh":"袋子"}],
"pairs":[{"a":"bad","ai":"/bæd/","b":"bed","bi":"/bɛd/","vs":"ɛ"},{"a":"man","ai":"/mæn/","b":"men","bi":"/mɛn/","vs":"ɛ"},{"a":"pan","ai":"/pæn/","b":"pen","bi":"/pɛn/","vs":"ɛ"},{"a":"cat","ai":"/kæt/","b":"cut","bi":"/kʌt/","vs":"ʌ"},{"a":"bag","ai":"/bæg/","b":"beg","bi":"/bɛg/","vs":"ɛ"}],
"sentence":{"en":"The black cat sat on my hand and had a nap.","zh":"那隻黑貓坐在我的手上打了個盹。"}},
{"id":"ah","ipa":"ʌ","kk":"ʌ","type":"vowel","group":"central","commons":"Open-mid back unrounded vowel.ogg","name":"短音 u（重音的 ʌ）",
"how":"舌頭放鬆，停在口腔中間略偏後的位置，高度在中間偏低。嘴巴半開，嘴唇放鬆不圓，下巴微微下降。聲音短而直接，像是從喉嚨輕輕發出的「啊」。",
"tips":"台灣學習者常把 ʌ 和 ɑ 混在一起（cup 唸成 cop），因為兩者聽起來都像「啊」。ʌ 的嘴巴開得比 ɑ 小，聲音更短。另外 ʌ 也容易被唸成 æ，記得下巴不要掉太多。用 cup–cop、luck–lock 成對練習。ʌ 只出現在重音節，非重音節用 ə。",
"spellings":[{"pattern":"u","words":["cup","bus","sun"]},{"pattern":"o","words":["love","money","mother"]},{"pattern":"ou","words":["young","country","touch"]},{"pattern":"oo","words":["blood","flood"]}],
"examples":[{"word":"cup","ipa":"/kʌp/","zh":"杯子"},{"word":"bus","ipa":"/bʌs/","zh":"公車"},{"word":"love","ipa":"/lʌv/","zh":"愛"},{"word":"sun","ipa":"/sʌn/","zh":"太陽"},{"word":"up","ipa":"/ʌp/","zh":"向上"},{"word":"money","ipa":"/ˈmʌni/","zh":"錢"},{"word":"mother","ipa":"/ˈmʌðɚ/","zh":"母親"},{"word":"young","ipa":"/jʌŋ/","zh":"年輕的"}],
"pairs":[{"a":"cup","ai":"/kʌp/","b":"cap","bi":"/kæp/","vs":"æ"},{"a":"hut","ai":"/hʌt/","b":"hot","bi":"/hɑt/","vs":"ɑ"},{"a":"luck","ai":"/lʌk/","b":"lock","bi":"/lɑk/","vs":"ɑ"},{"a":"shut","ai":"/ʃʌt/","b":"shot","bi":"/ʃɑt/","vs":"ɑ"},{"a":"cut","ai":"/kʌt/","b":"cat","bi":"/kæt/","vs":"æ"}],
"sentence":{"en":"My mother loves a hot cup of tea in the sun.","zh":"我媽媽喜歡在陽光下喝一杯熱茶。"}},
{"id":"ax","ipa":"ə","kk":"ə","type":"vowel","group":"central","commons":"Mid-central vowel.ogg","name":"輕音 schwa",
"how":"舌頭完全放鬆，停在口腔正中央，嘴巴微開，嘴唇不用力。聲音又短又弱，幾乎沒有自己的音色。它只出現在非重音節，是英文中最常見的母音。",
"tips":"台灣學習者常把非重音節唸得太清楚，例如 banana 每個 a 都唸成「啊」。正確的做法是只有重音節（nan）清楚，其他 a 都弱化成 ə。練習時刻意把非重音節唸輕、唸短，例如 about 唸成「ə-BOUT」，而不是「啊-bout」。",
"spellings":[{"pattern":"a","words":["about","banana","away"]},{"pattern":"o","words":["today","lesson","second"]},{"pattern":"e / u","words":["problem","support"]}],
"examples":[{"word":"about","ipa":"/əˈbaʊt/","zh":"關於"},{"word":"banana","ipa":"/bəˈnænə/","zh":"香蕉"},{"word":"away","ipa":"/əˈweɪ/","zh":"離開"},{"word":"sofa","ipa":"/ˈsoʊfə/","zh":"沙發"},{"word":"today","ipa":"/təˈdeɪ/","zh":"今天"},{"word":"support","ipa":"/səˈpɔrt/","zh":"支持"},{"word":"problem","ipa":"/ˈprɑbləm/","zh":"問題"},{"word":"lesson","ipa":"/ˈlɛsən/","zh":"課程"}],
"pairs":[],
"sentence":{"en":"A banana is about to fall away from the sofa.","zh":"一根香蕉快要從沙發上掉下去了。"}},
{"id":"er","ipa":"ɝ","kk":"ɝ","type":"vowel","group":"r-colored","commons":null,"name":"重音捲舌母音 er",
"how":"舌尖向後捲起，或把舌面整個向後縮成一團，但舌尖不碰到上顎。嘴唇略微收圓，嘴巴半開。整個音從頭到尾都帶有 r 的音色，不是先唸母音再補一個 r。",
"tips":"台灣學習者常把 ɝ 唸成不捲舌的「兒」或「厄」，bird 聽起來像 bud。一開始就把舌頭捲好再出聲，並且持續維持捲舌，不要中途放掉。可以用 work–walk、turn–torn 對比練習，注意 ɝ 不含 ɔ 或 ʌ 的成分。",
"spellings":[{"pattern":"ir","words":["bird","girl","first"]},{"pattern":"ur","words":["turn","nurse","burn"]},{"pattern":"er","words":["her","person"]},{"pattern":"or (w 後面)","words":["work","world","word"]},{"pattern":"ear","words":["learn","early","earth"]}],
"examples":[{"word":"bird","ipa":"/bɝd/","zh":"鳥"},{"word":"work","ipa":"/wɝk/","zh":"工作"},{"word":"girl","ipa":"/gɝl/","zh":"女孩"},{"word":"learn","ipa":"/lɝn/","zh":"學習"},{"word":"world","ipa":"/wɝld/","zh":"世界"},{"word":"turn","ipa":"/tɝn/","zh":"轉彎"},{"word":"early","ipa":"/ˈɝli/","zh":"早的"},{"word":"first","ipa":"/fɝst/","zh":"第一"}],
"pairs":[{"a":"work","ai":"/wɝk/","b":"walk","bi":"/wɔk/","vs":"ɔ"},{"a":"turn","ai":"/tɝn/","b":"torn","bi":"/tɔrn/","vs":"ɔr"},{"a":"her","ai":"/hɝ/","b":"hair","bi":"/hɛr/","vs":"ɛr"},{"a":"fur","ai":"/fɝ/","b":"far","bi":"/fɑr/","vs":"ɑr"},{"a":"firm","ai":"/fɝm/","b":"farm","bi":"/fɑrm/","vs":"ɑr"}],
"sentence":{"en":"The girl learned her first words in the early world.","zh":"那個女孩在早年學會了她的第一批詞彙。"}},
{"id":"axr","ipa":"ɚ","kk":"ɚ","type":"vowel","group":"r-colored","commons":null,"name":"輕音捲舌母音 er",
"how":"和 ɝ 的舌位相同，舌尖向後捲或舌面後縮，但發得更短、更弱，只出現在非重音節。嘴巴微開，嘴唇放鬆，整個音帶著輕輕的 r 音色。",
"tips":"台灣學習者常把詞尾的 -er 唸成不捲舌的「啊」或「喔」，teacher 變成「踢~ 起」。只要在詞尾補上輕而短的捲舌音即可，不必唸得很重。練習時對鏡子確認舌頭有往後縮，並且前面的重音節要比 ɚ 響亮。",
"spellings":[{"pattern":"er","words":["teacher","never","sister"]},{"pattern":"or","words":["doctor","color","visitor"]},{"pattern":"ar","words":["sugar","dollar"]},{"pattern":"ter（t 被唸成輕彈）","words":["water","later"]}],
"examples":[{"word":"teacher","ipa":"/ˈtitʃɚ/","zh":"老師"},{"word":"water","ipa":"/ˈwɔtɚ/","zh":"水"},{"word":"never","ipa":"/ˈnɛvɚ/","zh":"從不"},{"word":"sister","ipa":"/ˈsɪstɚ/","zh":"姊妹"},{"word":"doctor","ipa":"/ˈdɑktɚ/","zh":"醫生"},{"word":"color","ipa":"/ˈkʌlɚ/","zh":"顏色"},{"word":"answer","ipa":"/ˈænsɚ/","zh":"答案"},{"word":"together","ipa":"/təˈgɛðɚ/","zh":"一起"}],
"pairs":[{"a":"tuner","ai":"/ˈtunɚ/","b":"tuna","bi":"/ˈtunə/","vs":"ə"}],
"sentence":{"en":"My sister and her teacher never order water together.","zh":"我姊姊和她的老師從不一起點水。"}},
{"id":"aa","ipa":"ɑ","kk":"ɑ","type":"vowel","group":"back","commons":"Open back unrounded vowel.ogg","name":"開口後母音 ah",
"how":"下巴大幅往下放，嘴巴張得很大，舌頭整體壓低並稍微往後縮。嘴唇完全不圓。感覺像看醫生時被要求張嘴說「啊」。",
"tips":"台灣學習者常把 ɑ 唸得太小聲、嘴巴不夠大，變成 ʌ（hot 變 hut），或把 ɑ 唸成 ɔ。ɑ 要把嘴巴張到最大，不要圓唇。用 hot–hut、lock–luck 成對練習。注意 car、heart 等字的 ɑ 後面要接捲舌 r。",
"spellings":[{"pattern":"o","words":["hot","stop","job"]},{"pattern":"a","words":["father","spa","calm"]},{"pattern":"ar","words":["car","heart","farm"]},{"pattern":"al（l 不發音）","words":["calm","palm"]}],
"examples":[{"word":"hot","ipa":"/hɑt/","zh":"熱的"},{"word":"stop","ipa":"/stɑp/","zh":"停止"},{"word":"father","ipa":"/ˈfɑðɚ/","zh":"父親"},{"word":"calm","ipa":"/kɑm/","zh":"冷靜的"},{"word":"car","ipa":"/kɑr/","zh":"汽車"},{"word":"heart","ipa":"/hɑrt/","zh":"心"},{"word":"job","ipa":"/dʒɑb/","zh":"工作"},{"word":"box","ipa":"/bɑks/","zh":"盒子"}],
"pairs":[{"a":"hot","ai":"/hɑt/","b":"hut","bi":"/hʌt/","vs":"ʌ"},{"a":"lock","ai":"/lɑk/","b":"luck","bi":"/lʌk/","vs":"ʌ"},{"a":"shot","ai":"/ʃɑt/","b":"shut","bi":"/ʃʌt/","vs":"ʌ"},{"a":"cot","ai":"/kɑt/","b":"caught","bi":"/kɔt/","vs":"ɔ"},{"a":"farm","ai":"/fɑrm/","b":"form","bi":"/fɔrm/","vs":"ɔr"}],
"sentence":{"en":"My father got a hot job on the farm.","zh":"我爸爸在農場找到了一份熱門工作。"}},
{"id":"ao","ipa":"ɔ","kk":"ɔ","type":"vowel","group":"back","commons":"Open-mid back rounded vowel.ogg","name":"圓唇後母音 aw",
"how":"舌頭後縮，位置在中間偏低。嘴唇要明顯收圓並稍微向前突出，嘴巴半開。聲音稍長，有點像國語的「喔」，但嘴巴張得比「喔」更開。",
"tips":"台灣學習者常把 ɔ 唸成 ɑ（dog 變 dag）或唸成 oʊ（law 變 low）。ɔ 要圓唇，但不能像 oʊ 一樣末尾滑向 ʊ，要保持單一穩定的音。用 caught–cot、law–low 成對練習。本站採用區分 ɔ 與 ɑ 的標示方式。",
"spellings":[{"pattern":"aw","words":["law","saw","draw"]},{"pattern":"au / augh","words":["cause","caught","taught"]},{"pattern":"al","words":["talk","walk","call"]},{"pattern":"o（g, ng, f 前）","words":["dog","long","off"]},{"pattern":"or","words":["more","door","for"]}],
"examples":[{"word":"dog","ipa":"/dɔg/","zh":"狗"},{"word":"law","ipa":"/lɔ/","zh":"法律"},{"word":"caught","ipa":"/kɔt/","zh":"抓住（過去式）"},{"word":"water","ipa":"/ˈwɔtɚ/","zh":"水"},{"word":"talk","ipa":"/tɔk/","zh":"談話"},{"word":"more","ipa":"/mɔr/","zh":"更多"},{"word":"call","ipa":"/kɔl/","zh":"打電話"},{"word":"long","ipa":"/lɔŋ/","zh":"長的"}],
"pairs":[{"a":"caught","ai":"/kɔt/","b":"cot","bi":"/kɑt/","vs":"ɑ"},{"a":"dawn","ai":"/dɔn/","b":"Don","bi":"/dɑn/","vs":"ɑ"},{"a":"law","ai":"/lɔ/","b":"low","bi":"/loʊ/","vs":"oʊ"},{"a":"bought","ai":"/bɔt/","b":"boat","bi":"/boʊt/","vs":"oʊ"},{"a":"walk","ai":"/wɔk/","b":"work","bi":"/wɝk/","vs":"ɝ"}],
"sentence":{"en":"Paul called and talked about his long walk with the dog.","zh":"保羅打電話來，聊他帶狗走的那段長路。"}},
{"id":"uh","ipa":"ʊ","kk":"ʊ","type":"vowel","group":"back","commons":"Near-close near-back rounded vowel.ogg","name":"短音 oo（鬆）",
"how":"舌頭後縮，位置偏高但比 u 低一點。嘴唇微微收圓，但不像 u 那樣用力突出。這是鬆音，發得短而輕，下巴稍微放鬆。",
"tips":"台灣學習者常把 ʊ 唸成 u（full 唸成 fool），因為中文「鳥」「烏」都是長的 u。ʊ 要短、嘴唇要放鬆，不要用力噘嘴。用 pull–pool、look–Luke 成對練習，有圓唇但不需要用力。",
"spellings":[{"pattern":"oo","words":["book","good","foot"]},{"pattern":"u","words":["put","full","pull"]},{"pattern":"ou（could, would, should）","words":["could","would","should"]}],
"examples":[{"word":"book","ipa":"/bʊk/","zh":"書"},{"word":"good","ipa":"/gʊd/","zh":"好的"},{"word":"put","ipa":"/pʊt/","zh":"放"},{"word":"look","ipa":"/lʊk/","zh":"看"},{"word":"foot","ipa":"/fʊt/","zh":"腳"},{"word":"woman","ipa":"/ˈwʊmən/","zh":"女人"},{"word":"could","ipa":"/kʊd/","zh":"能夠"},{"word":"cook","ipa":"/kʊk/","zh":"煮飯"}],
"pairs":[{"a":"full","ai":"/fʊl/","b":"fool","bi":"/ful/","vs":"u"},{"a":"pull","ai":"/pʊl/","b":"pool","bi":"/pul/","vs":"u"},{"a":"look","ai":"/lʊk/","b":"Luke","bi":"/luk/","vs":"u"},{"a":"should","ai":"/ʃʊd/","b":"shooed","bi":"/ʃud/","vs":"u"}],
"sentence":{"en":"The good cook could put a book on the wood.","zh":"那位好廚師可以把書放在木頭上。"}},
{"id":"uw","ipa":"u","kk":"u","type":"vowel","group":"back","commons":"Close back rounded vowel.ogg","name":"長音 oo（緊）",
"how":"舌頭後縮並抬到最高，嘴唇要用力收圓並向前突出，像要吹口哨。這是緊音，聲音拉長，嘴型從頭到尾保持穩定。",
"tips":"台灣學習者常把 u 唸得太短、嘴唇不夠圓，變成 ʊ（pool 變 pull）。u 要把嘴唇突出，聲音拉長一點。注意 u 在英文裡末尾常略帶滑動，但要維持純淨，不要加上 w 的音。用 pool–pull、food–foot 成對練習。",
"spellings":[{"pattern":"oo","words":["food","moon","school"]},{"pattern":"ue / ew","words":["blue","true","new"]},{"pattern":"ou","words":["group","soup"]},{"pattern":"u_e","words":["rule","June"]},{"pattern":"ui","words":["fruit","juice"]}],
"examples":[{"word":"blue","ipa":"/blu/","zh":"藍色"},{"word":"food","ipa":"/fud/","zh":"食物"},{"word":"moon","ipa":"/mun/","zh":"月亮"},{"word":"school","ipa":"/skul/","zh":"學校"},{"word":"too","ipa":"/tu/","zh":"也、太"},{"word":"new","ipa":"/nu/","zh":"新的"},{"word":"fruit","ipa":"/frut/","zh":"水果"},{"word":"group","ipa":"/grup/","zh":"團體"}],
"pairs":[{"a":"pool","ai":"/pul/","b":"pull","bi":"/pʊl/","vs":"ʊ"},{"a":"fool","ai":"/ful/","b":"full","bi":"/fʊl/","vs":"ʊ"},{"a":"Luke","ai":"/luk/","b":"look","bi":"/lʊk/","vs":"ʊ"},{"a":"shooed","ai":"/ʃud/","b":"should","bi":"/ʃʊd/","vs":"ʊ"}],
"sentence":{"en":"The new school serves fruit and soup at noon.","zh":"新學校在中午提供水果和湯。"}},
{"id":"ey","ipa":"eɪ","kk":"e","type":"diphthong","group":"diphthong","commons":null,"name":"雙母音 ay",
"how":"從 e 的位置開始，舌頭和下巴慢慢向上滑向 ɪ。起點的嘴巴半開，結束時嘴巴稍微閉合，嘴角略向兩側。要有明顯的「滑動」，前半長、後半短而輕。",
"tips":"台灣學習者常把 eɪ 唸成單純的 e（KK 音標中寫成 e），聽起來像 ɛ，讓 late 變成 let。要記得這是雙母音，要讓舌頭向上滑動。對鏡子看下巴稍微合起來。用 late–let、pain–pen 成對練習，確認結尾有滑向 ɪ。",
"spellings":[{"pattern":"a_e","words":["make","name","late"]},{"pattern":"ai / ay","words":["rain","day","wait"]},{"pattern":"ei / eigh / ey","words":["eight","they","weigh"]},{"pattern":"ea","words":["great","break"]}],
"examples":[{"word":"day","ipa":"/deɪ/","zh":"白天、日子"},{"word":"make","ipa":"/meɪk/","zh":"製作"},{"word":"rain","ipa":"/reɪn/","zh":"雨"},{"word":"name","ipa":"/neɪm/","zh":"名字"},{"word":"eight","ipa":"/eɪt/","zh":"八"},{"word":"great","ipa":"/greɪt/","zh":"很棒的"},{"word":"they","ipa":"/ðeɪ/","zh":"他們"},{"word":"baby","ipa":"/ˈbeɪbi/","zh":"嬰兒"}],
"pairs":[{"a":"late","ai":"/leɪt/","b":"let","bi":"/lɛt/","vs":"ɛ"},{"a":"pain","ai":"/peɪn/","b":"pen","bi":"/pɛn/","vs":"ɛ"},{"a":"wait","ai":"/weɪt/","b":"wet","bi":"/wɛt/","vs":"ɛ"},{"a":"gate","ai":"/geɪt/","b":"get","bi":"/gɛt/","vs":"ɛ"},{"a":"made","ai":"/meɪd/","b":"mad","bi":"/mæd/","vs":"æ"}],
"sentence":{"en":"They wait for the late train every day in the rain.","zh":"他們每天在雨中等那班晚點的火車。"}},
{"id":"ow","ipa":"oʊ","kk":"o","type":"diphthong","group":"diphthong","commons":null,"name":"雙母音 oh",
"how":"從 o 的位置開始，嘴唇半圓、嘴巴半開，然後舌頭和嘴唇慢慢向 ʊ 滑動，嘴唇越收越圓。起點比中文「歐」略放鬆，結尾向 u 的方向收。聲音要有明顯的由開到合的移動。",
"tips":"台灣學習者常把 oʊ 唸成單純的「歐」o，沒有結尾的滑動，或是唸成 ɔ（low 變 law）。記得嘴唇結束時要繼續收圓。用 low–law、coat–caught 成對練習。注意不要把結尾拖成過長的 w 音。",
"spellings":[{"pattern":"o_e","words":["home","phone","note"]},{"pattern":"oa","words":["boat","coat","road"]},{"pattern":"ow / oe","words":["know","show","toe"]},{"pattern":"o","words":["go","old","open"]}],
"examples":[{"word":"go","ipa":"/goʊ/","zh":"去"},{"word":"home","ipa":"/hoʊm/","zh":"家"},{"word":"boat","ipa":"/boʊt/","zh":"船"},{"word":"know","ipa":"/noʊ/","zh":"知道"},{"word":"phone","ipa":"/foʊn/","zh":"電話"},{"word":"over","ipa":"/ˈoʊvɚ/","zh":"在上方、結束"},{"word":"open","ipa":"/ˈoʊpən/","zh":"打開"},{"word":"old","ipa":"/oʊld/","zh":"老的"}],
"pairs":[{"a":"low","ai":"/loʊ/","b":"law","bi":"/lɔ/","vs":"ɔ"},{"a":"coat","ai":"/koʊt/","b":"caught","bi":"/kɔt/","vs":"ɔ"},{"a":"boat","ai":"/boʊt/","b":"bought","bi":"/bɔt/","vs":"ɔ"},{"a":"note","ai":"/noʊt/","b":"not","bi":"/nɑt/","vs":"ɑ"},{"a":"hope","ai":"/hoʊp/","b":"hop","bi":"/hɑp/","vs":"ɑ"}],
"sentence":{"en":"I know the old boat goes home slowly.","zh":"我知道那艘老船會慢慢開回家。"}},
{"id":"ay","ipa":"aɪ","kk":"aɪ","type":"diphthong","group":"diphthong","commons":null,"name":"雙母音 eye",
"how":"從嘴巴張大的 a 開始，下巴先放低，然後舌頭和下巴迅速向上滑向 ɪ，嘴角略向兩側拉。前半段要長而清楚，後半段短而輕。整體像國語的「愛」，但起點更低、更開。",
"tips":"台灣學習者常把 aɪ 唸得太短或結尾不夠，變成單純的「啊」。也可能把起點唸成 ɛ。重點是起點嘴巴要夠大，再快速滑向 ɪ。用 buy–boy、pie–pay 成對練習，確認三種雙母音 aɪ、eɪ、ɔɪ 的起點各不同。",
"spellings":[{"pattern":"i_e","words":["time","like","nice"]},{"pattern":"igh","words":["night","light","high"]},{"pattern":"y","words":["my","fly","try"]},{"pattern":"ie / uy","words":["die","buy"]}],
"examples":[{"word":"my","ipa":"/maɪ/","zh":"我的"},{"word":"time","ipa":"/taɪm/","zh":"時間"},{"word":"like","ipa":"/laɪk/","zh":"喜歡"},{"word":"night","ipa":"/naɪt/","zh":"夜晚"},{"word":"buy","ipa":"/baɪ/","zh":"買"},{"word":"nice","ipa":"/naɪs/","zh":"好的"},{"word":"light","ipa":"/laɪt/","zh":"光、燈"},{"word":"five","ipa":"/faɪv/","zh":"五"}],
"pairs":[{"a":"buy","ai":"/baɪ/","b":"boy","bi":"/bɔɪ/","vs":"ɔɪ"},{"a":"pie","ai":"/paɪ/","b":"pay","bi":"/peɪ/","vs":"eɪ"},{"a":"like","ai":"/laɪk/","b":"lake","bi":"/leɪk/","vs":"eɪ"},{"a":"mine","ai":"/maɪn/","b":"main","bi":"/meɪn/","vs":"eɪ"},{"a":"tie","ai":"/taɪ/","b":"toy","bi":"/tɔɪ/","vs":"ɔɪ"}],
"sentence":{"en":"My nice friend likes to fly high at night.","zh":"我的好朋友喜歡在夜裡高飛。"}},
{"id":"aw","ipa":"aʊ","kk":"aʊ","type":"diphthong","group":"diphthong","commons":null,"name":"雙母音 ow",
"how":"從嘴巴張大的 a 開始，然後下巴向上、嘴唇向前收圓，滑向 ʊ。起點要低而開，結尾的嘴型接近噘嘴。前半長而清楚，後半短而輕，不需要滑到完整的 u。",
"tips":"台灣學習者常把 aʊ 唸成「嗷」，結尾圓唇不夠，或唸得像 oʊ（now 變 no）。起點要夠大，不要用 o 開頭。用 now–no、out–oat 成對練習，注意嘴型從張大到圓唇的變化。",
"spellings":[{"pattern":"ou","words":["house","out","loud"]},{"pattern":"ow","words":["now","down","brown"]}],
"examples":[{"word":"now","ipa":"/naʊ/","zh":"現在"},{"word":"house","ipa":"/haʊs/","zh":"房子"},{"word":"out","ipa":"/aʊt/","zh":"外面"},{"word":"down","ipa":"/daʊn/","zh":"向下"},{"word":"brown","ipa":"/braʊn/","zh":"棕色"},{"word":"cow","ipa":"/kaʊ/","zh":"母牛"},{"word":"mouth","ipa":"/maʊθ/","zh":"嘴巴"},{"word":"town","ipa":"/taʊn/","zh":"小鎮"}],
"pairs":[{"a":"now","ai":"/naʊ/","b":"no","bi":"/noʊ/","vs":"oʊ"},{"a":"out","ai":"/aʊt/","b":"oat","bi":"/oʊt/","vs":"oʊ"},{"a":"loud","ai":"/laʊd/","b":"load","bi":"/loʊd/","vs":"oʊ"},{"a":"town","ai":"/taʊn/","b":"tone","bi":"/toʊn/","vs":"oʊ"}],
"sentence":{"en":"The brown cow ran out of the house and down to town.","zh":"那頭棕色的母牛跑出屋子，往下跑到鎮上。"}},
{"id":"oy","ipa":"ɔɪ","kk":"ɔɪ","type":"diphthong","group":"diphthong","commons":null,"name":"雙母音 oy",
"how":"從圓唇的 ɔ 開始，嘴唇圓、嘴巴半開。然後舌頭和下巴向上滑向 ɪ，嘴唇逐漸放鬆並向兩側拉。前半段要長而圓，後半段短而輕。",
"tips":"台灣學習者常把 ɔɪ 唸成「歐伊」兩個分開的音，或是起點不夠圓。要記得嘴唇先圓、再放鬆，中間連貫滑動。用 boy–buy、toy–tie 成對練習，注意區分 ɔɪ 的起點是圓唇，aɪ 的起點是大張嘴。",
"spellings":[{"pattern":"oy","words":["boy","toy","enjoy"]},{"pattern":"oi","words":["coin","voice","noise"]}],
"examples":[{"word":"boy","ipa":"/bɔɪ/","zh":"男孩"},{"word":"toy","ipa":"/tɔɪ/","zh":"玩具"},{"word":"coin","ipa":"/kɔɪn/","zh":"硬幣"},{"word":"voice","ipa":"/vɔɪs/","zh":"聲音"},{"word":"enjoy","ipa":"/ɪnˈdʒɔɪ/","zh":"享受"},{"word":"choice","ipa":"/tʃɔɪs/","zh":"選擇"},{"word":"noise","ipa":"/nɔɪz/","zh":"噪音"},{"word":"oil","ipa":"/ɔɪl/","zh":"油"}],
"pairs":[{"a":"boy","ai":"/bɔɪ/","b":"buy","bi":"/baɪ/","vs":"aɪ"},{"a":"toy","ai":"/tɔɪ/","b":"tie","bi":"/taɪ/","vs":"aɪ"},{"a":"coin","ai":"/kɔɪn/","b":"cone","bi":"/koʊn/","vs":"oʊ"},{"a":"noise","ai":"/nɔɪz/","b":"nose","bi":"/noʊz/","vs":"oʊ"},{"a":"foil","ai":"/fɔɪl/","b":"file","bi":"/faɪl/","vs":"aɪ"}],
"sentence":{"en":"The boy enjoys the noise of his toy coin.","zh":"那個男孩很喜歡他的玩具硬幣發出的聲音。"}}
],
// 子音
"consonants": [
 {
  "id": "p",
  "ipa": "p",
  "kk": "p",
  "type": "consonant",
  "group": "plosive",
  "voiced": false,
  "commons": "Voiceless bilabial plosive.ogg",
  "name": "無聲雙唇爆破音",
  "how": "雙唇緊閉，讓氣流在口中堵住，再突然放開，氣衝出來。這是無聲音，摸喉嚨不會震動。p 放在單字開頭或重音音節開頭時會送氣，手掌放在嘴前能感覺到一小股氣；在 s 後面（如 spy）則幾乎不送氣，聽起來比較像 b。",
  "tips": "台灣學習者常把 p 念得不夠送氣，聽起來像 b。練習時拿一張薄紙放在嘴前，念 pen、paper 時紙要明顯被吹動。字尾的 p（cup、stop）要完整閉唇，但不用爆出氣，也千萬不要多加 ə（念成 cup-uh）。",
  "spellings": [
   {
    "pattern": "p",
    "words": [
     "pen",
     "cup"
    ]
   },
   {
    "pattern": "pp",
    "words": [
     "happy",
     "apple"
    ]
   }
  ],
  "examples": [
   {
    "word": "pen",
    "ipa": "/pɛn/",
    "zh": "筆"
   },
   {
    "word": "paper",
    "ipa": "/ˈpeɪpɚ/",
    "zh": "紙"
   },
   {
    "word": "people",
    "ipa": "/ˈpipəl/",
    "zh": "人們"
   },
   {
    "word": "happy",
    "ipa": "/ˈhæpi/",
    "zh": "快樂的"
   },
   {
    "word": "apple",
    "ipa": "/ˈæpəl/",
    "zh": "蘋果"
   },
   {
    "word": "stop",
    "ipa": "/stɑp/",
    "zh": "停止"
   },
   {
    "word": "cup",
    "ipa": "/kʌp/",
    "zh": "杯子"
   },
   {
    "word": "help",
    "ipa": "/hɛlp/",
    "zh": "幫助"
   }
  ],
  "pairs": [
   {
    "a": "pin",
    "ai": "/pɪn/",
    "b": "bin",
    "bi": "/bɪn/",
    "vs": "b"
   },
   {
    "a": "pay",
    "ai": "/peɪ/",
    "b": "bay",
    "bi": "/beɪ/",
    "vs": "b"
   },
   {
    "a": "pat",
    "ai": "/pæt/",
    "b": "bat",
    "bi": "/bæt/",
    "vs": "b"
   },
   {
    "a": "cap",
    "ai": "/kæp/",
    "b": "cab",
    "bi": "/kæb/",
    "vs": "b"
   },
   {
    "a": "rope",
    "ai": "/roʊp/",
    "b": "robe",
    "bi": "/roʊb/",
    "vs": "b"
   },
   {
    "a": "pan",
    "ai": "/pæn/",
    "b": "fan",
    "bi": "/fæn/",
    "vs": "f"
   }
  ],
  "sentence": {
   "en": "Peter picked a pretty purple pepper.",
   "zh": "彼得挑了一根漂亮的紫色辣椒。"
  }
 },
 {
  "id": "b",
  "ipa": "b",
  "kk": "b",
  "type": "consonant",
  "group": "plosive",
  "voiced": true,
  "commons": "Voiced bilabial plosive.ogg",
  "name": "有聲雙唇爆破音",
  "how": "發音位置和 p 完全一樣：雙唇閉合後突然放開。差別在於 b 是有聲音，聲帶要震動，摸喉嚨能感覺到。b 不送氣，氣流比 p 弱很多。",
  "tips": "最常見的問題是 b 和 p 分不清，以及字尾 b（job、club）念得太輕或消失。練習時雙唇閉起來的同時就讓喉嚨震動，像嗡一聲再放開。字尾 b 要短而清楚，不要加 ə。",
  "spellings": [
   {
    "pattern": "b",
    "words": [
     "big",
     "job"
    ]
   },
   {
    "pattern": "bb",
    "words": [
     "rabbit",
     "hobby"
    ]
   }
  ],
  "examples": [
   {
    "word": "big",
    "ipa": "/bɪg/",
    "zh": "大的"
   },
   {
    "word": "baby",
    "ipa": "/ˈbeɪbi/",
    "zh": "嬰兒"
   },
   {
    "word": "book",
    "ipa": "/bʊk/",
    "zh": "書"
   },
   {
    "word": "table",
    "ipa": "/ˈteɪbəl/",
    "zh": "桌子"
   },
   {
    "word": "number",
    "ipa": "/ˈnʌmbɚ/",
    "zh": "數字"
   },
   {
    "word": "rabbit",
    "ipa": "/ˈræbɪt/",
    "zh": "兔子"
   },
   {
    "word": "job",
    "ipa": "/dʒɑb/",
    "zh": "工作"
   },
   {
    "word": "club",
    "ipa": "/klʌb/",
    "zh": "社團"
   }
  ],
  "pairs": [
   {
    "a": "bat",
    "ai": "/bæt/",
    "b": "pat",
    "bi": "/pæt/",
    "vs": "p"
   },
   {
    "a": "bin",
    "ai": "/bɪn/",
    "b": "pin",
    "bi": "/pɪn/",
    "vs": "p"
   },
   {
    "a": "ban",
    "ai": "/bæn/",
    "b": "van",
    "bi": "/væn/",
    "vs": "v"
   },
   {
    "a": "berry",
    "ai": "/ˈbɛri/",
    "b": "very",
    "bi": "/ˈvɛri/",
    "vs": "v"
   },
   {
    "a": "best",
    "ai": "/bɛst/",
    "b": "vest",
    "bi": "/vɛst/",
    "vs": "v"
   },
   {
    "a": "bed",
    "ai": "/bɛd/",
    "b": "dead",
    "bi": "/dɛd/",
    "vs": "d"
   }
  ],
  "sentence": {
   "en": "The baby bought a big blue ball.",
   "zh": "小嬰兒買了一顆大藍球。"
  }
 },
 {
  "id": "t",
  "ipa": "t",
  "kk": "t",
  "type": "consonant",
  "group": "plosive",
  "voiced": false,
  "commons": "Voiceless alveolar plosive.ogg",
  "name": "無聲齒齦爆破音",
  "how": "舌尖抵住上齒後方的齒齦，擋住氣流後瞬間放開。這是無聲音，喉嚨不震動。t 在字首或重音音節開頭時要送氣（top、attack），在 s 後面（stop）則不送氣。美式英語中，兩個母音之間的 t（water、city）常變成輕快的彈舌音，聽起來接近 d。",
  "tips": "台灣學習者常把字尾 t（eat、cat）省略，或是多念一個 ə。字尾 t 舌尖要確實抵住齒齦，停住即可。另外，t 的位置是齒齦而不是牙齒，舌頭不要伸出去。water、city 這類單字練習彈舌的輕 t。",
  "spellings": [
   {
    "pattern": "t",
    "words": [
     "top",
     "cat"
    ]
   },
   {
    "pattern": "tt",
    "words": [
     "little",
     "butter"
    ]
   },
   {
    "pattern": "ed",
    "words": [
     "jumped",
     "walked"
    ]
   }
  ],
  "examples": [
   {
    "word": "ten",
    "ipa": "/tɛn/",
    "zh": "十"
   },
   {
    "word": "time",
    "ipa": "/taɪm/",
    "zh": "時間"
   },
   {
    "word": "water",
    "ipa": "/ˈwɔtɚ/",
    "zh": "水"
   },
   {
    "word": "city",
    "ipa": "/ˈsɪti/",
    "zh": "城市"
   },
   {
    "word": "little",
    "ipa": "/ˈlɪtəl/",
    "zh": "小的"
   },
   {
    "word": "top",
    "ipa": "/tɑp/",
    "zh": "頂端"
   },
   {
    "word": "cat",
    "ipa": "/kæt/",
    "zh": "貓"
   },
   {
    "word": "eat",
    "ipa": "/it/",
    "zh": "吃"
   }
  ],
  "pairs": [
   {
    "a": "tie",
    "ai": "/taɪ/",
    "b": "die",
    "bi": "/daɪ/",
    "vs": "d"
   },
   {
    "a": "time",
    "ai": "/taɪm/",
    "b": "dime",
    "bi": "/daɪm/",
    "vs": "d"
   },
   {
    "a": "tip",
    "ai": "/tɪp/",
    "b": "dip",
    "bi": "/dɪp/",
    "vs": "d"
   },
   {
    "a": "bat",
    "ai": "/bæt/",
    "b": "bad",
    "bi": "/bæd/",
    "vs": "d"
   },
   {
    "a": "tin",
    "ai": "/tɪn/",
    "b": "thin",
    "bi": "/θɪn/",
    "vs": "θ"
   },
   {
    "a": "bat",
    "ai": "/bæt/",
    "b": "back",
    "bi": "/bæk/",
    "vs": "k"
   }
  ],
  "sentence": {
   "en": "Tom took ten tickets to the top.",
   "zh": "湯姆拿了十張票到頂樓。"
  }
 },
 {
  "id": "d",
  "ipa": "d",
  "kk": "d",
  "type": "consonant",
  "group": "plosive",
  "voiced": true,
  "commons": "Voiced alveolar plosive.ogg",
  "name": "有聲齒齦爆破音",
  "how": "舌尖位置和 t 相同，抵住上齒齦後放開，但 d 是有聲音，聲帶要震動。d 不送氣，念起來比 t 柔和。字尾的 d 發音時，喉嚨仍要保持震動直到舌尖放開。",
  "tips": "台灣學習者常把字尾 d（good、bed）念成 t，或是加上母音變成 goo-də。字尾 d 舌尖輕碰齦後就停，不要再加聲音。另外 th 的有聲音 ð 常被誤念成 d，要注意區分。-ed 結尾在有聲音後面要念 d（played）。",
  "spellings": [
   {
    "pattern": "d",
    "words": [
     "dog",
     "bed"
    ]
   },
   {
    "pattern": "dd",
    "words": [
     "ladder",
     "middle"
    ]
   },
   {
    "pattern": "ed",
    "words": [
     "played",
     "opened"
    ]
   }
  ],
  "examples": [
   {
    "word": "dog",
    "ipa": "/dɔg/",
    "zh": "狗"
   },
   {
    "word": "day",
    "ipa": "/deɪ/",
    "zh": "日子"
   },
   {
    "word": "drink",
    "ipa": "/drɪŋk/",
    "zh": "喝"
   },
   {
    "word": "ready",
    "ipa": "/ˈrɛdi/",
    "zh": "準備好的"
   },
   {
    "word": "under",
    "ipa": "/ˈʌndɚ/",
    "zh": "在下面"
   },
   {
    "word": "bed",
    "ipa": "/bɛd/",
    "zh": "床"
   },
   {
    "word": "hand",
    "ipa": "/hænd/",
    "zh": "手"
   },
   {
    "word": "good",
    "ipa": "/gʊd/",
    "zh": "好的"
   }
  ],
  "pairs": [
   {
    "a": "dime",
    "ai": "/daɪm/",
    "b": "time",
    "bi": "/taɪm/",
    "vs": "t"
   },
   {
    "a": "bad",
    "ai": "/bæd/",
    "b": "bat",
    "bi": "/bæt/",
    "vs": "t"
   },
   {
    "a": "dry",
    "ai": "/draɪ/",
    "b": "try",
    "bi": "/traɪ/",
    "vs": "t"
   },
   {
    "a": "day",
    "ai": "/deɪ/",
    "b": "they",
    "bi": "/ðeɪ/",
    "vs": "ð"
   },
   {
    "a": "den",
    "ai": "/dɛn/",
    "b": "then",
    "bi": "/ðɛn/",
    "vs": "ð"
   },
   {
    "a": "dare",
    "ai": "/dɛr/",
    "b": "there",
    "bi": "/ðɛr/",
    "vs": "ð"
   }
  ],
  "sentence": {
   "en": "Daddy did a dance down the deck.",
   "zh": "爸爸在甲板上跳了一支舞。"
  }
 },
 {
  "id": "k",
  "ipa": "k",
  "kk": "k",
  "type": "consonant",
  "group": "plosive",
  "voiced": false,
  "commons": "Voiceless velar plosive.ogg",
  "name": "無聲軟顎爆破音",
  "how": "舌後部抬起，頂住軟顎（口腔後上方），擋住氣流後放開。這是無聲音，喉嚨不震動。k 在字首或重音音節開頭會送氣（cat、key），在 s 後面（school、sky）不送氣，聽起來像 g。",
  "tips": "台灣學習者常把字尾 k（back、make）念得太弱或後面加 ə。字尾 k 舌後部頂住即可，不需要爆出聲音。注意拼字：c、k、ck、qu 都可能是 k 音，例如 cat、key、back、quick（quick 是 /kw/）。",
  "spellings": [
   {
    "pattern": "k",
    "words": [
     "key",
     "make"
    ]
   },
   {
    "pattern": "c",
    "words": [
     "cat",
     "cup"
    ]
   },
   {
    "pattern": "ck",
    "words": [
     "back",
     "quick"
    ]
   },
   {
    "pattern": "ch",
    "words": [
     "school",
     "chorus"
    ]
   }
  ],
  "examples": [
   {
    "word": "cat",
    "ipa": "/kæt/",
    "zh": "貓"
   },
   {
    "word": "key",
    "ipa": "/ki/",
    "zh": "鑰匙"
   },
   {
    "word": "school",
    "ipa": "/skul/",
    "zh": "學校"
   },
   {
    "word": "kitchen",
    "ipa": "/ˈkɪtʃɪn/",
    "zh": "廚房"
   },
   {
    "word": "pocket",
    "ipa": "/ˈpɑkɪt/",
    "zh": "口袋"
   },
   {
    "word": "back",
    "ipa": "/bæk/",
    "zh": "後面"
   },
   {
    "word": "make",
    "ipa": "/meɪk/",
    "zh": "製作"
   },
   {
    "word": "quick",
    "ipa": "/kwɪk/",
    "zh": "快的"
   }
  ],
  "pairs": [
   {
    "a": "cap",
    "ai": "/kæp/",
    "b": "gap",
    "bi": "/gæp/",
    "vs": "g"
   },
   {
    "a": "back",
    "ai": "/bæk/",
    "b": "bag",
    "bi": "/bæg/",
    "vs": "g"
   },
   {
    "a": "coat",
    "ai": "/koʊt/",
    "b": "goat",
    "bi": "/goʊt/",
    "vs": "g"
   },
   {
    "a": "came",
    "ai": "/keɪm/",
    "b": "game",
    "bi": "/geɪm/",
    "vs": "g"
   },
   {
    "a": "class",
    "ai": "/klæs/",
    "b": "glass",
    "bi": "/glæs/",
    "vs": "g"
   },
   {
    "a": "back",
    "ai": "/bæk/",
    "b": "bat",
    "bi": "/bæt/",
    "vs": "t"
   }
  ],
  "sentence": {
   "en": "Kate cooked a quick keg of coconut cake.",
   "zh": "凱特很快做了一大桶椰子蛋糕。"
  }
 },
 {
  "id": "g",
  "ipa": "g",
  "kk": "g",
  "type": "consonant",
  "group": "plosive",
  "voiced": true,
  "commons": "Voiced velar plosive.ogg",
  "name": "有聲軟顎爆破音",
  "how": "發音位置和 k 相同：舌後部頂住軟顎再放開，但 g 是有聲音，聲帶要震動。g 不送氣，念起來比 k 柔和。",
  "tips": "台灣學習者常把 g 念得像 k，或是把字尾 g（dog、big）省略掉，變成 dɔ。字尾 g 要讓舌後部頂住，短短發出聲音，不要加 ə。注意 ng 是另一個音 /ŋ/，字尾 -ng 不要多念 g；但 finger、angry 中間的 ng 確實有 /ŋg/。",
  "spellings": [
   {
    "pattern": "g",
    "words": [
     "go",
     "big"
    ]
   },
   {
    "pattern": "gg",
    "words": [
     "bigger",
     "egg"
    ]
   },
   {
    "pattern": "gu",
    "words": [
     "guess",
     "guitar"
    ]
   }
  ],
  "examples": [
   {
    "word": "go",
    "ipa": "/goʊ/",
    "zh": "去"
   },
   {
    "word": "get",
    "ipa": "/gɛt/",
    "zh": "得到"
   },
   {
    "word": "game",
    "ipa": "/geɪm/",
    "zh": "遊戲"
   },
   {
    "word": "green",
    "ipa": "/grin/",
    "zh": "綠色"
   },
   {
    "word": "ago",
    "ipa": "/əˈgoʊ/",
    "zh": "以前"
   },
   {
    "word": "bigger",
    "ipa": "/ˈbɪgɚ/",
    "zh": "更大的"
   },
   {
    "word": "big",
    "ipa": "/bɪg/",
    "zh": "大的"
   },
   {
    "word": "bag",
    "ipa": "/bæg/",
    "zh": "袋子"
   }
  ],
  "pairs": [
   {
    "a": "gap",
    "ai": "/gæp/",
    "b": "cap",
    "bi": "/kæp/",
    "vs": "k"
   },
   {
    "a": "bag",
    "ai": "/bæg/",
    "b": "back",
    "bi": "/bæk/",
    "vs": "k"
   },
   {
    "a": "goat",
    "ai": "/goʊt/",
    "b": "coat",
    "bi": "/koʊt/",
    "vs": "k"
   },
   {
    "a": "game",
    "ai": "/geɪm/",
    "b": "came",
    "bi": "/keɪm/",
    "vs": "k"
   },
   {
    "a": "glass",
    "ai": "/glæs/",
    "b": "class",
    "bi": "/klæs/",
    "vs": "k"
   },
   {
    "a": "gold",
    "ai": "/goʊld/",
    "b": "cold",
    "bi": "/koʊld/",
    "vs": "k"
   }
  ],
  "sentence": {
   "en": "Greg got a big green bag.",
   "zh": "葛雷格拿到一個大綠袋子。"
  }
 },
 {
  "id": "f",
  "ipa": "f",
  "kk": "f",
  "type": "consonant",
  "group": "fricative",
  "voiced": false,
  "commons": "Voiceless labiodental fricative.ogg",
  "name": "無聲唇齒摩擦音",
  "how": "上排牙齒輕輕碰下嘴唇，讓氣流從縫隙中持續摩擦而出。這是無聲音，喉嚨不震動。f 可以拉長，像輕輕吹氣一樣。",
  "tips": "f 對台灣學習者大致不難，但常見的錯誤是把拼字 ph、gh 的 f 音忘記（phone、laugh）。也有人在字尾 f（leaf、life）省略或念得像 /p/。練習時上齒要真的碰到下唇，氣持續吹出。",
  "spellings": [
   {
    "pattern": "f",
    "words": [
     "fish",
     "life"
    ]
   },
   {
    "pattern": "ff",
    "words": [
     "coffee",
     "off"
    ]
   },
   {
    "pattern": "ph",
    "words": [
     "phone",
     "graph"
    ]
   },
   {
    "pattern": "gh",
    "words": [
     "laugh",
     "enough"
    ]
   }
  ],
  "examples": [
   {
    "word": "fish",
    "ipa": "/fɪʃ/",
    "zh": "魚"
   },
   {
    "word": "five",
    "ipa": "/faɪv/",
    "zh": "五"
   },
   {
    "word": "phone",
    "ipa": "/foʊn/",
    "zh": "電話"
   },
   {
    "word": "coffee",
    "ipa": "/ˈkɔfi/",
    "zh": "咖啡"
   },
   {
    "word": "after",
    "ipa": "/ˈæftɚ/",
    "zh": "在……之後"
   },
   {
    "word": "laugh",
    "ipa": "/læf/",
    "zh": "笑"
   },
   {
    "word": "leaf",
    "ipa": "/lif/",
    "zh": "葉子"
   },
   {
    "word": "life",
    "ipa": "/laɪf/",
    "zh": "生活"
   }
  ],
  "pairs": [
   {
    "a": "fan",
    "ai": "/fæn/",
    "b": "van",
    "bi": "/væn/",
    "vs": "v"
   },
   {
    "a": "safe",
    "ai": "/seɪf/",
    "b": "save",
    "bi": "/seɪv/",
    "vs": "v"
   },
   {
    "a": "fine",
    "ai": "/faɪn/",
    "b": "vine",
    "bi": "/vaɪn/",
    "vs": "v"
   },
   {
    "a": "free",
    "ai": "/fri/",
    "b": "three",
    "bi": "/θri/",
    "vs": "θ"
   },
   {
    "a": "fan",
    "ai": "/fæn/",
    "b": "pan",
    "bi": "/pæn/",
    "vs": "p"
   },
   {
    "a": "fat",
    "ai": "/fæt/",
    "b": "hat",
    "bi": "/hæt/",
    "vs": "h"
   }
  ],
  "sentence": {
   "en": "Five fine friends found fresh fish.",
   "zh": "五個好朋友找到了新鮮的魚。"
  }
 },
 {
  "id": "v",
  "ipa": "v",
  "kk": "v",
  "type": "consonant",
  "group": "fricative",
  "voiced": true,
  "commons": "Voiced labiodental fricative.ogg",
  "name": "有聲唇齒摩擦音",
  "how": "發音位置和 f 一樣：上排牙齒輕碰下嘴唇，氣流持續摩擦。差別是 v 是有聲音，聲帶要震動，摸喉嚨和嘴唇都能感覺到嗡嗡的震動。",
  "tips": "台灣學習者最常把 v 念成 b 或 w（very 變 berry、wery）。關鍵是上齒要碰下唇，不是雙唇閉起來。先念 f 再加上聲音就是 v。字尾 v（love、have）也容易被念成 f 或省略，要保持震動直到結束，不要加 ə。",
  "spellings": [
   {
    "pattern": "v",
    "words": [
     "very",
     "move"
    ]
   },
   {
    "pattern": "ve",
    "words": [
     "love",
     "have"
    ]
   },
   {
    "pattern": "f",
    "words": [
     "of"
    ]
   }
  ],
  "examples": [
   {
    "word": "very",
    "ipa": "/ˈvɛri/",
    "zh": "非常"
   },
   {
    "word": "voice",
    "ipa": "/vɔɪs/",
    "zh": "聲音"
   },
   {
    "word": "seven",
    "ipa": "/ˈsɛvən/",
    "zh": "七"
   },
   {
    "word": "over",
    "ipa": "/ˈoʊvɚ/",
    "zh": "在……上方"
   },
   {
    "word": "never",
    "ipa": "/ˈnɛvɚ/",
    "zh": "從不"
   },
   {
    "word": "love",
    "ipa": "/lʌv/",
    "zh": "愛"
   },
   {
    "word": "have",
    "ipa": "/hæv/",
    "zh": "有"
   },
   {
    "word": "move",
    "ipa": "/muv/",
    "zh": "移動"
   }
  ],
  "pairs": [
   {
    "a": "van",
    "ai": "/væn/",
    "b": "ban",
    "bi": "/bæn/",
    "vs": "b"
   },
   {
    "a": "vest",
    "ai": "/vɛst/",
    "b": "best",
    "bi": "/bɛst/",
    "vs": "b"
   },
   {
    "a": "very",
    "ai": "/ˈvɛri/",
    "b": "berry",
    "bi": "/ˈbɛri/",
    "vs": "b"
   },
   {
    "a": "vine",
    "ai": "/vaɪn/",
    "b": "wine",
    "bi": "/waɪn/",
    "vs": "w"
   },
   {
    "a": "vet",
    "ai": "/vɛt/",
    "b": "wet",
    "bi": "/wɛt/",
    "vs": "w"
   },
   {
    "a": "save",
    "ai": "/seɪv/",
    "b": "safe",
    "bi": "/seɪf/",
    "vs": "f"
   }
  ],
  "sentence": {
   "en": "Victor visited seven very vivid valleys.",
   "zh": "維克多拜訪了七個非常鮮豔的山谷。"
  }
 },
 {
  "id": "th",
  "ipa": "θ",
  "kk": "θ",
  "type": "consonant",
  "group": "fricative",
  "voiced": false,
  "commons": "Voiceless dental fricative.ogg",
  "name": "無聲齒間摩擦音（咬舌 th）",
  "how": "舌尖輕放在上下牙齒之間，或輕抵上排牙齒後面，讓氣從舌頭與牙齒的縫隙中吹出。這是無聲音，喉嚨不震動，只有氣流聲，類似輕輕吹氣。",
  "tips": "台灣學習者常把 θ 念成 s（think 變 sink）或 f（three 變 free）。練習時對著鏡子，確認舌尖有露出一點點，然後只吹氣、不要出聲。字尾的 θ（mouth、bath）也容易被念成 s，要保持舌尖在牙齒間再收回。",
  "spellings": [
   {
    "pattern": "th",
    "words": [
     "think",
     "mouth"
    ]
   }
  ],
  "examples": [
   {
    "word": "think",
    "ipa": "/θɪŋk/",
    "zh": "想"
   },
   {
    "word": "three",
    "ipa": "/θri/",
    "zh": "三"
   },
   {
    "word": "thing",
    "ipa": "/θɪŋ/",
    "zh": "東西"
   },
   {
    "word": "thank",
    "ipa": "/θæŋk/",
    "zh": "謝謝"
   },
   {
    "word": "nothing",
    "ipa": "/ˈnʌθɪŋ/",
    "zh": "沒有東西"
   },
   {
    "word": "birthday",
    "ipa": "/ˈbɝθdeɪ/",
    "zh": "生日"
   },
   {
    "word": "mouth",
    "ipa": "/maʊθ/",
    "zh": "嘴巴"
   },
   {
    "word": "bath",
    "ipa": "/bæθ/",
    "zh": "洗澡"
   }
  ],
  "pairs": [
   {
    "a": "think",
    "ai": "/θɪŋk/",
    "b": "sink",
    "bi": "/sɪŋk/",
    "vs": "s"
   },
   {
    "a": "three",
    "ai": "/θri/",
    "b": "tree",
    "bi": "/tri/",
    "vs": "t"
   },
   {
    "a": "thin",
    "ai": "/θɪn/",
    "b": "tin",
    "bi": "/tɪn/",
    "vs": "t"
   },
   {
    "a": "thank",
    "ai": "/θæŋk/",
    "b": "sank",
    "bi": "/sæŋk/",
    "vs": "s"
   },
   {
    "a": "mouth",
    "ai": "/maʊθ/",
    "b": "mouse",
    "bi": "/maʊs/",
    "vs": "s"
   },
   {
    "a": "three",
    "ai": "/θri/",
    "b": "free",
    "bi": "/fri/",
    "vs": "f"
   }
  ],
  "sentence": {
   "en": "Thirty thin thieves thought about Thursday.",
   "zh": "三十個瘦小偷想著星期四的事。"
  }
 },
 {
  "id": "dh",
  "ipa": "ð",
  "kk": "ð",
  "type": "consonant",
  "group": "fricative",
  "voiced": true,
  "commons": "Voiced dental fricative.ogg",
  "name": "有聲齒間摩擦音（咬舌 the）",
  "how": "舌位和 θ 一樣：舌尖放在上下牙齒之間或輕抵上齒。差別是 ð 是有聲音，聲帶要震動，摸喉嚨會感覺到震動，同時舌尖會有輕微的麻麻感。",
  "tips": "台灣學習者常把 ð 念成 d（then 變 den）或 z（the 變 ze）。要記得舌尖輕碰牙齒，氣流持續通過，而不是舌尖頂住齒齦。the、this、that、they 這些最常用的功能字都有 ð，要多練習。the 在子音前念 /ðə/，不要念成 /di/。",
  "spellings": [
   {
    "pattern": "th",
    "words": [
     "the",
     "mother"
    ]
   }
  ],
  "examples": [
   {
    "word": "the",
    "ipa": "/ðə/",
    "zh": "（定冠詞）"
   },
   {
    "word": "this",
    "ipa": "/ðɪs/",
    "zh": "這個"
   },
   {
    "word": "that",
    "ipa": "/ðæt/",
    "zh": "那個"
   },
   {
    "word": "they",
    "ipa": "/ðeɪ/",
    "zh": "他們"
   },
   {
    "word": "mother",
    "ipa": "/ˈmʌðɚ/",
    "zh": "母親"
   },
   {
    "word": "brother",
    "ipa": "/ˈbrʌðɚ/",
    "zh": "兄弟"
   },
   {
    "word": "weather",
    "ipa": "/ˈwɛðɚ/",
    "zh": "天氣"
   },
   {
    "word": "breathe",
    "ipa": "/brið/",
    "zh": "呼吸"
   }
  ],
  "pairs": [
   {
    "a": "they",
    "ai": "/ðeɪ/",
    "b": "day",
    "bi": "/deɪ/",
    "vs": "d"
   },
   {
    "a": "then",
    "ai": "/ðɛn/",
    "b": "den",
    "bi": "/dɛn/",
    "vs": "d"
   },
   {
    "a": "though",
    "ai": "/ðoʊ/",
    "b": "dough",
    "bi": "/doʊ/",
    "vs": "d"
   },
   {
    "a": "breathe",
    "ai": "/brið/",
    "b": "breeze",
    "bi": "/briz/",
    "vs": "z"
   },
   {
    "a": "teethe",
    "ai": "/tið/",
    "b": "tease",
    "bi": "/tiz/",
    "vs": "z"
   },
   {
    "a": "there",
    "ai": "/ðɛr/",
    "b": "dare",
    "bi": "/dɛr/",
    "vs": "d"
   }
  ],
  "sentence": {
   "en": "My brother and mother like this weather.",
   "zh": "我哥哥和媽媽喜歡這種天氣。"
  }
 },
 {
  "id": "s",
  "ipa": "s",
  "kk": "s",
  "type": "consonant",
  "group": "fricative",
  "voiced": false,
  "commons": "Voiceless alveolar sibilant.ogg",
  "name": "無聲齒齦摩擦音",
  "how": "舌尖靠近上齒齦，但不完全接觸，牙齒幾乎閉合，氣流從窄縫中吹出，發出嘶嘶聲。這是無聲音，喉嚨不震動。",
  "tips": "台灣學習者最大的問題是字尾 s（cats、books、bus）被省略，或是 s 與 z 不分。複數 -s 和第三人稱 -s 要念出來，在無聲子音後念 /s/（cats），在有聲音後念 /z/（dogs）。s 與 θ 也常混淆，舌尖不要伸出牙齒。",
  "spellings": [
   {
    "pattern": "s",
    "words": [
     "sun",
     "bus"
    ]
   },
   {
    "pattern": "ss",
    "words": [
     "class",
     "lesson"
    ]
   },
   {
    "pattern": "c",
    "words": [
     "city",
     "nice"
    ]
   },
   {
    "pattern": "sc",
    "words": [
     "scene",
     "science"
    ]
   }
  ],
  "examples": [
   {
    "word": "sun",
    "ipa": "/sʌn/",
    "zh": "太陽"
   },
   {
    "word": "say",
    "ipa": "/seɪ/",
    "zh": "說"
   },
   {
    "word": "city",
    "ipa": "/ˈsɪti/",
    "zh": "城市"
   },
   {
    "word": "small",
    "ipa": "/smɔl/",
    "zh": "小的"
   },
   {
    "word": "lesson",
    "ipa": "/ˈlɛsən/",
    "zh": "課程"
   },
   {
    "word": "house",
    "ipa": "/haʊs/",
    "zh": "房子"
   },
   {
    "word": "bus",
    "ipa": "/bʌs/",
    "zh": "公車"
   },
   {
    "word": "class",
    "ipa": "/klæs/",
    "zh": "班級"
   }
  ],
  "pairs": [
   {
    "a": "sink",
    "ai": "/sɪŋk/",
    "b": "think",
    "bi": "/θɪŋk/",
    "vs": "θ"
   },
   {
    "a": "sip",
    "ai": "/sɪp/",
    "b": "zip",
    "bi": "/zɪp/",
    "vs": "z"
   },
   {
    "a": "bus",
    "ai": "/bʌs/",
    "b": "buzz",
    "bi": "/bʌz/",
    "vs": "z"
   },
   {
    "a": "sip",
    "ai": "/sɪp/",
    "b": "ship",
    "bi": "/ʃɪp/",
    "vs": "ʃ"
   },
   {
    "a": "ice",
    "ai": "/aɪs/",
    "b": "eyes",
    "bi": "/aɪz/",
    "vs": "z"
   },
   {
    "a": "sue",
    "ai": "/su/",
    "b": "shoe",
    "bi": "/ʃu/",
    "vs": "ʃ"
   }
  ],
  "sentence": {
   "en": "Sam sees six small sisters sit in the sun.",
   "zh": "山姆看見六個小姊妹坐在太陽下。"
  }
 },
 {
  "id": "z",
  "ipa": "z",
  "kk": "z",
  "type": "consonant",
  "group": "fricative",
  "voiced": true,
  "commons": "Voiced alveolar sibilant.ogg",
  "name": "有聲齒齦摩擦音",
  "how": "口型和 s 完全一樣，舌尖靠近上齒齦，氣流從窄縫吹出。差別是 z 是有聲音，聲帶要震動，會發出嗡嗡的聲音。",
  "tips": "國語沒有 z 這個有聲音，台灣學習者常把 z 念成 s，或把 zoo 念成「租」般的 dz。注意不要在 z 前面加 d 或 t。字尾 -s 在有聲音後（dogs、eyes）要念 /z/，不是 /s/。先念長長的 s，再打開聲帶就是 z。",
  "spellings": [
   {
    "pattern": "z",
    "words": [
     "zoo",
     "size"
    ]
   },
   {
    "pattern": "s",
    "words": [
     "easy",
     "nose"
    ]
   },
   {
    "pattern": "zz",
    "words": [
     "buzz",
     "pizza"
    ]
   },
   {
    "pattern": "x",
    "words": [
     "xylophone"
    ]
   }
  ],
  "examples": [
   {
    "word": "zoo",
    "ipa": "/zu/",
    "zh": "動物園"
   },
   {
    "word": "zero",
    "ipa": "/ˈzɪroʊ/",
    "zh": "零"
   },
   {
    "word": "busy",
    "ipa": "/ˈbɪzi/",
    "zh": "忙碌的"
   },
   {
    "word": "easy",
    "ipa": "/ˈizi/",
    "zh": "容易的"
   },
   {
    "word": "music",
    "ipa": "/ˈmjuzɪk/",
    "zh": "音樂"
   },
   {
    "word": "nose",
    "ipa": "/noʊz/",
    "zh": "鼻子"
   },
   {
    "word": "please",
    "ipa": "/pliz/",
    "zh": "請"
   },
   {
    "word": "size",
    "ipa": "/saɪz/",
    "zh": "尺寸"
   }
  ],
  "pairs": [
   {
    "a": "zip",
    "ai": "/zɪp/",
    "b": "sip",
    "bi": "/sɪp/",
    "vs": "s"
   },
   {
    "a": "zoo",
    "ai": "/zu/",
    "b": "sue",
    "bi": "/su/",
    "vs": "s"
   },
   {
    "a": "buzz",
    "ai": "/bʌz/",
    "b": "bus",
    "bi": "/bʌs/",
    "vs": "s"
   },
   {
    "a": "eyes",
    "ai": "/aɪz/",
    "b": "ice",
    "bi": "/aɪs/",
    "vs": "s"
   },
   {
    "a": "rise",
    "ai": "/raɪz/",
    "b": "rice",
    "bi": "/raɪs/",
    "vs": "s"
   },
   {
    "a": "peas",
    "ai": "/piz/",
    "b": "peace",
    "bi": "/pis/",
    "vs": "s"
   }
  ],
  "sentence": {
   "en": "Zack uses his nose to find easy prizes.",
   "zh": "札克用鼻子找到容易的獎品。"
  }
 },
 {
  "id": "sh",
  "ipa": "ʃ",
  "kk": "ʃ",
  "type": "consonant",
  "group": "fricative",
  "voiced": false,
  "commons": "Voiceless palato-alveolar sibilant.ogg",
  "name": "無聲顎齦摩擦音（sh）",
  "how": "舌面抬高靠近硬顎前方，舌尖稍微後縮，嘴唇微微向前突出成圓形，氣流從窄縫吹出，像叫人安靜的「噓」聲。這是無聲音，喉嚨不震動。",
  "tips": "台灣學習者常把 ʃ 念成 s（ship 變 sip），特別是 she、sheep 這類字。注意嘴唇要稍微噘起，舌頭後縮。另一個常見問題是 ʃ 與 tʃ 混淆，ʃ 是持續吹氣，tʃ 開頭有個短暫的阻塞。",
  "spellings": [
   {
    "pattern": "sh",
    "words": [
     "she",
     "fish"
    ]
   },
   {
    "pattern": "ti",
    "words": [
     "nation",
     "station"
    ]
   },
   {
    "pattern": "ci",
    "words": [
     "special",
     "social"
    ]
   },
   {
    "pattern": "ch",
    "words": [
     "machine",
     "chef"
    ]
   },
   {
    "pattern": "s",
    "words": [
     "sugar",
     "sure"
    ]
   }
  ],
  "examples": [
   {
    "word": "she",
    "ipa": "/ʃi/",
    "zh": "她"
   },
   {
    "word": "shoe",
    "ipa": "/ʃu/",
    "zh": "鞋子"
   },
   {
    "word": "ship",
    "ipa": "/ʃɪp/",
    "zh": "船"
   },
   {
    "word": "sugar",
    "ipa": "/ˈʃʊgɚ/",
    "zh": "糖"
   },
   {
    "word": "nation",
    "ipa": "/ˈneɪʃən/",
    "zh": "國家"
   },
   {
    "word": "machine",
    "ipa": "/məˈʃin/",
    "zh": "機器"
   },
   {
    "word": "fish",
    "ipa": "/fɪʃ/",
    "zh": "魚"
   },
   {
    "word": "push",
    "ipa": "/pʊʃ/",
    "zh": "推"
   }
  ],
  "pairs": [
   {
    "a": "ship",
    "ai": "/ʃɪp/",
    "b": "sip",
    "bi": "/sɪp/",
    "vs": "s"
   },
   {
    "a": "shoe",
    "ai": "/ʃu/",
    "b": "sue",
    "bi": "/su/",
    "vs": "s"
   },
   {
    "a": "she",
    "ai": "/ʃi/",
    "b": "sea",
    "bi": "/si/",
    "vs": "s"
   },
   {
    "a": "shy",
    "ai": "/ʃaɪ/",
    "b": "sigh",
    "bi": "/saɪ/",
    "vs": "s"
   },
   {
    "a": "shop",
    "ai": "/ʃɑp/",
    "b": "chop",
    "bi": "/tʃɑp/",
    "vs": "tʃ"
   },
   {
    "a": "sheep",
    "ai": "/ʃip/",
    "b": "cheap",
    "bi": "/tʃip/",
    "vs": "tʃ"
   }
  ],
  "sentence": {
   "en": "She shops for shiny shoes on the shore.",
   "zh": "她在海岸邊買閃亮的鞋子。"
  }
 },
 {
  "id": "zh",
  "ipa": "ʒ",
  "kk": "ʒ",
  "type": "consonant",
  "group": "fricative",
  "voiced": true,
  "commons": "Voiced palato-alveolar sibilant.ogg",
  "name": "有聲顎齦摩擦音（zh）",
  "how": "口型和 ʃ 完全一樣：舌面抬向硬顎前方，嘴唇稍微噘起，氣流持續摩擦。差別是 ʒ 是有聲音，聲帶要震動。這個音很少出現在字首，多在字中或字尾，如 vision、beige。",
  "tips": "ʒ 在國語中沒有對應，台灣學習者常把它念成 dʒ（像 j）或 ʃ，也有人念成 z。先念長長的 ʃ，再加上聲帶震動就是 ʒ。字中的 -sion、-sure 結尾（vision、measure）要特別熟悉。ʒ 的最小對比字很少，所以靠聽與模仿比較有用。",
  "spellings": [
   {
    "pattern": "si",
    "words": [
     "vision",
     "decision"
    ]
   },
   {
    "pattern": "su",
    "words": [
     "measure",
     "pleasure"
    ]
   },
   {
    "pattern": "ge",
    "words": [
     "beige",
     "mirage"
    ]
   },
   {
    "pattern": "s",
    "words": [
     "television"
    ]
   }
  ],
  "examples": [
   {
    "word": "vision",
    "ipa": "/ˈvɪʒən/",
    "zh": "視力"
   },
   {
    "word": "television",
    "ipa": "/ˈtɛləˌvɪʒən/",
    "zh": "電視"
   },
   {
    "word": "measure",
    "ipa": "/ˈmɛʒɚ/",
    "zh": "測量"
   },
   {
    "word": "pleasure",
    "ipa": "/ˈplɛʒɚ/",
    "zh": "愉快"
   },
   {
    "word": "treasure",
    "ipa": "/ˈtrɛʒɚ/",
    "zh": "寶藏"
   },
   {
    "word": "decision",
    "ipa": "/dɪˈsɪʒən/",
    "zh": "決定"
   },
   {
    "word": "confusion",
    "ipa": "/kənˈfjuʒən/",
    "zh": "混亂"
   },
   {
    "word": "beige",
    "ipa": "/beɪʒ/",
    "zh": "米色"
   }
  ],
  "pairs": [
   {
    "a": "beige",
    "ai": "/beɪʒ/",
    "b": "bays",
    "bi": "/beɪz/",
    "vs": "z"
   },
   {
    "a": "rouge",
    "ai": "/ruʒ/",
    "b": "ruse",
    "bi": "/ruz/",
    "vs": "z"
   },
   {
    "a": "rouge",
    "ai": "/ruʒ/",
    "b": "rude",
    "bi": "/rud/",
    "vs": "d"
   },
   {
    "a": "beige",
    "ai": "/beɪʒ/",
    "b": "bait",
    "bi": "/beɪt/",
    "vs": "t"
   }
  ],
  "sentence": {
   "en": "It was my pleasure to measure the treasure.",
   "zh": "很榮幸能測量這份寶藏。"
  }
 },
 {
  "id": "h",
  "ipa": "h",
  "kk": "h",
  "type": "consonant",
  "group": "fricative",
  "voiced": false,
  "commons": "Voiceless glottal fricative.ogg",
  "name": "無聲喉擦音",
  "how": "嘴巴張開，像要對著鏡子哈氣一樣，讓氣流從喉嚨輕輕通過，口腔裡沒有任何阻擋。這是無聲音，聲帶不震動。h 只出現在母音前，後面的母音形狀會預先在口中擺好。",
  "tips": "台灣學習者常把 h 念得太重，像國語的「ㄏ」會有摩擦；英文 h 更輕、更像哈氣。另一個常見問題是漏掉 h（hot 念成 ot）。注意 hour、honest 拼字有 h 卻不念。h 不會出現在字尾。",
  "spellings": [
   {
    "pattern": "h",
    "words": [
     "he",
     "home"
    ]
   },
   {
    "pattern": "wh",
    "words": [
     "who",
     "whole"
    ]
   }
  ],
  "examples": [
   {
    "word": "he",
    "ipa": "/hi/",
    "zh": "他"
   },
   {
    "word": "home",
    "ipa": "/hoʊm/",
    "zh": "家"
   },
   {
    "word": "who",
    "ipa": "/hu/",
    "zh": "誰"
   },
   {
    "word": "hot",
    "ipa": "/hɑt/",
    "zh": "熱的"
   },
   {
    "word": "happy",
    "ipa": "/ˈhæpi/",
    "zh": "快樂的"
   },
   {
    "word": "hotel",
    "ipa": "/hoʊˈtɛl/",
    "zh": "旅館"
   },
   {
    "word": "behind",
    "ipa": "/bɪˈhaɪnd/",
    "zh": "在……後面"
   },
   {
    "word": "ahead",
    "ipa": "/əˈhɛd/",
    "zh": "在前面"
   }
  ],
  "pairs": [
   {
    "a": "hat",
    "ai": "/hæt/",
    "b": "at",
    "bi": "/æt/",
    "vs": "（無聲）"
   },
   {
    "a": "heat",
    "ai": "/hit/",
    "b": "eat",
    "bi": "/it/",
    "vs": "（無聲）"
   },
   {
    "a": "hair",
    "ai": "/hɛr/",
    "b": "air",
    "bi": "/ɛr/",
    "vs": "（無聲）"
   },
   {
    "a": "hit",
    "ai": "/hɪt/",
    "b": "it",
    "bi": "/ɪt/",
    "vs": "（無聲）"
   },
   {
    "a": "hold",
    "ai": "/hoʊld/",
    "b": "old",
    "bi": "/oʊld/",
    "vs": "（無聲）"
   },
   {
    "a": "heart",
    "ai": "/hɑrt/",
    "b": "art",
    "bi": "/ɑrt/",
    "vs": "（無聲）"
   }
  ],
  "sentence": {
   "en": "Harry hopes he has a happy holiday at home.",
   "zh": "哈利希望他在家過個快樂的假期。"
  }
 },
 {
  "id": "ch",
  "ipa": "tʃ",
  "kk": "tʃ",
  "type": "consonant",
  "group": "affricate",
  "voiced": false,
  "commons": "Voiceless palato-alveolar affricate.ogg",
  "name": "無聲顎齦塞擦音（ch）",
  "how": "這是由 t 和 ʃ 快速連在一起的音：舌尖與舌葉抵住齒齦後方堵住氣流，再慢慢放開成 ʃ 的摩擦。嘴唇微噘，喉嚨不震動。",
  "tips": "台灣學習者常把 tʃ 念成 ʃ（chair 變 share）或 dʒ。字尾 tʃ（watch、much）也容易漏掉 t 的部分，或是加上母音。練習時先閉住氣流，再用 ʃ 把氣放出。tʃ 與國語的「ㄑ」、「ㄔ」不同，舌尖與舌葉抵住齒齦後方，不是捲舌。",
  "spellings": [
   {
    "pattern": "ch",
    "words": [
     "chair",
     "much"
    ]
   },
   {
    "pattern": "tch",
    "words": [
     "watch",
     "kitchen"
    ]
   },
   {
    "pattern": "t",
    "words": [
     "nature",
     "picture"
    ]
   }
  ],
  "examples": [
   {
    "word": "chair",
    "ipa": "/tʃɛr/",
    "zh": "椅子"
   },
   {
    "word": "cheese",
    "ipa": "/tʃiz/",
    "zh": "起司"
   },
   {
    "word": "church",
    "ipa": "/tʃɝtʃ/",
    "zh": "教堂"
   },
   {
    "word": "teacher",
    "ipa": "/ˈtitʃɚ/",
    "zh": "老師"
   },
   {
    "word": "kitchen",
    "ipa": "/ˈkɪtʃɪn/",
    "zh": "廚房"
   },
   {
    "word": "watch",
    "ipa": "/wɑtʃ/",
    "zh": "手錶"
   },
   {
    "word": "much",
    "ipa": "/mʌtʃ/",
    "zh": "很多"
   },
   {
    "word": "lunch",
    "ipa": "/lʌntʃ/",
    "zh": "午餐"
   }
  ],
  "pairs": [
   {
    "a": "chair",
    "ai": "/tʃɛr/",
    "b": "share",
    "bi": "/ʃɛr/",
    "vs": "ʃ"
   },
   {
    "a": "cheap",
    "ai": "/tʃip/",
    "b": "sheep",
    "bi": "/ʃip/",
    "vs": "ʃ"
   },
   {
    "a": "match",
    "ai": "/mætʃ/",
    "b": "mash",
    "bi": "/mæʃ/",
    "vs": "ʃ"
   },
   {
    "a": "chop",
    "ai": "/tʃɑp/",
    "b": "shop",
    "bi": "/ʃɑp/",
    "vs": "ʃ"
   },
   {
    "a": "choke",
    "ai": "/tʃoʊk/",
    "b": "joke",
    "bi": "/dʒoʊk/",
    "vs": "dʒ"
   },
   {
    "a": "cheap",
    "ai": "/tʃip/",
    "b": "jeep",
    "bi": "/dʒip/",
    "vs": "dʒ"
   }
  ],
  "sentence": {
   "en": "The teacher chose cheese for lunch.",
   "zh": "老師午餐選了起司。"
  }
 },
 {
  "id": "jh",
  "ipa": "dʒ",
  "kk": "dʒ",
  "type": "consonant",
  "group": "affricate",
  "voiced": true,
  "commons": "Voiced palato-alveolar affricate.ogg",
  "name": "有聲顎齦塞擦音（j）",
  "how": "這是由 d 和 ʒ 快速連在一起的音：舌面抵住硬顎前方堵住氣流，再放開成 ʒ 的摩擦。嘴唇微噘，聲帶全程震動，是 tʃ 的有聲音版本。",
  "tips": "台灣學習者常把 dʒ 念成 tʃ（joke 變 choke）或 ʒ，也可能念成國語的「ㄐ」。字尾 dʒ（age、bridge）要保持聲帶震動到結束，不要念成 tʃ 或加 ə。拼字 j、g、dge 都可能是 dʒ。",
  "spellings": [
   {
    "pattern": "j",
    "words": [
     "job",
     "joke"
    ]
   },
   {
    "pattern": "g",
    "words": [
     "magic",
     "giant"
    ]
   },
   {
    "pattern": "dge",
    "words": [
     "bridge",
     "judge"
    ]
   },
   {
    "pattern": "ge",
    "words": [
     "age",
     "large"
    ]
   }
  ],
  "examples": [
   {
    "word": "job",
    "ipa": "/dʒɑb/",
    "zh": "工作"
   },
   {
    "word": "joke",
    "ipa": "/dʒoʊk/",
    "zh": "笑話"
   },
   {
    "word": "enjoy",
    "ipa": "/ɪnˈdʒɔɪ/",
    "zh": "享受"
   },
   {
    "word": "magic",
    "ipa": "/ˈmædʒɪk/",
    "zh": "魔法"
   },
   {
    "word": "larger",
    "ipa": "/ˈlɑrdʒɚ/",
    "zh": "更大的"
   },
   {
    "word": "bridge",
    "ipa": "/brɪdʒ/",
    "zh": "橋"
   },
   {
    "word": "page",
    "ipa": "/peɪdʒ/",
    "zh": "頁"
   },
   {
    "word": "age",
    "ipa": "/eɪdʒ/",
    "zh": "年齡"
   }
  ],
  "pairs": [
   {
    "a": "joke",
    "ai": "/dʒoʊk/",
    "b": "choke",
    "bi": "/tʃoʊk/",
    "vs": "tʃ"
   },
   {
    "a": "jeep",
    "ai": "/dʒip/",
    "b": "cheap",
    "bi": "/tʃip/",
    "vs": "tʃ"
   },
   {
    "a": "badge",
    "ai": "/bædʒ/",
    "b": "batch",
    "bi": "/bætʃ/",
    "vs": "tʃ"
   },
   {
    "a": "jet",
    "ai": "/dʒɛt/",
    "b": "yet",
    "bi": "/jɛt/",
    "vs": "j"
   },
   {
    "a": "jam",
    "ai": "/dʒæm/",
    "b": "yam",
    "bi": "/jæm/",
    "vs": "j"
   },
   {
    "a": "jam",
    "ai": "/dʒæm/",
    "b": "dam",
    "bi": "/dæm/",
    "vs": "d"
   }
  ],
  "sentence": {
   "en": "The judge enjoyed a joke on the bridge.",
   "zh": "法官在橋上開心地聽了一個笑話。"
  }
 },
 {
  "id": "m",
  "ipa": "m",
  "kk": "m",
  "type": "consonant",
  "group": "nasal",
  "voiced": true,
  "commons": "Bilabial nasal.ogg",
  "name": "雙唇鼻音",
  "how": "雙唇完全閉合，聲帶震動，氣流改從鼻腔出去。摸鼻子兩側會感覺到震動。m 是有聲音，可以持續拉長。",
  "tips": "m 對台灣學習者通常不難，但字尾 m（team、from）要記得雙唇真的閉起來，不要變成 n 或在後面加 ə。也有人把字尾 m 念成 n（some 像 sun）。練習時念 team 要讓嘴唇閉合並持續鼻音，再放開。",
  "spellings": [
   {
    "pattern": "m",
    "words": [
     "man",
     "team"
    ]
   },
   {
    "pattern": "mm",
    "words": [
     "summer",
     "hammer"
    ]
   },
   {
    "pattern": "mb",
    "words": [
     "lamb",
     "thumb"
    ]
   }
  ],
  "examples": [
   {
    "word": "man",
    "ipa": "/mæn/",
    "zh": "男人"
   },
   {
    "word": "music",
    "ipa": "/ˈmjuzɪk/",
    "zh": "音樂"
   },
   {
    "word": "mother",
    "ipa": "/ˈmʌðɚ/",
    "zh": "母親"
   },
   {
    "word": "summer",
    "ipa": "/ˈsʌmɚ/",
    "zh": "夏天"
   },
   {
    "word": "number",
    "ipa": "/ˈnʌmbɚ/",
    "zh": "數字"
   },
   {
    "word": "time",
    "ipa": "/taɪm/",
    "zh": "時間"
   },
   {
    "word": "team",
    "ipa": "/tim/",
    "zh": "團隊"
   },
   {
    "word": "from",
    "ipa": "/frʌm/",
    "zh": "來自"
   }
  ],
  "pairs": [
   {
    "a": "mine",
    "ai": "/maɪn/",
    "b": "nine",
    "bi": "/naɪn/",
    "vs": "n"
   },
   {
    "a": "map",
    "ai": "/mæp/",
    "b": "nap",
    "bi": "/næp/",
    "vs": "n"
   },
   {
    "a": "same",
    "ai": "/seɪm/",
    "b": "sane",
    "bi": "/seɪn/",
    "vs": "n"
   },
   {
    "a": "team",
    "ai": "/tim/",
    "b": "teen",
    "bi": "/tin/",
    "vs": "n"
   },
   {
    "a": "some",
    "ai": "/sʌm/",
    "b": "sun",
    "bi": "/sʌn/",
    "vs": "n"
   },
   {
    "a": "mat",
    "ai": "/mæt/",
    "b": "bat",
    "bi": "/bæt/",
    "vs": "b"
   }
  ],
  "sentence": {
   "en": "My mom makes me a warm meal in summer.",
   "zh": "夏天媽媽幫我做一頓熱騰騰的飯。"
  }
 },
 {
  "id": "n",
  "ipa": "n",
  "kk": "n",
  "type": "consonant",
  "group": "nasal",
  "voiced": true,
  "commons": "Alveolar nasal.ogg",
  "name": "齒齦鼻音",
  "how": "舌尖抵住上齒齦，堵住口腔氣流，聲帶震動，氣流從鼻腔出去。舌尖位置和 t、d 一樣，但 n 是氣流走鼻子。",
  "tips": "台灣學習者常把 n 和 l 混淆（night 變 light），這在南部口音特別明顯。n 時舌尖頂住齦後氣從鼻子出，捏住鼻子應該會悶掉；l 時氣從舌頭兩側出。字尾 n（sun、rain）也要舌尖抵住，不要念成 ŋ。",
  "spellings": [
   {
    "pattern": "n",
    "words": [
     "no",
     "sun"
    ]
   },
   {
    "pattern": "nn",
    "words": [
     "dinner",
     "funny"
    ]
   },
   {
    "pattern": "kn",
    "words": [
     "know",
     "knee"
    ]
   },
   {
    "pattern": "gn",
    "words": [
     "sign",
     "design"
    ]
   }
  ],
  "examples": [
   {
    "word": "no",
    "ipa": "/noʊ/",
    "zh": "不"
   },
   {
    "word": "name",
    "ipa": "/neɪm/",
    "zh": "名字"
   },
   {
    "word": "know",
    "ipa": "/noʊ/",
    "zh": "知道"
   },
   {
    "word": "dinner",
    "ipa": "/ˈdɪnɚ/",
    "zh": "晚餐"
   },
   {
    "word": "many",
    "ipa": "/ˈmɛni/",
    "zh": "許多"
   },
   {
    "word": "funny",
    "ipa": "/ˈfʌni/",
    "zh": "好笑的"
   },
   {
    "word": "sun",
    "ipa": "/sʌn/",
    "zh": "太陽"
   },
   {
    "word": "rain",
    "ipa": "/reɪn/",
    "zh": "雨"
   }
  ],
  "pairs": [
   {
    "a": "night",
    "ai": "/naɪt/",
    "b": "light",
    "bi": "/laɪt/",
    "vs": "l"
   },
   {
    "a": "know",
    "ai": "/noʊ/",
    "b": "low",
    "bi": "/loʊ/",
    "vs": "l"
   },
   {
    "a": "nine",
    "ai": "/naɪn/",
    "b": "mine",
    "bi": "/maɪn/",
    "vs": "m"
   },
   {
    "a": "sun",
    "ai": "/sʌn/",
    "b": "sung",
    "bi": "/sʌŋ/",
    "vs": "ŋ"
   },
   {
    "a": "ban",
    "ai": "/bæn/",
    "b": "bang",
    "bi": "/bæŋ/",
    "vs": "ŋ"
   },
   {
    "a": "thin",
    "ai": "/θɪn/",
    "b": "thing",
    "bi": "/θɪŋ/",
    "vs": "ŋ"
   }
  ],
  "sentence": {
   "en": "Nancy never knows any new names.",
   "zh": "南西從來不知道任何新名字。"
  }
 },
 {
  "id": "ng",
  "ipa": "ŋ",
  "kk": "ŋ",
  "type": "consonant",
  "group": "nasal",
  "voiced": true,
  "commons": "Velar nasal.ogg",
  "name": "軟顎鼻音（ng）",
  "how": "舌後部抬起頂住軟顎，堵住口腔，聲帶震動，氣流從鼻腔出去。這個音像國語「ㄤ」、「ㄥ」的結尾，但不接母音。ŋ 不會出現在字首。",
  "tips": "台灣學習者常把 -ing 念成 -in（singing 變 singin），或在字尾 ng 後面多加一個 g（sing-g）。字尾 -ng 念完後停在鼻音，不要再爆出 g。反過來，finger、angry 中間要有 /ŋg/。n 與 ŋ 的差別在舌頭位置：n 舌尖往前，ŋ 舌後往後。",
  "spellings": [
   {
    "pattern": "ng",
    "words": [
     "sing",
     "long"
    ]
   },
   {
    "pattern": "n + k",
    "words": [
     "think",
     "bank"
    ]
   },
   {
    "pattern": "n + g",
    "words": [
     "finger",
     "angry"
    ]
   }
  ],
  "examples": [
   {
    "word": "sing",
    "ipa": "/sɪŋ/",
    "zh": "唱歌"
   },
   {
    "word": "long",
    "ipa": "/lɔŋ/",
    "zh": "長的"
   },
   {
    "word": "thing",
    "ipa": "/θɪŋ/",
    "zh": "東西"
   },
   {
    "word": "morning",
    "ipa": "/ˈmɔrnɪŋ/",
    "zh": "早晨"
   },
   {
    "word": "singer",
    "ipa": "/ˈsɪŋɚ/",
    "zh": "歌手"
   },
   {
    "word": "finger",
    "ipa": "/ˈfɪŋgɚ/",
    "zh": "手指"
   },
   {
    "word": "angry",
    "ipa": "/ˈæŋgri/",
    "zh": "生氣的"
   },
   {
    "word": "bank",
    "ipa": "/bæŋk/",
    "zh": "銀行"
   }
  ],
  "pairs": [
   {
    "a": "sing",
    "ai": "/sɪŋ/",
    "b": "sin",
    "bi": "/sɪn/",
    "vs": "n"
   },
   {
    "a": "thing",
    "ai": "/θɪŋ/",
    "b": "thin",
    "bi": "/θɪn/",
    "vs": "n"
   },
   {
    "a": "sung",
    "ai": "/sʌŋ/",
    "b": "sun",
    "bi": "/sʌn/",
    "vs": "n"
   },
   {
    "a": "bang",
    "ai": "/bæŋ/",
    "b": "ban",
    "bi": "/bæn/",
    "vs": "n"
   },
   {
    "a": "long",
    "ai": "/lɔŋ/",
    "b": "lawn",
    "bi": "/lɔn/",
    "vs": "n"
   },
   {
    "a": "wing",
    "ai": "/wɪŋ/",
    "b": "win",
    "bi": "/wɪn/",
    "vs": "n"
   }
  ],
  "sentence": {
   "en": "The young singer is bringing a long song.",
   "zh": "年輕的歌手正帶來一首長歌。"
  }
 },
 {
  "id": "l",
  "ipa": "l",
  "kk": "l",
  "type": "consonant",
  "group": "approximant",
  "voiced": true,
  "commons": "Alveolar lateral approximant.ogg",
  "name": "齒齦邊音（l）",
  "how": "舌尖抵住上齒齦，氣流從舌頭兩側流出，聲帶震動。字首的 l 是清晰的 light l；字尾或子音前的 l（feel、milk、little）是 dark l，舌尖仍抵齒齦，但舌後部同時往後縮，聽起來像帶一點 /ʊ/ 的悶音。",
  "tips": "台灣學習者常把 l 和 r 混淆（light 與 right），或把 l 和 n 混淆。練習 l 時舌尖一定要頂住齦，r 則舌尖不碰任何地方。字尾 l（feel、call）常被念成「歐」或省略，記得舌尖要抵住齒齦收尾，不要讓聲音變成母音。",
  "spellings": [
   {
    "pattern": "l",
    "words": [
     "light",
     "feel"
    ]
   },
   {
    "pattern": "ll",
    "words": [
     "call",
     "yellow"
    ]
   },
   {
    "pattern": "le",
    "words": [
     "little",
     "table"
    ]
   }
  ],
  "examples": [
   {
    "word": "light",
    "ipa": "/laɪt/",
    "zh": "燈、光"
   },
   {
    "word": "yellow",
    "ipa": "/ˈjɛloʊ/",
    "zh": "黃色"
   },
   {
    "word": "clean",
    "ipa": "/klin/",
    "zh": "乾淨的"
   },
   {
    "word": "family",
    "ipa": "/ˈfæməli/",
    "zh": "家庭"
   },
   {
    "word": "little",
    "ipa": "/ˈlɪtəl/",
    "zh": "小的"
   },
   {
    "word": "call",
    "ipa": "/kɔl/",
    "zh": "打電話"
   },
   {
    "word": "milk",
    "ipa": "/mɪlk/",
    "zh": "牛奶"
   },
   {
    "word": "feel",
    "ipa": "/fil/",
    "zh": "感覺"
   }
  ],
  "pairs": [
   {
    "a": "light",
    "ai": "/laɪt/",
    "b": "right",
    "bi": "/raɪt/",
    "vs": "r"
   },
   {
    "a": "lock",
    "ai": "/lɑk/",
    "b": "rock",
    "bi": "/rɑk/",
    "vs": "r"
   },
   {
    "a": "glass",
    "ai": "/glæs/",
    "b": "grass",
    "bi": "/græs/",
    "vs": "r"
   },
   {
    "a": "load",
    "ai": "/loʊd/",
    "b": "road",
    "bi": "/roʊd/",
    "vs": "r"
   },
   {
    "a": "lake",
    "ai": "/leɪk/",
    "b": "rake",
    "bi": "/reɪk/",
    "vs": "r"
   },
   {
    "a": "light",
    "ai": "/laɪt/",
    "b": "night",
    "bi": "/naɪt/",
    "vs": "n"
   }
  ],
  "sentence": {
   "en": "Larry likes to call his little lovely lamb.",
   "zh": "賴瑞喜歡叫他那隻可愛的小羊。"
  }
 },
 {
  "id": "r",
  "ipa": "r",
  "kk": "r",
  "type": "consonant",
  "group": "approximant",
  "voiced": true,
  "commons": "Alveolar approximant.ogg",
  "name": "美式 r（捲舌近音）",
  "how": "舌頭往後捲或把舌面整體往後拉，舌尖不碰口腔任何部位，嘴唇稍微圓起，聲帶震動。美式 r 要整個口腔「縮」起來，舌頭兩側貼住上臼齒。這個音和國語「ㄖ」很接近，但沒有摩擦。",
  "tips": "台灣學習者常把 r 念成 l 或 w，字尾 r（car、four）也常被省略成母音。r 的舌尖不可以碰齒齦。字首 r 前嘴唇先圓起來，不要像 w 那樣只有嘴唇動；字尾 r 要把舌頭捲起來，car 是 /kɑr/，不是「卡」。",
  "spellings": [
   {
    "pattern": "r",
    "words": [
     "red",
     "car"
    ]
   },
   {
    "pattern": "rr",
    "words": [
     "sorry",
     "carry"
    ]
   },
   {
    "pattern": "wr",
    "words": [
     "write",
     "wrong"
    ]
   }
  ],
  "examples": [
   {
    "word": "red",
    "ipa": "/rɛd/",
    "zh": "紅色"
   },
   {
    "word": "right",
    "ipa": "/raɪt/",
    "zh": "對的"
   },
   {
    "word": "around",
    "ipa": "/əˈraʊnd/",
    "zh": "在周圍"
   },
   {
    "word": "very",
    "ipa": "/ˈvɛri/",
    "zh": "非常"
   },
   {
    "word": "story",
    "ipa": "/ˈstɔri/",
    "zh": "故事"
   },
   {
    "word": "bird",
    "ipa": "/bɝd/",
    "zh": "鳥"
   },
   {
    "word": "car",
    "ipa": "/kɑr/",
    "zh": "車"
   },
   {
    "word": "four",
    "ipa": "/fɔr/",
    "zh": "四"
   }
  ],
  "pairs": [
   {
    "a": "right",
    "ai": "/raɪt/",
    "b": "light",
    "bi": "/laɪt/",
    "vs": "l"
   },
   {
    "a": "rock",
    "ai": "/rɑk/",
    "b": "lock",
    "bi": "/lɑk/",
    "vs": "l"
   },
   {
    "a": "grass",
    "ai": "/græs/",
    "b": "glass",
    "bi": "/glæs/",
    "vs": "l"
   },
   {
    "a": "road",
    "ai": "/roʊd/",
    "b": "load",
    "bi": "/loʊd/",
    "vs": "l"
   },
   {
    "a": "rake",
    "ai": "/reɪk/",
    "b": "lake",
    "bi": "/leɪk/",
    "vs": "l"
   },
   {
    "a": "right",
    "ai": "/raɪt/",
    "b": "white",
    "bi": "/waɪt/",
    "vs": "w"
   }
  ],
  "sentence": {
   "en": "Rita read a really rare red book.",
   "zh": "麗塔讀了一本很罕見的紅書。"
  }
 },
 {
  "id": "y",
  "ipa": "j",
  "kk": "j",
  "type": "consonant",
  "group": "approximant",
  "voiced": true,
  "commons": "Palatal approximant.ogg",
  "name": "硬顎近音（y）",
  "how": "舌面中部抬向硬顎，像要念 i 的口型，然後快速滑向後面的母音，聲帶震動。這個音其實就是快速的 /i/，所以叫半母音。字首的 y（yes、you）發音時嘴角稍微向兩邊。",
  "tips": "台灣學習者常把 j 念成 dʒ（yes 變 jes）或乾脆省略（you 變 oo）。注意英文 y 不要加摩擦或爆破，只要輕輕滑過。這個音也藏在 music、cute、few 等字中的 /ju/ 組合。拼字 y 在字首念 /j/，在字中、字尾通常是母音。",
  "spellings": [
   {
    "pattern": "y",
    "words": [
     "yes",
     "yellow"
    ]
   },
   {
    "pattern": "u",
    "words": [
     "music",
     "cute"
    ]
   },
   {
    "pattern": "i",
    "words": [
     "onion",
     "union"
    ]
   }
  ],
  "examples": [
   {
    "word": "yes",
    "ipa": "/jɛs/",
    "zh": "是"
   },
   {
    "word": "you",
    "ipa": "/ju/",
    "zh": "你"
   },
   {
    "word": "year",
    "ipa": "/jɪr/",
    "zh": "年"
   },
   {
    "word": "yellow",
    "ipa": "/ˈjɛloʊ/",
    "zh": "黃色"
   },
   {
    "word": "yard",
    "ipa": "/jɑrd/",
    "zh": "院子"
   },
   {
    "word": "music",
    "ipa": "/ˈmjuzɪk/",
    "zh": "音樂"
   },
   {
    "word": "cute",
    "ipa": "/kjut/",
    "zh": "可愛的"
   },
   {
    "word": "onion",
    "ipa": "/ˈʌnjən/",
    "zh": "洋蔥"
   }
  ],
  "pairs": [
   {
    "a": "yet",
    "ai": "/jɛt/",
    "b": "jet",
    "bi": "/dʒɛt/",
    "vs": "dʒ"
   },
   {
    "a": "yam",
    "ai": "/jæm/",
    "b": "jam",
    "bi": "/dʒæm/",
    "vs": "dʒ"
   },
   {
    "a": "yell",
    "ai": "/jɛl/",
    "b": "well",
    "bi": "/wɛl/",
    "vs": "w"
   },
   {
    "a": "yard",
    "ai": "/jɑrd/",
    "b": "hard",
    "bi": "/hɑrd/",
    "vs": "h"
   },
   {
    "a": "you",
    "ai": "/ju/",
    "b": "zoo",
    "bi": "/zu/",
    "vs": "z"
   },
   {
    "a": "yes",
    "ai": "/jɛs/",
    "b": "less",
    "bi": "/lɛs/",
    "vs": "l"
   }
  ],
  "sentence": {
   "en": "Yesterday you used a yellow yo-yo in the yard.",
   "zh": "昨天你在院子裡玩了黃色的溜溜球。"
  }
 },
 {
  "id": "w",
  "ipa": "w",
  "kk": "w",
  "type": "consonant",
  "group": "approximant",
  "voiced": true,
  "commons": "Voiced labio-velar approximant.ogg",
  "name": "唇軟顎近音（w）",
  "how": "雙唇向前噘成小圓形，舌後部同時抬向軟顎，然後快速放開滑向後面的母音，聲帶震動。這個音類似很快的 /u/，但嘴唇比念 u 時更用力。",
  "tips": "台灣學習者常把 w 念成 v（wine 變 vine），或把 wh- 念成 h。w 不可以讓牙齒碰到下唇，那是 v 的位置。w 前的嘴唇要先噘圓，再滑開。字首的 wh-（what、why）在大多數美式英語中也念 /w/。",
  "spellings": [
   {
    "pattern": "w",
    "words": [
     "we",
     "away"
    ]
   },
   {
    "pattern": "wh",
    "words": [
     "why",
     "white"
    ]
   },
   {
    "pattern": "qu",
    "words": [
     "quick",
     "queen"
    ]
   },
   {
    "pattern": "u",
    "words": [
     "language"
    ]
   }
  ],
  "examples": [
   {
    "word": "we",
    "ipa": "/wi/",
    "zh": "我們"
   },
   {
    "word": "water",
    "ipa": "/ˈwɔtɚ/",
    "zh": "水"
   },
   {
    "word": "window",
    "ipa": "/ˈwɪndoʊ/",
    "zh": "窗戶"
   },
   {
    "word": "away",
    "ipa": "/əˈweɪ/",
    "zh": "離開"
   },
   {
    "word": "one",
    "ipa": "/wʌn/",
    "zh": "一"
   },
   {
    "word": "why",
    "ipa": "/waɪ/",
    "zh": "為什麼"
   },
   {
    "word": "sweet",
    "ipa": "/swit/",
    "zh": "甜的"
   },
   {
    "word": "twenty",
    "ipa": "/ˈtwɛnti/",
    "zh": "二十"
   }
  ],
  "pairs": [
   {
    "a": "west",
    "ai": "/wɛst/",
    "b": "vest",
    "bi": "/vɛst/",
    "vs": "v"
   },
   {
    "a": "wine",
    "ai": "/waɪn/",
    "b": "vine",
    "bi": "/vaɪn/",
    "vs": "v"
   },
   {
    "a": "wet",
    "ai": "/wɛt/",
    "b": "vet",
    "bi": "/vɛt/",
    "vs": "v"
   },
   {
    "a": "white",
    "ai": "/waɪt/",
    "b": "right",
    "bi": "/raɪt/",
    "vs": "r"
   },
   {
    "a": "way",
    "ai": "/weɪ/",
    "b": "ray",
    "bi": "/reɪ/",
    "vs": "r"
   },
   {
    "a": "wood",
    "ai": "/wʊd/",
    "b": "hood",
    "bi": "/hʊd/",
    "vs": "h"
   }
  ],
  "sentence": {
   "en": "We want twenty sweet watermelons for one week.",
   "zh": "我們一個星期要二十個甜西瓜。"
  }
 }
],
// 發音課程
"topics": [
{"id":"ipa-vs-kk","title":"認識 IPA：和 KK 音標有什麼不同","summary":"KK 音標和 IPA 其實很像，本課附上 41 個音的完整對照表，並教你看懂字典與重音符號。","sections":[
{"type":"text","title":"為什麼要學 IPA","body":"你在學校學的 **KK 音標**（Kenyon & Knott）是美式發音的標音法，現在大部分字典（Cambridge、Oxford、Merriam-Webster 線上版、Google 搜尋的發音）都改用 **IPA**（國際音標）。\n好消息是：兩者八成以上的符號完全相同，你不是從零開始。\n- 子音幾乎一模一樣（KK 的 j 和 IPA 的 j 都是「ㄧ」的音，如 yes /jɛs/）\n- 差異主要在幾個母音：KK 的 e、o 在 IPA 寫成雙母音 eɪ、oʊ\n- 重音符號寫法不同：KK 用 ˋ（主重音）與 ˏ（次重音），IPA 用 ˈ 與 ˌ，兩者都標在重音音節前面\n學會 IPA 後，你可以自己查字典就知道怎麼唸，TOEIC 聽力裡的新單字也不用靠猜。"},
{"type":"table","title":"41 個音對照表：母音（17 個）","columns":["IPA（美式）","KK 音標","英式字典常見寫法","例字"],"rows":[
["i","i","iː","see /si/"],
["ɪ","ɪ","ɪ","sit /sɪt/"],
["ɛ","ɛ","e","bed /bɛd/"],
["æ","æ","æ","cat /kæt/"],
["ʌ","ʌ","ʌ","cup /kʌp/"],
["ə","ə","ə","about /əˈbaʊt/"],
["ɝ","ɝ","ɜː","bird /bɝd/"],
["ɚ","ɚ","ə（後面常接 r）","teacher /ˈtitʃɚ/"],
["ɑ","ɑ","ɑː／ɒ","father /ˈfɑðɚ/"],
["ɔ","ɔ","ɔː／ɒ","dog /dɔg/"],
["ʊ","ʊ","ʊ","book /bʊk/"],
["u","u","uː","food /fud/"],
["eɪ","e","eɪ","cake /keɪk/"],
["oʊ","o","əʊ","go /goʊ/"],
["aɪ","aɪ","aɪ","time /taɪm/"],
["aʊ","aʊ","aʊ","now /naʊ/"],
["ɔɪ","ɔɪ","ɔɪ","boy /bɔɪ/"]]},
{"type":"table","title":"41 個音對照表：子音（24 個）","columns":["IPA","KK 音標","例字","IPA","KK 音標","例字"],"rows":[
["p","p","pen /pɛn/","b","b","big /bɪg/"],
["t","t","top /tɑp/","d","d","dog /dɔg/"],
["k","k","key /ki/","g","g","go /goʊ/"],
["f","f","fish /fɪʃ/","v","v","very /ˈvɛri/"],
["θ","θ","think /θɪŋk/","ð","ð","this /ðɪs/"],
["s","s","sun /sʌn/","z","z","zoo /zu/"],
["ʃ","ʃ","shop /ʃɑp/","ʒ","ʒ","vision /ˈvɪʒən/"],
["h","h","hat /hæt/","tʃ","tʃ","chair /tʃɛr/"],
["dʒ","dʒ","job /dʒɑb/","m","m","map /mæp/"],
["n","n","net /nɛt/","ŋ","ŋ","sing /sɪŋ/"],
["l","l","light /laɪt/","r","r","red /rɛd/"],
["j","j","yes /jɛs/","w","w","we /wi/"]]},
{"type":"text","title":"不同字典為什麼寫法不一樣","body":"**英式字典 vs 美式字典**：Cambridge、Oxford 的預設是英式發音，會用 iː、ɑː、ɔː、uː 這種帶長音符號「ː」的寫法，還有 ɒ（hot 的英式母音）、əʊ（go）。美式發音在同一本字典通常有另一行（標 US），讀 US 那一行就對了。\n**ɚ vs ər**：同樣是 teacher，有些字典寫 /ˈtitʃɚ/，有些寫 /ˈtitʃər/，這是同一個音，指的都是帶有捲舌的弱母音。本站統一用 ɚ（弱）和 ɝ（重讀，如 bird /bɝd/）。\n**斜線 vs 方括號**：/ /（斜線）是「音位標音」，只記錄會區分意思的音，字典用這種；[ ]（方括號）是「語音標音」，記錄實際細節，例如 [ɾ] 或送氣。本站採斜線的簡略標音，細節（如美式 t 的變化）用文字說明。\n**KK 與 IPA 的主要差別**：KK 的 e → IPA eɪ；KK 的 o → IPA oʊ；其他符號多半相同。"},
{"type":"text","title":"怎麼看重音符號 ˈ ˌ","body":"- **ˈ**（上方一豎）：主重音，標在**重音音節的前面**，例如 about /əˈbaʊt/ 的重音在 baʊt。\n- **ˌ**（下方一豎）：次重音，比主重音弱，但比弱音節清楚，例如 information /ˌɪnfɚˈmeɪʃən/。\n- 只有一個音節的單字不標重音，例如 cat /kæt/。\n- KK 與 IPA 的重音符號都放在重音音節**之前**；差別是 KK 主重音用 ˋ、次重音用 ˏ（如 [͵ɪnfɚˋmeʃən]），IPA 用 ˈ 與 ˌ；位置都在重音音節之前，只是符號形狀不同。\n看到音標時先找 ˈ，把那個音節唸得又長、又重、又清楚，其餘音節放輕，這是自然英語的節奏核心。"},
{"type":"examples","title":"用 IPA 讀這些單字","items":[
{"en":"cake","ipa":"/keɪk/","zh":"蛋糕","note":"KK 寫成 [kek]，IPA 多了 ɪ 的滑動"},
{"en":"go","ipa":"/goʊ/","zh":"去","note":"KK 寫成 [go]"},
{"en":"see","ipa":"/si/","zh":"看見","note":"英式字典寫 /siː/"},
{"en":"teacher","ipa":"/ˈtitʃɚ/","zh":"老師","note":"也可能寫成 /ˈtitʃər/"},
{"en":"bird","ipa":"/bɝd/","zh":"鳥"},
{"en":"about","ipa":"/əˈbaʊt/","zh":"關於","note":"重音在第二音節"},
{"en":"information","ipa":"/ˌɪnfɚˈmeɪʃən/","zh":"資訊","note":"次重音在 in，主重音在 may"},
{"en":"yes","ipa":"/jɛs/","zh":"是的","note":"j 是 ㄧ 的音，不是 dʒ"},
{"en":"job","ipa":"/dʒɑb/","zh":"工作","note":"dʒ 才是「ㄐ」類的音"},
{"en":"think","ipa":"/θɪŋk/","zh":"想"},
{"en":"boy","ipa":"/bɔɪ/","zh":"男孩"},
{"en":"now","ipa":"/naʊ/","zh":"現在"}]},
{"type":"mistakes","title":"常見誤解","items":[
{"wrong":"把 /j/ 唸成「ㄐ」（/dʒ/）","right":"yes /jɛs/ 的 j 是 ㄧ 的音","why":"看到 j 不要想英文字母 j。IPA 與 KK 的 j 都是 y 音；ㄐ 的音是 dʒ。"},
{"wrong":"把 /ɚ/ 唸成「兒」或「ㄛ」加 r 兩個音","right":"teacher 的最後只是舌頭輕輕捲起的一個短音","why":"ɚ 與 ɝ 本身就含 r 的色彩，不用再額外加 /r/。"},
{"wrong":"看到 ː 就把音拖很長","right":"英式字典的 iː 在美式主要是「更緊」的 i","why":"長短音其實是緊鬆音的差別，細節見「母音地圖」。"}]},
{"type":"tip","body":"先記住兩個轉換：KK 的 e → eɪ，KK 的 o → oʊ。把這兩個改過來，你就能讀懂 90% 的線上字典音標。"}]},
{"id":"vowel-map","title":"母音地圖：舌位與嘴形","summary":"用舌頭高低、前後、緊鬆與圓唇四個維度，整理美式英語母音並說明長短音其實是鬆緊音。","sections":[
{"type":"text","title":"母音由什麼決定","body":"母音沒有任何阻塞，音色由舌頭和嘴唇的形狀決定，可以用四個維度描述：\n- **前／中／後**：舌頭最高點在口腔前面、中間，還是後面。i、ɪ、ɛ、æ 是前母音；ə、ʌ、ɚ、ɝ 是中母音；u、ʊ、ɔ、ɑ 是後母音。\n- **高／低**：嘴巴開多大、舌頭多高。i、u 最高（嘴小）；æ、ɑ 最低（嘴大）。\n- **緊／鬆**（tense／lax）：舌頭肌肉用力、嘴形較緊繃是緊母音（i、eɪ、u、oʊ）；放鬆、較短的是鬆母音（ɪ、ɛ、ʊ）。\n- **圓唇**：後母音 u、ʊ、ɔ、oʊ 嘴唇是圓的；前母音 i、ɪ、ɛ、æ 嘴唇是展開的。"},
{"type":"table","title":"單母音一覽","columns":["IPA","位置","嘴形與舌位","例字 1","例字 2"],"rows":[
["i","前高","嘴角向兩旁拉開，舌尖抵下門牙","see /si/","team /tim/"],
["ɪ","前高偏低","放鬆，比 i 嘴巴稍開","sit /sɪt/","this /ðɪs/"],
["ɛ","前中","嘴巴半開，舌位中等","bed /bɛd/","ten /tɛn/"],
["æ","前低","嘴巴張大，嘴角向兩旁，像笑","cat /kæt/","bad /bæd/"],
["ʌ","中","放鬆、嘴微開，短促（重音節用）","cup /kʌp/","bus /bʌs/"],
["ə","中","最放鬆的音，只出現在輕讀音節","about /əˈbaʊt/","sofa /ˈsoʊfə/"],
["ɝ","中（帶 r）","舌尖捲起或舌身縮起，重讀","bird /bɝd/","work /wɝk/"],
["ɚ","中（帶 r）","同 ɝ，但輕而短","teacher /ˈtitʃɚ/","water /ˈwɔtɚ/"],
["ɑ","後低","嘴巴張大像看醫生，不圓唇","hot /hɑt/","father /ˈfɑðɚ/"],
["ɔ","後中","嘴微圓、半開","dog /dɔg/","call /kɔl/"],
["ʊ","後高偏低","嘴唇微圓，放鬆","book /bʊk/","good /gʊd/"],
["u","後高","嘴唇明顯嘟圓，緊","food /fud/","blue /blu/"]]},
{"type":"text","title":"長短音其實是鬆緊音","body":"學校常說 i 是長音、ɪ 是短音。其實真正的差別不是「拖多久」，而是**舌頭與嘴形的緊鬆**：\n- **i（緊）**：sheep /ʃip/，嘴角拉開、舌位高、聲音緊亮\n- **ɪ（鬆）**：ship /ʃɪp/，嘴巴放鬆，聲音較低較短，不是「ㄧ」而更接近「ㄜ」與「ㄧ」之間\n- **u（緊）**：food /fud/，嘴唇圓而前突\n- **ʊ（鬆）**：foot /fʊt/，嘴唇微圓放鬆\n台灣學習者常只用「時間長短」分辨，結果 ship 和 sheep 都唸成「ㄒㄧㄅ」。請同時改變嘴形：緊音嘴角更用力、嘴形更清楚。長度仍會有一些差別，但它是結果，不是主要原因。"},
{"type":"text","title":"圓唇與嘴形的小技巧","body":"- **鏡子練習**：唸 i 時，嘴角應明顯向兩旁；唸 u 時，嘴唇應嘟成小圓。\n- **æ vs ɛ**：唸 æ 時，下巴要往下放，嘴張得像要打哈欠但嘴角拉開；ɛ 只張一半。\n- **ɑ vs ɔ**：兩者都是後母音，ɑ 嘴巴最大且不圓，ɔ 嘴唇較圓。部分美國人（尤其西部）把 ɔ 也唸成 ɑ，所以字典常說 dog 可唸 /dɑg/ 或 /dɔg/，本站統一寫 /dɔg/。\n- **ʌ vs ə**：兩者音色相同，ʌ 在重音節（cup），ə 在輕音節（about），所以 ə 又叫 schwa。"},
{"type":"examples","title":"用單字練母音位置","items":[
{"en":"see","ipa":"/si/","zh":"看見","note":"i 緊"},
{"en":"sit","ipa":"/sɪt/","zh":"坐","note":"ɪ 鬆"},
{"en":"bed","ipa":"/bɛd/","zh":"床"},
{"en":"bad","ipa":"/bæd/","zh":"壞的","note":"嘴巴張大"},
{"en":"cup","ipa":"/kʌp/","zh":"杯子"},
{"en":"hot","ipa":"/hɑt/","zh":"熱的","note":"嘴巴最大"},
{"en":"dog","ipa":"/dɔg/","zh":"狗"},
{"en":"book","ipa":"/bʊk/","zh":"書","note":"ʊ 鬆"},
{"en":"food","ipa":"/fud/","zh":"食物","note":"u 緊"},
{"en":"bird","ipa":"/bɝd/","zh":"鳥"},
{"en":"sofa","ipa":"/ˈsoʊfə/","zh":"沙發","note":"結尾是 ə"},
{"en":"teacher","ipa":"/ˈtitʃɚ/","zh":"老師"}]},
{"type":"table","title":"緊鬆對照","columns":["緊（tense）","鬆（lax）","容易混淆的字"],"rows":[
["i","ɪ","sheep /ʃip/ ─ ship /ʃɪp/"],
["i","ɪ","seat /sit/ ─ sit /sɪt/"],
["u","ʊ","pool /pul/ ─ pull /pʊl/"],
["u","ʊ","food /fud/ ─ foot /fʊt/"],
["eɪ","ɛ","late /leɪt/ ─ let /lɛt/"]]},
{"type":"mistakes","title":"常見錯誤","items":[
{"wrong":"ship 與 sheep 都唸成 /ʃip/","right":"ship /ʃɪp/ 要放鬆嘴形","why":"ɪ 是鬆母音，嘴角不要拉開，也不要刻意拖長。"},
{"wrong":"bad 與 bed 都唸成 /bɛd/","right":"bad 要 /bæd/","why":"æ 嘴巴要張得更大，台灣人最常以 ɛ 取代。"},
{"wrong":"cup 唸成 /kɑp/","right":"cup /kʌp/","why":"ʌ 嘴巴不要張那麼大，是短而放鬆的音。"}]},
{"type":"tip","body":"對著鏡子唸 see → sit → bed → bad，感覺下巴一格一格往下走；這四個音就是前母音的「樓梯」。"}]},
{"id":"syllables-stress","title":"音節與重音","summary":"學會數音節、找重音，並掌握 -tion、-ic、-ity、名詞動詞重音轉換與複合名詞的規則。","sections":[
{"type":"text","title":"先會數音節","body":"**音節**就是「一個母音音」的單位，每個音節有一個母音（可以有子音包在旁邊）。數音節時**看聽到的母音，不是看拼字**：\n- cake /keɪk/：1 個音節（結尾的 e 不發音）\n- banana /bəˈnænə/：3 個音節\n- every /ˈɛvri/：2 個音節（不是 3 個）\n- chocolate /ˈtʃɔklət/：2 個音節\n- little /ˈlɪtəl/：2 個音節（l 也能當音節核心：/əl/）\n中文每個字都是一個音節、每個音都一樣重，英文則是**重音節拍**：重音節又長又重，輕音節又短又弱。TOEIC 聽力聽不清楚，常是因為輕音節被吞掉。"},
{"type":"text","title":"單字重音的經驗法則","body":"英文重音雖然沒有百分之百的規則，但有一些強力的傾向：\n- **雙音節名詞、形容詞**：多半重音在第一音節，如 TAble、HAppy、DOCtor。\n- **雙音節動詞**：多半重音在第二音節，如 beGIN、reLAX、deCIDE。\n- **-tion／-sion 結尾**：重音在這個字尾的**前一個**音節，如 inforMAtion、deCIsion。\n- **-ic／-ical 結尾**：重音在字尾的**前一個**音節，如 ecoNOmic、GRAphic、poLItical。\n- **-ity／-ial 結尾**：重音也在前一個音節，如 aBILity、persoNALity、beneFIcial。\n- **-ify 結尾**：重音在字尾前第二個音節，如 CLAssify、iDENtify。\n- **-ee、-eer、-ese、-ique** 的重音就落在字尾本身，如 employEE、engiNEER、JapaNESE。"},
{"type":"table","title":"名詞與動詞的重音轉換","columns":["單字","名詞（重音在第一音節）","動詞（重音在第二音節）"],"rows":[
["record","REcord /ˈrɛkɚd/ 紀錄","reCORD /rɪˈkɔrd/ 錄音"],
["present","PREsent /ˈprɛzənt/ 禮物","preSENT /prɪˈzɛnt/ 呈現"],
["permit","PERmit /ˈpɝmɪt/ 許可證","perMIT /pɚˈmɪt/ 允許"],
["increase","INcrease /ˈɪnkris/ 增加（名）","inCREASE /ɪnˈkris/ 增加（動）"],
["import","IMport /ˈɪmpɔrt/ 進口品","imPORT /ɪmˈpɔrt/ 進口"]]},
{"type":"text","title":"複合名詞：重音在第一個字","body":"**複合名詞**（兩個字合成一個意思）通常重音在**第一個字**；如果是「形容詞＋名詞」的普通詞組，則兩個字都有重音，通常最後一個字更重。\n- **GREENhouse /ˈgrinˌhaʊs/**（溫室）vs **green HOUSE**（綠色的房子）\n- **BLACKboard /ˈblækˌbɔrd/**（黑板）vs **black BOARD**（黑色的板子）\n- **HOTdog**（熱狗）vs **hot DOG**（很熱的狗）\n- **coffee shop、parking lot、bus stop、post office** 都是第一個字重音。\n在聽力中，重音位置經常能告訴你是一個詞還是兩個詞。"},
{"type":"examples","title":"重音練習","items":[
{"en":"banana","ipa":"/bəˈnænə/","zh":"香蕉","note":"重音在第二音節"},
{"en":"photograph","ipa":"/ˈfoʊtəgræf/","zh":"照片"},
{"en":"photography","ipa":"/fəˈtɑgrəfi/","zh":"攝影","note":"加字尾後重音移動"},
{"en":"photographic","ipa":"/ˌfoʊtəˈgræfɪk/","zh":"攝影的","note":"-ic 前一個音節"},
{"en":"information","ipa":"/ˌɪnfɚˈmeɪʃən/","zh":"資訊","note":"-tion 前一個音節"},
{"en":"economy","ipa":"/ɪˈkɑnəmi/","zh":"經濟"},
{"en":"economic","ipa":"/ˌɛkəˈnɑmɪk/","zh":"經濟的"},
{"en":"electric","ipa":"/ɪˈlɛktrɪk/","zh":"電的"},
{"en":"electricity","ipa":"/ɪˌlɛkˈtrɪsəti/","zh":"電力","note":"-ity 前一個音節"},
{"en":"record","ipa":"/ˈrɛkɚd/","zh":"紀錄（名詞）"},
{"en":"record","ipa":"/rɪˈkɔrd/","zh":"錄音（動詞）"},
{"en":"greenhouse","ipa":"/ˈgrinˌhaʊs/","zh":"溫室","note":"複合名詞"}]},
{"type":"mistakes","title":"常見錯誤","items":[
{"wrong":"photograph 每個音節一樣重，唸成「福-拖-葛-拉夫」","right":"/ˈfoʊtəgræf/，只有第一個音節重","why":"輕音節要弱化為 ə，才會有英文的節奏。"},
{"wrong":"information 重音放在 -tion（in-for-ma-SHUN）","right":"/ˌɪnfɚˈmeɪʃən/，重音在 may","why":"-tion 字尾自己不重讀，重音落在前一個音節。"},
{"wrong":"employee 唸成 EMploy-ee","right":"employEE /ˌɛmplɔɪˈi/ 或 /ɪmˈplɔɪi/","why":"-ee 字尾常承載重音（次重音或主重音），不要完全吞掉。"}]},
{"type":"tip","body":"生字一律先查字典找 ˈ 符號，然後把重音音節唸得更長、更大聲、音調更高，其他音節放輕。這比把每個子音都唸對更能讓外國人聽懂你。"}]},
{"id":"schwa-weak-forms","title":"弱讀與 schwa","summary":"輕音節的母音會變成 ə，功能詞也有弱讀形式，這是自然英語聽起來很快的主要原因。","sections":[
{"type":"text","title":"什麼是 schwa /ə/","body":"**schwa（ə）**是英語中最常見的母音，也是最放鬆的母音：嘴巴微開、舌頭不用力，發出短促的「呃」。它只出現在**沒有重音的音節**。\n看拼字永遠猜不到它是什麼母音，因為任何母音字母在輕音節都可能變成 ə：\n- **a**bout /əˈbaʊt/、**o**ccur、banan**a**\n- teach**er** /ˈtitʃɚ/（ɚ 是帶 r 的 schwa）\n- lem**o**n /ˈlɛmən/、penc**i**l /ˈpɛnsəl/\n- fam**i**ly 常唸 /ˈfæməli/\n所以「每個字母都唸出標準發音」是不自然的。輕音節放輕，反而更像英語。"},
{"type":"text","title":"功能詞的弱讀","body":"句子中的**內容詞**（名詞、動詞、形容詞、副詞）會被重讀，**功能詞**（to、for、and、of、can、them 等）通常輕讀，並使用弱讀形式。單獨念一個字（強讀）和在句子中念（弱讀）常是兩個不同的音。\n這就是為什麼你查字典知道 for 唸 /fɔr/，在聽力裡卻聽成 /fɚ/ 就辨識不出來了。"},
{"type":"table","title":"常見功能詞：強讀與弱讀","columns":["單字","強讀（單獨唸）","弱讀（句中）","例句"],"rows":[
["to","/tu/","/tə/","I want to go. /aɪ wɑnt tə goʊ/"],
["for","/fɔr/","/fɚ/","wait for me /weɪt fɚ mi/"],
["and","/ænd/","/ən/","fish and chips /fɪʃ ən tʃɪps/"],
["of","/ʌv/","/əv/","a cup of tea /ə kʌp əv ti/"],
["can","/kæn/","/kən/","I can go. /aɪ kən goʊ/"],
["them","/ðɛm/","/ðəm/","tell them /tɛl ðəm/"],
["at","/æt/","/ət/","at home /ət hoʊm/"],
["the","/ði/","/ðə/","the bus /ðə bʌs/"],
["a","/eɪ/","/ə/","a book /ə bʊk/"],
["was","/wʌz/","/wəz/","he was late /hi wəz leɪt/"]]},
{"type":"text","title":"can 與 can't 為什麼最難分","body":"**can** 在句中弱讀成 /kən/，**can't** 則保持強讀 /kænt/，通常也帶有重音。\n- I **can** swim. /aɪ kən swɪm/：can 很輕，幾乎聽不到\n- I **can't** swim. /aɪ kænt swɪm/：can't 完整、母音 æ 清楚\n所以聽力裡不要找 t 的聲音（美式 t 常被吞掉），要聽 **can 的母音**：æ 清楚且重＝ can't，ə 輕短＝ can。肯定句的重音在後面的動詞，否定句的重音在 can't 本身。"},
{"type":"examples","title":"句中弱讀聽聽看","items":[
{"en":"ten to five","ipa":"/tɛn tə faɪv/","zh":"四點五十分"},
{"en":"wait for me","ipa":"/weɪt fɚ mi/","zh":"等我"},
{"en":"fish and chips","ipa":"/fɪʃ ən tʃɪps/","zh":"炸魚薯條"},
{"en":"a cup of tea","ipa":"/ə kʌp əv ti/","zh":"一杯茶"},
{"en":"tell them","ipa":"/tɛl ðəm/","zh":"告訴他們"},
{"en":"at home","ipa":"/ət hoʊm/","zh":"在家"},
{"en":"I can go","ipa":"/aɪ kən goʊ/","zh":"我可以去"},
{"en":"I can't go","ipa":"/aɪ kænt goʊ/","zh":"我不能去"},
{"en":"Where are you from?","zh":"你從哪裡來？","note":"are 弱讀為 /ɚ/，句子重音在 from"},
{"en":"Give them a call.","zh":"打個電話給他們。","note":"them a 連在一起，幾乎是「give-the-ma-call」"},
{"en":"What do you want to do?","zh":"你想做什麼？","note":"do you 與 want to 都會縮短"}]},
{"type":"text","title":"為什麼自然語速你會聽不懂","body":"你大概有過這樣的經驗：每個單字都認得，一整句卻聽不出來。常見原因是：\n- 你的腦中儲存的是單字的**強讀形式**，但句中大多是**弱讀形式**。\n- 輕音節與功能詞的音被縮短、吞掉、或與前後連在一起。\n- 英文是重音節拍語言：重音節之間的時間大致相等，所以輕音節多的句子會被壓縮得更快。\n解決方法：聽的時候先抓**內容詞**（重音詞），功能詞用文法補回來；練習時模仿弱讀形式，把自己的唸法也改成會弱讀。"},
{"type":"mistakes","title":"常見錯誤","items":[
{"wrong":"for 每次都唸 /fɔr/","right":"句中唸 /fɚ/","why":"for、her、are 等字弱讀時，母音會變成 ɚ。"},
{"wrong":"to 每次都唸 /tu/","right":"I want to go. 唸 /aɪ wɑnt tə goʊ/","why":"to 在子音前通常是 /tə/，只有句尾或強調時才是 /tu/。"},
{"wrong":"聽 I can't go 找結尾的 t 聲","right":"聽 can 的母音是強 æ 還是弱 ə","why":"can't 的 t 常被吞掉，真正的線索是 /kænt/ 與 /kən/ 的母音。"}]},
{"type":"tip","body":"句子的節奏像打拍子：重音詞落在拍點上，功能詞擠在拍子之間。跟著影子跟讀時，先拍手，再讓輕音節在兩拍之間「一帶而過」。"}]},
{"id":"linking","title":"連音","summary":"英語把詞與詞連在一起唸：子音接母音、母音間加 j 或 w、相同子音合併，以及 did you 變 /dɪdʒu/。","sections":[
{"type":"text","title":"為什麼會有連音","body":"英語是**以音節而不是以單字為單位**唸出來的，當前一個字以子音結尾、下一個字以母音開頭，很自然就會連在一起唸，而不是在字與字中間停頓。\n這對聽力很重要：書面上是 pick it up 三個字，聽起來卻像「pi-ki-tup」。\n連音有四種主要類型，掌握後你就能「還原」聽到的串音。"},
{"type":"pattern","title":"四種連音類型","items":[
{"form":"子音 ＋ 母音：子音移到下一個音節","note":"pick it up → /pɪ kɪ tʌp/；turn off → /tɝ nɔf/"},
{"form":"母音 ＋ 母音：加入滑音 j 或 w","note":"前一個字以 i／eɪ／aɪ／ɔɪ 結尾加 j；以 u／oʊ／aʊ 結尾加 w"},
{"form":"相同（或同位置）子音：合併成一個長的子音","note":"last time、big gap、some more 只唸一次，但停留稍長"},
{"form":"t／d ＋ j：合併成 tʃ／dʒ","note":"did you → /dɪdʒu/；want you → /wɑntʃu/"}]},
{"type":"text","title":"1. 子音接母音","body":"前一個字結尾的子音直接當作下一個字的開頭：\n- **an apple** /ən æpəl/ 聽起來像「a-napple」\n- **turn off** /tɝn ɔf/ 聽起來像「tur-noff」\n- **pick it up** /pɪk ɪt ʌp/ 聽起來像「pi-ki-tup」\n- **check in**、**get up**、**take care of it** 也一樣\n同樣地，an aim 與 a name 聲音幾乎一樣，要靠上下文判斷。"},
{"type":"text","title":"2. 母音接母音加滑音","body":"兩個母音相連時，嘴巴會自然滑過一個很輕的 j 或 w：\n- **j 音**（前字結尾是 i、eɪ、aɪ、ɔɪ）：see it → /si jɪt/；try it → /traɪ jɪt/；I am → /aɪ jæm/\n- **w 音**（前字結尾是 u、oʊ、aʊ）：do it → /du wɪt/；go on → /goʊ wɑn/；how often → /haʊ wɔfən/\n母語者並不覺得自己有加音，但你分析聲音就會發現有。你自己唸的時候不必刻意加，只要不把兩個母音斷開，自然就會出現。"},
{"type":"text","title":"3. 相同子音與 t／d＋j","body":"**相同子音合併**：前一個字結尾和下一個字開頭是同一個子音時，只唸一次，停留稍長：black coat（k 與 k）、big gap、good day、some more。\n**t／d ＋ j → tʃ／dʒ**：如果前一個字結尾是 t 或 d，下一個字是 you、your 之類的 j 開頭，兩個音會合在一起：\n- **did you** → /dɪdʒu/（聽起來像「didja」）\n- **would you** → /wʊdʒu/（「wouldja」）\n- **don't you** → /doʊntʃu/（「don-chu」）\n- **want to** 在口語常成 **wanna** /ˈwɑnə/，**going to** 成 **gonna** /ˈgʌnə/\n這些是口語縮寫，不一定要自己唸，但**一定要能聽懂**。"},
{"type":"examples","title":"連音聽力範例","items":[
{"en":"pick it up","ipa":"/pɪk ɪt ʌp/","zh":"撿起來","note":"像 pi-ki-tup"},
{"en":"turn off","ipa":"/tɝn ɔf/","zh":"關掉"},
{"en":"an apple","ipa":"/ən æpəl/","zh":"一顆蘋果"},
{"en":"see it","ipa":"/si jɪt/","zh":"看到它","note":"之間有輕的 j"},
{"en":"try it","ipa":"/traɪ jɪt/","zh":"試試看"},
{"en":"do it","ipa":"/du wɪt/","zh":"做它","note":"之間有輕的 w"},
{"en":"go on","ipa":"/goʊ wɑn/","zh":"繼續"},
{"en":"did you","ipa":"/dɪdʒu/","zh":"你有……嗎（過去）"},
{"en":"would you","ipa":"/wʊdʒu/","zh":"你願意……嗎"},
{"en":"want to","ipa":"/wɑnt tə/","zh":"想要","note":"口語常唸 wanna /ˈwɑnə/"},
{"en":"last time","ipa":"/læst taɪm/","zh":"上次","note":"中間的 t 常被吞掉"},
{"en":"Did you eat yet?","zh":"你吃了嗎？","note":"聽起來像 Didja eat yet?"},
{"en":"What are you going to do?","zh":"你打算做什麼？","note":"口語常縮成 Whatcha gonna do?"}]},
{"type":"mistakes","title":"常見錯誤","items":[
{"wrong":"每個單字之間都停頓，pick / it / up","right":"連成 /pɪ kɪ tʌp/","why":"過度分開不僅不自然，也會讓你聽力預期錯誤。"},
{"wrong":"did you 唸成 /dɪd ju/ 並聽到 did / you 兩個字","right":"/dɪdʒu/","why":"d＋j 融合成 dʒ，聽不到單獨的 d。"},
{"wrong":"聽到 a napple 就找不到 an apple","right":"/ən æpəl/ 與「a napple」聲音相同","why":"連音讓字的邊界消失，要靠文法與上下文判斷字界。"}]},
{"type":"tip","body":"看逐字稿時，用鉛筆把「子音＋母音」相連的地方畫成弧線，再跟著影片同步唸一遍。這個習慣比單純背規則有效得多。"}]},
{"id":"american-t","title":"美式 t 的變化","summary":"美式英語中 t 有多種變化：閃音（像快速的 d）、不爆破、n 後脫落、button 的鼻音釋放。","sections":[
{"type":"text","title":"美式英語的 t 不是只有一種","body":"在你學的 KK 或字典裡，t 都寫成 /t/，但在美式口語中，t 會依位置變成幾種不同的聲音。這不是發音偷懶，而是母語者共同遵守的規則。本站的音標為了保持簡潔，**一律寫成 /t/**，細節請依本課的規則自己判斷。\n原因有三：\n- 字典與課本都採用 /t/，你查資料時才不會對不上。\n- 這些變化是**位置規則**，可以預測，不需要每個字另外記。\n- 若每個字都標細節，音標會變得很雜亂，難以閱讀。"},
{"type":"text","title":"1. 閃音 t（flap t）","body":"在兩個母音之間，且**後面的母音沒有重音**時，t 會變成舌尖快速輕彈上齒齦的**閃音**，聽起來像**很快的 d**。\n- water → 聽起來像「wadder」，字典寫 /ˈwɔtɚ/\n- better → 聽起來像「bedder」，/ˈbɛtɚ/\n- city → 聽起來像「ciddy」，/ˈsɪti/\n- got it → 聽起來像「godit」，/gɑt ɪt/\n因此 **writer 和 rider** 聽起來幾乎一樣，要靠前面母音的長短區分（rider 的 aɪ 更長）。而 **attack /əˈtæk/** 的 t 後面是重音母音，所以仍是清楚的 t。\n同樣規則也適用於 **tt、dd、-ting**：butter、ladder、waiting。"},
{"type":"text","title":"2. 不爆破的 t（held／unreleased t）","body":"t 在**字尾或子音前**時，舌尖擋住氣流但**不放開**，所以幾乎聽不到 t 的爆破聲，只聽到母音突然被截斷。\n- **not bad** /nɑt bæd/：not 的 t 只有一個「停止」\n- **what time** /wʌt taɪm/：兩個 t 合併成一個較長的停頓\n- **right now**、**get back**、**sit down**、**great job**\n聽力中，結尾的 t 不見了不要緊，用前後的母音與文法判斷。**我們自己也不需要把字尾 t 用力爆出來**，輕輕把舌尖頂住就好。"},
{"type":"text","title":"3. n 後面的 t 常脫落","body":"在 **n 與母音之間**（且後面是輕音節）的 t 常被省略，只留下 n：\n- **internet** /ˈɪntɚnɛt/ → 聽起來像「innernet」\n- **twenty** /ˈtwɛnti/ → 聽起來像「twenny」\n- **center** /ˈsɛntɚ/ → 聽起來像「cenner」\n- **winter**、**printer**、**interview**\n這是因為舌尖已經在 n 的位置，t 很容易被吞掉。所以聽到 wen-ny 其實是 twenty。"},
{"type":"text","title":"4. button、mountain：t 後面接 n","body":"t 後面接**音節性的 n**（/ən/）時，美式發音常把 t 變成**喉塞音**（喉嚨快速關閉一下），然後直接用鼻音出氣：\n- **button** /ˈbʌtən/ → 「buh'n」\n- **mountain** /ˈmaʊntən/ → 「mow'n」\n- **written**、**certain**、**sentence**\n本站不使用 ʔ 這個符號，統一寫 /t/。聽起來你會發現 t 幾乎消失。自己唸時，把重音音節唸好，再直接接鼻音 n，不需要硬唸 /tən/。"},
{"type":"examples","title":"美式 t 的實際聽感","items":[
{"en":"water","ipa":"/ˈwɔtɚ/","zh":"水","note":"聽起來像 wadder"},
{"en":"better","ipa":"/ˈbɛtɚ/","zh":"比較好","note":"聽起來像 bedder"},
{"en":"city","ipa":"/ˈsɪti/","zh":"城市","note":"聽起來像 siddy"},
{"en":"little","ipa":"/ˈlɪtəl/","zh":"小的","note":"聽起來像 liddle"},
{"en":"got it","ipa":"/gɑt ɪt/","zh":"懂了","note":"聽起來像 godit"},
{"en":"internet","ipa":"/ˈɪntɚnɛt/","zh":"網際網路","note":"聽起來像 innernet"},
{"en":"twenty","ipa":"/ˈtwɛnti/","zh":"二十","note":"聽起來像 twenny"},
{"en":"center","ipa":"/ˈsɛntɚ/","zh":"中心","note":"聽起來像 cenner"},
{"en":"button","ipa":"/ˈbʌtən/","zh":"按鈕","note":"t 幾乎不見"},
{"en":"mountain","ipa":"/ˈmaʊntən/","zh":"山","note":"t 幾乎不見"},
{"en":"not bad","ipa":"/nɑt bæd/","zh":"不錯","note":"not 的 t 不爆破"},
{"en":"What time is it?","zh":"現在幾點？","note":"What time 兩個 t 合併"}]},
{"type":"mistakes","title":"常見錯誤","items":[
{"wrong":"water 每次都清楚唸 /ˈwɔ-tɚ/，中間 t 很用力","right":"唸成快速的 d，wadder","why":"閃音 t 是美式的標誌，太用力反而不自然（但也完全能被聽懂）。"},
{"wrong":"聽到 twenny 就認為不是 twenty","right":"其實是 /ˈtwɛnti/","why":"n 後的 t 常脫落，聽的時候要預期這樣的變化。"},
{"wrong":"把 attack、attend 的 t 也唸成 d","right":"attack /əˈtæk/ 的 t 是清楚的 t","why":"閃音只在後面是輕音節時出現；重音母音之前仍是正常的 t。"}]},
{"type":"tip","body":"想聽出閃音？練習分辨「latter」和「ladder」：兩個字的 t／d 都是閃音，差別在前面母音的長度，latter 的 æ 較短，ladder 的 æ 較長。這個訓練能讓你更相信自己的耳朵。"}]},
{"id":"endings-s-ed","title":"字尾 -s／-es 與 -ed 的發音","summary":"字尾 s 與 ed 的發音由前一個音決定：無聲接 s／t，有聲接 z／d，噝音接 ɪz，t／d 後接 ɪd。","sections":[
{"type":"text","title":"規則只看「聽到的最後一個音」","body":"-s／-es 與 -ed 的發音完全取決於**單字原本最後一個聽到的音**，不是字母。判斷步驟：\n- 最後一個音是**無聲子音**（p、t、k、f、θ）→ 無聲字尾（s 或 t）\n- 最後一個音是**有聲子音或母音**（b、d、g、v、ð、m、n、ŋ、l、r、母音）→ 有聲字尾（z 或 d）\n- 最後一個音是**噝音**（s、z、ʃ、ʒ、tʃ、dʒ）→ 加一個音節 ɪz\n- -ed 時，若最後一個音是 **t 或 d** → 加一個音節 ɪd\n快速判斷有聲或無聲：把手放在喉嚨上唸，會震動的就是有聲。"},
{"type":"table","title":"-s／-es 規則（複數、第三人稱單數、所有格）","columns":["前一個音","字尾發音","例字"],"rows":[
["無聲：p t k f θ","/s/","cats /kæts/、books /bʊks/、stops /stɑps/、laughs /læfs/"],
["有聲：b d g v ð m n ŋ l r、母音","/z/","dogs /dɔgz/、kids /kɪdz/、runs /rʌnz/、days /deɪz/"],
["噝音：s z ʃ ʒ tʃ dʒ","/ɪz/（多一個音節）","boxes /ˈbɑksɪz/、washes /ˈwɑʃɪz/、changes /ˈtʃeɪndʒɪz/"]]},
{"type":"table","title":"-ed 規則（過去式、過去分詞）","columns":["前一個音","字尾發音","例字"],"rows":[
["無聲：p k f s ʃ tʃ θ","/t/","helped /hɛlpt/、laughed /læft/、watched /wɑtʃt/、stopped /stɑpt/"],
["有聲：b g v z ʒ dʒ ð m n ŋ l r、母音","/d/","played /pleɪd/、called /kɔld/、changed /tʃeɪndʒd/、lived /lɪvd/"],
["t 或 d","/ɪd/（多一個音節）","wanted /ˈwɑntɪd/、needed /ˈnidɪd/、decided /dɪˈsaɪdɪd/"]]},
{"type":"examples","title":"一起聽聽看","items":[
{"en":"cats","ipa":"/kæts/","zh":"貓（複數）","note":"無聲 → s"},
{"en":"dogs","ipa":"/dɔgz/","zh":"狗（複數）","note":"有聲 → z"},
{"en":"boxes","ipa":"/ˈbɑksɪz/","zh":"箱子","note":"噝音 → ɪz"},
{"en":"washes","ipa":"/ˈwɑʃɪz/","zh":"洗","note":"噝音 → ɪz"},
{"en":"books","ipa":"/bʊks/","zh":"書"},
{"en":"kids","ipa":"/kɪdz/","zh":"小孩"},
{"en":"watched","ipa":"/wɑtʃt/","zh":"看（過去式）","note":"只有一個音節"},
{"en":"played","ipa":"/pleɪd/","zh":"玩（過去式）","note":"一個音節"},
{"en":"helped","ipa":"/hɛlpt/","zh":"幫助（過去式）"},
{"en":"laughed","ipa":"/læft/","zh":"笑（過去式）","note":"gh 唸 f，所以 t"},
{"en":"wanted","ipa":"/ˈwɑntɪd/","zh":"想要（過去式）","note":"多一個音節"},
{"en":"needed","ipa":"/ˈnidɪd/","zh":"需要（過去式）"},
{"en":"changes","ipa":"/ˈtʃeɪndʒɪz/","zh":"改變"}]},
{"type":"text","title":"聽力裡為什麼重要","body":"TOEIC 聽力常靠字尾判斷時態與單複數：\n- **walk** vs **walked** /wɔkt/：差別只在最後一個很輕的 t，若你聽不到，就看前後有沒有 yesterday、last week 等時間詞。\n- **He works here.** vs **He worked here.**：works /wɝks/、worked /wɝkt/ 差別在 s 與 t。\n- **cat 與 cats**：差別只是一個短短的 s。\n練習時請**把字尾唸出來**，輕但不能省略，尤其不要在字尾加上多餘的母音。"},
{"type":"mistakes","title":"常見錯誤","items":[
{"wrong":"watched 唸成 /ˈwɑtʃɪd/（watch-ed 兩個音節）","right":"/wɑtʃt/","why":"ed 前面是 tʃ（無聲，不是 t 或 d），所以只加 /t/，不新增音節。"},
{"wrong":"played 唸成 /pleɪ-ɪd/","right":"/pleɪd/","why":"前面是母音，加有聲的 /d/ 就好。"},
{"wrong":"wanted 唸成 /wɑntt/（沒有多一個音節）","right":"/ˈwɑntɪd/","why":"前面是 t，必須加 ɪd 才唸得出來。"},
{"wrong":"dogs 唸成 /dɔgs/","right":"/dɔgz/","why":"g 是有聲，後面的 s 要變有聲的 z。"},
{"wrong":"boxes 唸成 /bɑks/","right":"/ˈbɑksɪz/","why":"噝音後需要多一個音節 ɪz，才分得出單複數。"}]},
{"type":"tip","body":"記住「無聲配無聲、有聲配有聲」：喉嚨不震動的音後面接 s／t，會震動的後面接 z／d。只有 t／d 與噝音這兩類要多一個音節 ɪd／ɪz。"}]},
{"id":"final-consonants","title":"字尾子音與有聲無聲","summary":"字尾子音決定單字的意思：注意有聲子音前的母音較長、不要加多餘母音，並掌握 dark l 與 n／ŋ／m。","sections":[
{"type":"text","title":"中文沒有的習慣：字尾子音","body":"中文的每個字幾乎都以母音或 n／ŋ 結尾，所以台灣學習者唸英文時，常會**省略字尾子音**，或**在後面多加一個母音**（例如 bed 唸成「bed-ㄜ」）。\n英文的字尾子音非常重要，因為它常是**唯一**區分單字的線索：bet/bed、back/bag、cap/cab。\nTOEIC 聽力中，答案選項常用「只差字尾」的單字當陷阱。"},
{"type":"text","title":"有聲與無聲：先看母音長度","body":"英文字尾的 b、d、g 常常唸得**不明顯**，甚至沒有聲帶震動，母語者其實是靠**前面母音的長度**判斷：\n- **有聲子音前的母音較長**：bed /bɛd/、bag /bæg/、seed /sid/\n- **無聲子音前的母音較短**：bet /bɛt/、back /bæk/、seat /sit/\n所以最有效的做法是：**唸有聲子音結尾的字時，把母音拖長一些**；唸無聲子音結尾的字時，母音短而乾脆。\n另外，字尾的 s、z 也一樣：price /praɪs/（短）與 prize /praɪz/（長）。"},
{"type":"table","title":"長度對照","columns":["無聲結尾（母音短）","有聲結尾（母音長）","差異"],"rows":[
["bet /bɛt/","bed /bɛd/","t／d"],
["back /bæk/","bag /bæg/","k／g"],
["cap /kæp/","cab /kæb/","p／b"],
["seat /sit/","seed /sid/","t／d"],
["price /praɪs/","prize /praɪz/","s／z"],
["leaf /lif/","leave /liv/","f／v"]]},
{"type":"text","title":"不要在字尾加母音","body":"字尾子音要以**氣流停止**結束，而不是再加 ㄜ、ㄨ：\n- **bed** 不是「貝德」，舌尖頂住上排牙齦後就停。\n- **book** 不是「布克」，k 只是舌根輕輕頂住軟顎。\n- **stop**、**cap**，p 只是雙唇閉合不爆破。\n練習方法：把單字唸成「bɛd」然後**停住**，嘴巴保持在最後一個子音的位置，不要放開。"},
{"type":"text","title":"dark l、n 與 ŋ、m","body":"**字尾 dark l**：字尾（或子音前）的 l 稱為 dark l，舌尖頂上齒齦，舌根同時向後縮，聽起來帶有一點 u 的色彩。例如 milk /mɪlk/、feel /fil/、call /kɔl/、people /ˈpipəl/。台灣學習者常把它唸成「ㄛ」或省略；請務必**舌尖碰到上排牙齦**。\n**字尾 n 與 ŋ**：n 是舌尖頂牙齦，ŋ 是舌根抬高碰軟顎，嘴巴不閉合。sin /sɪn/ 與 sing /sɪŋ/、ran /ræn/ 與 rang /ræŋ/ 只差舌位。\n**字尾 m**：雙唇要閉起來，him /hɪm/、room /rum/。若嘴巴沒閉，聽起來會像 n 或 ŋ。"},
{"type":"examples","title":"字尾對比練習","items":[
{"en":"bet","ipa":"/bɛt/","zh":"打賭","note":"母音短"},
{"en":"bed","ipa":"/bɛd/","zh":"床","note":"母音長"},
{"en":"back","ipa":"/bæk/","zh":"後面"},
{"en":"bag","ipa":"/bæg/","zh":"袋子"},
{"en":"seat","ipa":"/sit/","zh":"座位"},
{"en":"seed","ipa":"/sid/","zh":"種子"},
{"en":"price","ipa":"/praɪs/","zh":"價格"},
{"en":"prize","ipa":"/praɪz/","zh":"獎品"},
{"en":"milk","ipa":"/mɪlk/","zh":"牛奶","note":"dark l"},
{"en":"feel","ipa":"/fil/","zh":"感覺","note":"舌尖頂牙齦"},
{"en":"sin","ipa":"/sɪn/","zh":"罪"},
{"en":"sing","ipa":"/sɪŋ/","zh":"唱歌","note":"舌根上抬"},
{"en":"him","ipa":"/hɪm/","zh":"他","note":"雙唇閉合"}]},
{"type":"mistakes","title":"常見錯誤","items":[
{"wrong":"bed 唸成「bed-ㄜ」","right":"/bɛd/ 舌尖停住不放開","why":"字尾不加母音，才不會變成兩個音節。"},
{"wrong":"cap 與 cab 都唸得一樣短","right":"cab /kæb/ 的 æ 要拉長","why":"有聲子音前母音要延長，這是母語者辨別的主要線索。"},
{"wrong":"call 唸成「靠」，l 消失","right":"/kɔl/，舌尖碰到牙齦","why":"dark l 仍要有舌尖動作。"},
{"wrong":"sing 的 ŋ 唸成 n","right":"/sɪŋ/，嘴巴不要閉","why":"ŋ 是舌根與軟顎，n 是舌尖與牙齦。"}]},
{"type":"tip","body":"錄下自己唸 bet/bed、back/bag，比較兩者母音的長度。如果聽起來一樣，就再把有聲那組的母音拖長一倍。"}]},
{"id":"taiwan-common-problems","title":"台灣學習者常見發音問題總整理","summary":"整理 θ／ð、v、l／r、n／l、æ／ɛ、ɪ／i、ʌ／ɑ、字尾子音、ɚ、z、重音與中文聲調習慣的改正方法與練習字。","sections":[
{"type":"text","title":"怎麼使用這份清單","body":"這份清單列出台灣（說國語、台語）學習者**最常見**的問題。不用一次全部改，先挑一兩項**會造成聽不懂或被誤聽**的來練習：θ／ð、v、l／r、字尾子音與重音。\n每一項都包含：為什麼會有這個問題、怎麼改、以及練習字。"},
{"type":"table","title":"一覽表","columns":["問題","常見錯誤","正確做法","練習字"],"rows":[
["θ／ð","唸成 s、f、d、z","舌尖輕放在上下齒之間，θ 吹氣、ð 帶聲","think /θɪŋk/、this /ðɪs/、mother /ˈmʌðɚ/"],
["v","唸成 w 或 b","上排牙齒輕咬下唇，吹氣並震動聲帶","very /ˈvɛri/、love /lʌv/、visit /ˈvɪzɪt/"],
["l／r","互相混淆","l 舌尖頂牙齦；r 舌尖不碰任何地方，向後捲","light /laɪt/、right /raɪt/、red /rɛd/"],
["n／l","台語背景者常混","n 氣流從鼻出；l 從舌兩側出","night /naɪt/、light /laɪt/"],
["æ／ɛ","bad 唸成 bed","æ 嘴巴開大，嘴角拉開","bad /bæd/、bed /bɛd/"],
["ɪ／i","ship 唸成 sheep","ɪ 放鬆、短；i 緊、嘴角拉開","ship /ʃɪp/、sheep /ʃip/"],
["ʌ／ɑ","cup 唸成 cop","ʌ 嘴小短促；ɑ 嘴大","cup /kʌp/、cop /kɑp/"],
["ɚ","唸成「兒」或沒捲舌","舌頭直接捲起，不加額外母音","teacher /ˈtitʃɚ/、never /ˈnɛvɚ/、water /ˈwɔtɚ/"],
["z","唸成 s","聲帶要震動，像蜜蜂嗡嗡","zoo /zu/、easy /ˈizi/、please /pliz/"]]},
{"type":"text","title":"θ／ð 與 v","body":"**θ／ð**：中文沒有咬舌音，所以大多會換成 s／z 或 d。做法：舌尖放在上下牙之間，輕輕咬住，吹氣；θ 不震動（think），ð 震動（this）。很多功能詞都有 ð（the、this、that、them、they），所以很重要。\n**v**：中文沒有 v，常唸成 w（very → wery）。做法：上排牙齒輕碰下唇內側，氣流從縫隙吹出，同時聲帶震動，感覺嘴唇麻麻癢癢。與 f 的差別只是有聲。\n- θ 練習字：think /θɪŋk/、three /θri/、bath /bæθ/\n- ð 練習字：this /ðɪs/、they /ðeɪ/、brother /ˈbrʌðɚ/\n- v 練習字：very /ˈvɛri/、move /muv/、heavy /ˈhɛvi/"},
{"type":"text","title":"l／r、n／l、母音混淆","body":"**l vs r**：l 的舌尖一定要碰到上排牙齦；r 的舌尖則懸空向後（或舌身收起）、嘴唇略圓，舌頭任何地方都不碰。light /laɪt/、right /raɪt/、lock /lɑk/、rock /rɑk/。\n**n vs l**：台語或某些口音的人常把 n 唸成 l（night → light）。n 的氣流是從鼻子出去的，捏鼻子唸 n 會感覺悶；l 捏鼻子不會。\n**æ vs ɛ**：bad /bæd/、bed /bɛd/。\n**ɪ vs i**：ship /ʃɪp/、sheep /ʃip/。\n**ʌ vs ɑ**：cup /kʌp/、cop /kɑp/，ɑ 嘴最大。"},
{"type":"examples","title":"最小對比練習（唸出差別）","items":[
{"en":"think","ipa":"/θɪŋk/","zh":"想","note":"θ 不震動"},
{"en":"sink","ipa":"/sɪŋk/","zh":"水槽","note":"s 的對比"},
{"en":"this","ipa":"/ðɪs/","zh":"這個"},
{"en":"very","ipa":"/ˈvɛri/","zh":"非常"},
{"en":"berry","ipa":"/ˈbɛri/","zh":"莓果"},
{"en":"light","ipa":"/laɪt/","zh":"光"},
{"en":"right","ipa":"/raɪt/","zh":"對"},
{"en":"night","ipa":"/naɪt/","zh":"夜晚"},
{"en":"bad","ipa":"/bæd/","zh":"壞"},
{"en":"bed","ipa":"/bɛd/","zh":"床"},
{"en":"ship","ipa":"/ʃɪp/","zh":"船"},
{"en":"sheep","ipa":"/ʃip/","zh":"綿羊"},
{"en":"cup","ipa":"/kʌp/","zh":"杯子"},
{"en":"cop","ipa":"/kɑp/","zh":"警察"},
{"en":"zoo","ipa":"/zu/","zh":"動物園","note":"z 要震動"},
{"en":"teacher","ipa":"/ˈtitʃɚ/","zh":"老師"}]},
{"type":"text","title":"字尾、ɚ、z、重音與聲調習慣","body":"- **字尾子音**：不省略、不加母音，有聲字尾前的母音要拉長（見「字尾子音與有聲無聲」）。\n- **ɚ**：不用「兒」化到整個字，舌頭捲起的動作只在 ɚ 的短短一瞬，如 teacher 的 -er。\n- **z**：中文沒有 z，容易唸成 s。把手放喉嚨，要感覺到震動。-s 複數與第三人稱也常是 /z/，見「字尾 -s／-es 與 -ed」。\n- **重音錯誤**：把每個音節唸得一樣重，或把重音放錯位置（如 photograph 唸成 phoTOgraph）。查字典找 ˈ，重音節要又長又重。\n- **中文聲調習慣**：中文靠聲調區分字義，所以容易在英文每個字上都加聲調，變成上上下下。英文則是靠**重音與句子語調**，每個單字音調相對平穩，只有重音詞才有明顯的升降。講英文時不要把每個字拉成一個「聲調」。"},
{"type":"mistakes","title":"典型錯誤示範","items":[
{"wrong":"think 唸成 sink、this 唸成 dis","right":"think /θɪŋk/、this /ðɪs/","why":"舌尖要出現在齒間，沒有舌尖外露就不是 θ／ð。"},
{"wrong":"very 唸成 wery","right":"very /ˈvɛri/","why":"v 是上齒咬下唇，不是雙唇圓起（w）。"},
{"wrong":"right 與 light 不分","right":"right /raɪt/、light /laɪt/","why":"r 舌尖不碰；l 舌尖碰牙齦。"},
{"wrong":"每個英文單字都唸成有聲調的語氣","right":"只在重音詞升降音調","why":"英文用重音與語調，不靠每個字的聲調。"}]},
{"type":"tip","body":"不要同時改十個問題。選三個影響最大的（例如 v、字尾子音、重音），每天錄音三分鐘，一週後比較。找到的進步會讓你更有動力。"}]}
],
// 最小對比字組 {a, ai, b, bi, c}
"pairs": [
{"a": "sheep", "ai": "/ʃip/", "b": "ship", "bi": "/ʃɪp/", "c": "i/ɪ"},
{"a": "seat", "ai": "/sit/", "b": "sit", "bi": "/sɪt/", "c": "i/ɪ"},
{"a": "beat", "ai": "/bit/", "b": "bit", "bi": "/bɪt/", "c": "i/ɪ"},
{"a": "feet", "ai": "/fit/", "b": "fit", "bi": "/fɪt/", "c": "i/ɪ"},
{"a": "heat", "ai": "/hit/", "b": "hit", "bi": "/hɪt/", "c": "i/ɪ"},
{"a": "green", "ai": "/grin/", "b": "grin", "bi": "/grɪn/", "c": "i/ɪ"},
{"a": "bean", "ai": "/bin/", "b": "bin", "bi": "/bɪn/", "c": "i/ɪ"},
{"a": "peak", "ai": "/pik/", "b": "pick", "bi": "/pɪk/", "c": "i/ɪ"},
{"a": "cheek", "ai": "/tʃik/", "b": "chick", "bi": "/tʃɪk/", "c": "i/ɪ"},
{"a": "deed", "ai": "/did/", "b": "did", "bi": "/dɪd/", "c": "i/ɪ"},
{"a": "late", "ai": "/leɪt/", "b": "let", "bi": "/lɛt/", "c": "eɪ/ɛ"},
{"a": "pain", "ai": "/peɪn/", "b": "pen", "bi": "/pɛn/", "c": "eɪ/ɛ"},
{"a": "wait", "ai": "/weɪt/", "b": "wet", "bi": "/wɛt/", "c": "eɪ/ɛ"},
{"a": "mate", "ai": "/meɪt/", "b": "met", "bi": "/mɛt/", "c": "eɪ/ɛ"},
{"a": "sale", "ai": "/seɪl/", "b": "sell", "bi": "/sɛl/", "c": "eɪ/ɛ"},
{"a": "gate", "ai": "/geɪt/", "b": "get", "bi": "/gɛt/", "c": "eɪ/ɛ"},
{"a": "taste", "ai": "/teɪst/", "b": "test", "bi": "/tɛst/", "c": "eɪ/ɛ"},
{"a": "bait", "ai": "/beɪt/", "b": "bet", "bi": "/bɛt/", "c": "eɪ/ɛ"},
{"a": "fail", "ai": "/feɪl/", "b": "fell", "bi": "/fɛl/", "c": "eɪ/ɛ"},
{"a": "tale", "ai": "/teɪl/", "b": "tell", "bi": "/tɛl/", "c": "eɪ/ɛ"},
{"a": "pen", "ai": "/pɛn/", "b": "pan", "bi": "/pæn/", "c": "ɛ/æ"},
{"a": "bed", "ai": "/bɛd/", "b": "bad", "bi": "/bæd/", "c": "ɛ/æ"},
{"a": "men", "ai": "/mɛn/", "b": "man", "bi": "/mæn/", "c": "ɛ/æ"},
{"a": "set", "ai": "/sɛt/", "b": "sat", "bi": "/sæt/", "c": "ɛ/æ"},
{"a": "pet", "ai": "/pɛt/", "b": "pat", "bi": "/pæt/", "c": "ɛ/æ"},
{"a": "bet", "ai": "/bɛt/", "b": "bat", "bi": "/bæt/", "c": "ɛ/æ"},
{"a": "head", "ai": "/hɛd/", "b": "had", "bi": "/hæd/", "c": "ɛ/æ"},
{"a": "beg", "ai": "/bɛg/", "b": "bag", "bi": "/bæg/", "c": "ɛ/æ"},
{"a": "ten", "ai": "/tɛn/", "b": "tan", "bi": "/tæn/", "c": "ɛ/æ"},
{"a": "lend", "ai": "/lɛnd/", "b": "land", "bi": "/lænd/", "c": "ɛ/æ"},
{"a": "cap", "ai": "/kæp/", "b": "cup", "bi": "/kʌp/", "c": "æ/ʌ"},
{"a": "bat", "ai": "/bæt/", "b": "but", "bi": "/bʌt/", "c": "æ/ʌ"},
{"a": "ran", "ai": "/ræn/", "b": "run", "bi": "/rʌn/", "c": "æ/ʌ"},
{"a": "hat", "ai": "/hæt/", "b": "hut", "bi": "/hʌt/", "c": "æ/ʌ"},
{"a": "back", "ai": "/bæk/", "b": "buck", "bi": "/bʌk/", "c": "æ/ʌ"},
{"a": "cat", "ai": "/kæt/", "b": "cut", "bi": "/kʌt/", "c": "æ/ʌ"},
{"a": "mad", "ai": "/mæd/", "b": "mud", "bi": "/mʌd/", "c": "æ/ʌ"},
{"a": "bag", "ai": "/bæg/", "b": "bug", "bi": "/bʌg/", "c": "æ/ʌ"},
{"a": "sang", "ai": "/sæŋ/", "b": "sung", "bi": "/sʌŋ/", "c": "æ/ʌ"},
{"a": "lack", "ai": "/læk/", "b": "luck", "bi": "/lʌk/", "c": "æ/ʌ"},
{"a": "hot", "ai": "/hɑt/", "b": "hut", "bi": "/hʌt/", "c": "ɑ/ʌ"},
{"a": "cop", "ai": "/kɑp/", "b": "cup", "bi": "/kʌp/", "c": "ɑ/ʌ"},
{"a": "lock", "ai": "/lɑk/", "b": "luck", "bi": "/lʌk/", "c": "ɑ/ʌ"},
{"a": "shot", "ai": "/ʃɑt/", "b": "shut", "bi": "/ʃʌt/", "c": "ɑ/ʌ"},
{"a": "dock", "ai": "/dɑk/", "b": "duck", "bi": "/dʌk/", "c": "ɑ/ʌ"},
{"a": "stock", "ai": "/stɑk/", "b": "stuck", "bi": "/stʌk/", "c": "ɑ/ʌ"},
{"a": "rob", "ai": "/rɑb/", "b": "rub", "bi": "/rʌb/", "c": "ɑ/ʌ"},
{"a": "sock", "ai": "/sɑk/", "b": "suck", "bi": "/sʌk/", "c": "ɑ/ʌ"},
{"a": "box", "ai": "/bɑks/", "b": "bucks", "bi": "/bʌks/", "c": "ɑ/ʌ"},
{"a": "cot", "ai": "/kɑt/", "b": "cut", "bi": "/kʌt/", "c": "ɑ/ʌ"},
{"a": "cap", "ai": "/kæp/", "b": "cop", "bi": "/kɑp/", "c": "æ/ɑ"},
{"a": "hat", "ai": "/hæt/", "b": "hot", "bi": "/hɑt/", "c": "æ/ɑ"},
{"a": "black", "ai": "/blæk/", "b": "block", "bi": "/blɑk/", "c": "æ/ɑ"},
{"a": "lack", "ai": "/læk/", "b": "lock", "bi": "/lɑk/", "c": "æ/ɑ"},
{"a": "rack", "ai": "/ræk/", "b": "rock", "bi": "/rɑk/", "c": "æ/ɑ"},
{"a": "sack", "ai": "/sæk/", "b": "sock", "bi": "/sɑk/", "c": "æ/ɑ"},
{"a": "tap", "ai": "/tæp/", "b": "top", "bi": "/tɑp/", "c": "æ/ɑ"},
{"a": "map", "ai": "/mæp/", "b": "mop", "bi": "/mɑp/", "c": "æ/ɑ"},
{"a": "stack", "ai": "/stæk/", "b": "stock", "bi": "/stɑk/", "c": "æ/ɑ"},
{"a": "pat", "ai": "/pæt/", "b": "pot", "bi": "/pɑt/", "c": "æ/ɑ"},
{"a": "pool", "ai": "/pul/", "b": "pull", "bi": "/pʊl/", "c": "u/ʊ"},
{"a": "fool", "ai": "/ful/", "b": "full", "bi": "/fʊl/", "c": "u/ʊ"},
{"a": "kook", "ai": "/kuk/", "b": "cook", "bi": "/kʊk/", "c": "u/ʊ"},
{"a": "stewed", "ai": "/stud/", "b": "stood", "bi": "/stʊd/", "c": "u/ʊ"},
{"a": "shooed", "ai": "/ʃud/", "b": "should", "bi": "/ʃʊd/", "c": "u/ʊ"},
{"a": "cooed", "ai": "/kud/", "b": "could", "bi": "/kʊd/", "c": "u/ʊ"},
{"a": "wooed", "ai": "/wud/", "b": "would", "bi": "/wʊd/", "c": "u/ʊ"},
{"a": "pooled", "ai": "/puld/", "b": "pulled", "bi": "/pʊld/", "c": "u/ʊ"},
{"a": "who'd", "ai": "/hud/", "b": "hood", "bi": "/hʊd/", "c": "u/ʊ"},
{"a": "wooed", "ai": "/wud/", "b": "wood", "bi": "/wʊd/", "c": "u/ʊ"},
{"a": "law", "ai": "/lɔ/", "b": "low", "bi": "/loʊ/", "c": "ɔ/oʊ"},
{"a": "caught", "ai": "/kɔt/", "b": "coat", "bi": "/koʊt/", "c": "ɔ/oʊ"},
{"a": "bought", "ai": "/bɔt/", "b": "boat", "bi": "/boʊt/", "c": "ɔ/oʊ"},
{"a": "call", "ai": "/kɔl/", "b": "coal", "bi": "/koʊl/", "c": "ɔ/oʊ"},
{"a": "ball", "ai": "/bɔl/", "b": "bowl", "bi": "/boʊl/", "c": "ɔ/oʊ"},
{"a": "tall", "ai": "/tɔl/", "b": "toll", "bi": "/toʊl/", "c": "ɔ/oʊ"},
{"a": "pause", "ai": "/pɔz/", "b": "pose", "bi": "/poʊz/", "c": "ɔ/oʊ"},
{"a": "cost", "ai": "/kɔst/", "b": "coast", "bi": "/koʊst/", "c": "ɔ/oʊ"},
{"a": "lawn", "ai": "/lɔn/", "b": "loan", "bi": "/loʊn/", "c": "ɔ/oʊ"},
{"a": "bald", "ai": "/bɔld/", "b": "bold", "bi": "/boʊld/", "c": "ɔ/oʊ"},
{"a": "cut", "ai": "/kʌt/", "b": "curt", "bi": "/kɝt/", "c": "ʌ/ɝ"},
{"a": "hut", "ai": "/hʌt/", "b": "hurt", "bi": "/hɝt/", "c": "ʌ/ɝ"},
{"a": "bun", "ai": "/bʌn/", "b": "burn", "bi": "/bɝn/", "c": "ʌ/ɝ"},
{"a": "gull", "ai": "/gʌl/", "b": "girl", "bi": "/gɝl/", "c": "ʌ/ɝ"},
{"a": "shut", "ai": "/ʃʌt/", "b": "shirt", "bi": "/ʃɝt/", "c": "ʌ/ɝ"},
{"a": "cub", "ai": "/kʌb/", "b": "curb", "bi": "/kɝb/", "c": "ʌ/ɝ"},
{"a": "luck", "ai": "/lʌk/", "b": "lurk", "bi": "/lɝk/", "c": "ʌ/ɝ"},
{"a": "bud", "ai": "/bʌd/", "b": "bird", "bi": "/bɝd/", "c": "ʌ/ɝ"},
{"a": "ton", "ai": "/tʌn/", "b": "turn", "bi": "/tɝn/", "c": "ʌ/ɝ"},
{"a": "thud", "ai": "/θʌd/", "b": "third", "bi": "/θɝd/", "c": "ʌ/ɝ"},
{"a": "think", "ai": "/θɪŋk/", "b": "sink", "bi": "/sɪŋk/", "c": "θ/s"},
{"a": "thick", "ai": "/θɪk/", "b": "sick", "bi": "/sɪk/", "c": "θ/s"},
{"a": "thank", "ai": "/θæŋk/", "b": "sank", "bi": "/sæŋk/", "c": "θ/s"},
{"a": "thing", "ai": "/θɪŋ/", "b": "sing", "bi": "/sɪŋ/", "c": "θ/s"},
{"a": "thin", "ai": "/θɪn/", "b": "sin", "bi": "/sɪn/", "c": "θ/s"},
{"a": "theme", "ai": "/θim/", "b": "seem", "bi": "/sim/", "c": "θ/s"},
{"a": "mouth", "ai": "/maʊθ/", "b": "mouse", "bi": "/maʊs/", "c": "θ/s"},
{"a": "path", "ai": "/pæθ/", "b": "pass", "bi": "/pæs/", "c": "θ/s"},
{"a": "moth", "ai": "/mɔθ/", "b": "moss", "bi": "/mɔs/", "c": "θ/s"},
{"a": "math", "ai": "/mæθ/", "b": "mass", "bi": "/mæs/", "c": "θ/s"},
{"a": "they", "ai": "/ðeɪ/", "b": "day", "bi": "/deɪ/", "c": "ð/d"},
{"a": "then", "ai": "/ðɛn/", "b": "den", "bi": "/dɛn/", "c": "ð/d"},
{"a": "though", "ai": "/ðoʊ/", "b": "dough", "bi": "/doʊ/", "c": "ð/d"},
{"a": "those", "ai": "/ðoʊz/", "b": "doze", "bi": "/doʊz/", "c": "ð/d"},
{"a": "there", "ai": "/ðɛr/", "b": "dare", "bi": "/dɛr/", "c": "ð/d"},
{"a": "loathe", "ai": "/loʊð/", "b": "load", "bi": "/loʊd/", "c": "ð/d"},
{"a": "breathe", "ai": "/brið/", "b": "breed", "bi": "/brid/", "c": "ð/d"},
{"a": "soothe", "ai": "/suð/", "b": "sued", "bi": "/sud/", "c": "ð/d"},
{"a": "seethe", "ai": "/sið/", "b": "seed", "bi": "/sid/", "c": "ð/d"},
{"a": "lather", "ai": "/ˈlæðɚ/", "b": "ladder", "bi": "/ˈlædɚ/", "c": "ð/d"},
{"a": "breathe", "ai": "/brið/", "b": "breeze", "bi": "/briz/", "c": "ð/z"},
{"a": "bathe", "ai": "/beɪð/", "b": "bays", "bi": "/beɪz/", "c": "ð/z"},
{"a": "seethe", "ai": "/sið/", "b": "seize", "bi": "/siz/", "c": "ð/z"},
{"a": "soothe", "ai": "/suð/", "b": "sues", "bi": "/suz/", "c": "ð/z"},
{"a": "loathe", "ai": "/loʊð/", "b": "lows", "bi": "/loʊz/", "c": "ð/z"},
{"a": "teethe", "ai": "/tið/", "b": "tease", "bi": "/tiz/", "c": "ð/z"},
{"a": "lathe", "ai": "/leɪð/", "b": "lays", "bi": "/leɪz/", "c": "ð/z"},
{"a": "writhe", "ai": "/raɪð/", "b": "rise", "bi": "/raɪz/", "c": "ð/z"},
{"a": "scythe", "ai": "/saɪð/", "b": "size", "bi": "/saɪz/", "c": "ð/z"},
{"a": "tithe", "ai": "/taɪð/", "b": "ties", "bi": "/taɪz/", "c": "ð/z"},
{"a": "very", "ai": "/ˈvɛri/", "b": "berry", "bi": "/ˈbɛri/", "c": "v/b"},
{"a": "vest", "ai": "/vɛst/", "b": "best", "bi": "/bɛst/", "c": "v/b"},
{"a": "vote", "ai": "/voʊt/", "b": "boat", "bi": "/boʊt/", "c": "v/b"},
{"a": "van", "ai": "/væn/", "b": "ban", "bi": "/bæn/", "c": "v/b"},
{"a": "vet", "ai": "/vɛt/", "b": "bet", "bi": "/bɛt/", "c": "v/b"},
{"a": "veer", "ai": "/vɪr/", "b": "beer", "bi": "/bɪr/", "c": "v/b"},
{"a": "volt", "ai": "/voʊlt/", "b": "bolt", "bi": "/boʊlt/", "c": "v/b"},
{"a": "curve", "ai": "/kɝv/", "b": "curb", "bi": "/kɝb/", "c": "v/b"},
{"a": "veil", "ai": "/veɪl/", "b": "bail", "bi": "/beɪl/", "c": "v/b"},
{"a": "vend", "ai": "/vɛnd/", "b": "bend", "bi": "/bɛnd/", "c": "v/b"},
{"a": "vest", "ai": "/vɛst/", "b": "west", "bi": "/wɛst/", "c": "v/w"},
{"a": "vine", "ai": "/vaɪn/", "b": "wine", "bi": "/waɪn/", "c": "v/w"},
{"a": "vet", "ai": "/vɛt/", "b": "wet", "bi": "/wɛt/", "c": "v/w"},
{"a": "verse", "ai": "/vɝs/", "b": "worse", "bi": "/wɝs/", "c": "v/w"},
{"a": "vary", "ai": "/ˈvɛri/", "b": "wary", "bi": "/ˈwɛri/", "c": "v/w"},
{"a": "vent", "ai": "/vɛnt/", "b": "went", "bi": "/wɛnt/", "c": "v/w"},
{"a": "vile", "ai": "/vaɪl/", "b": "while", "bi": "/waɪl/", "c": "v/w"},
{"a": "viper", "ai": "/ˈvaɪpɚ/", "b": "wiper", "bi": "/ˈwaɪpɚ/", "c": "v/w"},
{"a": "veil", "ai": "/veɪl/", "b": "wail", "bi": "/weɪl/", "c": "v/w"},
{"a": "vow", "ai": "/vaʊ/", "b": "wow", "bi": "/waʊ/", "c": "v/w"},
{"a": "light", "ai": "/laɪt/", "b": "right", "bi": "/raɪt/", "c": "l/r"},
{"a": "lock", "ai": "/lɑk/", "b": "rock", "bi": "/rɑk/", "c": "l/r"},
{"a": "led", "ai": "/lɛd/", "b": "red", "bi": "/rɛd/", "c": "l/r"},
{"a": "lace", "ai": "/leɪs/", "b": "race", "bi": "/reɪs/", "c": "l/r"},
{"a": "lane", "ai": "/leɪn/", "b": "rain", "bi": "/reɪn/", "c": "l/r"},
{"a": "long", "ai": "/lɔŋ/", "b": "wrong", "bi": "/rɔŋ/", "c": "l/r"},
{"a": "glass", "ai": "/glæs/", "b": "grass", "bi": "/græs/", "c": "l/r"},
{"a": "play", "ai": "/pleɪ/", "b": "pray", "bi": "/preɪ/", "c": "l/r"},
{"a": "fly", "ai": "/flaɪ/", "b": "fry", "bi": "/fraɪ/", "c": "l/r"},
{"a": "load", "ai": "/loʊd/", "b": "road", "bi": "/roʊd/", "c": "l/r"},
{"a": "night", "ai": "/naɪt/", "b": "light", "bi": "/laɪt/", "c": "n/l"},
{"a": "no", "ai": "/noʊ/", "b": "low", "bi": "/loʊ/", "c": "n/l"},
{"a": "name", "ai": "/neɪm/", "b": "lame", "bi": "/leɪm/", "c": "n/l"},
{"a": "nine", "ai": "/naɪn/", "b": "line", "bi": "/laɪn/", "c": "n/l"},
{"a": "nap", "ai": "/næp/", "b": "lap", "bi": "/læp/", "c": "n/l"},
{"a": "net", "ai": "/nɛt/", "b": "let", "bi": "/lɛt/", "c": "n/l"},
{"a": "knot", "ai": "/nɑt/", "b": "lot", "bi": "/lɑt/", "c": "n/l"},
{"a": "nice", "ai": "/naɪs/", "b": "lice", "bi": "/laɪs/", "c": "n/l"},
{"a": "nip", "ai": "/nɪp/", "b": "lip", "bi": "/lɪp/", "c": "n/l"},
{"a": "knock", "ai": "/nɑk/", "b": "lock", "bi": "/lɑk/", "c": "n/l"},
{"a": "thin", "ai": "/θɪn/", "b": "thing", "bi": "/θɪŋ/", "c": "n/ŋ"},
{"a": "sin", "ai": "/sɪn/", "b": "sing", "bi": "/sɪŋ/", "c": "n/ŋ"},
{"a": "ban", "ai": "/bæn/", "b": "bang", "bi": "/bæŋ/", "c": "n/ŋ"},
{"a": "ran", "ai": "/ræn/", "b": "rang", "bi": "/ræŋ/", "c": "n/ŋ"},
{"a": "win", "ai": "/wɪn/", "b": "wing", "bi": "/wɪŋ/", "c": "n/ŋ"},
{"a": "kin", "ai": "/kɪn/", "b": "king", "bi": "/kɪŋ/", "c": "n/ŋ"},
{"a": "run", "ai": "/rʌn/", "b": "rung", "bi": "/rʌŋ/", "c": "n/ŋ"},
{"a": "sun", "ai": "/sʌn/", "b": "sung", "bi": "/sʌŋ/", "c": "n/ŋ"},
{"a": "tan", "ai": "/tæn/", "b": "tang", "bi": "/tæŋ/", "c": "n/ŋ"},
{"a": "gone", "ai": "/gɔn/", "b": "gong", "bi": "/gɔŋ/", "c": "n/ŋ"},
{"a": "some", "ai": "/sʌm/", "b": "sun", "bi": "/sʌn/", "c": "m/n"},
{"a": "team", "ai": "/tim/", "b": "teen", "bi": "/tin/", "c": "m/n"},
{"a": "game", "ai": "/geɪm/", "b": "gain", "bi": "/geɪn/", "c": "m/n"},
{"a": "same", "ai": "/seɪm/", "b": "sane", "bi": "/seɪn/", "c": "m/n"},
{"a": "rum", "ai": "/rʌm/", "b": "run", "bi": "/rʌn/", "c": "m/n"},
{"a": "gum", "ai": "/gʌm/", "b": "gun", "bi": "/gʌn/", "c": "m/n"},
{"a": "seem", "ai": "/sim/", "b": "seen", "bi": "/sin/", "c": "m/n"},
{"a": "foam", "ai": "/foʊm/", "b": "phone", "bi": "/foʊn/", "c": "m/n"},
{"a": "beam", "ai": "/bim/", "b": "bean", "bi": "/bin/", "c": "m/n"},
{"a": "lime", "ai": "/laɪm/", "b": "line", "bi": "/laɪn/", "c": "m/n"},
{"a": "ship", "ai": "/ʃɪp/", "b": "sip", "bi": "/sɪp/", "c": "ʃ/s"},
{"a": "shy", "ai": "/ʃaɪ/", "b": "sigh", "bi": "/saɪ/", "c": "ʃ/s"},
{"a": "shore", "ai": "/ʃɔr/", "b": "sore", "bi": "/sɔr/", "c": "ʃ/s"},
{"a": "shell", "ai": "/ʃɛl/", "b": "sell", "bi": "/sɛl/", "c": "ʃ/s"},
{"a": "shave", "ai": "/ʃeɪv/", "b": "save", "bi": "/seɪv/", "c": "ʃ/s"},
{"a": "shoe", "ai": "/ʃu/", "b": "sue", "bi": "/su/", "c": "ʃ/s"},
{"a": "show", "ai": "/ʃoʊ/", "b": "so", "bi": "/soʊ/", "c": "ʃ/s"},
{"a": "shock", "ai": "/ʃɑk/", "b": "sock", "bi": "/sɑk/", "c": "ʃ/s"},
{"a": "shack", "ai": "/ʃæk/", "b": "sack", "bi": "/sæk/", "c": "ʃ/s"},
{"a": "sheet", "ai": "/ʃit/", "b": "seat", "bi": "/sit/", "c": "ʃ/s"},
{"a": "chip", "ai": "/tʃɪp/", "b": "ship", "bi": "/ʃɪp/", "c": "tʃ/ʃ"},
{"a": "cheap", "ai": "/tʃip/", "b": "sheep", "bi": "/ʃip/", "c": "tʃ/ʃ"},
{"a": "chair", "ai": "/tʃɛr/", "b": "share", "bi": "/ʃɛr/", "c": "tʃ/ʃ"},
{"a": "chop", "ai": "/tʃɑp/", "b": "shop", "bi": "/ʃɑp/", "c": "tʃ/ʃ"},
{"a": "choose", "ai": "/tʃuz/", "b": "shoes", "bi": "/ʃuz/", "c": "tʃ/ʃ"},
{"a": "chin", "ai": "/tʃɪn/", "b": "shin", "bi": "/ʃɪn/", "c": "tʃ/ʃ"},
{"a": "cheat", "ai": "/tʃit/", "b": "sheet", "bi": "/ʃit/", "c": "tʃ/ʃ"},
{"a": "catch", "ai": "/kætʃ/", "b": "cash", "bi": "/kæʃ/", "c": "tʃ/ʃ"},
{"a": "match", "ai": "/mætʃ/", "b": "mash", "bi": "/mæʃ/", "c": "tʃ/ʃ"},
{"a": "ditch", "ai": "/dɪtʃ/", "b": "dish", "bi": "/dɪʃ/", "c": "tʃ/ʃ"},
{"a": "jet", "ai": "/dʒɛt/", "b": "yet", "bi": "/jɛt/", "c": "dʒ/j"},
{"a": "jam", "ai": "/dʒæm/", "b": "yam", "bi": "/jæm/", "c": "dʒ/j"},
{"a": "joke", "ai": "/dʒoʊk/", "b": "yoke", "bi": "/joʊk/", "c": "dʒ/j"},
{"a": "jell", "ai": "/dʒɛl/", "b": "yell", "bi": "/jɛl/", "c": "dʒ/j"},
{"a": "jeer", "ai": "/dʒɪr/", "b": "year", "bi": "/jɪr/", "c": "dʒ/j"},
{"a": "jack", "ai": "/dʒæk/", "b": "yak", "bi": "/jæk/", "c": "dʒ/j"},
{"a": "jaw", "ai": "/dʒɔ/", "b": "yaw", "bi": "/jɔ/", "c": "dʒ/j"},
{"a": "joked", "ai": "/dʒoʊkt/", "b": "yoked", "bi": "/joʊkt/", "c": "dʒ/j"},
{"a": "jelled", "ai": "/dʒɛld/", "b": "yelled", "bi": "/jɛld/", "c": "dʒ/j"},
{"a": "jeers", "ai": "/dʒɪrz/", "b": "years", "bi": "/jɪrz/", "c": "dʒ/j"},
{"a": "bet", "ai": "/bɛt/", "b": "bed", "bi": "/bɛd/", "c": "t/d"},
{"a": "seat", "ai": "/sit/", "b": "seed", "bi": "/sid/", "c": "t/d"},
{"a": "bat", "ai": "/bæt/", "b": "bad", "bi": "/bæd/", "c": "t/d"},
{"a": "wait", "ai": "/weɪt/", "b": "wade", "bi": "/weɪd/", "c": "t/d"},
{"a": "rate", "ai": "/reɪt/", "b": "raid", "bi": "/reɪd/", "c": "t/d"},
{"a": "coat", "ai": "/koʊt/", "b": "code", "bi": "/koʊd/", "c": "t/d"},
{"a": "light", "ai": "/laɪt/", "b": "lied", "bi": "/laɪd/", "c": "t/d"},
{"a": "bit", "ai": "/bɪt/", "b": "bid", "bi": "/bɪd/", "c": "t/d"},
{"a": "cart", "ai": "/kɑrt/", "b": "card", "bi": "/kɑrd/", "c": "t/d"},
{"a": "sent", "ai": "/sɛnt/", "b": "send", "bi": "/sɛnd/", "c": "t/d"},
{"a": "ice", "ai": "/aɪs/", "b": "eyes", "bi": "/aɪz/", "c": "s/z"},
{"a": "price", "ai": "/praɪs/", "b": "prize", "bi": "/praɪz/", "c": "s/z"},
{"a": "race", "ai": "/reɪs/", "b": "raise", "bi": "/reɪz/", "c": "s/z"},
{"a": "face", "ai": "/feɪs/", "b": "phase", "bi": "/feɪz/", "c": "s/z"},
{"a": "bus", "ai": "/bʌs/", "b": "buzz", "bi": "/bʌz/", "c": "s/z"},
{"a": "peace", "ai": "/pis/", "b": "peas", "bi": "/piz/", "c": "s/z"},
{"a": "rice", "ai": "/raɪs/", "b": "rise", "bi": "/raɪz/", "c": "s/z"},
{"a": "loose", "ai": "/lus/", "b": "lose", "bi": "/luz/", "c": "s/z"},
{"a": "grace", "ai": "/greɪs/", "b": "graze", "bi": "/greɪz/", "c": "s/z"},
{"a": "hiss", "ai": "/hɪs/", "b": "his", "bi": "/hɪz/", "c": "s/z"},
{"a": "fat", "ai": "/fæt/", "b": "hat", "bi": "/hæt/", "c": "f/h"},
{"a": "fill", "ai": "/fɪl/", "b": "hill", "bi": "/hɪl/", "c": "f/h"},
{"a": "fair", "ai": "/fɛr/", "b": "hair", "bi": "/hɛr/", "c": "f/h"},
{"a": "fit", "ai": "/fɪt/", "b": "hit", "bi": "/hɪt/", "c": "f/h"},
{"a": "feed", "ai": "/fid/", "b": "heed", "bi": "/hid/", "c": "f/h"},
{"a": "fold", "ai": "/foʊld/", "b": "hold", "bi": "/hoʊld/", "c": "f/h"},
{"a": "fail", "ai": "/feɪl/", "b": "hail", "bi": "/heɪl/", "c": "f/h"},
{"a": "fall", "ai": "/fɔl/", "b": "hall", "bi": "/hɔl/", "c": "f/h"},
{"a": "fate", "ai": "/feɪt/", "b": "hate", "bi": "/heɪt/", "c": "f/h"},
{"a": "farm", "ai": "/fɑrm/", "b": "harm", "bi": "/hɑrm/", "c": "f/h"}
],
// 音標選擇題 {word, ipa, wrong[3], focus, zh}
"words": [
{"word": "cat", "ipa": "/kæt/", "wrong": ["/kɑt/", "/kɛt/", "/kʌt/"], "focus": "æ 不是 ɑ 或 ɛ", "zh": "貓"},
{"word": "bed", "ipa": "/bɛd/", "wrong": ["/bæd/", "/bɪd/", "/bid/"], "focus": "ɛ 不是 æ 或 ɪ", "zh": "床"},
{"word": "ship", "ipa": "/ʃɪp/", "wrong": ["/ʃip/", "/sɪp/", "/tʃɪp/"], "focus": "ɪ 不是 i;ʃ 不是 s", "zh": "船"},
{"word": "sheep", "ipa": "/ʃip/", "wrong": ["/ʃɪp/", "/sip/", "/ʃɛp/"], "focus": "ee 是長音 i", "zh": "羊"},
{"word": "full", "ipa": "/fʊl/", "wrong": ["/ful/", "/fʌl/", "/fɑl/"], "focus": "ʊ 不是 u", "zh": "滿的"},
{"word": "food", "ipa": "/fud/", "wrong": ["/fʊd/", "/fʌd/", "/fɔd/"], "focus": "oo 在 food 是 u", "zh": "食物"},
{"word": "think", "ipa": "/θɪŋk/", "wrong": ["/sɪŋk/", "/tɪŋk/", "/θɪnk/"], "focus": "θ 咬舌音;nk 的 n 是 ŋ", "zh": "想"},
{"word": "this", "ipa": "/ðɪs/", "wrong": ["/dɪs/", "/θɪs/", "/zɪs/"], "focus": "ð 有聲咬舌音", "zh": "這個"},
{"word": "very", "ipa": "/ˈvɛri/", "wrong": ["/ˈwɛri/", "/ˈbɛri/", "/ˈvɪri/"], "focus": "v 不是 w 或 b;第一音節 ɛ", "zh": "非常"},
{"word": "right", "ipa": "/raɪt/", "wrong": ["/laɪt/", "/rɪt/", "/rɛt/"], "focus": "r 不是 l;igh 是 aɪ", "zh": "對的"},
{"word": "light", "ipa": "/laɪt/", "wrong": ["/raɪt/", "/lɪt/", "/lɛt/"], "focus": "l 不是 r;igh 是 aɪ", "zh": "光"},
{"word": "water", "ipa": "/ˈwɔtɚ/", "wrong": ["/ˈwætɚ/", "/wɔˈtɚ/", "/ˈwɔtɛr/"], "focus": "ɔ 與字尾 ɚ", "zh": "水"},
{"word": "hotel", "ipa": "/hoʊˈtɛl/", "wrong": ["/ˈhoʊtɛl/", "/hɑˈtɛl/", "/hoʊˈtɔl/"], "focus": "重音在第二音節", "zh": "旅館"},
{"word": "event", "ipa": "/ɪˈvɛnt/", "wrong": ["/ˈivɛnt/", "/ˈɛvɛnt/", "/ɪˈvɪnt/"], "focus": "重音在第二音節", "zh": "事件"},
{"word": "vegetable", "ipa": "/ˈvɛdʒtəbəl/", "wrong": ["/ˈvɛdʒɪˌteɪbəl/", "/ˈvɛgəˌtɛbəl/", "/ˌvɛdʒɪˈtæbəl/"], "focus": "g 發 dʒ;中間 e 省略", "zh": "蔬菜"},
{"word": "chocolate", "ipa": "/ˈtʃɔklət/", "wrong": ["/ˈtʃɑkəˌleɪt/", "/tʃəˈkɔlət/", "/tʃɔˈklɪt/"], "focus": "ate 不唸 eɪt;重音在第一音節", "zh": "巧克力"},
{"word": "women", "ipa": "/ˈwɪmɪn/", "wrong": ["/ˈwoʊmən/", "/ˈwumɪn/", "/ˈwɑmɛn/"], "focus": "o 唸 ɪ", "zh": "女人們"},
{"word": "bury", "ipa": "/ˈbɛri/", "wrong": ["/ˈbjʊri/", "/ˈbʌri/", "/ˈbɝi/"], "focus": "u 唸 ɛ,與 berry 同音", "zh": "埋葬"},
{"word": "recipe", "ipa": "/ˈrɛsəpi/", "wrong": ["/rɪˈsaɪp/", "/ˈrɛsɪˌpaɪ/", "/ˈrisaɪp/"], "focus": "e 結尾唸 i;重音在第一音節", "zh": "食譜"},
{"word": "suite", "ipa": "/swit/", "wrong": ["/sweɪt/", "/sjut/", "/swaɪt/"], "focus": "ui 唸 wi", "zh": "套房"},
{"word": "receipt", "ipa": "/rɪˈsit/", "wrong": ["/rɪˈsipt/", "/ˈrisɪt/", "/rɪˈsɛpt/"], "focus": "p 不發音", "zh": "收據"},
{"word": "island", "ipa": "/ˈaɪlənd/", "wrong": ["/ˈɪslənd/", "/ˈaɪslənd/", "/ˈizlənd/"], "focus": "s 不發音", "zh": "島"},
{"word": "debt", "ipa": "/dɛt/", "wrong": ["/dɛbt/", "/dit/", "/dɛpt/"], "focus": "b 不發音", "zh": "債務"},
{"word": "salmon", "ipa": "/ˈsæmən/", "wrong": ["/ˈsælmən/", "/ˈsɑlmɑn/", "/ˈsɔlmən/"], "focus": "l 不發音", "zh": "鮭魚"},
{"word": "Wednesday", "ipa": "/ˈwɛnzˌdeɪ/", "wrong": ["/ˈwɛdnɪsdeɪ/", "/ˈwɪnzdeɪ/", "/wɛnzˈdeɪ/"], "focus": "d 不發音;重音在第一音節", "zh": "星期三"},
{"word": "comfortable", "ipa": "/ˈkʌmftɚbəl/", "wrong": ["/kəmˈfɔrtəbəl/", "/ˈkɑmfɚˌteɪbəl/", "/ˈkʌmfɔrˌteɪbəl/"], "focus": "重音與省略音節", "zh": "舒適的"},
{"word": "interesting", "ipa": "/ˈɪntrəstɪŋ/", "wrong": ["/ˌɪntəˈrɛstɪŋ/", "/ɪnˈtɛrəstɪŋ/", "/ˈaɪntrəstɪŋ/"], "focus": "重音在第一音節;i 是 ɪ", "zh": "有趣的"},
{"word": "enough", "ipa": "/ɪˈnʌf/", "wrong": ["/ɪˈnɔf/", "/ɪˈnɑf/", "/ɪˈnoʊ/"], "focus": "gh 唸 f;ou 唸 ʌ", "zh": "足夠的"},
{"word": "through", "ipa": "/θru/", "wrong": ["/θrɔ/", "/θraʊ/", "/θrʌf/"], "focus": "ough 唸 u;不是 f", "zh": "穿過"},
{"word": "thought", "ipa": "/θɔt/", "wrong": ["/θaʊt/", "/θoʊt/", "/θɔft/"], "focus": "ough 唸 ɔ;gh 不發音", "zh": "想法"},
{"word": "know", "ipa": "/noʊ/", "wrong": ["/knoʊ/", "/nu/", "/naʊ/"], "focus": "k 不發音", "zh": "知道"},
{"word": "knife", "ipa": "/naɪf/", "wrong": ["/knaɪf/", "/nɪf/", "/naɪv/"], "focus": "k 不發音", "zh": "刀子"},
{"word": "listen", "ipa": "/ˈlɪsən/", "wrong": ["/ˈlɪstən/", "/lɪˈsɛn/", "/ˈlaɪsən/"], "focus": "t 不發音", "zh": "聽"},
{"word": "castle", "ipa": "/ˈkæsəl/", "wrong": ["/ˈkæstəl/", "/ˈkeɪsəl/", "/kæˈsəl/"], "focus": "t 不發音", "zh": "城堡"},
{"word": "psychology", "ipa": "/saɪˈkɑlədʒi/", "wrong": ["/pɪˈsaɪkɑlədʒi/", "/ˈsaɪkəˌloʊdʒi/", "/sɪˈkɑlədʒi/"], "focus": "p 不發音;重音在第二音節", "zh": "心理學"},
{"word": "honest", "ipa": "/ˈɑnəst/", "wrong": ["/ˈhɑnəst/", "/hoʊˈnɛst/", "/ˈhoʊnəst/"], "focus": "h 不發音", "zh": "誠實的"},
{"word": "honor", "ipa": "/ˈɑnɚ/", "wrong": ["/ˈhɑnɚ/", "/ˈhoʊnɚ/", "/hɑˈnɔr/"], "focus": "h 不發音", "zh": "榮譽"},
{"word": "climb", "ipa": "/klaɪm/", "wrong": ["/klɪm/", "/klaɪmb/", "/klim/"], "focus": "b 不發音;i 唸 aɪ", "zh": "爬"},
{"word": "comb", "ipa": "/koʊm/", "wrong": ["/kɑm/", "/koʊmb/", "/kum/"], "focus": "b 不發音", "zh": "梳子"},
{"word": "walk", "ipa": "/wɔk/", "wrong": ["/wɔlk/", "/woʊk/", "/wʌk/"], "focus": "l 不發音", "zh": "走路"},
{"word": "answer", "ipa": "/ˈænsɚ/", "wrong": ["/ˈænswɚ/", "/ænˈsɝ/", "/ˈɑnsɚ/"], "focus": "w 不發音", "zh": "回答"},
{"word": "foreign", "ipa": "/ˈfɔrɪn/", "wrong": ["/fɔˈrin/", "/ˈfɔrɪdʒən/", "/fɔˈreɪn/"], "focus": "g 不發音", "zh": "外國的"},
{"word": "sign", "ipa": "/saɪn/", "wrong": ["/saɪgn/", "/sɪn/", "/sin/"], "focus": "g 不發音;i 唸 aɪ", "zh": "標誌"},
{"word": "design", "ipa": "/dɪˈzaɪn/", "wrong": ["/dɪˈsaɪn/", "/ˈdizaɪn/", "/dɪˈzɪn/"], "focus": "s 唸 z;g 不發音", "zh": "設計"},
{"word": "receive", "ipa": "/rɪˈsiv/", "wrong": ["/rɪˈsɪv/", "/rɪˈsaɪv/", "/ˈrisiv/"], "focus": "ei 唸 i;重音在第二音節", "zh": "收到"},
{"word": "beautiful", "ipa": "/ˈbjutəfəl/", "wrong": ["/ˈbɪutəfəl/", "/ˈbutəfəl/", "/ˈbjutɪˌfʊl/"], "focus": "eau 唸 ju;ful 唸 fəl", "zh": "美麗的"},
{"word": "breakfast", "ipa": "/ˈbrɛkfəst/", "wrong": ["/ˈbreɪkfæst/", "/ˈbrikfəst/", "/brɛkˈfæst/"], "focus": "ea 唸 ɛ;重音在第一音節", "zh": "早餐"},
{"word": "build", "ipa": "/bɪld/", "wrong": ["/bjuld/", "/bild/", "/baɪld/"], "focus": "ui 唸 ɪ", "zh": "建造"},
{"word": "busy", "ipa": "/ˈbɪzi/", "wrong": ["/ˈbjuzi/", "/ˈbʌsi/", "/ˈbuzi/"], "focus": "u 唸 ɪ;s 唸 z", "zh": "忙碌的"},
{"word": "health", "ipa": "/hɛlθ/", "wrong": ["/hilθ/", "/hɛlt/", "/hælθ/"], "focus": "ea 唸 ɛ;結尾 lθ", "zh": "健康"},
{"word": "weather", "ipa": "/ˈwɛðɚ/", "wrong": ["/ˈwiðɚ/", "/ˈwɛθɚ/", "/ˈwɛdɚ/"], "focus": "ea 唸 ɛ;th 唸 ð", "zh": "天氣"},
{"word": "measure", "ipa": "/ˈmɛʒɚ/", "wrong": ["/ˈmiʒɚ/", "/ˈmɛsɚ/", "/ˈmɛdʒɚ/"], "focus": "ea 唸 ɛ;s 唸 ʒ", "zh": "測量"},
{"word": "decision", "ipa": "/dɪˈsɪʒən/", "wrong": ["/dɪˈsɪzən/", "/ˈdɛsɪʒən/", "/dɪˈsɪʃən/"], "focus": "sion 唸 ʒən", "zh": "決定"},
{"word": "television", "ipa": "/ˈtɛləˌvɪʒən/", "wrong": ["/ˈtɛləˌvaɪʒən/", "/tɛˈlɛvɪʒən/", "/ˈtɛləˌvɪzən/"], "focus": "重音在第一音節;sion 唸 ʒən", "zh": "電視"},
{"word": "character", "ipa": "/ˈkɛrɪktɚ/", "wrong": ["/ˈtʃærɪktɚ/", "/kəˈræktɚ/", "/ˈkɑrɪktɚ/"], "focus": "ch 唸 k;重音在第一音節", "zh": "角色;個性"},
{"word": "stomach", "ipa": "/ˈstʌmək/", "wrong": ["/ˈstɑmætʃ/", "/ˈstoʊmək/", "/ˈstʌmætʃ/"], "focus": "ch 唸 k;o 唸 ʌ", "zh": "胃"},
{"word": "knowledge", "ipa": "/ˈnɑlɪdʒ/", "wrong": ["/ˈnoʊlɪdʒ/", "/ˈknɑlɪdʒ/", "/nəˈlɛdʒ/"], "focus": "k 不發音;ow 唸 ɑ", "zh": "知識"},
{"word": "library", "ipa": "/ˈlaɪˌbrɛri/", "wrong": ["/ˈlɪbrɛri/", "/laɪˈbrɛri/", "/ˈlɪbɚri/"], "focus": "重音在第一音節;i 唸 aɪ", "zh": "圖書館"},
{"word": "dog", "ipa": "/dɔg/", "wrong": ["/dʌg/", "/doʊg/", "/dæg/"], "focus": "o 唸 ɔ", "zh": "狗"},
{"word": "cup", "ipa": "/kʌp/", "wrong": ["/kɑp/", "/kæp/", "/kɔp/"], "focus": "u 唸 ʌ", "zh": "杯子"},
{"word": "bus", "ipa": "/bʌs/", "wrong": ["/bʊs/", "/bæs/", "/bɑs/"], "focus": "u 唸 ʌ", "zh": "公車"},
{"word": "hot", "ipa": "/hɑt/", "wrong": ["/hʌt/", "/hoʊt/", "/hæt/"], "focus": "o 唸 ɑ", "zh": "熱的"},
{"word": "voice", "ipa": "/vɔɪs/", "wrong": ["/vaɪs/", "/vɔs/", "/wɔɪs/"], "focus": "oi 唸 ɔɪ;v 不是 w", "zh": "聲音"},
{"word": "house", "ipa": "/haʊs/", "wrong": ["/hoʊs/", "/hʌs/", "/hɑs/"], "focus": "ou 唸 aʊ", "zh": "房子"},
{"word": "book", "ipa": "/bʊk/", "wrong": ["/buk/", "/bʌk/", "/bɔk/"], "focus": "oo 在 book 唸 ʊ", "zh": "書"},
{"word": "would", "ipa": "/wʊd/", "wrong": ["/wuld/", "/woʊld/", "/wʌd/"], "focus": "l 不發音;ou 唸 ʊ", "zh": "將會"},
{"word": "pool", "ipa": "/pul/", "wrong": ["/pʊl/", "/pɔl/", "/pjul/"], "focus": "oo 唸 u", "zh": "游泳池"},
{"word": "great", "ipa": "/greɪt/", "wrong": ["/grɪt/", "/grit/", "/grɛt/"], "focus": "ea 唸 eɪ", "zh": "很棒的"},
{"word": "break", "ipa": "/breɪk/", "wrong": ["/brik/", "/brɛk/", "/bræk/"], "focus": "ea 唸 eɪ", "zh": "打破"},
{"word": "near", "ipa": "/nɪr/", "wrong": ["/naɪr/", "/nɛr/", "/nɝ/"], "focus": "ear 唸 ɪr", "zh": "附近"},
{"word": "hair", "ipa": "/hɛr/", "wrong": ["/hɪr/", "/hɑr/", "/hɝ/"], "focus": "air 唸 ɛr", "zh": "頭髮"},
{"word": "world", "ipa": "/wɝld/", "wrong": ["/wɔrld/", "/wɑrld/", "/wɛrld/"], "focus": "or 在 w 後唸 ɝ", "zh": "世界"},
{"word": "early", "ipa": "/ˈɝli/", "wrong": ["/ˈɪrli/", "/ˈɛrli/", "/ˈɔrli/"], "focus": "ear 唸 ɝ", "zh": "早的"},
{"word": "work", "ipa": "/wɝk/", "wrong": ["/wɔrk/", "/wɑrk/", "/wɛrk/"], "focus": "or 在 w 後唸 ɝ", "zh": "工作"},
{"word": "turn", "ipa": "/tɝn/", "wrong": ["/tɔrn/", "/tʊrn/", "/tɛrn/"], "focus": "ur 唸 ɝ", "zh": "轉彎"},
{"word": "girl", "ipa": "/gɝl/", "wrong": ["/gɪrl/", "/gɔrl/", "/gɛrl/"], "focus": "ir 唸 ɝ", "zh": "女孩"},
{"word": "four", "ipa": "/fɔr/", "wrong": ["/fɑr/", "/faʊr/", "/fʊr/"], "focus": "our 唸 ɔr", "zh": "四"},
{"word": "car", "ipa": "/kɑr/", "wrong": ["/kɔr/", "/kɛr/", "/kær/"], "focus": "ar 唸 ɑr", "zh": "車"},
{"word": "more", "ipa": "/mɔr/", "wrong": ["/mɑr/", "/mɝ/", "/mʊr/"], "focus": "ore 唸 ɔr", "zh": "更多"},
{"word": "pronunciation", "ipa": "/prəˌnʌnsiˈeɪʃən/", "wrong": ["/prəˌnaʊnsiˈeɪʃən/", "/prəˈnʌnsiˌeɪʃən/", "/ˌproʊnʌnsiˈeɪʃən/"], "focus": "不是 pronounce 的 aʊ;重音在 -a-", "zh": "發音"},
{"word": "pronounce", "ipa": "/prəˈnaʊns/", "wrong": ["/prəˈnʌns/", "/ˈproʊnaʊns/", "/prəˈnoʊns/"], "focus": "ou 唸 aʊ;重音在第二音節", "zh": "發音"},
{"word": "bought", "ipa": "/bɔt/", "wrong": ["/baʊt/", "/boʊt/", "/bʌt/"], "focus": "ough 唸 ɔ;gh 不發音", "zh": "買了"},
{"word": "southern", "ipa": "/ˈsʌðɚn/", "wrong": ["/ˈsaʊθɚn/", "/ˈsaʊðɚn/", "/ˈsʌθɚn/"], "focus": "ou 唸 ʌ;th 唸 ð", "zh": "南方的"},
{"word": "Christmas", "ipa": "/ˈkrɪsməs/", "wrong": ["/ˈkrɪstməs/", "/ˈkraɪsməs/", "/ˈkrɪstmæs/"], "focus": "t 不發音", "zh": "聖誕節"},
{"word": "subtle", "ipa": "/ˈsʌtəl/", "wrong": ["/ˈsʌbtəl/", "/ˈsʌbəl/", "/ˈsʊtəl/"], "focus": "b 不發音", "zh": "細微的"},
{"word": "vehicle", "ipa": "/ˈviɪkəl/", "wrong": ["/ˈvɛhɪkəl/", "/vɪˈhɪkəl/", "/ˈvihaɪkəl/"], "focus": "h 不發音", "zh": "車輛"},
{"word": "ocean", "ipa": "/ˈoʊʃən/", "wrong": ["/ˈoʊsiən/", "/ˈɑʃən/", "/oʊˈʃiən/"], "focus": "ce 唸 ʃ;重音在第一音節", "zh": "海洋"},
{"word": "special", "ipa": "/ˈspɛʃəl/", "wrong": ["/ˈspɛsiəl/", "/ˈspiʃəl/", "/spɛˈʃəl/"], "focus": "ci 唸 ʃ", "zh": "特別的"},
{"word": "social", "ipa": "/ˈsoʊʃəl/", "wrong": ["/ˈsoʊsiəl/", "/ˈsɑʃəl/", "/ˈsʌʃəl/"], "focus": "ci 唸 ʃ", "zh": "社交的"},
{"word": "machine", "ipa": "/məˈʃin/", "wrong": ["/məˈtʃin/", "/ˈmætʃin/", "/məˈʃaɪn/"], "focus": "ch 唸 ʃ;重音在第二音節", "zh": "機器"},
{"word": "chef", "ipa": "/ʃɛf/", "wrong": ["/tʃɛf/", "/ʃif/", "/kɛf/"], "focus": "ch 唸 ʃ", "zh": "主廚"},
{"word": "school", "ipa": "/skul/", "wrong": ["/skʊl/", "/ʃkul/", "/skɔl/"], "focus": "ch 唸 k;oo 唸 u", "zh": "學校"},
{"word": "mountain", "ipa": "/ˈmaʊntən/", "wrong": ["/ˈmɑntən/", "/ˈmaʊnˌteɪn/", "/ˈmoʊntən/"], "focus": "ou 唸 aʊ;ain 唸 ən", "zh": "山"},
{"word": "iron", "ipa": "/ˈaɪɚn/", "wrong": ["/ˈɪrɑn/", "/ˈaɪˌrɔn/", "/aɪˈrɑn/"], "focus": "ron 唸 ɚn（r 音移到母音後面），不唸 rɑn", "zh": "鐵;熨斗"},
{"word": "comfort", "ipa": "/ˈkʌmfɚt/", "wrong": ["/ˈkɑmfɔrt/", "/kəmˈfɔrt/", "/ˈkʌmfɔrt/"], "focus": "o 唸 ʌ;or 弱化成 ɚ", "zh": "舒適"},
{"word": "favorite", "ipa": "/ˈfeɪvərɪt/", "wrong": ["/ˈfævərɪt/", "/feɪˈvɔrət/", "/ˈfeɪvəˌraɪt/"], "focus": "重音在第一音節;ite 唸 ɪt", "zh": "最喜愛的"},
{"word": "sandwich", "ipa": "/ˈsænwɪtʃ/", "wrong": ["/ˈsændwaɪtʃ/", "/ˈsændweɪtʃ/", "/sænˈwɪtʃ/"], "focus": "wich 唸 wɪtʃ", "zh": "三明治"},
{"word": "chicken", "ipa": "/ˈtʃɪkən/", "wrong": ["/ˈtʃikən/", "/ˈʃɪkən/", "/tʃɪˈkɛn/"], "focus": "i 唸 ɪ;重音在第一音節", "zh": "雞肉"},
{"word": "delicious", "ipa": "/dɪˈlɪʃəs/", "wrong": ["/ˈdɛlɪʃəs/", "/dɪˈlɪsiəs/", "/dəˈlɪtʃəs/"], "focus": "重音在第二音節;ci 唸 ʃ", "zh": "美味的"},
{"word": "dessert", "ipa": "/dɪˈzɝt/", "wrong": ["/ˈdɛzɚt/", "/dɪˈsɝt/", "/dɪˈzɔrt/"], "focus": "重音在第二音節;s 唸 z", "zh": "甜點"},
{"word": "salad", "ipa": "/ˈsæləd/", "wrong": ["/ˈseɪləd/", "/səˈlɑd/", "/ˈsɑlɑd/"], "focus": "a 唸 æ;重音在第一音節", "zh": "沙拉"},
{"word": "banana", "ipa": "/bəˈnænə/", "wrong": ["/bænˈænə/", "/ˈbænənə/", "/bəˈneɪnə/"], "focus": "重音在第二音節", "zh": "香蕉"},
{"word": "police", "ipa": "/pəˈlis/", "wrong": ["/ˈpoʊlis/", "/pɑˈlaɪs/", "/ˈpɑlɪs/"], "focus": "重音在第二音節", "zh": "警察"},
{"word": "guitar", "ipa": "/gɪˈtɑr/", "wrong": ["/ˈgɪtɑr/", "/gwɪˈtɑr/", "/gaɪˈtɑr/"], "focus": "u 不發音;重音在第二音節", "zh": "吉他"},
{"word": "career", "ipa": "/kəˈrɪr/", "wrong": ["/ˈkɛrɪr/", "/kæˈrɪr/", "/ˈkɛrɚ/"], "focus": "重音在第二音節", "zh": "職涯"},
{"word": "canal", "ipa": "/kəˈnæl/", "wrong": ["/ˈkænəl/", "/kæˈnɑl/", "/kəˈnɔl/"], "focus": "重音在第二音節", "zh": "運河"},
{"word": "mature", "ipa": "/məˈtʃʊr/", "wrong": ["/ˈmætʃɚ/", "/ˈmeɪtʃɚ/", "/məˈtɝ/"], "focus": "重音在第二音節;ture 唸 tʃʊr", "zh": "成熟的"},
{"word": "effort", "ipa": "/ˈɛfɚt/", "wrong": ["/ɪˈfɔrt/", "/ˈifɚt/", "/ɪˈfɚt/"], "focus": "重音在第一音節", "zh": "努力"},
{"word": "hungry", "ipa": "/ˈhʌŋgri/", "wrong": ["/ˈhʌŋri/", "/ˈhʌnri/", "/ˈhɑŋgri/"], "focus": "ng 唸 ŋg;u 唸 ʌ", "zh": "飢餓的"},
{"word": "angry", "ipa": "/ˈæŋgri/", "wrong": ["/ˈæŋri/", "/ˈænri/", "/ˈeɪŋgri/"], "focus": "ng 唸 ŋg;a 唸 æ", "zh": "生氣的"},
{"word": "language", "ipa": "/ˈlæŋgwɪdʒ/", "wrong": ["/ˈlænwɪdʒ/", "/ˈlæŋgweɪdʒ/", "/ˈleɪŋgwɪdʒ/"], "focus": "ngu 唸 ŋgw;age 唸 ɪdʒ", "zh": "語言"},
{"word": "vocabulary", "ipa": "/voʊˈkæbjəˌlɛri/", "wrong": ["/ˈvoʊkəbjəˌlɛri/", "/ˈvɑkæbjəˌlɛri/", "/voʊkæˈbjuləri/"], "focus": "重音在第二音節", "zh": "字彙"},
{"word": "photograph", "ipa": "/ˈfoʊtəˌgræf/", "wrong": ["/fəˈtɑgrəf/", "/ˈfɑtəgræf/", "/ˌfoʊtəˈgræf/"], "focus": "ph 唸 f;重音在第一音節", "zh": "照片"},
{"word": "develop", "ipa": "/dɪˈvɛləp/", "wrong": ["/ˈdɛvəˌlɑp/", "/dɪˈvɛloʊp/", "/ˈdivɛləp/"], "focus": "重音在第二音節", "zh": "發展"},
{"word": "environment", "ipa": "/ɪnˈvaɪrənmənt/", "wrong": ["/ˌɛnvɪˈrɑnmənt/", "/ˈɛnvaɪrənmənt/", "/ɪnˈvɪrənmənt/"], "focus": "重音在第二音節;iron 唸 aɪrən", "zh": "環境"},
{"word": "temperature", "ipa": "/ˈtɛmprətʃɚ/", "wrong": ["/ˈtɛmpəˌreɪtʃɚ/", "/tɛmˈpɛrətʃɚ/", "/ˈtɛmpɚˌtjʊr/"], "focus": "中間 -er- 的 e 常省略，唸 ˈtɛmprə-", "zh": "溫度"},
{"word": "determine", "ipa": "/dɪˈtɝmən/", "wrong": ["/dɪˈtɝˌmaɪn/", "/ˈdɛtɚmɪn/", "/dɪˈtɛrmən/"], "focus": "重音在第二音節;ine 唸 ən", "zh": "決定"},
{"word": "opportunity", "ipa": "/ˌɑpɚˈtunəti/", "wrong": ["/ˈɑpɚtuˌnɪti/", "/əˈpɔrtʃuˌnɪti/", "/ˌɑpɚˈtʃʊnəti/"], "focus": "重音在 -tu-", "zh": "機會"},
{"word": "important", "ipa": "/ɪmˈpɔrtənt/", "wrong": ["/ˈɪmpɔrtənt/", "/ɪmˈpɑrtɛnt/", "/ɪmpɔrˈtænt/"], "focus": "重音在第二音節", "zh": "重要的"},
{"word": "together", "ipa": "/təˈgɛðɚ/", "wrong": ["/ˈtugɛðɚ/", "/təgəˈðɚ/", "/tuˈgɛθɚ/"], "focus": "重音在第二音節;th 唸 ð", "zh": "一起"},
{"word": "problem", "ipa": "/ˈprɑbləm/", "wrong": ["/ˈproʊbləm/", "/prəˈblɛm/", "/ˈprʌbləm/"], "focus": "o 唸 ɑ;重音在第一音節", "zh": "問題"},
{"word": "restaurant", "ipa": "/ˈrɛstəˌrɑnt/", "wrong": ["/ˌrɛstəˈrɑnt/", "/rɪˈstɔrənt/", "/ˈrɛstəˌreɪnt/"], "focus": "au 弱化成 ə；-rant 唸 rɑnt；重音在第一音節", "zh": "餐廳"},
{"word": "clerk", "ipa": "/klɝk/", "wrong": ["/klɑrk/", "/klɛrk/", "/klɔrk/"], "focus": "er 唸 ɝ", "zh": "店員"},
{"word": "pizza", "ipa": "/ˈpitsə/", "wrong": ["/ˈpɪzə/", "/ˈpaɪzə/", "/ˈpɪtsə/"], "focus": "zz 唸 ts;i 唸 i", "zh": "披薩"},
{"word": "success", "ipa": "/səkˈsɛs/", "wrong": ["/ˈsʌksɛs/", "/sʌkˈsɪs/", "/səˈsɛs/"], "focus": "cc 唸 ks;重音在第二音節", "zh": "成功"},
{"word": "thirsty", "ipa": "/ˈθɝsti/", "wrong": ["/ˈtɝsti/", "/ˈsɝsti/", "/ˈθɪrsti/"], "focus": "θ 咬舌音;ir 唸 ɝ", "zh": "口渴的"},
{"word": "thirteen", "ipa": "/θɝˈtin/", "wrong": ["/sɝˈtin/", "/θɪrˈtin/", "/θɝˈtɪn/"], "focus": "ir 唸 ɝ;ee 唸 i", "zh": "十三"},
{"word": "pencil", "ipa": "/ˈpɛnsəl/", "wrong": ["/ˈpɛnsɛl/", "/pɛnˈsɪl/", "/ˈpɪnsəl/"], "focus": "e 唸 ɛ;il 唸 əl", "zh": "鉛筆"},
{"word": "doctor", "ipa": "/ˈdɑktɚ/", "wrong": ["/ˈdɔktɔr/", "/ˈdoʊktɚ/", "/dɑkˈtɔr/"], "focus": "o 唸 ɑ;or 唸 ɚ", "zh": "醫生"},
{"word": "teacher", "ipa": "/ˈtitʃɚ/", "wrong": ["/ˈtɪtʃɚ/", "/ˈtitʃɔr/", "/ˈtɛtʃɚ/"], "focus": "ea 唸 i;er 唸 ɚ", "zh": "老師"},
{"word": "student", "ipa": "/ˈstudənt/", "wrong": ["/ˈstʌdənt/", "/stuˈdɛnt/", "/ˈstædənt/"], "focus": "u 唸 u;重音在第一音節", "zh": "學生"},
{"word": "exam", "ipa": "/ɪgˈzæm/", "wrong": ["/ɪkˈsæm/", "/ˈɛgzæm/", "/ɪgˈzɑm/"], "focus": "x 唸 gz;重音在第二音節", "zh": "考試"},
{"word": "exist", "ipa": "/ɪgˈzɪst/", "wrong": ["/ɪkˈsɪst/", "/ˈɛgzɪst/", "/ɪgˈzist/"], "focus": "x 唸 gz;重音在第二音節", "zh": "存在"},
{"word": "queue", "ipa": "/kju/", "wrong": ["/kwu/", "/kwi/", "/ku/"], "focus": "que 唸 kju", "zh": "排隊"},
{"word": "apple", "ipa": "/ˈæpəl/", "wrong": ["/ˈɑpəl/", "/ˈɛpəl/", "/əˈpæl/"], "focus": "a 唸 æ;重音在第一音節", "zh": "蘋果"},
{"word": "money", "ipa": "/ˈmʌni/", "wrong": ["/ˈmoʊni/", "/ˈmɑni/", "/ˈmɔni/"], "focus": "o 唸 ʌ", "zh": "錢"},
{"word": "other", "ipa": "/ˈʌðɚ/", "wrong": ["/ˈɑðɚ/", "/ˈoʊðɚ/", "/ˈʌθɚ/"], "focus": "o 唸 ʌ;th 唸 ð", "zh": "其他的"},
{"word": "mother", "ipa": "/ˈmʌðɚ/", "wrong": ["/ˈmɑðɚ/", "/ˈmoʊðɚ/", "/ˈmʌdɚ/"], "focus": "o 唸 ʌ;th 唸 ð", "zh": "母親"},
{"word": "month", "ipa": "/mʌnθ/", "wrong": ["/mɑnθ/", "/moʊnθ/", "/mʌnt/"], "focus": "o 唸 ʌ;結尾 nθ", "zh": "月"},
{"word": "country", "ipa": "/ˈkʌntri/", "wrong": ["/ˈkɑntri/", "/ˈkaʊntri/", "/ˈkɔntri/"], "focus": "ou 唸 ʌ", "zh": "國家"},
{"word": "young", "ipa": "/jʌŋ/", "wrong": ["/joʊŋ/", "/jɑŋ/", "/jaʊŋ/"], "focus": "ou 唸 ʌ", "zh": "年輕的"},
{"word": "couple", "ipa": "/ˈkʌpəl/", "wrong": ["/ˈkaʊpəl/", "/ˈkupəl/", "/ˈkoʊpəl/"], "focus": "ou 唸 ʌ", "zh": "一對"},
{"word": "blood", "ipa": "/blʌd/", "wrong": ["/blud/", "/blʊd/", "/bloʊd/"], "focus": "oo 唸 ʌ", "zh": "血"},
{"word": "bread", "ipa": "/brɛd/", "wrong": ["/brid/", "/breɪd/", "/brɪd/"], "focus": "ea 唸 ɛ", "zh": "麵包"},
{"word": "heart", "ipa": "/hɑrt/", "wrong": ["/hɝt/", "/hɛrt/", "/hirt/"], "focus": "ear 唸 ɑr", "zh": "心"},
{"word": "heavy", "ipa": "/ˈhɛvi/", "wrong": ["/ˈhivi/", "/ˈhɛfi/", "/ˈhævi/"], "focus": "ea 唸 ɛ", "zh": "重的"},
{"word": "learn", "ipa": "/lɝn/", "wrong": ["/lirn/", "/lɛrn/", "/lɔrn/"], "focus": "ear 唸 ɝ", "zh": "學習"},
{"word": "idea", "ipa": "/aɪˈdiə/", "wrong": ["/ˈaɪdiə/", "/ɪˈdiə/", "/aɪˈdeɪə/"], "focus": "重音在第二音節", "zh": "點子"},
{"word": "area", "ipa": "/ˈɛriə/", "wrong": ["/ˈɑriə/", "/əˈriə/", "/ˈeɪriə/"], "focus": "a 唸 ɛ;重音在第一音節", "zh": "地區"},
{"word": "serious", "ipa": "/ˈsɪriəs/", "wrong": ["/ˈsɛriəs/", "/ˈsaɪriəs/", "/səˈriəs/"], "focus": "重音在第一音節", "zh": "嚴肅的"},
{"word": "business", "ipa": "/ˈbɪznəs/", "wrong": ["/ˈbɪzinɪs/", "/ˈbjuznəs/", "/bɪzˈnɛs/"], "focus": "i 不發音;u 唸 ɪ", "zh": "生意"},
{"word": "quiet", "ipa": "/ˈkwaɪət/", "wrong": ["/ˈkwaɪt/", "/ˈkwiɪt/", "/kwaɪˈɛt/"], "focus": "兩個音節", "zh": "安靜的"},
{"word": "fruit", "ipa": "/frut/", "wrong": ["/frʊt/", "/frɔɪt/", "/fruɪt/"], "focus": "ui 唸 u", "zh": "水果"},
{"word": "juice", "ipa": "/dʒus/", "wrong": ["/dʒjus/", "/dʒɪs/", "/dʒuz/"], "focus": "ui 唸 u;c 唸 s", "zh": "果汁"},
{"word": "wear", "ipa": "/wɛr/", "wrong": ["/wir/", "/wɝ/", "/wɪr/"], "focus": "ear 唸 ɛr", "zh": "穿"},
{"word": "word", "ipa": "/wɝd/", "wrong": ["/wɔrd/", "/wɑrd/", "/wʊd/"], "focus": "or 在 w 後唸 ɝ", "zh": "單字"},
{"word": "ready", "ipa": "/ˈrɛdi/", "wrong": ["/ˈridi/", "/ˈreɪdi/", "/ˈrɪdi/"], "focus": "ea 唸 ɛ", "zh": "準備好的"}
],
// 重音位置 {word, syll[], answer, ipa, zh, note?}
"stress": [
{"word": "education", "syll": ["ed", "u", "ca", "tion"], "answer": 2, "ipa": "/ˌɛdʒəˈkeɪʃən/", "zh": "教育", "note": "-tion 前一個音節重音"},
{"word": "information", "syll": ["in", "for", "ma", "tion"], "answer": 2, "ipa": "/ˌɪnfɚˈmeɪʃən/", "zh": "資訊", "note": "-tion 前一個音節重音"},
{"word": "communication", "syll": ["com", "mu", "ni", "ca", "tion"], "answer": 3, "ipa": "/kəˌmjunəˈkeɪʃən/", "zh": "溝通", "note": "-tion 前一個音節重音"},
{"word": "condition", "syll": ["con", "di", "tion"], "answer": 1, "ipa": "/kənˈdɪʃən/", "zh": "狀況", "note": "-tion 前一個音節重音"},
{"word": "decision", "syll": ["de", "ci", "sion"], "answer": 1, "ipa": "/dɪˈsɪʒən/", "zh": "決定", "note": "-sion 前一個音節重音"},
{"word": "invitation", "syll": ["in", "vi", "ta", "tion"], "answer": 2, "ipa": "/ˌɪnvəˈteɪʃən/", "zh": "邀請", "note": "-tion 前一個音節重音"},
{"word": "question", "syll": ["ques", "tion"], "answer": 0, "ipa": "/ˈkwɛstʃən/", "zh": "問題", "note": "-tion 前一個音節重音"},
{"word": "vacation", "syll": ["va", "ca", "tion"], "answer": 1, "ipa": "/veɪˈkeɪʃən/", "zh": "假期", "note": "-tion 前一個音節重音"},
{"word": "reservation", "syll": ["res", "er", "va", "tion"], "answer": 2, "ipa": "/ˌrɛzɚˈveɪʃən/", "zh": "預約", "note": "-tion 前一個音節重音"},
{"word": "television", "syll": ["tel", "e", "vi", "sion"], "answer": 0, "ipa": "/ˈtɛləˌvɪʒən/", "zh": "電視", "note": "例外,重音在第一音節"},
{"word": "economic", "syll": ["ec", "o", "nom", "ic"], "answer": 2, "ipa": "/ˌɛkəˈnɑmɪk/", "zh": "經濟的", "note": "-ic 前一個音節重音"},
{"word": "photographic", "syll": ["pho", "to", "graph", "ic"], "answer": 2, "ipa": "/ˌfoʊtəˈgræfɪk/", "zh": "攝影的", "note": "-ic 前一個音節重音"},
{"word": "photography", "syll": ["pho", "tog", "ra", "phy"], "answer": 1, "ipa": "/fəˈtɑgrəfi/", "zh": "攝影", "note": "-graphy 前一個音節重音"},
{"word": "economy", "syll": ["e", "con", "o", "my"], "answer": 1, "ipa": "/ɪˈkɑnəmi/", "zh": "經濟", "note": "與 economic 重音位置不同"},
{"word": "athletic", "syll": ["ath", "let", "ic"], "answer": 1, "ipa": "/æθˈlɛtɪk/", "zh": "運動的", "note": "-ic 前一個音節重音"},
{"word": "electric", "syll": ["e", "lec", "tric"], "answer": 1, "ipa": "/ɪˈlɛktrɪk/", "zh": "電的", "note": "-ic 前一個音節重音"},
{"word": "domestic", "syll": ["do", "mes", "tic"], "answer": 1, "ipa": "/dəˈmɛstɪk/", "zh": "國內的", "note": "-ic 前一個音節重音"},
{"word": "specific", "syll": ["spe", "cif", "ic"], "answer": 1, "ipa": "/spəˈsɪfɪk/", "zh": "特定的", "note": "-ic 前一個音節重音"},
{"word": "scientific", "syll": ["sci", "en", "tif", "ic"], "answer": 2, "ipa": "/ˌsaɪənˈtɪfɪk/", "zh": "科學的", "note": "-ic 前一個音節重音"},
{"word": "fantastic", "syll": ["fan", "tas", "tic"], "answer": 1, "ipa": "/fænˈtæstɪk/", "zh": "很棒的", "note": "-ic 前一個音節重音"},
{"word": "energetic", "syll": ["en", "er", "get", "ic"], "answer": 2, "ipa": "/ˌɛnɚˈdʒɛtɪk/", "zh": "精力充沛的", "note": "-ic 前一個音節重音"},
{"word": "politics", "syll": ["pol", "i", "tics"], "answer": 0, "ipa": "/ˈpɑləˌtɪks/", "zh": "政治", "note": "politics 是 -ic(s) 規則的例外，重音在第一音節"},
{"word": "political", "syll": ["po", "lit", "i", "cal"], "answer": 1, "ipa": "/pəˈlɪtɪkəl/", "zh": "政治的", "note": "-ical 前一個音節重音"},
{"word": "historical", "syll": ["his", "tor", "i", "cal"], "answer": 1, "ipa": "/hɪˈstɔrɪkəl/", "zh": "歷史的", "note": "-ical 前一個音節重音"},
{"word": "history", "syll": ["his", "to", "ry"], "answer": 0, "ipa": "/ˈhɪstəri/", "zh": "歷史", "note": "三音節 -y 結尾常重音在第一音節"},
{"word": "electrical", "syll": ["e", "lec", "tri", "cal"], "answer": 1, "ipa": "/ɪˈlɛktrɪkəl/", "zh": "電的", "note": "-ical 前一個音節重音"},
{"word": "technology", "syll": ["tech", "nol", "o", "gy"], "answer": 1, "ipa": "/tɛkˈnɑlədʒi/", "zh": "科技", "note": "-ology 前一個音節重音"},
{"word": "biology", "syll": ["bi", "ol", "o", "gy"], "answer": 1, "ipa": "/baɪˈɑlədʒi/", "zh": "生物學", "note": "-ology 前一個音節重音"},
{"word": "psychology", "syll": ["psy", "chol", "o", "gy"], "answer": 1, "ipa": "/saɪˈkɑlədʒi/", "zh": "心理學", "note": "-ology 前一個音節重音"},
{"word": "geography", "syll": ["ge", "og", "ra", "phy"], "answer": 1, "ipa": "/dʒiˈɑgrəfi/", "zh": "地理", "note": "-graphy 前一個音節重音"},
{"word": "possibility", "syll": ["pos", "si", "bil", "i", "ty"], "answer": 2, "ipa": "/ˌpɑsəˈbɪləti/", "zh": "可能性", "note": "-ity 前一個音節重音"},
{"word": "ability", "syll": ["a", "bil", "i", "ty"], "answer": 1, "ipa": "/əˈbɪləti/", "zh": "能力", "note": "-ity 前一個音節重音"},
{"word": "popularity", "syll": ["pop", "u", "lar", "i", "ty"], "answer": 2, "ipa": "/ˌpɑpjəˈlɛrəti/", "zh": "受歡迎", "note": "-ity 前一個音節重音"},
{"word": "personality", "syll": ["per", "son", "al", "i", "ty"], "answer": 2, "ipa": "/ˌpɝsəˈnæləti/", "zh": "個性", "note": "-ity 前一個音節重音"},
{"word": "university", "syll": ["u", "ni", "ver", "si", "ty"], "answer": 2, "ipa": "/ˌjunəˈvɝsəti/", "zh": "大學", "note": "-ity 前一個音節重音"},
{"word": "activity", "syll": ["ac", "tiv", "i", "ty"], "answer": 1, "ipa": "/ækˈtɪvəti/", "zh": "活動", "note": "-ity 前一個音節重音"},
{"word": "security", "syll": ["se", "cu", "ri", "ty"], "answer": 1, "ipa": "/sɪˈkjʊrəti/", "zh": "安全", "note": "-ity 前一個音節重音"},
{"word": "musician", "syll": ["mu", "si", "cian"], "answer": 1, "ipa": "/mjuˈzɪʃən/", "zh": "音樂家", "note": "-ian 前一個音節重音"},
{"word": "physician", "syll": ["phy", "si", "cian"], "answer": 1, "ipa": "/fəˈzɪʃən/", "zh": "內科醫師", "note": "-ian 前一個音節重音"},
{"word": "politician", "syll": ["pol", "i", "ti", "cian"], "answer": 2, "ipa": "/ˌpɑləˈtɪʃən/", "zh": "政治人物", "note": "-ian 前一個音節重音"},
{"word": "electrician", "syll": ["e", "lec", "tri", "cian"], "answer": 2, "ipa": "/ɪˌlɛkˈtrɪʃən/", "zh": "電工", "note": "-ian 前一個音節重音"},
{"word": "Italian", "syll": ["I", "tal", "ian"], "answer": 1, "ipa": "/ɪˈtæljən/", "zh": "義大利的", "note": "-ian 前一個音節重音"},
{"word": "librarian", "syll": ["li", "brar", "i", "an"], "answer": 1, "ipa": "/laɪˈbrɛriən/", "zh": "圖書館員", "note": "-ian 前一個音節重音"},
{"word": "delicious", "syll": ["de", "li", "cious"], "answer": 1, "ipa": "/dɪˈlɪʃəs/", "zh": "美味的", "note": "-ious 前一個音節重音"},
{"word": "serious", "syll": ["se", "ri", "ous"], "answer": 0, "ipa": "/ˈsɪriəs/", "zh": "嚴肅的", "note": "-ious 前一個音節重音(此字在第一音節)"},
{"word": "curious", "syll": ["cu", "ri", "ous"], "answer": 0, "ipa": "/ˈkjʊriəs/", "zh": "好奇的", "note": "-ious 前一個音節重音(此字在第一音節)"},
{"word": "ambitious", "syll": ["am", "bi", "tious"], "answer": 1, "ipa": "/æmˈbɪʃəs/", "zh": "有野心的", "note": "-ious 前一個音節重音"},
{"word": "mysterious", "syll": ["mys", "te", "ri", "ous"], "answer": 1, "ipa": "/mɪˈstɪriəs/", "zh": "神秘的", "note": "-ious 前一個音節重音"},
{"word": "previous", "syll": ["pre", "vi", "ous"], "answer": 0, "ipa": "/ˈpriviəs/", "zh": "先前的", "note": "-ious 前一個音節重音(此字在第一音節)"},
{"word": "obvious", "syll": ["ob", "vi", "ous"], "answer": 0, "ipa": "/ˈɑbviəs/", "zh": "明顯的", "note": "-ious 前一個音節重音(此字在第一音節)"},
{"word": "refugee", "syll": ["ref", "u", "gee"], "answer": 2, "ipa": "/ˌrɛfjuˈdʒi/", "zh": "難民", "note": "-ee 本身帶重音"},
{"word": "engineer", "syll": ["en", "gi", "neer"], "answer": 2, "ipa": "/ˌɛndʒəˈnɪr/", "zh": "工程師", "note": "-eer 本身帶重音"},
{"word": "volunteer", "syll": ["vol", "un", "teer"], "answer": 2, "ipa": "/ˌvɑlənˈtɪr/", "zh": "志工", "note": "-eer 本身帶重音"},
{"word": "Japanese", "syll": ["Jap", "a", "nese"], "answer": 2, "ipa": "/ˌdʒæpəˈniz/", "zh": "日本的", "note": "-ese 本身帶重音"},
{"word": "Taiwanese", "syll": ["Tai", "wa", "nese"], "answer": 2, "ipa": "/ˌtaɪwəˈniz/", "zh": "台灣的", "note": "-ese 本身帶重音"},
{"word": "referee", "syll": ["ref", "er", "ee"], "answer": 2, "ipa": "/ˌrɛfəˈri/", "zh": "裁判", "note": "-ee 本身帶重音"},
{"word": "guarantee", "syll": ["guar", "an", "tee"], "answer": 2, "ipa": "/ˌgɛrənˈti/", "zh": "保證", "note": "-ee 本身帶重音"},
{"word": "educate", "syll": ["ed", "u", "cate"], "answer": 0, "ipa": "/ˈɛdʒəˌkeɪt/", "zh": "教育", "note": "-ate 動詞重音往前兩個音節"},
{"word": "communicate", "syll": ["com", "mu", "ni", "cate"], "answer": 1, "ipa": "/kəˈmjunəˌkeɪt/", "zh": "溝通", "note": "-ate 動詞重音往前兩個音節"},
{"word": "appreciate", "syll": ["ap", "pre", "ci", "ate"], "answer": 1, "ipa": "/əˈpriʃiˌeɪt/", "zh": "欣賞;感激", "note": "-ate 動詞重音往前兩個音節"},
{"word": "celebrate", "syll": ["cel", "e", "brate"], "answer": 0, "ipa": "/ˈsɛləˌbreɪt/", "zh": "慶祝", "note": "-ate 動詞重音往前兩個音節"},
{"word": "create", "syll": ["cre", "ate"], "answer": 1, "ipa": "/kriˈeɪt/", "zh": "創造", "note": "這個字重音在 -ate（但美式 locate、donate、rotate 重音在第一音節）"},
{"word": "operate", "syll": ["op", "er", "ate"], "answer": 0, "ipa": "/ˈɑpəˌreɪt/", "zh": "操作", "note": "-ate 動詞重音往前兩個音節"},
{"word": "decorate", "syll": ["dec", "o", "rate"], "answer": 0, "ipa": "/ˈdɛkəˌreɪt/", "zh": "裝飾", "note": "-ate 動詞重音往前兩個音節"},
{"word": "evaluate", "syll": ["e", "val", "u", "ate"], "answer": 1, "ipa": "/ɪˈvæljuˌeɪt/", "zh": "評估", "note": "-ate 動詞重音往前兩個音節"},
{"word": "arrive", "syll": ["ar", "rive"], "answer": 1, "ipa": "/əˈraɪv/", "zh": "抵達", "note": "雙音節動詞重音多在第二音節"},
{"word": "believe", "syll": ["be", "lieve"], "answer": 1, "ipa": "/bɪˈliv/", "zh": "相信", "note": "前綴 be- 不重讀"},
{"word": "decide", "syll": ["de", "cide"], "answer": 1, "ipa": "/dɪˈsaɪd/", "zh": "決定", "note": "前綴 de- 不重讀"},
{"word": "explain", "syll": ["ex", "plain"], "answer": 1, "ipa": "/ɪkˈspleɪn/", "zh": "解釋", "note": "前綴 ex- 不重讀"},
{"word": "prepare", "syll": ["pre", "pare"], "answer": 1, "ipa": "/prɪˈpɛr/", "zh": "準備", "note": "前綴 pre- 不重讀"},
{"word": "remember", "syll": ["re", "mem", "ber"], "answer": 1, "ipa": "/rɪˈmɛmbɚ/", "zh": "記得", "note": "前綴 re- 不重讀"},
{"word": "understand", "syll": ["un", "der", "stand"], "answer": 2, "ipa": "/ˌʌndɚˈstænd/", "zh": "了解", "note": "重音在最後一個音節"},
{"word": "introduce", "syll": ["in", "tro", "duce"], "answer": 2, "ipa": "/ˌɪntrəˈdus/", "zh": "介紹", "note": "-duce 帶重音"},
{"word": "recommend", "syll": ["rec", "om", "mend"], "answer": 2, "ipa": "/ˌrɛkəˈmɛnd/", "zh": "推薦", "note": "-mend 帶重音"},
{"word": "disappear", "syll": ["dis", "ap", "pear"], "answer": 2, "ipa": "/ˌdɪsəˈpɪr/", "zh": "消失", "note": "-pear 帶重音"},
{"word": "teacher", "syll": ["teach", "er"], "answer": 0, "ipa": "/ˈtitʃɚ/", "zh": "老師", "note": "雙音節名詞多在第一音節"},
{"word": "table", "syll": ["ta", "ble"], "answer": 0, "ipa": "/ˈteɪbəl/", "zh": "桌子", "note": "雙音節名詞多在第一音節"},
{"word": "doctor", "syll": ["doc", "tor"], "answer": 0, "ipa": "/ˈdɑktɚ/", "zh": "醫生", "note": "雙音節名詞多在第一音節"},
{"word": "city", "syll": ["ci", "ty"], "answer": 0, "ipa": "/ˈsɪti/", "zh": "城市", "note": "雙音節名詞多在第一音節"},
{"word": "money", "syll": ["mon", "ey"], "answer": 0, "ipa": "/ˈmʌni/", "zh": "錢", "note": "雙音節名詞多在第一音節"},
{"word": "begin", "syll": ["be", "gin"], "answer": 1, "ipa": "/bɪˈgɪn/", "zh": "開始", "note": "雙音節動詞多在第二音節"},
{"word": "forget", "syll": ["for", "get"], "answer": 1, "ipa": "/fɚˈgɛt/", "zh": "忘記", "note": "雙音節動詞多在第二音節"},
{"word": "enjoy", "syll": ["en", "joy"], "answer": 1, "ipa": "/ɪnˈdʒɔɪ/", "zh": "享受", "note": "雙音節動詞多在第二音節"},
{"word": "agree", "syll": ["a", "gree"], "answer": 1, "ipa": "/əˈgri/", "zh": "同意", "note": "雙音節動詞多在第二音節"},
{"word": "allow", "syll": ["al", "low"], "answer": 1, "ipa": "/əˈlaʊ/", "zh": "允許", "note": "雙音節動詞多在第二音節"},
{"word": "destroy", "syll": ["de", "stroy"], "answer": 1, "ipa": "/dɪˈstrɔɪ/", "zh": "破壞", "note": "雙音節動詞多在第二音節"},
{"word": "compare", "syll": ["com", "pare"], "answer": 1, "ipa": "/kəmˈpɛr/", "zh": "比較", "note": "雙音節動詞多在第二音節"},
{"word": "suggest", "syll": ["sug", "gest"], "answer": 1, "ipa": "/səgˈdʒɛst/", "zh": "建議", "note": "雙音節動詞多在第二音節"},
{"word": "offer", "syll": ["of", "fer"], "answer": 0, "ipa": "/ˈɔfɚ/", "zh": "提供", "note": "雙音節動詞，但重音在第一音節（prefer、refer 則在第二音節）"},
{"word": "visit", "syll": ["vis", "it"], "answer": 0, "ipa": "/ˈvɪzɪt/", "zh": "拜訪", "note": "雙音節動詞，但重音在第一音節（admit、permit 則在第二音節）"},
{"word": "happen", "syll": ["hap", "pen"], "answer": 0, "ipa": "/ˈhæpən/", "zh": "發生", "note": "-en 結尾重音在第一音節"},
{"word": "finish", "syll": ["fin", "ish"], "answer": 0, "ipa": "/ˈfɪnɪʃ/", "zh": "完成", "note": "-ish 結尾重音在第一音節"},
{"word": "blackboard", "syll": ["black", "board"], "answer": 0, "ipa": "/ˈblækˌbɔrd/", "zh": "黑板", "note": "複合名詞重音在前"},
{"word": "toothbrush", "syll": ["tooth", "brush"], "answer": 0, "ipa": "/ˈtuθˌbrʌʃ/", "zh": "牙刷", "note": "複合名詞重音在前"},
{"word": "airport", "syll": ["air", "port"], "answer": 0, "ipa": "/ˈɛrˌpɔrt/", "zh": "機場", "note": "複合名詞重音在前"},
{"word": "bookstore", "syll": ["book", "store"], "answer": 0, "ipa": "/ˈbʊkˌstɔr/", "zh": "書店", "note": "複合名詞重音在前"},
{"word": "birthday", "syll": ["birth", "day"], "answer": 0, "ipa": "/ˈbɝθˌdeɪ/", "zh": "生日", "note": "複合名詞重音在前"},
{"word": "notebook", "syll": ["note", "book"], "answer": 0, "ipa": "/ˈnoʊtˌbʊk/", "zh": "筆記本", "note": "複合名詞重音在前"},
{"word": "weekend", "syll": ["week", "end"], "answer": 0, "ipa": "/ˈwikˌɛnd/", "zh": "週末", "note": "複合名詞重音在前"},
{"word": "website", "syll": ["web", "site"], "answer": 0, "ipa": "/ˈwɛbˌsaɪt/", "zh": "網站", "note": "複合名詞重音在前"},
{"word": "hotel", "syll": ["ho", "tel"], "answer": 1, "ipa": "/hoʊˈtɛl/", "zh": "旅館", "note": "常見陷阱:不是第一音節"},
{"word": "event", "syll": ["e", "vent"], "answer": 1, "ipa": "/ɪˈvɛnt/", "zh": "事件", "note": "常見陷阱:不是第一音節"},
{"word": "career", "syll": ["ca", "reer"], "answer": 1, "ipa": "/kəˈrɪr/", "zh": "職涯", "note": "常見陷阱:不是第一音節"},
{"word": "police", "syll": ["po", "lice"], "answer": 1, "ipa": "/pəˈlis/", "zh": "警察", "note": "常見陷阱:不是第一音節"},
{"word": "guitar", "syll": ["gui", "tar"], "answer": 1, "ipa": "/gɪˈtɑr/", "zh": "吉他", "note": "常見陷阱:不是第一音節"},
{"word": "canal", "syll": ["ca", "nal"], "answer": 1, "ipa": "/kəˈnæl/", "zh": "運河", "note": "常見陷阱:不是第一音節"},
{"word": "mature", "syll": ["ma", "ture"], "answer": 1, "ipa": "/məˈtʃʊr/", "zh": "成熟的", "note": "常見陷阱:不是第一音節"},
{"word": "effort", "syll": ["ef", "fort"], "answer": 0, "ipa": "/ˈɛfɚt/", "zh": "努力", "note": "常見陷阱:不是第二音節"},
{"word": "comfortable", "syll": ["com", "fort", "a", "ble"], "answer": 0, "ipa": "/ˈkʌmfɚtəbəl/", "zh": "舒適的", "note": "重音在第一音節,中間音節弱化"},
{"word": "interesting", "syll": ["in", "ter", "est", "ing"], "answer": 0, "ipa": "/ˈɪntɚɛstɪŋ/", "zh": "有趣的", "note": "重音在第一音節"},
{"word": "necessary", "syll": ["nec", "es", "sar", "y"], "answer": 0, "ipa": "/ˈnɛsəˌsɛri/", "zh": "必要的", "note": "重音在第一音節"},
{"word": "vegetable", "syll": ["veg", "e", "ta", "ble"], "answer": 0, "ipa": "/ˈvɛdʒətəbəl/", "zh": "蔬菜", "note": "重音在第一音節"},
{"word": "different", "syll": ["dif", "fer", "ent"], "answer": 0, "ipa": "/ˈdɪfɚənt/", "zh": "不同的", "note": "重音在第一音節"},
{"word": "beautiful", "syll": ["beau", "ti", "ful"], "answer": 0, "ipa": "/ˈbjutəfəl/", "zh": "美麗的", "note": "重音在第一音節"},
{"word": "family", "syll": ["fam", "i", "ly"], "answer": 0, "ipa": "/ˈfæməli/", "zh": "家庭", "note": "重音在第一音節"},
{"word": "important", "syll": ["im", "por", "tant"], "answer": 1, "ipa": "/ɪmˈpɔrtənt/", "zh": "重要的", "note": "重音在第二音節"},
{"word": "difficult", "syll": ["dif", "fi", "cult"], "answer": 0, "ipa": "/ˈdɪfɪˌkʌlt/", "zh": "困難的", "note": "重音在第一音節"},
{"word": "banana", "syll": ["ba", "na", "na"], "answer": 1, "ipa": "/bəˈnænə/", "zh": "香蕉", "note": "重音在第二音節"},
{"word": "tomorrow", "syll": ["to", "mor", "row"], "answer": 1, "ipa": "/təˈmɔroʊ/", "zh": "明天", "note": "重音在第二音節"},
{"word": "potato", "syll": ["po", "ta", "to"], "answer": 1, "ipa": "/pəˈteɪtoʊ/", "zh": "馬鈴薯", "note": "重音在第二音節"},
{"word": "computer", "syll": ["com", "put", "er"], "answer": 1, "ipa": "/kəmˈpjutɚ/", "zh": "電腦", "note": "重音在第二音節"},
{"word": "umbrella", "syll": ["um", "brel", "la"], "answer": 1, "ipa": "/ʌmˈbrɛlə/", "zh": "雨傘", "note": "重音在第二音節"},
{"word": "museum", "syll": ["mu", "se", "um"], "answer": 1, "ipa": "/mjuˈziəm/", "zh": "博物館", "note": "重音在第二音節"},
{"word": "machine", "syll": ["ma", "chine"], "answer": 1, "ipa": "/məˈʃin/", "zh": "機器", "note": "重音在第二音節"},
{"word": "exercise", "syll": ["ex", "er", "cise"], "answer": 0, "ipa": "/ˈɛksɚˌsaɪz/", "zh": "運動", "note": "重音在第一音節"},
{"word": "attention", "syll": ["at", "ten", "tion"], "answer": 1, "ipa": "/əˈtɛnʃən/", "zh": "注意", "note": "-tion 前一個音節重音"}
],
// 字尾 -s／-ed {word, base, kind, answer, ipa, zh}
"endings": [
{"word": "watched", "base": "watch", "kind": "ed", "answer": "t", "ipa": "/wɑtʃt/", "zh": "看了"},
{"word": "laughed", "base": "laugh", "kind": "ed", "answer": "t", "ipa": "/læft/", "zh": "笑了"},
{"word": "washed", "base": "wash", "kind": "ed", "answer": "t", "ipa": "/wɑʃt/", "zh": "洗了"},
{"word": "fixed", "base": "fix", "kind": "ed", "answer": "t", "ipa": "/fɪkst/", "zh": "修好了"},
{"word": "asked", "base": "ask", "kind": "ed", "answer": "t", "ipa": "/æskt/", "zh": "問了"},
{"word": "helped", "base": "help", "kind": "ed", "answer": "t", "ipa": "/hɛlpt/", "zh": "幫忙了"},
{"word": "jumped", "base": "jump", "kind": "ed", "answer": "t", "ipa": "/dʒʌmpt/", "zh": "跳了"},
{"word": "kicked", "base": "kick", "kind": "ed", "answer": "t", "ipa": "/kɪkt/", "zh": "踢了"},
{"word": "stopped", "base": "stop", "kind": "ed", "answer": "t", "ipa": "/stɑpt/", "zh": "停了"},
{"word": "walked", "base": "walk", "kind": "ed", "answer": "t", "ipa": "/wɔkt/", "zh": "走了"},
{"word": "passed", "base": "pass", "kind": "ed", "answer": "t", "ipa": "/pæst/", "zh": "通過了"},
{"word": "hoped", "base": "hope", "kind": "ed", "answer": "t", "ipa": "/hoʊpt/", "zh": "希望了"},
{"word": "liked", "base": "like", "kind": "ed", "answer": "t", "ipa": "/laɪkt/", "zh": "喜歡過"},
{"word": "worked", "base": "work", "kind": "ed", "answer": "t", "ipa": "/wɝkt/", "zh": "工作了"},
{"word": "coughed", "base": "cough", "kind": "ed", "answer": "t", "ipa": "/kɔft/", "zh": "咳嗽了"},
{"word": "played", "base": "play", "kind": "ed", "answer": "d", "ipa": "/pleɪd/", "zh": "玩了"},
{"word": "opened", "base": "open", "kind": "ed", "answer": "d", "ipa": "/ˈoʊpənd/", "zh": "打開了"},
{"word": "cleaned", "base": "clean", "kind": "ed", "answer": "d", "ipa": "/klind/", "zh": "打掃了"},
{"word": "called", "base": "call", "kind": "ed", "answer": "d", "ipa": "/kɔld/", "zh": "打電話了"},
{"word": "moved", "base": "move", "kind": "ed", "answer": "d", "ipa": "/muvd/", "zh": "搬動了"},
{"word": "lived", "base": "live", "kind": "ed", "answer": "d", "ipa": "/lɪvd/", "zh": "住過"},
{"word": "loved", "base": "love", "kind": "ed", "answer": "d", "ipa": "/lʌvd/", "zh": "愛過"},
{"word": "closed", "base": "close", "kind": "ed", "answer": "d", "ipa": "/kloʊzd/", "zh": "關上了"},
{"word": "turned", "base": "turn", "kind": "ed", "answer": "d", "ipa": "/tɝnd/", "zh": "轉了"},
{"word": "enjoyed", "base": "enjoy", "kind": "ed", "answer": "d", "ipa": "/ɪnˈdʒɔɪd/", "zh": "享受了"},
{"word": "arrived", "base": "arrive", "kind": "ed", "answer": "d", "ipa": "/əˈraɪvd/", "zh": "抵達了"},
{"word": "pulled", "base": "pull", "kind": "ed", "answer": "d", "ipa": "/pʊld/", "zh": "拉了"},
{"word": "changed", "base": "change", "kind": "ed", "answer": "d", "ipa": "/tʃeɪndʒd/", "zh": "改變了"},
{"word": "stayed", "base": "stay", "kind": "ed", "answer": "d", "ipa": "/steɪd/", "zh": "停留了"},
{"word": "planned", "base": "plan", "kind": "ed", "answer": "d", "ipa": "/plænd/", "zh": "計畫了"},
{"word": "needed", "base": "need", "kind": "ed", "answer": "ɪd", "ipa": "/ˈnidɪd/", "zh": "需要了"},
{"word": "wanted", "base": "want", "kind": "ed", "answer": "ɪd", "ipa": "/ˈwɑntɪd/", "zh": "想要了"},
{"word": "ended", "base": "end", "kind": "ed", "answer": "ɪd", "ipa": "/ˈɛndɪd/", "zh": "結束了"},
{"word": "started", "base": "start", "kind": "ed", "answer": "ɪd", "ipa": "/ˈstɑrtɪd/", "zh": "開始了"},
{"word": "waited", "base": "wait", "kind": "ed", "answer": "ɪd", "ipa": "/ˈweɪtɪd/", "zh": "等了"},
{"word": "decided", "base": "decide", "kind": "ed", "answer": "ɪd", "ipa": "/dɪˈsaɪdɪd/", "zh": "決定了"},
{"word": "visited", "base": "visit", "kind": "ed", "answer": "ɪd", "ipa": "/ˈvɪzɪtɪd/", "zh": "拜訪了"},
{"word": "painted", "base": "paint", "kind": "ed", "answer": "ɪd", "ipa": "/ˈpeɪntɪd/", "zh": "油漆了"},
{"word": "added", "base": "add", "kind": "ed", "answer": "ɪd", "ipa": "/ˈædɪd/", "zh": "加了"},
{"word": "hated", "base": "hate", "kind": "ed", "answer": "ɪd", "ipa": "/ˈheɪtɪd/", "zh": "討厭過"},
{"word": "invited", "base": "invite", "kind": "ed", "answer": "ɪd", "ipa": "/ɪnˈvaɪtɪd/", "zh": "邀請了"},
{"word": "collected", "base": "collect", "kind": "ed", "answer": "ɪd", "ipa": "/kəˈlɛktɪd/", "zh": "收集了"},
{"word": "counted", "base": "count", "kind": "ed", "answer": "ɪd", "ipa": "/ˈkaʊntɪd/", "zh": "數了"},
{"word": "handed", "base": "hand", "kind": "ed", "answer": "ɪd", "ipa": "/ˈhændɪd/", "zh": "遞了"},
{"word": "planted", "base": "plant", "kind": "ed", "answer": "ɪd", "ipa": "/ˈplæntɪd/", "zh": "種了"},
{"word": "cooks", "base": "cook", "kind": "s", "answer": "s", "ipa": "/kʊks/", "zh": "廚師們／煮"},
{"word": "cats", "base": "cat", "kind": "s", "answer": "s", "ipa": "/kæts/", "zh": "貓（複數）"},
{"word": "books", "base": "book", "kind": "s", "answer": "s", "ipa": "/bʊks/", "zh": "書（複數）"},
{"word": "maps", "base": "map", "kind": "s", "answer": "s", "ipa": "/mæps/", "zh": "地圖（複數）"},
{"word": "months", "base": "month", "kind": "s", "answer": "s", "ipa": "/mʌnθs/", "zh": "月份（複數）"},
{"word": "hopes", "base": "hope", "kind": "s", "answer": "s", "ipa": "/hoʊps/", "zh": "希望"},
{"word": "laughs", "base": "laugh", "kind": "s", "answer": "s", "ipa": "/læfs/", "zh": "笑"},
{"word": "stops", "base": "stop", "kind": "s", "answer": "s", "ipa": "/stɑps/", "zh": "停下"},
{"word": "walks", "base": "walk", "kind": "s", "answer": "s", "ipa": "/wɔks/", "zh": "走路"},
{"word": "helps", "base": "help", "kind": "s", "answer": "s", "ipa": "/hɛlps/", "zh": "幫忙"},
{"word": "looks", "base": "look", "kind": "s", "answer": "s", "ipa": "/lʊks/", "zh": "看起來"},
{"word": "works", "base": "work", "kind": "s", "answer": "s", "ipa": "/wɝks/", "zh": "工作"},
{"word": "sits", "base": "sit", "kind": "s", "answer": "s", "ipa": "/sɪts/", "zh": "坐"},
{"word": "asks", "base": "ask", "kind": "s", "answer": "s", "ipa": "/æsks/", "zh": "問"},
{"word": "cups", "base": "cup", "kind": "s", "answer": "s", "ipa": "/kʌps/", "zh": "杯子（複數）"},
{"word": "bags", "base": "bag", "kind": "s", "answer": "z", "ipa": "/bægz/", "zh": "袋子（複數）"},
{"word": "dogs", "base": "dog", "kind": "s", "answer": "z", "ipa": "/dɔgz/", "zh": "狗（複數）"},
{"word": "plays", "base": "play", "kind": "s", "answer": "z", "ipa": "/pleɪz/", "zh": "玩"},
{"word": "days", "base": "day", "kind": "s", "answer": "z", "ipa": "/deɪz/", "zh": "天（複數）"},
{"word": "friends", "base": "friend", "kind": "s", "answer": "z", "ipa": "/frɛndz/", "zh": "朋友（複數）"},
{"word": "runs", "base": "run", "kind": "s", "answer": "z", "ipa": "/rʌnz/", "zh": "跑"},
{"word": "opens", "base": "open", "kind": "s", "answer": "z", "ipa": "/ˈoʊpənz/", "zh": "打開"},
{"word": "brothers", "base": "brother", "kind": "s", "answer": "z", "ipa": "/ˈbrʌðɚz/", "zh": "兄弟（複數）"},
{"word": "teachers", "base": "teacher", "kind": "s", "answer": "z", "ipa": "/ˈtitʃɚz/", "zh": "老師（複數）"},
{"word": "eyes", "base": "eye", "kind": "s", "answer": "z", "ipa": "/aɪz/", "zh": "眼睛（複數）"},
{"word": "tables", "base": "table", "kind": "s", "answer": "z", "ipa": "/ˈteɪbəlz/", "zh": "桌子（複數）"},
{"word": "boys", "base": "boy", "kind": "s", "answer": "z", "ipa": "/bɔɪz/", "zh": "男孩（複數）"},
{"word": "gives", "base": "give", "kind": "s", "answer": "z", "ipa": "/gɪvz/", "zh": "給"},
{"word": "cars", "base": "car", "kind": "s", "answer": "z", "ipa": "/kɑrz/", "zh": "汽車（複數）"},
{"word": "comes", "base": "come", "kind": "s", "answer": "z", "ipa": "/kʌmz/", "zh": "來"},
{"word": "roses", "base": "rose", "kind": "s", "answer": "ɪz", "ipa": "/ˈroʊzɪz/", "zh": "玫瑰（複數）"},
{"word": "boxes", "base": "box", "kind": "s", "answer": "ɪz", "ipa": "/ˈbɑksɪz/", "zh": "箱子（複數）"},
{"word": "judges", "base": "judge", "kind": "s", "answer": "ɪz", "ipa": "/ˈdʒʌdʒɪz/", "zh": "法官（複數）"},
{"word": "watches", "base": "watch", "kind": "s", "answer": "ɪz", "ipa": "/ˈwɑtʃɪz/", "zh": "手錶（複數）"},
{"word": "washes", "base": "wash", "kind": "s", "answer": "ɪz", "ipa": "/ˈwɑʃɪz/", "zh": "洗"},
{"word": "buses", "base": "bus", "kind": "s", "answer": "ɪz", "ipa": "/ˈbʌsɪz/", "zh": "公車（複數）"},
{"word": "classes", "base": "class", "kind": "s", "answer": "ɪz", "ipa": "/ˈklæsɪz/", "zh": "班級（複數）"},
{"word": "places", "base": "place", "kind": "s", "answer": "ɪz", "ipa": "/ˈpleɪsɪz/", "zh": "地方（複數）"},
{"word": "changes", "base": "change", "kind": "s", "answer": "ɪz", "ipa": "/ˈtʃeɪndʒɪz/", "zh": "改變"},
{"word": "houses", "base": "house", "kind": "s", "answer": "ɪz", "ipa": "/ˈhaʊzɪz/", "zh": "房子（複數）"},
{"word": "dishes", "base": "dish", "kind": "s", "answer": "ɪz", "ipa": "/ˈdɪʃɪz/", "zh": "盤子（複數）"},
{"word": "pages", "base": "page", "kind": "s", "answer": "ɪz", "ipa": "/ˈpeɪdʒɪz/", "zh": "頁（複數）"},
{"word": "faces", "base": "face", "kind": "s", "answer": "ɪz", "ipa": "/ˈfeɪsɪz/", "zh": "臉（複數）"},
{"word": "wishes", "base": "wish", "kind": "s", "answer": "ɪz", "ipa": "/ˈwɪʃɪz/", "zh": "願望（複數）"},
{"word": "fixes", "base": "fix", "kind": "s", "answer": "ɪz", "ipa": "/ˈfɪksɪz/", "zh": "修理"}
]
};
