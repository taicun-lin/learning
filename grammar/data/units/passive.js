// 被動語態
(window.GRAMMAR_UNITS = window.GRAMMAR_UNITS || {})["passive"] = {
  "id": "passive",
  "title": "被動語態",
  "summary": "被動語態用 be + 過去分詞，把「承受動作的對象」放到主詞位置；學會各時態的被動形式，以及哪些動詞不能用被動，是學測與多益的穩定考點。",
  "sections": [
    {
      "type": "text",
      "title": "什麼時候用被動？",
      "body": "主動語態強調「誰做了什麼」，被動語態強調「什麼事被怎麼了」。常用於：\n- **不知道、不必說或不重要的施動者**：My bike was stolen.\n- **強調動作的承受者**：The bridge was built in 1998.\n- **正式、客觀的文體**（公告、新聞、科學報告）：Passengers are requested to remain seated.\n被動句的基本轉換：主動句的**受詞**變成被動句的**主詞**，動詞改成 **be + p.p.**，原本的主詞放在 **by** 後面（常省略）。\n只有**及物動詞**（後面可接受詞）才能變成被動；happen, occur, arrive, appear, die, seem, belong 這類**不及物動詞**沒有被動。"
    },
    {
      "type": "table",
      "title": "各時態的被動形式（以 make 為例）",
      "columns": ["時態", "被動形式", "例"],
      "rows": [
        ["現在簡單式", "am/is/are + p.p.", "The cars are made in Taiwan."],
        ["過去簡單式", "was/were + p.p.", "The cars were made in 2020."],
        ["現在進行式", "am/is/are + being + p.p.", "The road is being repaired."],
        ["過去進行式", "was/were + being + p.p.", "The room was being cleaned."],
        ["現在完成式", "has/have + been + p.p.", "The report has been finished."],
        ["過去完成式", "had + been + p.p.", "The tickets had been sold out."],
        ["未來式", "will + be + p.p.", "The results will be announced soon."],
        ["未來完成式", "will have + been + p.p.", "It will have been delivered by noon."],
        ["情態助動詞", "modal + be + p.p.", "This form must be signed."]
      ]
    },
    {
      "type": "pattern",
      "title": "重要句型",
      "items": [
        {"form": "S + V + O1 + O2 → O1 + be + p.p. + O2", "note": "雙受詞動詞（give, send, show, offer, tell…）通常把「人」當主詞：She was given a scholarship."},
        {"form": "to be + p.p. / being + p.p.", "note": "不定詞與動名詞的被動：I want to be invited. / He hates being laughed at."},
        {"form": "get + p.p.", "note": "口語中強調「發生的變化／意外」：He got injured. / We got stuck in traffic."},
        {"form": "It is said that S + V / S + is said to V", "note": "報導句型：He is said to be rich.（與現在同時）；He is said to have left.（較早發生）"},
        {"form": "動詞片語被動：be + p.p. + 介系詞/副詞", "note": "片語動詞不可拆開：The plan was put off. / The baby was looked after by her aunt."}
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "English **is spoken** in many countries around the world.", "zh": "世界上許多國家都說英語。"},
        {"en": "This bridge **was built** in 1998.", "zh": "這座橋建於 1998 年。"},
        {"en": "My laptop **was stolen** while I was on the train.", "zh": "我在火車上時筆電被偷了。", "note": "不知道誰偷的，所以不用 by。"},
        {"en": "The road **is being repaired** now, so we have to take another route.", "zh": "這條路正在修，所以我們得走另一條路。", "note": "現在進行式被動。"},
        {"en": "The report **has not been finished** yet.", "zh": "報告還沒完成。"},
        {"en": "Tickets **can be bought** at any convenience store.", "zh": "票可以在任何一家便利商店購買。", "note": "modal + be + p.p."},
        {"en": "She **was given** a scholarship last year.", "zh": "她去年獲得了一筆獎學金。"},
        {"en": "The meeting **was called off** because of the typhoon.", "zh": "會議因為颱風而取消。", "note": "片語動詞 call off 的被動。"},
        {"en": "He doesn't like **being laughed at** in public.", "zh": "他不喜歡在公開場合被取笑。", "note": "動名詞被動。"},
        {"en": "He **got injured** during the basketball game.", "zh": "他在籃球賽中受傷了。"},
        {"en": "The suspect **is said to have left** the country last week.", "zh": "據說這名嫌犯上週已離開該國。"},
        {"en": "The package **will have been delivered** to your office by the time you get back.", "zh": "等你回到辦公室時，包裹就已經送達了。"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆的對比",
      "body": "**被動 vs. 形容詞**：The door **is closed**（狀態，已經關著）vs. The door **is being closed**（動作進行中）。\n**by 與 with**：by + 施動者（人）；with + 工具：The window was broken **by** the boy **with** a stone.\n**不能用被動的情況**：不及物動詞（happen, take place, occur, arrive, rise, die, appear）；表狀態的及物動詞（have 表擁有、resemble、fit、lack 等）一般不用被動：He has a car（不能說 A car is had by him）。\n**感情動詞的分詞**：be interested in, be surprised at/by, be satisfied with, be known as/for/to——其實是被動形式，介系詞要背：be known **for**（因…出名）、**as**（以…身分）、**to**（為…所知）。\n**過去分詞作形容詞**：The man **injured** in the accident is my uncle.（= who was injured）"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "The accident was happened at 8 a.m.", "right": "The accident happened at 8 a.m.", "why": "happen 是不及物動詞，沒有被動語態。"},
        {"wrong": "English speaks in many countries.", "right": "English is spoken in many countries.", "why": "English 是被說的對象，要用被動語態。"},
        {"wrong": "The road is repairing now.", "right": "The road is being repaired now.", "why": "道路是被修理的對象，現在進行式被動為 is being + p.p.。"},
        {"wrong": "A new bus line will introduce next month.", "right": "A new bus line will be introduced next month.", "why": "助動詞後的被動要用 be + p.p.，不能漏掉 be。"},
        {"wrong": "She was gave a scholarship.", "right": "She was given a scholarship.", "why": "被動式要用過去分詞 given，不是過去式 gave。"},
        {"wrong": "The thief is thought to escape through the back door last night.", "right": "The thief is thought to have escaped through the back door last night.", "why": "動作比 is thought 更早發生，用 to have + p.p.。"}
      ]
    },
    {
      "type": "tip",
      "title": "考試技巧",
      "body": "先看**主詞能不能自己做出這個動作**：主詞是物（report, road, ticket）而動詞是及物動詞，後面又沒有受詞時，多半要選被動。再從 **be 動詞的時態**判斷：看到 **being** 是進行式被動，**been** 是完成式被動，**be** 是 modal / will 或不定詞後的被動。遇到 happen / occur / arrive 等不及物動詞，就算主詞是事件，也不用被動。"
    }
  ],
  "questions": [
    {"id": "passive-01", "type": "choice", "q": "English ___ in many countries around the world.", "options": ["speaks", "is speaking", "is spoken", "spoke"], "answer": 2, "explain": "English 是被說的對象，用現在簡單被動 is spoken。speaks 與 spoke 是主動；is speaking 是進行式主動，都不合。", "zh": "世界上許多國家都使用英語。"},
    {"id": "passive-02", "type": "choice", "q": "This bridge ___ in 1998.", "options": ["was built", "built", "is built", "has built"], "answer": 0, "explain": "in 1998 是過去時間，橋是被建造的，所以用過去簡單被動 was built。is built 是現在式；has built 是主動完成式。", "zh": "這座橋建於 1998 年。"},
    {"id": "passive-03", "type": "choice", "q": "Tickets can ___ at any convenience store.", "options": ["buy", "bought", "buying", "be bought"], "answer": 3, "explain": "助動詞 can 後面的被動為 be + p.p.，所以 can be bought。", "zh": "票可以在任何便利商店購買。"},
    {"id": "passive-04", "type": "choice", "q": "The road ___ now, so we have to take another route.", "options": ["is repaired", "is being repaired", "repairs", "has repaired"], "answer": 1, "explain": "now 表示正在進行，道路是被修理的對象，用現在進行式被動 is being repaired。is repaired 表示狀態或習慣，不強調進行中。", "zh": "這條路現在正在修，所以我們得走另一條路。"},
    {"id": "passive-05", "type": "choice", "q": "The report ___ yet, so please wait a little longer.", "options": ["hasn't been finished", "hasn't finished", "hadn't finish", "won't finishing"], "answer": 0, "explain": "報告是被完成的對象，加上 yet，用現在完成式被動 hasn't been finished。hasn't finished 是主動，但報告不會自己完成；其他選項形式錯誤。", "zh": "報告還沒完成，所以請再等一下。"},
    {"id": "passive-06", "type": "choice", "q": "The accident ___ at the corner of the street at 8 a.m.", "options": ["was happened", "happening", "happened", "had been happened"], "answer": 2, "explain": "happen 是不及物動詞，沒有被動，過去簡單式 happened 即可。", "zh": "事故在早上八點發生於街角。"},
    {"id": "passive-07", "type": "choice", "q": "She ___ a scholarship last year because of her excellent grades.", "options": ["gave", "has given", "was gave", "was given"], "answer": 3, "explain": "雙受詞動詞 give 以人當主詞時，用被動 was given a scholarship。gave 是主動且缺少受詞；was gave 動詞形態錯誤。", "zh": "她因為成績優異，去年獲得了一筆獎學金。"},
    {"id": "passive-08", "type": "choice", "q": "He hates ___ at in public.", "options": ["laughing", "being laughed", "laugh", "to laughed"], "answer": 1, "explain": "hate 後接動名詞，被取笑是被動，所以用 being laughed (at)。laughing at 是主動，意為「他取笑別人」，與語意不符。", "zh": "他討厭在公開場合被人嘲笑。"},
    {"id": "passive-09", "type": "choice", "q": "He ___ during the basketball game, so he couldn't play for two weeks.", "options": ["got injured", "got injure", "got injuring", "got to injure"], "answer": 0, "explain": "get + p.p. 表示「遭遇某事」，got injured 正確。其他形式不合文法。", "zh": "他在籃球賽中受傷了，所以兩週不能打球。"},
    {"id": "passive-10", "type": "choice", "q": "The outdoor concert ___ because of the typhoon.", "options": ["called off", "was calling off", "was called off", "has call off"], "answer": 2, "explain": "call off（取消）是及物片語動詞，演唱會是被取消的對象，用 was called off。", "zh": "戶外演唱會因颱風而取消。"},
    {"id": "passive-11", "type": "choice", "q": "The suspect is said ___ the country last week.", "options": ["to leave", "that left", "to be left", "to have left"], "answer": 3, "explain": "last week 的動作比 is said 更早發生，用完成式不定詞 to have left。to leave 表示同時或未來；to be left 是被動，語意不通。", "zh": "據說嫌犯上週已離開該國。"},
    {"id": "passive-12", "type": "choice", "q": "The package ___ to your office by the time you get back.", "options": ["will have delivered", "will have been delivered", "will be delivering", "is delivered"], "answer": 1, "explain": "by the time 表示到那時已完成，包裹是被送的對象，用未來完成被動 will have been delivered。will have delivered 是主動，缺 been。", "zh": "等你回來時，包裹就已經送到你的辦公室了。"},
    {"id": "passive-13", "type": "error", "q": "The road [is repairing] [at the moment], so [drivers] [are asked] to use another route.", "answer": 0, "fix": "is being repaired", "explain": "道路是被修理的對象，現在進行式被動要用 is being repaired。", "zh": "這條路目前正在修，所以請駕駛人改走其他路線。"},
    {"id": "passive-14", "type": "error", "q": "[Next month], a new bus line [will introduce] [by the city government] [to help] commuters.", "answer": 1, "fix": "will be introduced", "explain": "公車路線是被市政府推出的，要用被動 will be introduced。", "zh": "下個月市政府將推出一條新公車路線來幫助通勤者。"},
    {"id": "passive-15", "type": "error", "q": "The festival [was held] last week, and thousands of tourists [were attended] [it] [together].", "answer": 1, "fix": "attended", "explain": "attend 是及物動詞，遊客是參加的人，應用主動 attended it（或 attended）；were attended 是被動，主詞與動作關係顛倒。", "zh": "音樂節上週舉行，成千上萬的遊客一起參加。"},
    {"id": "passive-16", "type": "error", "q": "The thief [is thought] [to escape] [through the back door] [last night].", "answer": 1, "fix": "to have escaped", "explain": "逃走發生在 is thought 之前（last night），要用完成式不定詞 to have escaped。", "zh": "據認為小偷昨晚從後門逃走了。"}
  ]
};
