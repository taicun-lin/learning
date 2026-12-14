// 文法核心內容：單元目錄（categories、units）與各單元的講解和原有題目（content）。
// 這個檔案之後不太需要修改。補充題目請加在 data/extra-questions.js。
// level：1 基礎（國中程度）、2 高中、3 進階（學測／多益常考的難點）。
window.GRAMMAR_DATA = {
"categories": [
    {"id": "basics", "title": "句子基礎"},
    {"id": "tenses", "title": "時態"},
    {"id": "verbs", "title": "動詞用法"},
    {"id": "clauses", "title": "子句與連接"},
    {"id": "patterns", "title": "特殊句型"},
    {"id": "words", "title": "詞類細節"}
  ],
"units": [
    {"id": "sentence-patterns", "category": "basics", "level": 1, "title": "五大句型與詞類", "en": "Parts of Speech & Basic Sentence Patterns"},
    {"id": "subject-verb-agreement", "category": "basics", "level": 2, "title": "主詞與動詞一致", "en": "Subject-Verb Agreement"},
    {"id": "there-be-it", "category": "basics", "level": 1, "title": "There be 與虛主詞 It", "en": "There Be & Dummy It"},
    {"id": "questions-tags", "category": "basics", "level": 1, "title": "疑問句與附加問句", "en": "Questions & Tag Questions"},
    {"id": "parallelism", "category": "basics", "level": 3, "title": "平行結構", "en": "Parallel Structure"},

    {"id": "present-tenses", "category": "tenses", "level": 1, "title": "現在簡單式與現在進行式", "en": "Present Simple & Present Continuous"},
    {"id": "past-tenses", "category": "tenses", "level": 1, "title": "過去簡單式與過去進行式", "en": "Past Simple & Past Continuous"},
    {"id": "present-perfect", "category": "tenses", "level": 2, "title": "現在完成式與完成進行式", "en": "Present Perfect (Continuous)"},
    {"id": "past-perfect", "category": "tenses", "level": 2, "title": "過去完成式", "en": "Past Perfect"},
    {"id": "future", "category": "tenses", "level": 2, "title": "未來的表達與未來完成式", "en": "Future Forms & Future Perfect"},

    {"id": "modals", "category": "verbs", "level": 2, "title": "助動詞", "en": "Modal Verbs"},
    {"id": "passive", "category": "verbs", "level": 2, "title": "被動語態", "en": "Passive Voice"},
    {"id": "infinitives", "category": "verbs", "level": 2, "title": "不定詞", "en": "Infinitives"},
    {"id": "gerunds", "category": "verbs", "level": 2, "title": "動名詞與 to V／V-ing 的選擇", "en": "Gerunds vs. Infinitives"},
    {"id": "causative-perception", "category": "verbs", "level": 2, "title": "使役動詞與感官動詞", "en": "Causative & Perception Verbs"},
    {"id": "participles", "category": "verbs", "level": 2, "title": "分詞當形容詞（-ing／-ed）", "en": "Participial Adjectives"},
    {"id": "participle-clauses", "category": "verbs", "level": 3, "title": "分詞構句", "en": "Participle Clauses"},

    {"id": "conjunctions", "category": "clauses", "level": 1, "title": "對等連接詞與轉折語", "en": "Coordinating Conjunctions & Transitions"},
    {"id": "adverb-clauses", "category": "clauses", "level": 2, "title": "副詞子句（時間、條件、原因、讓步）", "en": "Adverb Clauses"},
    {"id": "relative-pronouns", "category": "clauses", "level": 2, "title": "關係代名詞", "en": "Relative Pronouns"},
    {"id": "relative-adverbs", "category": "clauses", "level": 3, "title": "關係副詞與複合關係詞", "en": "Relative Adverbs & -ever Words"},
    {"id": "noun-clauses", "category": "clauses", "level": 2, "title": "名詞子句與間接問句", "en": "Noun Clauses & Indirect Questions"},

    {"id": "comparison", "category": "patterns", "level": 2, "title": "比較級與最高級", "en": "Comparatives & Superlatives"},
    {"id": "conditionals", "category": "patterns", "level": 2, "title": "條件句與假設語氣", "en": "Conditionals & the Subjunctive"},
    {"id": "wish-as-if", "category": "patterns", "level": 3, "title": "wish、as if 與其他假設用法", "en": "Wish, As If & Other Subjunctives"},
    {"id": "inversion", "category": "patterns", "level": 3, "title": "倒裝句", "en": "Inversion"},
    {"id": "emphasis", "category": "patterns", "level": 3, "title": "強調句與分裂句", "en": "Emphasis & Cleft Sentences"},
    {"id": "so-such-too-enough", "category": "patterns", "level": 2, "title": "so／such、too／enough 句型", "en": "So/Such & Too/Enough"},

    {"id": "nouns-articles", "category": "words", "level": 1, "title": "名詞、冠詞與數量詞", "en": "Nouns, Articles & Quantifiers"},
    {"id": "pronouns", "category": "words", "level": 1, "title": "代名詞", "en": "Pronouns"},
    {"id": "adjectives-adverbs", "category": "words", "level": 1, "title": "形容詞與副詞", "en": "Adjectives & Adverbs"},
    {"id": "prepositions", "category": "words", "level": 2, "title": "介系詞（時間、地點、搭配）", "en": "Prepositions"}
  ],
"content": {
"sentence-patterns": {
  "id": "sentence-patterns",
  "title": "五大句型與詞類",
  "summary": "先認出名詞、動詞、形容詞、副詞各自的功能，再掌握 SV、SVC、SVO、SVOO、SVOC 五大句型。看懂句子骨架，是讀長句、寫句子、解構詞性與文法題的基礎。",
  "sections": [
    {
      "type": "text",
      "title": "先看句子的「零件」",
      "body": "英文句子由「詞類」組成，而每個詞在句中扮演不同「角色」。要判斷用哪個字，先問：**這個位置需要什麼功能？**\n- **主詞 (S)**：做動作或被描述的人事物，通常是名詞或代名詞。\n- **動詞 (V)**：表示動作或狀態，是句子的核心。\n- **受詞 (O)**：動作的對象，是名詞性的。\n- **補語 (C)**：補充說明主詞或受詞「是什麼樣子、是什麼」，可以是名詞或形容詞。\n- **修飾語 (M)**：形容詞、副詞、介系詞片語等，**拿掉後句子仍完整**，不屬於五大句型的要素。"
    },
    {
      "type": "table",
      "title": "四大詞類的功能",
      "columns": ["詞類", "主要功能", "常見字尾／例子"],
      "rows": [
        ["名詞 (n.)", "當主詞、受詞、補語", "-tion, -ment, -ness, -ity：decision, movement, happiness"],
        ["動詞 (v.)", "表示動作或狀態", "-ize, -ify, -en：organize, simplify, widen"],
        ["形容詞 (adj.)", "修飾名詞，或當補語", "-ful, -ous, -able, -ive：helpful, famous, possible"],
        ["副詞 (adv.)", "修飾動詞、形容詞、副詞或整句", "-ly：quickly, carefully（但 fast, late, hard 同形）"]
      ]
    },
    {
      "type": "pattern",
      "title": "五大句型公式",
      "items": [
        {"form": "S + V", "note": "完全不及物動詞，不需受詞。例：Birds fly. / The meeting ended."},
        {"form": "S + V + C", "note": "連綴動詞 (be, become, look, sound, feel, seem, taste, smell, get, turn...) 後接形容詞或名詞當主詞補語。"},
        {"form": "S + V + O", "note": "及物動詞後接受詞。例：She wrote a report."},
        {"form": "S + V + O1 + O2", "note": "授與動詞 (give, send, show, teach, buy, tell...) 後接「間接受詞（人）＋直接受詞（物）」。"},
        {"form": "S + V + O + C", "note": "受詞補語說明受詞的狀態。例：make, keep, find, consider, call + O + adj./n."}
      ]
    },
    {
      "type": "examples",
      "title": "五種句型例句",
      "items": [
        {"en": "The bus **arrived** at ten.", "zh": "公車十點到了。", "note": "SV：arrive 是不及物動詞，at ten 是修飾語。"},
        {"en": "The new manager **seems friendly**.", "zh": "新經理看起來很友善。", "note": "SVC：seem 後面要接形容詞，不能接副詞。"},
        {"en": "The soup **smells delicious**.", "zh": "這湯聞起來很香。", "note": "感官動詞當連綴動詞，接形容詞。"},
        {"en": "Ellen **became a nurse** after college.", "zh": "艾倫大學畢業後成為護理師。", "note": "SVC：補語是名詞 a nurse。"},
        {"en": "Kevin **booked a hotel** near the station.", "zh": "凱文訂了車站附近的一間旅館。", "note": "SVO。"},
        {"en": "Our teacher **gave us a quiz** yesterday.", "zh": "老師昨天給了我們一次小考。", "note": "SVOO：us 是間接受詞，a quiz 是直接受詞。"},
        {"en": "She **sent a postcard to her mother** from Kyoto.", "zh": "她從京都寄了一張明信片給媽媽。", "note": "SVOO 可改成 SVO + to：to 用於 give, send, show, tell 等。"},
        {"en": "I **bought my sister a scarf**. = I **bought a scarf for my sister**.", "zh": "我買了一條圍巾給我妹妹。", "note": "buy, make, cook, find 改寫時用 for。"},
        {"en": "The long meeting **made everyone tired**.", "zh": "這場冗長的會議讓大家都累了。", "note": "SVOC：tired 說明 everyone 的狀態。"},
        {"en": "Please **keep the door open** during the event.", "zh": "活動期間請讓門保持開著。", "note": "SVOC：open 是形容詞當受詞補語。"},
        {"en": "Most students **consider this test difficult**.", "zh": "大部分學生認為這次考試很難。", "note": "SVOC。"},
        {"en": "The train **runs** **smoothly** and **stops** **at every station**.", "zh": "這班火車行駛平穩，每站都停。", "note": "副詞 smoothly 修飾動詞，是修飾語，不是補語。"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆的對比",
      "body": "**1. 形容詞 vs. 副詞（SVC vs. SV + 副詞）**\n連綴動詞後面接形容詞（描述主詞），一般動詞後面才用副詞（修飾動作）。\n- She looks **happy**.（她看起來很快樂：描述她）\n- She looked at me **happily**.（她開心地看著我：修飾 looked）\n- 同一個動詞可兩用：The cook tasted the soup **carefully**. / The soup tastes **good**.\n\n**2. 及物 vs. 不及物**\n- 不及物動詞不能直接接受詞，也**不能用被動**：happen, occur, arrive, appear, rise, die, exist, remain。\n- 常被誤用成及物的：discuss, mention, marry, enter, reach, attend 是**及物**，後面**不加介系詞**。\n\n**3. 容易搞錯的動詞**\n- explain, suggest, introduce, describe 後面**不能**直接接「人＋物」：explain **the rule to** us（不是 explain us the rule）。\n- tell sb sth / say sth (to sb) / speak + 語言 / talk (about)。\n\n**4. SVOO vs. SVOC**\n- 補語和受詞**是同一個人事物**：made him a **leader**（他 = leader，SVOC）。\n- 兩個受詞是**不同的人事物**：made him a **cake**（他 ≠ cake，SVOO）。"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "The soup smells deliciously.", "right": "The soup smells delicious.", "why": "smell 在此是連綴動詞，描述主詞的狀態，後面接形容詞而非副詞。"},
        {"wrong": "The accident was happened last night.", "right": "The accident happened last night.", "why": "happen 是不及物動詞，不能用被動語態。"},
        {"wrong": "We discussed about the plan.", "right": "We discussed the plan.", "why": "discuss 是及物動詞，後面直接接受詞，不加 about。"},
        {"wrong": "The teacher explained us the rule.", "right": "The teacher explained the rule to us.", "why": "explain 不能用 SVOO 句型，要用 explain + 物 + to + 人。"},
        {"wrong": "Her speech made the audience to laugh.", "right": "Her speech made the audience laugh.", "why": "使役動詞 make 的受詞補語用原形動詞，不加 to。"},
        {"wrong": "She married with a doctor.", "right": "She married a doctor.", "why": "marry 是及物動詞，直接接對象，不加 with。"}
      ]
    },
    {
      "type": "tip",
      "body": "解題三步驟：**① 找出動詞 → ② 判斷它是連綴、及物還是不及物 → ③ 檢查空格需要名詞、形容詞還是副詞。**看到 look, sound, feel, seem, taste, smell, get, turn, stay 後面接字，先想「形容詞」；看到 make, keep, find, leave, consider 加「人事物」之後有空格，先想「補語（形容詞）」。"
    }
  ],
  "questions": [
    {"id": "sentence-patterns-01", "type": "choice", "q": "The soup smells ___.", "options": ["deliciously", "delicious", "deliciousness", "a delicious"], "answer": 1, "explain": "smell 在此為連綴動詞，後面接形容詞 delicious 描述主詞。deliciously 是副詞；deliciousness 是名詞，意思不通；a delicious 後面缺名詞。", "zh": "這湯聞起來很香。"},
    {"id": "sentence-patterns-02", "type": "choice", "q": "Mr. Lin teaches ___ English.", "options": ["we", "our", "us", "ours"], "answer": 2, "explain": "teach 可接 SVOO，間接受詞要用受格 us。we 是主格；our 是所有格，後面需接名詞；ours 是所有格代名詞，不能直接當此處的間接受詞。", "zh": "林老師教我們英文。"},
    {"id": "sentence-patterns-03", "type": "choice", "q": "She sings very ___.", "options": ["beautiful", "beauty", "beautify", "beautifully"], "answer": 3, "explain": "空格修飾動詞 sings，要用副詞 beautifully。beautiful 是形容詞，beauty 是名詞，beautify 是動詞。", "zh": "她唱歌唱得非常好聽。"},
    {"id": "sentence-patterns-04", "type": "choice", "q": "The accident ___ yesterday afternoon.", "options": ["was happened", "happened", "has been happened", "had been happen"], "answer": 1, "explain": "happen 是不及物動詞，不能用被動，且 yesterday 指過去，用過去式 happened。其餘選項皆為錯誤的被動或時態形式。", "zh": "事故發生在昨天下午。"},
    {"id": "sentence-patterns-05", "type": "choice", "q": "Her explanation made the problem ___.", "options": ["clear", "clearly", "clarity", "to clear"], "answer": 0, "explain": "make + 受詞 + 形容詞 (SVOC)，clear 說明 the problem 的狀態。clearly 是副詞，不能當受詞補語；clarity 是名詞，意思不符；使役動詞後不加 to clear。", "zh": "她的解釋讓問題變得清楚了。"},
    {"id": "sentence-patterns-06", "type": "choice", "q": "Please ___ me the way to the station.", "options": ["say", "speak", "tell", "talk"], "answer": 2, "explain": "tell 可接 SVOO（tell + 人 + 物）。say 後面不能直接接人；speak 和 talk 是不及物，不用這個句型。", "zh": "請告訴我往車站怎麼走。"},
    {"id": "sentence-patterns-07", "type": "choice", "q": "The company ___ a new policy last month.", "options": ["arrived", "announced", "happened", "appeared"], "answer": 1, "explain": "空格後有受詞 a new policy，需要及物動詞 announced。arrive, happen, appear 都是不及物動詞，後面不能直接接受詞。", "zh": "公司上個月宣布了一項新政策。"},
    {"id": "sentence-patterns-08", "type": "choice", "q": "The ___ of the project surprised everyone.", "options": ["succeed", "successful", "successfully", "success"], "answer": 3, "explain": "The ___ of 的空格是主詞，需要名詞 success。succeed 是動詞，successful 是形容詞，successfully 是副詞。", "zh": "這個專案的成功讓所有人都很驚訝。"},
    {"id": "sentence-patterns-09", "type": "choice", "q": "The weather turned ___ in the afternoon.", "options": ["cold", "coldly", "coldness", "to cold"], "answer": 0, "explain": "turn 表示「變成」時是連綴動詞，接形容詞 cold。coldly 是副詞（冷淡地）；coldness 是名詞；turn to 後接名詞，不接形容詞。", "zh": "下午天氣變冷了。"},
    {"id": "sentence-patterns-10", "type": "choice", "q": "She sent ___ from Kyoto.", "options": ["me a postcard", "a postcard me", "to me a postcard", "a postcard for I"], "answer": 0, "explain": "send 可用 SVOO：send + 間接受詞 (me) + 直接受詞 (a postcard)。a postcard me 順序顛倒；to me a postcard 把 to 片語放在直接受詞之前，不自然；for I 格位和介系詞皆錯。", "zh": "她從京都寄了一張明信片給我。"},
    {"id": "sentence-patterns-11", "type": "choice", "q": "We found the instructions ___ to follow.", "options": ["easily", "ease", "easy", "easiness"], "answer": 2, "explain": "find + 受詞 + 形容詞 (SVOC)，easy to follow 說明 the instructions。easily 是副詞，ease 和 easiness 是名詞，皆不能當受詞補語。", "zh": "我們覺得這些說明很容易照著做。"},
    {"id": "sentence-patterns-12", "type": "choice", "q": "The professor ___ the students a long reading list.", "options": ["explained", "said", "suggested", "gave"], "answer": 3, "explain": "空格後接「人＋物」兩個受詞，需要授與動詞 gave。explain, say, suggest 都不能用 V + 人 + 物 的句型。", "zh": "教授給了學生一份很長的閱讀書單。"},
    {"id": "sentence-patterns-13", "type": "error", "q": "The teacher [explained] [the rule] [us] [clearly].", "answer": 2, "fix": "to us", "explain": "explain 不能接「人＋物」，要用 explain + 物 + to + 人，所以 us 要改成 to us。", "zh": "老師清楚地向我們說明了規則。"},
    {"id": "sentence-patterns-14", "type": "error", "q": "The cake [tastes] [sweetly] and [smells] [great].", "answer": 1, "fix": "sweet", "explain": "taste 在此是連綴動詞，要接形容詞 sweet，不能用副詞 sweetly；與 smells great 的結構一致。", "zh": "這蛋糕嚐起來很甜，聞起來也很棒。"},
    {"id": "sentence-patterns-15", "type": "error", "q": "The accident [was happened] [near] [the school] [last night].", "answer": 0, "fix": "happened", "explain": "happen 是不及物動詞，不能用被動語態，應寫成 happened。", "zh": "昨晚學校附近發生了一場事故。"},
    {"id": "sentence-patterns-16", "type": "error", "q": "Her speech [made] [the audience] [to laugh] [loudly].", "answer": 2, "fix": "laugh", "explain": "make 是使役動詞，受詞補語用原形動詞，不加 to。被動時才變成 be made to laugh。", "zh": "她的演講讓聽眾大笑。"}
  ]
},
"subject-verb-agreement": {
  "id": "subject-verb-agreement",
  "title": "主詞與動詞一致",
  "summary": "動詞的單複數要跟「真正的主詞」一致，而不是跟離動詞最近的名詞一致。這是學測、多益 Part 5 與 Part 6 的常考點，重點在於辨認主詞並處理各種特殊情況。",
  "sections": [
    {
      "type": "text",
      "title": "基本原則：先找出真正的主詞",
      "body": "現在簡單式中，**第三人稱單數主詞**搭配 V-s / is / was / has / does；**複數主詞**以及 I, you, we, they 搭配原形 / are / were / have / do。\n- 先劃掉**介系詞片語**（of, in, on, with...）和**關係子句**，剩下的核心名詞才是主詞。\n- The **price** of the tickets **has** gone up.（主詞是 price，不是 tickets）\n- 動詞前面最近的名詞常是陷阱，千萬不要被它誘導。"
    },
    {
      "type": "table",
      "title": "主詞類型速查",
      "columns": ["主詞類型", "動詞", "例子"],
      "rows": [
        ["A and B（兩個不同事物）", "複數", "Tom and Mary are classmates."],
        ["A and B（視為一體）／each, every + A and B", "單數", "Bread and butter is my breakfast. / Every boy and girl has a ticket."],
        ["either A or B / neither A nor B / not only A but also B", "與最靠近動詞的主詞一致", "Neither the teacher nor the students were late."],
        ["A with / along with / as well as / together with / in addition to B", "與 A 一致", "The manager, along with two assistants, is attending."],
        ["everyone, someone, anybody, nothing, each, either, neither", "單數", "Each of the students has a book."],
        ["both, few, many, several, a few", "複數", "Both of my brothers live abroad."],
        ["all, some, most, any, none, half, percent, fractions + of + N", "看 of 後面的名詞", "Most of the water is gone. / Most of the students are here."],
        ["a number of + 複數名詞 / the number of + 複數名詞", "a number of → 複數；the number of → 單數", "A number of people are waiting. / The number of cars is rising."],
        ["不定詞、動名詞、名詞子句", "單數", "Learning English takes time. / What he said was true."],
        ["金額、時間、距離、重量（視為一個整體）", "單數", "Ten dollars is a lot for lunch."]
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "The books on the shelf **are** mine.", "zh": "架上的書是我的。", "note": "主詞 books 是複數；shelf 是介系詞後的名詞，不是主詞。"},
        {"en": "The **cost** of the repairs **was** higher than expected.", "zh": "維修費用比預期的高。"},
        {"en": "Everyone in the office **has** to wear a badge.", "zh": "辦公室裡的每個人都必須配戴識別證。", "note": "everyone 看似複數，其實是單數。"},
        {"en": "Neither my sister nor my parents **were** home.", "zh": "我姊姊和我父母都不在家。", "note": "靠近動詞的是 my parents，所以用 were。"},
        {"en": "My boss, together with two clients, **is** coming to the meeting.", "zh": "我的老闆和兩位客戶會來參加會議。", "note": "together with 不改變主詞數量。"},
        {"en": "A number of tourists **visit** this night market every day.", "zh": "每天有不少觀光客來逛這個夜市。"},
        {"en": "The number of students taking the exam **has** increased.", "zh": "參加考試的學生人數增加了。"},
        {"en": "Economics **is** my brother's major.", "zh": "經濟學是我哥哥的主修。", "note": "以 -ics 結尾的學科名稱視為單數。"},
        {"en": "Two-thirds of the cake **is** gone, and two-thirds of the guests **are** leaving.", "zh": "三分之二的蛋糕沒了，三分之二的客人也要走了。", "note": "看 of 後面的名詞。"},
        {"en": "She is one of the few teachers who **learn** every student's name.", "zh": "她是少數會記住每位學生名字的老師之一。", "note": "who 的先行詞是 teachers（複數）。"},
        {"en": "Here **are** the documents you asked for.", "zh": "這是您要的文件。", "note": "倒裝句：主詞 documents 在動詞之後，動詞跟著它。"},
        {"en": "Eating vegetables **is** good for your health.", "zh": "吃蔬菜對健康有益。"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆的對比",
      "body": "**1. 看起來複數、其實單數**\n- news, physics, mathematics, economics, politics（作學科時）、the United States、書名電影名（Harry Potter is...）。\n\n**2. 看起來單數、其實複數**\n- the police, the poor, the young, people, cattle。\n- 成對的東西：scissors, glasses, pants **are**；但前面加 **a pair of** 時，主詞是 pair，用單數：A pair of scissors **is** on the table。\n\n**3. 集合名詞（family, team, committee, class）**\n- 視為一個整體 → 單數；強調每位成員各自行動 → 複數（英式英語較常見）。考試多以單數為主。\n\n**4. 關係代名詞後的動詞**\n- 動詞跟先行詞一致：She is **one of the girls who** **are** in the club.（先行詞是 girls）\n- **the only one of ... who** → 單數：She is the only one of the girls who **is** a member.\n\n**5. one of / each of / either of / neither of + 複數名詞**\n- 主詞是 one / each / either / neither，所以動詞用單數：**One** of my friends **lives** in Canada.（口語中 neither of 後偶用複數，但考試答案以單數為準）"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "The price of vegetables have risen sharply.", "right": "The price of vegetables has risen sharply.", "why": "主詞是 price（單數），vegetables 只是 of 後的名詞。"},
        {"wrong": "A number of students is absent today.", "right": "A number of students are absent today.", "why": "a number of = 許多，視為複數；the number of 才是單數。"},
        {"wrong": "Each of the students have a locker.", "right": "Each of the students has a locker.", "why": "Each 是主詞，為單數。"},
        {"wrong": "Neither the manager nor the employees was aware of the change.", "right": "Neither the manager nor the employees were aware of the change.", "why": "neither...nor 與靠近動詞的 the employees（複數）一致。"},
        {"wrong": "The news about the new products were reported yesterday.", "right": "The news about the new products was reported yesterday.", "why": "news 是不可數名詞，視為單數。"},
        {"wrong": "Ten kilometers are a long way to walk.", "right": "Ten kilometers is a long way to walk.", "why": "距離、金額、時間視為一個整體，用單數動詞。"}
      ]
    },
    {
      "type": "tip",
      "body": "考題常在主詞和動詞之間塞入**介系詞片語、同位語（用逗號隔開）、關係子句**。解法：把這些括起來忽略，直接看主詞與動詞。另外三個關鍵字：**a number of（複數）vs. the number of（單數）、either/neither 及 not only...but also（看靠近動詞者）、along with / as well as（看前面的主詞）**。"
    }
  ],
  "questions": [
    {"id": "subject-verb-agreement-01", "type": "choice", "q": "My sister ___ in a bank.", "options": ["work", "works", "working", "are work"], "answer": 1, "explain": "My sister 是第三人稱單數，現在簡單式動詞加 s，用 works。work 是原形；working 缺助動詞；are work 結構錯誤。", "zh": "我姊姊在銀行工作。"},
    {"id": "subject-verb-agreement-02", "type": "choice", "q": "The books on the desk ___ mine.", "options": ["is", "am", "are", "be"], "answer": 2, "explain": "主詞是 books（複數），be 動詞用 are。desk 只是介系詞 on 的受詞。is 用於單數；am 只配 I；be 不能直接當述語動詞。", "zh": "桌上的書是我的。"},
    {"id": "subject-verb-agreement-03", "type": "choice", "q": "Everyone in the class ___ finished the test.", "options": ["have", "are", "were", "has"], "answer": 3, "explain": "Everyone 是單數不定代名詞，且空格後接過去分詞 finished 構成現在完成式，要用 has。have 用於複數；are 和 were 後面不能接 finished 構成完成式。", "zh": "班上每個人都已經考完試了。"},
    {"id": "subject-verb-agreement-04", "type": "choice", "q": "Neither Tom nor his parents ___ at home.", "options": ["is", "was", "has been", "were"], "answer": 3, "explain": "neither...nor 的動詞與靠近動詞的主詞 his parents（複數）一致，用過去式複數 were。is, was, has been 都是單數。", "zh": "湯姆和他的父母都不在家。"},
    {"id": "subject-verb-agreement-05", "type": "choice", "q": "Mathematics ___ my favorite subject.", "options": ["is", "are", "were", "have been"], "answer": 0, "explain": "Mathematics 雖以 s 結尾，但作為學科名稱視為單數，用 is。are, were, have been 都是複數形式。", "zh": "數學是我最喜歡的科目。"},
    {"id": "subject-verb-agreement-06", "type": "choice", "q": "A number of students ___ absent today.", "options": ["is", "are", "was", "has been"], "answer": 1, "explain": "A number of + 複數名詞 = 許多，視為複數，用 are。is, was, has been 都是單數。", "zh": "今天有好幾位學生缺席。"},
    {"id": "subject-verb-agreement-07", "type": "choice", "q": "The number of cars in this city ___ increasing.", "options": ["are", "have been", "is", "were"], "answer": 2, "explain": "The number of 的主詞是單數的 number，後面用單數動詞 is。are, have been, were 皆為複數。", "zh": "這個城市的汽車數量正在增加。"},
    {"id": "subject-verb-agreement-08", "type": "choice", "q": "Ten dollars ___ too much for a cup of coffee.", "options": ["are", "were", "have", "is"], "answer": 3, "explain": "金額視為一個整體，用單數動詞 is。are, were 為複數；have 不能直接當作此處的連綴動詞（意思不符）。", "zh": "一杯咖啡十美元太貴了。"},
    {"id": "subject-verb-agreement-09", "type": "choice", "q": "Each of the rooms ___ a view of the sea.", "options": ["has", "have", "having", "are"], "answer": 0, "explain": "主詞是 Each（單數），動詞用 has。have 是複數；having 不是完整的述語動詞；are 之後不能接 a view of the sea。", "zh": "每間房都看得到海景。"},
    {"id": "subject-verb-agreement-10", "type": "choice", "q": "My manager, along with two assistants, ___ attending the conference.", "options": ["are", "is", "were", "be"], "answer": 1, "explain": "along with 引導的片語不影響動詞，主詞是 My manager（單數），動詞用 is。are, were 為複數；be 不能單獨作述語動詞。", "zh": "我的經理和兩位助理要出席這場會議。"},
    {"id": "subject-verb-agreement-11", "type": "choice", "q": "She is one of the few teachers who ___ their students' names in the first week.", "options": ["learns", "has learned", "learn", "is learning"], "answer": 2, "explain": "關係代名詞 who 的先行詞是 teachers（複數），所以動詞用複數 learn。learns, has learned, is learning 都是單數形式。", "zh": "她是少數第一週就記住學生名字的老師之一。"},
    {"id": "subject-verb-agreement-12", "type": "choice", "q": "Here ___ the documents you asked for.", "options": ["are", "is", "has", "does"], "answer": 0, "explain": "Here 開頭的倒裝句中，主詞是動詞後面的 the documents（複數），用 are。is 與 has 為單數；does 後面不能接名詞片語而不加動詞。", "zh": "這是您要的文件。"},
    {"id": "subject-verb-agreement-13", "type": "error", "q": "The price of vegetables [have] [risen] [sharply] [this month].", "answer": 0, "fix": "has", "explain": "主詞是 The price（單數），不是 vegetables，所以要用 has。", "zh": "這個月蔬菜價格大幅上漲。"},
    {"id": "subject-verb-agreement-14", "type": "error", "q": "[Neither] the manager [nor] the employees [was] [aware of] the change.", "answer": 2, "fix": "were", "explain": "neither...nor 的動詞與靠近動詞的主詞 the employees（複數）一致，應用 were。", "zh": "經理和員工都沒有察覺到這項改變。"},
    {"id": "subject-verb-agreement-15", "type": "error", "q": "A large number of [tourists] [visits] [Taipei] [every year].", "answer": 1, "fix": "visit", "explain": "A large number of + 複數名詞視為複數主詞，動詞要用原形 visit。", "zh": "每年有大量觀光客造訪台北。"},
    {"id": "subject-verb-agreement-16", "type": "error", "q": "The [news] about the new products [were] [reported] in [yesterday's paper].", "answer": 1, "fix": "was", "explain": "news 為不可數名詞，視為單數，動詞用 was。", "zh": "關於新產品的消息昨天的報紙上有報導。"}
  ]
},
"there-be-it": {
  "id": "there-be-it",
  "title": "There be 與虛主詞 It",
  "summary": "There be 用來說「某處有某物」，虛主詞 it 用來代替太長的真正主詞，或表示天氣、時間、距離。這兩種句型在寫作、聽力與文法題中都極為常見。",
  "sections": [
    {
      "type": "text",
      "title": "There be：「有」某人事物存在",
      "body": "**There be** 句型用來**介紹新的、原本不在話題中的**人事物存在於某處。there 在這裡只是引導詞，**真正的主詞在 be 動詞後面**，所以 be 動詞要跟後面的名詞一致。\n- 後面接單數或不可數名詞 → is / was\n- 後面接複數名詞 → are / were\n- 若後面有多個名詞用 and 連接，通常與**最靠近 be 動詞**的名詞一致：There is a book and two pens on the desk.\n- 名詞前面通常是 a, an, some, any, no, many, a lot of 等**不特定**的限定詞，**不能是 the + 名詞或所有格**（談論已知事物時用 have 或直接用主詞）。"
    },
    {
      "type": "pattern",
      "title": "There be 句型變化",
      "items": [
        {"form": "There is / are + N + 地點", "note": "肯定句：There are three cafés near my school."},
        {"form": "There isn't / aren't (any) + N", "note": "否定句：There isn't any milk left. = There is no milk left."},
        {"form": "Is / Are there + (any) + N?", "note": "疑問句：be 提前。Is there a bank nearby?"},
        {"form": "There will be / has been / used to be / seems to be + N", "note": "可搭配未來式、完成式、助動詞與其他動詞：There will be a test on Friday."},
        {"form": "There + V（exist, remain, stand, live...）+ N", "note": "文學或書面語：There remains one problem."}
      ]
    },
    {
      "type": "pattern",
      "title": "虛主詞 It 的常見用法",
      "items": [
        {"form": "It is + 時間 / 天氣 / 距離 / 日期", "note": "It is 8 o'clock. / It is raining. / It is two kilometers to the station."},
        {"form": "It is + adj. + (for/of sb) + to V", "note": "It is important to sleep well. / It is kind of you to help me."},
        {"form": "It is + adj. + that + S + V", "note": "It is clear that he made a mistake."},
        {"form": "It takes + (sb) + 時間 + to V", "note": "It takes me thirty minutes to walk to school."},
        {"form": "S + 動詞 + it + adj. + to V / that 子句", "note": "受詞太長時用 it 代替：I find it hard to focus here."},
        {"form": "It is / was + 強調部分 + that / who ...", "note": "強調句型：It was Mary who broke the window."}
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "**There is** a convenience store at the corner.", "zh": "轉角有一家便利商店。"},
        {"en": "**There are** twelve students in my English class.", "zh": "我的英文班有十二位學生。"},
        {"en": "**Is there** any parking near the hotel?", "zh": "旅館附近有停車位嗎？", "note": "any 用於疑問句與否定句。"},
        {"en": "**There used to be** a cinema near my school.", "zh": "我的學校附近以前有一間電影院。"},
        {"en": "**There has been** a lot of rain this week.", "zh": "這個星期下了很多雨。", "note": "完成式：There has been。"},
        {"en": "**It is** cold and windy today.", "zh": "今天又冷又有風。", "note": "天氣用 it。"},
        {"en": "**It takes** about two hours **to fly** from Taipei to Tokyo.", "zh": "從台北飛到東京大約要兩個小時。"},
        {"en": "**It is** important **to read** the contract carefully.", "zh": "仔細閱讀合約很重要。", "note": "真主詞是 to read the contract carefully。"},
        {"en": "**It was** very kind **of you** to carry my bag.", "zh": "你人真好，幫我提包包。", "note": "形容詞描述人的特質（kind, nice, rude, silly）用 of；描述事情（easy, hard, necessary）用 for。"},
        {"en": "I found **it** impossible **to finish** the report by noon.", "zh": "我發現要在中午前完成報告是不可能的。"},
        {"en": "**It seems that** nobody knew about the schedule change.", "zh": "似乎沒有人知道行程有變動。"},
        {"en": "**It was** my manager **who** suggested the new plan.", "zh": "提出新計畫的是我的經理。", "note": "強調句型：強調主詞（人用 who 或 that）。"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆的對比",
      "body": "**1. There is vs. It is**\n- **There is** 引入「存在」：There is a cat on the roof.（有一隻貓）\n- **It is** 指「已知的那一件事物」或描述情況：It is on the roof.（牠在屋頂上，指已知的貓）\n- 問「有沒有」用 Is there...?；問「它是不是...」用 Is it...?\n\n**2. There be vs. have**\n- There is a pool in the hotel.（旅館裡有游泳池：存在）\n- The hotel has a pool.（旅館擁有游泳池：擁有）。不可同時用 there 和 have：There has a pool. ✗\n\n**3. It is 後接 to V vs. 動名詞**\n- It is hard **to learn** a new language. 為標準寫法；It is no use / no good / worth ... 等少數固定句型後才接 -ing：It is no use **crying**.\n\n**4. 強調句型 vs. 一般 it 句型**\n- It is possible that he is late.（it 是虛主詞，that 子句是真主詞）\n- It was **last night** that I met her.（強調 last night；去掉 It was ... that 後仍是完整句子）"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "There have many students in the library.", "right": "There are many students in the library.", "why": "There 句型的動詞用 be，不用 have。"},
        {"wrong": "It is kind for you to help me.", "right": "It is kind of you to help me.", "why": "形容詞描述人的個性或行為（kind, nice, rude, polite）時，用 of + 人。"},
        {"wrong": "It took her three hours finishing the report.", "right": "It took her three hours to finish the report.", "why": "It takes/took + 人 + 時間 + to V，後面接不定詞而不是動名詞。"},
        {"wrong": "I found difficult to focus in the noisy room.", "right": "I found it difficult to focus in the noisy room.", "why": "動詞 + 受詞 + 補語 + to V 的句型中，真受詞（to V）後移，前面必須留下虛受詞 it。"},
        {"wrong": "Is it any water in the bottle?", "right": "Is there any water in the bottle?", "why": "表示「有沒有」要用 there，不是 it。"},
        {"wrong": "There is the book on the table.", "right": "The book is on the table.", "why": "There be 後的名詞通常是不特定的新資訊；特定的 the book 直接做主詞即可。"}
      ]
    },
    {
      "type": "tip",
      "body": "看到句首的 It，往後找有沒有 **to V / that 子句 / V-ing**，那就是真主詞。看到 There be，先找 **be 後面最近的名詞**判斷單複數。時間題記住：**It takes + 時間 + to V**；形容詞題記住：**of 用於人的特質，for 用於事物難易**。"
    }
  ],
  "questions": [
    {"id": "there-be-it-01", "type": "choice", "q": "___ a lot of people at the station.", "options": ["It is", "There is", "There are", "They are"], "answer": 2, "explain": "表示「有」很多人，用 There be，且 people 為複數，要用 There are。It is 與 They are 不表示存在；There is 與複數主詞不一致。", "zh": "車站裡有很多人。"},
    {"id": "there-be-it-02", "type": "choice", "q": "___ is raining hard outside.", "options": ["It", "There", "This", "That"], "answer": 0, "explain": "描述天氣時用虛主詞 It。There 後面不接 V-ing 作為此意義；This 與 That 不能用來描述天氣。", "zh": "外面雨下得很大。"},
    {"id": "there-be-it-03", "type": "choice", "q": "___ is important to drink enough water every day.", "options": ["This", "It", "There", "That"], "answer": 1, "explain": "真主詞是 to drink enough water，前面用虛主詞 It。This 與 That 指代已知事物；There 不能當主詞。", "zh": "每天喝足夠的水很重要。"},
    {"id": "there-be-it-04", "type": "choice", "q": "There ___ a book and two pens on the desk.", "options": ["are", "have", "has", "is"], "answer": 3, "explain": "There be 的動詞與最靠近的名詞 a book 一致，用 is。are 與複數一致；have 與 has 不能用在 There 句型中。", "zh": "桌上有一本書和兩枝筆。"},
    {"id": "there-be-it-05", "type": "choice", "q": "It takes me thirty minutes ___ to school.", "options": ["walk", "walked", "to walk", "walks"], "answer": 2, "explain": "It takes + 人 + 時間 + to V，所以用 to walk。其他選項皆不符合此句型。", "zh": "我走路上學要三十分鐘。"},
    {"id": "there-be-it-06", "type": "choice", "q": "___ any milk in the fridge?", "options": ["Is there", "Are there", "Is it", "Has there"], "answer": 0, "explain": "milk 是不可數名詞，疑問句用 Is there。Are there 搭配複數；Is it 不表示存在；Has there 不是現在簡單式的疑問句型。", "zh": "冰箱裡有牛奶嗎？"},
    {"id": "there-be-it-07", "type": "choice", "q": "It is kind ___ you to help me.", "options": ["for", "of", "to", "with"], "answer": 1, "explain": "kind 描述人的特質，要用 It is + adj. + of + 人 + to V。for 用於描述事情難易等的形容詞。", "zh": "你人真好，願意幫我。"},
    {"id": "there-be-it-08", "type": "choice", "q": "There ___ an accident on the highway yesterday.", "options": ["has been", "is", "were", "was"], "answer": 3, "explain": "an accident 是單數，yesterday 表示過去時間，用 was。has been 不與 yesterday 並用；is 是現在式；were 是複數。", "zh": "昨天高速公路上發生了一起事故。"},
    {"id": "there-be-it-09", "type": "choice", "q": "It was Mary ___ broke the window.", "options": ["who", "which", "whose", "what"], "answer": 0, "explain": "強調句型 It was + 強調部分 + who/that，Mary 是人，所以用 who。which 指物；whose 是所有格；what 不能引導此子句。", "zh": "打破窗戶的是瑪麗。"},
    {"id": "there-be-it-10", "type": "choice", "q": "I found ___ difficult to focus in such a noisy room.", "options": ["that", "it", "this", "there"], "answer": 1, "explain": "find + 受詞 + 形容詞 + to V，真受詞 to focus 後置，前面用虛受詞 it。that, this 與 there 都不能代替。", "zh": "我發現在這麼吵的房間裡很難專心。"},
    {"id": "there-be-it-11", "type": "choice", "q": "There used to ___ a cinema near my school.", "options": ["have", "being", "be", "been"], "answer": 2, "explain": "used to 後面接原形動詞，There used to be 表示過去曾有。have 意思不符；being 與 been 不是原形。", "zh": "我的學校附近以前有一間電影院。"},
    {"id": "there-be-it-12", "type": "choice", "q": "___ seems that nobody knew about the schedule change.", "options": ["There", "That", "They", "It"], "answer": 3, "explain": "It seems that + 子句 是常見句型，it 為虛主詞，that 子句是內容。There 需要接名詞；That 與 They 都不符合此句型。", "zh": "似乎沒有人知道行程有變動。"},
    {"id": "there-be-it-13", "type": "error", "q": "There [have] [many students] [in the library] [now].", "answer": 0, "fix": "are", "explain": "There 句型的動詞是 be，不用 have；後面是複數名詞 many students，所以用 are。", "zh": "現在圖書館裡有很多學生。"},
    {"id": "there-be-it-14", "type": "error", "q": "It [is] very [kind] [for you] [to help] me carry the bags.", "answer": 2, "fix": "of you", "explain": "kind 是描述人的特質的形容詞，要用 of you，不用 for you。", "zh": "你人真好，幫我提袋子。"},
    {"id": "there-be-it-15", "type": "error", "q": "It [took] [her] [three hours] [finishing] the report.", "answer": 3, "fix": "to finish", "explain": "It takes/took + 人 + 時間 + to V，要用不定詞 to finish，不是動名詞。", "zh": "她花了三個小時完成報告。"},
    {"id": "there-be-it-16", "type": "error", "q": "It [is] Mr. Chen [which] [teaches] us [math].", "answer": 1, "fix": "who", "explain": "強調句型中被強調的是人 Mr. Chen，關係詞要用 who（或 that），不用 which。", "zh": "教我們數學的是陳老師。"}
  ]
},
"questions-tags": {
  "id": "questions-tags",
  "title": "疑問句與附加問句",
  "summary": "學會 Yes/No 問句、Wh- 問句、間接問句（嵌入問句）與附加問句的正確語序與助動詞。這些是對話、聽力以及測驗中的基本功，也是最常被中文語序影響而出錯的地方。",
  "sections": [
    {
      "type": "text",
      "title": "疑問句的基本規則",
      "body": "英文疑問句的關鍵是**助動詞（或 be 動詞）提前到主詞前面**。\n- 句中有 be 動詞、助動詞或情態動詞 (can, will, should...) → 直接把它移到主詞前。\n- 句中只有一般動詞 → 借用 **do / does / did**，且後面的動詞改回**原形**。\n- Wh- 疑問詞放在句首，後面接問句語序：**疑問詞 + 助動詞 + 主詞 + 動詞**。\n- **例外：** 當疑問詞本身就是主詞（Who, What, Which + V）時，**不使用 do**，語序和直述句相同：Who **called** you?"
    },
    {
      "type": "table",
      "title": "疑問句類型",
      "columns": ["類型", "公式", "例子"],
      "rows": [
        ["be 動詞", "Be + S ...?", "Are you ready?"],
        ["助動詞／情態動詞", "Aux / Modal + S + V ...?", "Have you finished? / Can you swim?"],
        ["一般動詞", "Do/Does/Did + S + 原形 V ...?", "Does she work here?"],
        ["Wh- 問句（受詞、副詞）", "Wh- + 助動詞 + S + V ...?", "Where did you go yesterday?"],
        ["Wh- 問句（疑問詞當主詞）", "Wh- + V ...?", "Who lives next door?"],
        ["間接問句", "引導語 + wh-/if + S + V（直述語序）", "Do you know where she lives?"]
      ]
    },
    {
      "type": "pattern",
      "title": "附加問句公式",
      "items": [
        {"form": "肯定句, + 否定附加問句?", "note": "You like tea, don't you?"},
        {"form": "否定句, + 肯定附加問句?", "note": "He doesn't smoke, does he?"},
        {"form": "附加問句的助動詞與主要子句一致", "note": "是 be → be；現在式一般動詞 → do/does；過去式 → did；完成式 → have/has；情態動詞 → 同一個情態動詞。"},
        {"form": "附加問句的主詞一律用代名詞", "note": "Mary is late, isn't she?（不能寫 isn't Mary）"},
        {"form": "特殊：I am → aren't I；Let's → shall we；祈使句 → will you", "note": "I'm late, aren't I? / Let's go, shall we? / Close the door, will you?"},
        {"form": "特殊：there be → there；everyone / nobody → they；this / that → it", "note": "There is a meeting, isn't there? / Everyone came, didn't they?"},
        {"form": "never / hardly / nobody / nothing 等否定詞 → 視為否定句，用肯定附加問句", "note": "She never lies, does she? / Nobody called, did they?"}
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "**Do you** take the MRT to work?", "zh": "你搭捷運上班嗎？"},
        {"en": "**Where did** you **go** on your trip?", "zh": "你旅行去了哪裡？", "note": "did 已帶過去式，go 用原形。"},
        {"en": "**Who** **broke** the window?", "zh": "誰打破了窗戶？", "note": "Who 是主詞，不用 did。"},
        {"en": "**Who did** you **invite** to the party?", "zh": "你邀請了誰去派對？", "note": "Who 是受詞，要加 did。"},
        {"en": "**How long** does it take to get to the airport?", "zh": "到機場要多久？"},
        {"en": "Could you tell me **where the bank is**?", "zh": "你能告訴我銀行在哪裡嗎？", "note": "間接問句用直述語序，不是 where is the bank。"},
        {"en": "I wonder **if** he has finished the report.", "zh": "我想知道他是否已完成報告。", "note": "Yes/No 問句嵌入時用 if / whether。"},
        {"en": "You've been to Japan, **haven't you**?", "zh": "你去過日本，對吧？"},
        {"en": "She can't drive, **can she**?", "zh": "她不會開車，對吧？"},
        {"en": "Let's order pizza, **shall we**?", "zh": "我們叫披薩，好嗎？"},
        {"en": "Nobody knew the answer, **did they**?", "zh": "沒有人知道答案，對吧？"},
        {"en": "Which do you prefer, tea **or** coffee?", "zh": "你比較喜歡哪一種，茶還是咖啡？", "note": "選擇問句：用 or 連接選項。"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆的對比",
      "body": "**1. 直接問句 vs. 間接問句**\n- 直接：**Where does** he **live**?\n- 間接：Do you know **where he lives**?（嵌入的問句回復成直述語序，連 do/does/did 也不再使用，動詞要依主詞變化）\n- 句首如果是 Do you know / Can you tell me / I wonder / I don't know 等引導語，後面都用直述語序。\n- Yes/No 問句嵌入時用 **if / whether**：I don't know **if** she will come.\n\n**2. who / what / which**\n- **what**：範圍不限定；**which**：從已知範圍中選擇（Which color do you like, red or blue?）。\n\n**3. 附加問句的意思取決於語調**\n- 語調下降：說話者很確定，只是尋求確認。\n- 語調上升：真的在問、不確定。\n\n**4. 回答否定問句**\n- 英文的 Yes/No 與**事實**一致，不看問句是肯定還是否定：Don't you like coffee? — **Yes**, I do.（喜歡）/ **No**, I don't.（不喜歡）。這與中文「對／不對」的習慣不同。\n\n**5. How 的常見搭配**\n- How often（頻率）, How long（長度或時間）, How far（距離）, How much / many（數量）, How come（為什麼，後接直述語序：How come you are late?）。"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "Where does your sister lives now?", "right": "Where does your sister live now?", "why": "助動詞 does 已表現第三人稱單數，主要動詞要用原形。"},
        {"wrong": "Do you know where does Ms. Wang live?", "right": "Do you know where Ms. Wang lives?", "why": "間接問句要用直述語序，不再借助 does。"},
        {"wrong": "How often you go to the gym?", "right": "How often do you go to the gym?", "why": "Wh- 問句需要助動詞 do，不能直接接主詞。"},
        {"wrong": "She is never late, isn't she?", "right": "She is never late, is she?", "why": "never 使整句為否定意義，所以附加問句用肯定形式。"},
        {"wrong": "Let's take a break, won't we?", "right": "Let's take a break, shall we?", "why": "Let's 的附加問句固定用 shall we。"},
        {"wrong": "I'm late again, amn't I?", "right": "I'm late again, aren't I?", "why": "I am 的附加問句固定用 aren't I。"}
      ]
    },
    {
      "type": "tip",
      "body": "做附加問句題只看三件事：**① 前句是肯定還是否定（含 never, hardly, nobody）？② 前句的助動詞是什麼（沒有就用 do/does/did）？③ 主詞換成代名詞（there 保持不變）。** 做間接問句題，只要看到 know / tell / wonder / ask / sure，後面就用**直述語序**。"
    }
  ],
  "questions": [
    {"id": "questions-tags-01", "type": "choice", "q": "___ you like coffee?", "options": ["Are", "Do", "Does", "Is"], "answer": 1, "explain": "like 是一般動詞，主詞 you 搭配助動詞 Do。Are 與 Is 是 be 動詞，不能搭配 like；Does 用於第三人稱單數。", "zh": "你喜歡咖啡嗎？"},
    {"id": "questions-tags-02", "type": "choice", "q": "Where ___ she work?", "options": ["is", "has", "does", "do"], "answer": 2, "explain": "she 是第三人稱單數，一般動詞 work 的問句用 does。do 用於複數與 I/you；is 和 has 後面不能接原形 work。", "zh": "她在哪裡工作？"},
    {"id": "questions-tags-03", "type": "choice", "q": "You are a student, ___?", "options": ["aren't you", "are you", "don't you", "isn't you"], "answer": 0, "explain": "肯定句用否定附加問句，且助動詞與前句一致 (are)，故為 aren't you。are you 是肯定附加問句；don't you 的助動詞不一致；isn't you 的 be 動詞與主詞不一致。", "zh": "你是學生，對嗎？"},
    {"id": "questions-tags-04", "type": "choice", "q": "He doesn't smoke, ___?", "options": ["doesn't he", "does he", "is he", "does not he"], "answer": 1, "explain": "否定句用肯定附加問句，助動詞與前句一致，所以是 does he。doesn't he 是否定形式；is he 助動詞不一致；does not he 語序錯誤。", "zh": "他不抽菸，對吧？"},
    {"id": "questions-tags-05", "type": "choice", "q": "Who ___ the window?", "options": ["broke", "did broken", "did broke", "was broke"], "answer": 0, "explain": "Who 是主詞時不需 do，語序與直述句相同，所以用 broke。did broken、did broke 助動詞後的動詞形式錯誤；was broke 被動語態形式錯誤。", "zh": "誰打破了窗戶？"},
    {"id": "questions-tags-06", "type": "choice", "q": "Do you know where ___?", "options": ["does the post office", "the post office does", "is the post office", "the post office is"], "answer": 3, "explain": "間接問句用直述語序：where + 主詞 + be。其他選項不是直述語序，或缺少必要的動詞。", "zh": "你知道郵局在哪裡嗎？"},
    {"id": "questions-tags-07", "type": "choice", "q": "Let's go for a walk, ___?", "options": ["will we", "don't we", "let we", "shall we"], "answer": 3, "explain": "Let's 開頭的句子，附加問句固定用 shall we。will we 與 don't we 不合規則；let we 不是附加問句形式。", "zh": "我們去散步吧，好嗎？"},
    {"id": "questions-tags-08", "type": "choice", "q": "Open the door, ___?", "options": ["do you", "will you", "aren't you", "shall we"], "answer": 1, "explain": "祈使句的附加問句通常用 will you（也可用 won't you 等客氣說法）。do you 與 aren't you 與前句不一致；shall we 用於 Let's。", "zh": "把門打開，好嗎？"},
    {"id": "questions-tags-09", "type": "choice", "q": "I'm late again, ___?", "options": ["am I", "isn't I", "aren't I", "don't I"], "answer": 2, "explain": "I am 的否定附加問句固定用 aren't I。am I 為肯定形式；isn't I 與 don't I 都與主詞不一致。", "zh": "我又遲到了，對吧？"},
    {"id": "questions-tags-10", "type": "choice", "q": "Nobody called me while I was out, ___?", "options": ["did it", "was it", "did they", "didn't they"], "answer": 2, "explain": "Nobody 有否定意義，附加問句用肯定形式，主詞用代名詞 they，助動詞配過去式 called，所以是 did they。didn't they 是否定形式；did it 與 was it 的主詞或助動詞不對。", "zh": "我外出的時候沒有人打電話給我，對吧？"},
    {"id": "questions-tags-11", "type": "choice", "q": "I wonder how long ___ to get to the airport.", "options": ["it takes", "does it take", "take it", "it take"], "answer": 0, "explain": "I wonder 後面是間接問句，用直述語序 it takes。does it take 是直接問句語序；其餘選項語序或動詞形式錯誤。", "zh": "我在想到機場要花多久時間。"},
    {"id": "questions-tags-12", "type": "choice", "q": "There's a meeting this afternoon, ___?", "options": ["isn't it", "doesn't it", "hasn't there", "isn't there"], "answer": 3, "explain": "There's 是 There is，附加問句的主詞仍用 there，且助動詞用 isn't，所以是 isn't there。isn't it 與 doesn't it 的主詞或助動詞不對；hasn't there 語意與結構不符。", "zh": "今天下午有一場會議，對吧？"},
    {"id": "questions-tags-13", "type": "error", "q": "How [often] [you] [go] [to the gym]?", "answer": 1, "fix": "do you", "explain": "How often 的問句需要助動詞，應為 How often do you go to the gym?，所以 you 要改成 do you。", "zh": "你多久去一次健身房？"},
    {"id": "questions-tags-14", "type": "error", "q": "[Do] you [know] [where does Ms. Wang live] [now]?", "answer": 2, "fix": "where Ms. Wang lives", "explain": "Do you know 後面是間接問句，要用直述語序：where Ms. Wang lives，不再使用 does。", "zh": "你知道王小姐現在住在哪裡嗎？"},
    {"id": "questions-tags-15", "type": "error", "q": "[She] [is] [never] late, [isn't she]?", "answer": 3, "fix": "is she", "explain": "never 使句子具否定意義，附加問句應該用肯定形式 is she。", "zh": "她從不遲到，對吧？"},
    {"id": "questions-tags-16", "type": "error", "q": "[Let's] take a [short] break, [won't] [we]?", "answer": 2, "fix": "shall", "explain": "Let's 句型的附加問句固定用 shall we，所以 won't 要改成 shall。", "zh": "我們休息一下吧，好嗎？"}
  ]
},
"parallelism": {
  "id": "parallelism",
  "title": "平行結構",
  "summary": "用 and、or、but、not only...but also 等連接的項目，詞性與形式必須一致。這是學測與多益文法／改錯題的高頻考點，也是寫作通順的關鍵。",
  "sections": [
    {
      "type": "text",
      "title": "什麼是平行結構",
      "body": "當你用**對等連接詞**（and、or、but）或**成對連接詞**（both...and、either...or、not only...but also）把兩個以上的項目連在一起時，這些項目的**文法形式要相同**：名詞配名詞、動詞 -ing 配動詞 -ing、不定詞配不定詞、子句配子句。\n- 單字對單字：quickly and quietly\n- 片語對片語：in the morning or in the evening\n- 子句對子句：She cooked, and he washed the dishes.\n平行結構讓句子節奏整齊、意思清楚；形式不一致時，讀起來會「歪掉」，考試也會直接當成錯誤。"
    },
    {
      "type": "pattern",
      "title": "基本公式",
      "items": [
        {"form": "A, B, and C（三項以上：最後一項前加 and）", "note": "A、B、C 要同詞性或同結構，例如 reading, writing, and speaking。"},
        {"form": "both A and B", "note": "A 與 B 形式相同；兩者都⋯⋯。"},
        {"form": "either A or B／neither A nor B", "note": "二選一／兩者皆非；A、B 形式相同。"},
        {"form": "not only A but also B", "note": "不但 A 而且 B；A、B 形式相同（not only 與 but also 都要放在同類成分前）。"},
        {"form": "A rather than B／prefer A to B", "note": "prefer 後的 A、B 要同形式，如 prefer walking to driving。"},
        {"form": "more／less／as ... than／as A as B", "note": "比較的兩端要對等：比較對象同類型。"}
      ]
    },
    {
      "type": "table",
      "title": "各種形式的平行對照",
      "columns": ["形式", "不平行（錯）", "平行（對）"],
      "rows": [
        ["動名詞", "I like swimming and to run.", "I like swimming and running."],
        ["不定詞", "She wants to travel and learning French.", "She wants to travel and (to) learn French."],
        ["形容詞", "The room is clean, quiet, and has a view.", "The room is clean, quiet, and bright."],
        ["名詞", "He is a teacher and writes novels.", "He is a teacher and a novelist."],
        ["片語", "in the morning or at night time", "in the morning or at night"],
        ["子句", "She said that she was tired and to go home.", "She said that she was tired and that she wanted to go home."]
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "My weekend plans are **sleeping late**, **cooking brunch**, and **meeting friends**.", "zh": "我的週末計畫是睡到自然醒、煮早午餐，還有和朋友見面。", "note": "三個動名詞並列。"},
        {"en": "The job requires you **to answer** calls, **(to) schedule** meetings, and **(to) update** the database.", "zh": "這份工作需要你接電話、安排會議並更新資料庫。", "note": "to 可以只寫第一個，後面省略，但形式仍是原形動詞。"},
        {"en": "The hotel is **clean**, **affordable**, and **close to the station**.", "zh": "這間旅館乾淨、價格實惠，而且離車站近。", "note": "形容詞與形容詞片語並列。"},
        {"en": "She is **not only** a skilled engineer **but also** a patient mentor.", "zh": "她不只是個技術純熟的工程師，也是個有耐心的導師。", "note": "兩端都是「a + 形容詞 + 名詞」。"},
        {"en": "You can **either** pay online **or** pay at the counter.", "zh": "你可以線上付款，或到櫃檯付款。", "note": "either 後與 or 後都是「動詞 + 受詞」。"},
        {"en": "**Neither** the manager **nor** the staff knew about the change.", "zh": "經理和員工都不知道這項更動。", "note": "neither...nor 連接兩個名詞；動詞與靠近的名詞一致（the staff）。"},
        {"en": "Taking the MRT is faster than **driving** in rush hour.", "zh": "尖峰時間搭捷運比開車快。", "note": "比較兩端都用動名詞。"},
        {"en": "I would rather **stay** home than **go** out in this rain.", "zh": "這種雨天我寧願待在家也不想出門。", "note": "would rather A than B：A、B 都用原形動詞。"},
        {"en": "She told us **that** the flight was late and **that** we should wait here.", "zh": "她告訴我們班機誤點了，也要我們在這裡等。", "note": "兩個 that 子句並列；第二個 that 可省略，但結構要是子句。"},
        {"en": "The tour includes **a visit to the museum**, **lunch at a local restaurant**, and **a boat ride on the river**.", "zh": "行程包括參觀博物館、在當地餐廳午餐，以及河上遊船。", "note": "三個名詞片語並列。"},
        {"en": "Our professor is **respected by students** and **admired by colleagues**.", "zh": "我們的教授受學生尊敬、同事敬佩。", "note": "兩個被動語態並列。"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆的地方",
      "body": "**1. 省略不等於不平行**：to、冠詞、介系詞、助動詞可以只寫第一次，後面省略，但意思上要能「套回去」。She wants to travel and learn French（= and to learn）合法；She wants to travel and learning French 不合法。\n**2. 介系詞要一致或可省略**：He is interested in music and in art，或 He is interested in music and art；但不能寫成 interested in music and to paint。\n**3. 兩個動詞共用受詞時，介系詞可能不同**：You must **apply for** and **pass** the test 不行；要寫 apply for the test and pass it，因為 apply 需要 for。\n**4. 並列的是「動作」還是「句子」？** 動詞共用同一個主詞時不加逗號：She opened the door and walked in。兩個完整子句用 and 連接時，可以加逗號：She opened the door, and the dog ran out。\n**5. 比較結構（than／as）**：被比較的兩個項目也要平行：The weather here is warmer than **that of** Taipei（不要寫成 warmer than Taipei，因為這是拿天氣和城市相比）。"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "She enjoys reading, to swim, and playing tennis.", "right": "She enjoys reading, swimming, and playing tennis.", "why": "enjoy 後面接動名詞，三個並列項都要用 -ing 形式。"},
        {"wrong": "The new manager is not only experienced but also he is friendly.", "right": "The new manager is not only experienced but also friendly.", "why": "not only 後是形容詞 experienced，but also 後也要是形容詞，不能突然改成子句。"},
        {"wrong": "You can either call us or to send an email.", "right": "You can either call us or send an email.", "why": "either 和 or 後面的動詞形式要相同，這裡都用原形動詞。"},
        {"wrong": "The price of this phone is higher than the old one.", "right": "The price of this phone is higher than that of the old one.", "why": "比較的是 the price 與 the price，不是 price 與 phone；用 that of 讓比較對象平行。"},
        {"wrong": "He likes hiking, camping, and to take photos of nature.", "right": "He likes hiking, camping, and taking photos of nature.", "why": "多項並列中最後一項最容易寫歪，要回頭檢查它和前面是否同形式。"}
      ]
    },
    {
      "type": "tip",
      "title": "考試技巧",
      "body": "看到 and、or、but、than、as、not only...but also、either...or、both...and，先**圈起兩邊的成分**，比較詞性與形式。改錯題通常把**最後一項**或 **but also／or／nor 之後**改成不同形式；選擇題則看選項中哪一個和前面並列項「長得一樣」。再補一招：先找到 and 前一個項目的形式（如 -ing），答案幾乎一定與它相同。"
    }
  ],
  "questions": [
    {"id": "parallelism-01", "type": "choice", "q": "She likes swimming, hiking, and ___.", "options": ["to read", "reading", "read", "reads"], "answer": 1, "explain": "likes 後的並列項前兩項是 swimming、hiking（動名詞），第三項也要用動名詞 reading。其他形式不平行。", "zh": "她喜歡游泳、健行和閱讀。"},
    {"id": "parallelism-02", "type": "choice", "q": "Both the manager ___ the assistant attended the meeting.", "options": ["or", "nor", "and", "but"], "answer": 2, "explain": "both 必須與 and 搭配成 both...and。or、nor 分別對應 either、neither；but 不成對。", "zh": "經理和助理都出席了會議。"},
    {"id": "parallelism-03", "type": "choice", "q": "The new manager is not only experienced but also ___.", "options": ["friendly", "friendliness", "friend", "friendlily"], "answer": 0, "explain": "not only 後是形容詞 experienced，but also 後也要形容詞，所以用 friendly。friendliness、friend 是名詞；friendlily 不是常用字。", "zh": "新經理不但經驗豐富，而且很友善。"},
    {"id": "parallelism-04", "type": "choice", "q": "Neither my brother ___ my sister can drive.", "options": ["or", "and", "but", "nor"], "answer": 3, "explain": "neither 要和 nor 配對。or 配 either，and 配 both，but 配 not only...but also。", "zh": "我哥哥和姊姊都不會開車。"},
    {"id": "parallelism-05", "type": "choice", "q": "Her hobbies are playing the piano, taking photos, and ___ new recipes.", "options": ["trying", "try", "to try", "tried"], "answer": 0, "explain": "前兩項是 playing、taking（動名詞），第三項需平行，用 trying。", "zh": "她的興趣是彈鋼琴、拍照和嘗試新食譜。"},
    {"id": "parallelism-06", "type": "choice", "q": "The hotel offers free breakfast, a swimming pool, and ___.", "options": ["helpfully", "the staff is helpful", "staff helps", "helpful staff"], "answer": 3, "explain": "前面是名詞片語 free breakfast、a swimming pool，最後也要名詞片語 helpful staff。其餘選項是副詞或子句，不平行。", "zh": "這間旅館提供免費早餐、游泳池和親切的服務人員。"},
    {"id": "parallelism-07", "type": "choice", "q": "Ms. Lin is not only a talented designer ___ a patient teacher.", "options": ["as well as", "but also", "besides", "or also"], "answer": 1, "explain": "固定句型 not only A but also B。其餘選項不能和 not only 搭配。", "zh": "林小姐不只是有才華的設計師，也是有耐心的老師。"},
    {"id": "parallelism-08", "type": "choice", "q": "I would rather stay home than ___ out in this rain.", "options": ["go", "going", "to go", "went"], "answer": 0, "explain": "would rather A than B，A、B 都用原形動詞。stay 是原形，所以後面用 go。", "zh": "這種雨天我寧願待在家也不想出門。"},
    {"id": "parallelism-09", "type": "choice", "q": "The report was clear, concise, and ___.", "options": ["it was useful", "usefully", "useful", "use"], "answer": 2, "explain": "clear、concise 是形容詞，第三項也用形容詞 useful。usefully 是副詞，use 是名詞／動詞。", "zh": "這份報告清楚、簡潔又實用。"},
    {"id": "parallelism-10", "type": "choice", "q": "Taking the MRT is faster than ___ a bus in rush hour.", "options": ["take", "taking", "taken", "takes"], "answer": 1, "explain": "than 前是動名詞主詞 Taking the MRT，被比較的另一端也要動名詞 taking a bus。", "zh": "尖峰時間搭捷運比搭公車快。"},
    {"id": "parallelism-11", "type": "choice", "q": "The director asked us to submit the form, ___ the fee, and attend the briefing.", "options": ["paying", "paid", "pays", "pay"], "answer": 3, "explain": "asked us to submit..., (to) pay..., and (to) attend...：三項都是不定詞，to 可省略，後兩項用原形 pay、attend。", "zh": "主任要求我們繳交表格、付費並參加說明會。"},
    {"id": "parallelism-12", "type": "choice", "q": "The tour includes not only a visit to the museum but also ___.", "options": ["a dinner at a local restaurant", "to have dinner at a local restaurant", "having dinner at a local restaurant", "dinner is served at a local restaurant"], "answer": 0, "explain": "not only 後是名詞片語 a visit to the museum，but also 後也要名詞片語。其餘選項是不定詞、動名詞或子句，形式不平行。", "zh": "這趟行程不只參觀博物館，還包含在當地餐廳的晚餐。"},
    {"id": "parallelism-13", "type": "error", "q": "She enjoys [reading] novels, [to watch] movies, and [going] to concerts [on weekends].", "answer": 1, "fix": "watching", "explain": "enjoy 後接動名詞，並列項要平行：reading、watching、going。to watch 不平行。", "zh": "她週末喜歡看小說、看電影和去聽演唱會。"},
    {"id": "parallelism-14", "type": "error", "q": "Our new coworker is [not only] [intelligent] [but also] [works hard] every day.", "answer": 3, "fix": "hardworking", "explain": "not only 後是形容詞 intelligent，but also 後也要形容詞 hardworking，而不是動詞片語 works hard。", "zh": "我們的新同事不但聰明，而且每天都很努力。"},
    {"id": "parallelism-15", "type": "error", "q": "You can [either] pay online [or] [to pay] at the counter [before Friday].", "answer": 2, "fix": "pay", "explain": "either pay ... or pay ...：兩端都用原形動詞，to pay 與 pay 不平行。", "zh": "你可以在週五前線上付款，或到櫃檯付款。"},
    {"id": "parallelism-16", "type": "error", "q": "The manager asked us [to finish] the report, [to update] the schedule, and [sending] it to the client [by noon].", "answer": 2, "fix": "to send", "explain": "asked us to finish, to update, and to send：三個不定詞並列，sending 破壞平行（或寫成 send，to 省略）。", "zh": "經理要求我們完成報告、更新時程表，並在中午前把它寄給客戶。"}
  ]
},
"present-tenses": {
  "id": "present-tenses",
  "title": "現在簡單式與現在進行式",
  "summary": "學會分辨「習慣、事實」與「此刻正在進行」兩種現在時態，並掌握不能用進行式的狀態動詞。這是所有時態的基礎，也是學測與多益最常見的送分題。",
  "sections": [
    {
      "type": "text",
      "title": "核心概念：兩種「現在」",
      "body": "英文的「現在」有兩種不同的意思：\n- **現在簡單式（Present Simple）**：說的是「一直如此」的事——習慣、事實、狀態、時刻表。\n- **現在進行式（Present Continuous）**：說的是「說話當下正在發生」或「這一陣子暫時在做」的事。\n簡單式看的是「整體、常態」，進行式看的是「過程、暫時」。"
    },
    {
      "type": "pattern",
      "title": "句型公式",
      "items": [
        {"form": "肯定：S + V(s/es)", "note": "主詞是第三人稱單數（he, she, it, 單數名詞）時，動詞加 -s 或 -es。"},
        {"form": "否定：S + do/does + not + 原形V", "note": "does 已經帶走 -s，後面的動詞要回到原形：She doesn't like coffee."},
        {"form": "疑問：Do/Does + S + 原形V ...?", "note": "Does he work here? 不可寫成 Does he works here?"},
        {"form": "肯定：S + am/is/are + V-ing", "note": "I am working. / She is working. / They are working."},
        {"form": "否定：S + am/is/are + not + V-ing", "note": "He isn't listening."},
        {"form": "疑問：Am/Is/Are + S + V-ing ...?", "note": "Are you waiting for someone?"}
      ]
    },
    {
      "type": "table",
      "title": "用法與時間線索對照",
      "columns": ["", "現在簡單式", "現在進行式"],
      "rows": [
        ["基本意義", "習慣、事實、常態", "此刻正在進行、暫時的狀況"],
        ["常見時間線索", "always, usually, often, sometimes, never, every day, on Mondays, once a week", "now, right now, at the moment, today, this week, these days, Look!, Listen!"],
        ["其他用法", "科學事實、時刻表（The train leaves at 6.）、故事或新聞標題", "已安排好的近期計畫（I'm meeting Amy tonight.）、抱怨（He is always losing his keys!）"],
        ["例句", "She walks to work.", "She is walking to work today because her car is broken."]
      ]
    },
    {
      "type": "table",
      "title": "第三人稱單數的拼法",
      "columns": ["規則", "例子"],
      "rows": [
        ["一般動詞直接加 -s", "work → works, read → reads"],
        ["字尾是 s, sh, ch, x, o → 加 -es", "watch → watches, go → goes, fix → fixes"],
        ["子音 + y → 去 y 加 -ies", "study → studies, carry → carries"],
        ["母音 + y → 直接加 -s", "play → plays, enjoy → enjoys"],
        ["不規則", "have → has"]
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "My brother **goes** to school by bus every day.", "zh": "我弟弟每天搭公車上學。", "note": "every day 表示習慣"},
        {"en": "Water **boils** at 100 degrees Celsius.", "zh": "水在攝氏一百度沸騰。", "note": "科學事實用簡單式"},
        {"en": "Be quiet! The students **are taking** an exam.", "zh": "安靜！學生們正在考試。"},
        {"en": "Our flight **leaves** at 7:45 a.m. tomorrow.", "zh": "我們的班機明天早上七點四十五分起飛。", "note": "時刻表用簡單式表示未來"},
        {"en": "I **am meeting** a client at three this afternoon.", "zh": "我今天下午三點要和客戶見面。", "note": "已安排好的計畫用進行式"},
        {"en": "She **doesn't drink** coffee in the evening.", "zh": "她晚上不喝咖啡。"},
        {"en": "**Does** your sister **work** in Taipei?", "zh": "你姊姊在台北工作嗎？"},
        {"en": "I usually **take** the MRT, but today I **am driving** because of the rain.", "zh": "我通常搭捷運，但今天因為下雨我開車。", "note": "同句中對比「常態」與「暫時」"},
        {"en": "This soup **tastes** delicious.", "zh": "這碗湯嚐起來很好喝。", "note": "感官動詞 taste 表狀態，用簡單式"},
        {"en": "He **is** always **leaving** his umbrella on the train!", "zh": "他老是把傘忘在火車上！", "note": "always + 進行式表示不滿或抱怨"},
        {"en": "Prices **are rising** quickly these days.", "zh": "最近物價上漲得很快。", "note": "these days 表示這陣子的趨勢"},
        {"en": "The tour guide **speaks** three languages.", "zh": "這位導遊會說三種語言。"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆：狀態動詞通常不用進行式",
      "body": "表示「狀態、感受、想法、擁有」的動詞，通常用簡單式，即使正在發生也不用進行式：\n- **想法／認知**：know, understand, believe, think（認為）, remember, forget\n- **喜好／感受**：like, love, hate, want, need, prefer\n- **擁有／關係**：have（擁有）, own, belong, belong to, cost, mean\n- **感官狀態**：see, hear, smell, taste, seem, sound, look（看起來）\n錯：I am knowing the answer.　對：I know the answer.\n\n**有些動詞兩種都可以，但意思不同**：\n- I **have** a car.（擁有）／ I **am having** lunch.（吃，動作）\n- I **think** he is right.（認為）／ I **am thinking** about my trip.（正在思考）\n- She **is** kind.（性格）／ She **is being** rude today.（刻意表現，暫時）\n另外，I'm loving it. 之類的說法在廣告或口語中偶爾出現，但考試仍以 love 用簡單式為標準答案。"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "She don't like spicy food.", "right": "She doesn't like spicy food.", "why": "第三人稱單數的助動詞要用 doesn't，不能用 don't。"},
        {"wrong": "Does he plays the guitar?", "right": "Does he play the guitar?", "why": "有 does 以後，主要動詞回到原形，不再加 -s。"},
        {"wrong": "I am wanting a new phone.", "right": "I want a new phone.", "why": "want 是狀態動詞，不用進行式。"},
        {"wrong": "Look! It rains.", "right": "Look! It is raining.", "why": "Look!、Listen!、now 等線索表示當下正在發生，要用進行式。"},
        {"wrong": "My father go to work at seven every morning.", "right": "My father goes to work at seven every morning.", "why": "主詞 my father 是第三人稱單數，動詞要加 -es。"}
      ]
    },
    {
      "type": "tip",
      "title": "考試技巧",
      "body": "先找時間線索：always / usually / every ... 選簡單式；now / at the moment / Look! / Listen! 選進行式。看到 know, like, want, need, understand, belong 等狀態動詞，直接排除進行式。若句中出現 does/doesn't，立刻檢查後面的動詞是不是原形。"
    }
  ],
  "questions": [
    {"id": "present-tenses-01", "type": "choice", "q": "My brother ___ to school by bus every day.", "options": ["go", "goes", "is going", "going"], "answer": 1, "explain": "every day 表示習慣，用現在簡單式；my brother 是第三人稱單數，動詞加 -es。go 缺少 -es；is going 是進行式，與 every day 不搭；going 不能單獨當動詞。", "zh": "我弟弟每天搭公車上學。"},
    {"id": "present-tenses-02", "type": "choice", "q": "Be quiet! The students ___ an exam now.", "options": ["take", "took", "are taken", "are taking"], "answer": 3, "explain": "Be quiet! 和 now 表示此刻正在進行，用現在進行式 are taking。take 是習慣用法；took 是過去式；are taken 是被動，意思不通。", "zh": "安靜！學生們現在正在考試。"},
    {"id": "present-tenses-03", "type": "choice", "q": "Water ___ at 100 degrees Celsius.", "options": ["boils", "is boiling", "boiled", "boil"], "answer": 0, "explain": "科學事實用現在簡單式，water 是第三人稱單數所以加 -s。is boiling 指當下正在沸騰；boiled 是過去式；boil 缺少 -s。", "zh": "水在攝氏一百度沸騰。"},
    {"id": "present-tenses-04", "type": "choice", "q": "I ___ what you mean. Could you say it again?", "options": ["am not understanding", "not understand", "don't understand", "doesn't understand"], "answer": 2, "explain": "understand 是狀態動詞，不用進行式，否定用 don't understand。not understand 缺助動詞；主詞 I 不能搭配 doesn't。", "zh": "我不懂你的意思，可以再說一次嗎？"},
    {"id": "present-tenses-05", "type": "choice", "q": "___ your sister ___ coffee in the morning?", "options": ["Do / drink", "Does / drink", "Does / drinks", "Is / drink"], "answer": 1, "explain": "your sister 是第三人稱單數，疑問句用 Does，後面動詞用原形 drink。Do 與主詞不一致；Does 之後不可再加 -s；Is 後面不能接原形動詞。", "zh": "你姊姊早上喝咖啡嗎？"},
    {"id": "present-tenses-06", "type": "choice", "q": "Our flight ___ at 7:45 a.m. tomorrow according to the timetable.", "options": ["left", "has left", "leaving", "leaves"], "answer": 3, "explain": "按照時刻表固定的行程，用現在簡單式表示未來，主詞 our flight 為第三人稱單數，故用 leaves。left 與 has left 是過去與完成；leaving 單獨使用不能當動詞。", "zh": "根據時刻表，我們的班機明天早上七點四十五分起飛。"},
    {"id": "present-tenses-07", "type": "choice", "q": "Ken usually ___ his lunch to school, but today he ___ at the cafeteria.", "options": ["brings / is eating", "is bringing / eats", "brings / eats", "bring / is eating"], "answer": 0, "explain": "usually 表示習慣，用簡單式 brings；but today 表示暫時的改變，用進行式 is eating。其他選項時態搭配顛倒，或 bring 缺少 -s。", "zh": "Ken 通常帶午餐去學校，但今天他在餐廳吃。"},
    {"id": "present-tenses-08", "type": "choice", "q": "She ___ her homework at the moment, so she can't answer the phone.", "options": ["does", "do", "is doing", "doing"], "answer": 2, "explain": "at the moment 表示現在正在進行，用 is doing。does 是習慣用法；do 與主詞不一致；doing 前面缺少 be 動詞。", "zh": "她現在正在寫功課，所以不能接電話。"},
    {"id": "present-tenses-09", "type": "choice", "q": "This soup ___ delicious. What's in it?", "options": ["is tasting", "tastes", "taste", "tasted"], "answer": 1, "explain": "taste 作連綴動詞（嚐起來）是狀態動詞，用簡單式，soup 為單數所以加 -s。is tasting 不自然；taste 缺 -s；tasted 是過去式，但問句 What's in it? 顯示是現在。", "zh": "這碗湯嚐起來很美味，裡面放了什麼？"},
    {"id": "present-tenses-10", "type": "choice", "q": "My cousin ___ for a software company, but this month he ___ in the Tainan office.", "options": ["work / is working", "is working / works", "works / works", "works / is working"], "answer": 3, "explain": "第一格是一般的工作狀況，用簡單式 works；第二格 this month 表示暫時的安排，用進行式 is working。work 缺 -s；其他選項時態配置相反或沒有對比。", "zh": "我表哥在一家軟體公司上班，但這個月他暫時在台南辦公室工作。"},
    {"id": "present-tenses-11", "type": "choice", "q": "Mark ___ his keys! It's so annoying.", "options": ["is always losing", "always lose", "always is losing", "has always lose"], "answer": 0, "explain": "always 搭配進行式可表示對重複行為的不滿，句型為 is always + V-ing。always lose 缺 -s；always is losing 副詞位置不對；has always lose 動詞形態錯誤。", "zh": "Mark 老是弄丟鑰匙！真的很煩。"},
    {"id": "present-tenses-12", "type": "choice", "q": "Right now I ___ a book about Taiwan's history, and I ___ it a lot.", "options": ["read / like", "am reading / am liking", "am reading / like", "read / am liking"], "answer": 2, "explain": "Right now 表示正在進行，用 am reading；like 是狀態動詞，不用進行式，故用 like。其他選項不是第一格用簡單式就是第二格誤用進行式。", "zh": "我現在正在讀一本關於台灣歷史的書，而且非常喜歡。"},
    {"id": "present-tenses-13", "type": "error", "q": "My sister [is wanting] a new phone [because] her old one [is] [broken].", "answer": 0, "fix": "wants", "explain": "want 是狀態動詞，不用進行式，應改為簡單式 wants。", "zh": "我姊姊想要一支新手機，因為她的舊手機壞了。"},
    {"id": "present-tenses-14", "type": "error", "q": "[Every morning] my father [get] up at six and [reads] the [newspaper].", "answer": 1, "fix": "gets", "explain": "my father 是第三人稱單數，動詞要加 -s，應為 gets。", "zh": "每天早上我爸爸六點起床並看報紙。"},
    {"id": "present-tenses-15", "type": "error", "q": "My parents [live] in Kaohsiung, [but] right now they [visit] my aunt [in Hualien].", "answer": 2, "fix": "are visiting", "explain": "right now 表示正在進行，應用現在進行式 are visiting。live 表示長期居住，用簡單式正確。", "zh": "我父母住在高雄，但現在他們正在花蓮拜訪我阿姨。"},
    {"id": "present-tenses-16", "type": "error", "q": "Excuse me, [do] you [know] where the library [is]? I [look] for a book.", "answer": 3, "fix": "am looking", "explain": "說話當下正在尋找，應用現在進行式 am looking；其餘三處 do you know、where the library is（間接問句用肯定語序）都正確。", "zh": "不好意思，你知道圖書館在哪裡嗎？我在找一本書。"}
  ]
},
"past-tenses": {
  "id": "past-tenses",
  "title": "過去簡單式與過去進行式",
  "summary": "學會用過去簡單式敘述已經結束的事件，用過去進行式描述過去某一刻正在進行的背景動作，並能處理 when / while 的搭配。敘事、閱讀測驗與克漏字都離不開這兩個時態。",
  "sections": [
    {
      "type": "text",
      "title": "核心概念：事件 vs. 背景",
      "body": "- **過去簡單式（Past Simple）**：過去某個時間點發生、已經結束的動作或狀態，也可以表示過去的習慣，或按順序發生的一連串事件。\n- **過去進行式（Past Continuous）**：過去某一時刻「正在進行」的動作，通常是故事的背景，常被另一個較短的動作打斷。\n可以把過去進行式想成一條長線，過去簡單式想成線上的一個點：**I was cooking（長線）when the phone rang（點）.**"
    },
    {
      "type": "pattern",
      "title": "句型公式",
      "items": [
        {"form": "肯定：S + V-ed / 不規則過去式", "note": "walked, studied, went, bought, saw"},
        {"form": "否定：S + did not (didn't) + 原形V", "note": "did 已經表達過去，後面動詞用原形：He didn't go."},
        {"form": "疑問：Did + S + 原形V ...?", "note": "Did you see the match? 不能寫 Did you saw。"},
        {"form": "S + was/were + V-ing", "note": "I/he/she/it was；you/we/they were"},
        {"form": "S + was/were + not + V-ing", "note": "They weren't listening."},
        {"form": "Was/Were + S + V-ing ...?", "note": "Were you sleeping when I called?"}
      ]
    },
    {
      "type": "table",
      "title": "用法與時間線索對照",
      "columns": ["", "過去簡單式", "過去進行式"],
      "rows": [
        ["基本意義", "已結束的動作、按順序的事件、過去習慣", "過去某時刻正在進行的動作、背景描述"],
        ["常見時間線索", "yesterday, last night, last year, in 2019, two days ago, when I was ten", "at 8 p.m. last night, at that time, all evening, while ..."],
        ["與另一動作搭配", "短動作（被打斷者）：when the phone rang", "長動作（背景）：I was sleeping"],
        ["例句", "I watched a movie last night.", "I was watching a movie at 9 p.m. last night."]
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "We **went** to Japan for our holiday last summer.", "zh": "我們去年夏天去日本度假。"},
        {"en": "She **didn't pass** the driving test the first time.", "zh": "她第一次沒有通過駕照考試。"},
        {"en": "**Did** you **see** the typhoon news this morning?", "zh": "你今天早上有看到颱風的新聞嗎？"},
        {"en": "While I **was waiting** for the bus, it started to rain.", "zh": "我在等公車的時候，開始下雨了。", "note": "while 後接長動作，主要子句是被打斷的短動作"},
        {"en": "When the teacher **walked** in, the students **were chatting**.", "zh": "老師走進來時，學生們正在聊天。", "note": "短動作 walked 發生時，長動作 were chatting 已在進行"},
        {"en": "He **opened** the laptop, **checked** his email, and **started** working.", "zh": "他打開筆電、查看電子郵件，然後開始工作。", "note": "連續發生的動作都用簡單式"},
        {"en": "At 8 p.m. yesterday, I **was having** dinner with my parents.", "zh": "昨晚八點，我正在和爸媽吃晚餐。", "note": "指定過去時刻正在做某事"},
        {"en": "Mei **broke** her arm while she **was skiing** in Hokkaido.", "zh": "Mei 在北海道滑雪時摔斷了手臂。"},
        {"en": "I **was studying** and my sister **was watching** TV, so the house was quiet.", "zh": "我在念書，姊姊在看電視，所以家裡很安靜。", "note": "兩個同時進行的背景動作可並列進行式"},
        {"en": "When I was a child, we **visited** my grandparents every weekend.", "zh": "我小時候，我們每個週末都會去看爺爺奶奶。", "note": "過去的習慣"},
        {"en": "The colleagues **were arguing** loudly when the manager **entered** the meeting room.", "zh": "經理走進會議室時，同事們正在大聲爭論。"},
        {"en": "Mr. Lin **founded** the company in 1998.", "zh": "林先生在 1998 年創辦了這家公司。"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆：when / while、與其他時態的區別",
      "body": "- **while** 通常接過去進行式（長動作）：While I was cooking, the phone rang.\n- **when** 後面若接短動作用簡單式：When the phone rang, I was cooking.　when 後面也可接進行式表示「那時正在……」。\n- 一連串依序發生的動作要用簡單式，不用進行式：She stood up, took her bag and left.\n- **狀態動詞**（know, like, want, believe 等）過去式通常不用進行式：I knew the answer.（不說 I was knowing）\n- 過去簡單式有明確的過去時間，與**現在完成式**不同：I lost my wallet yesterday.（不能用 have lost）\n- 過去簡單式只說「發生過」，不強調過程；過去進行式強調「當時還沒結束」：I read the report this morning（讀完了）／ I was reading the report this morning（讀到一半，可能沒讀完）。"
    },
    {
      "type": "table",
      "title": "規則動詞 -ed 的拼法",
      "columns": ["規則", "例子"],
      "rows": [
        ["一般動詞加 -ed", "work → worked, visit → visited"],
        ["字尾 e 只加 -d", "live → lived, arrive → arrived"],
        ["子音 + y → 去 y 加 -ied", "study → studied, carry → carried"],
        ["短母音 + 單子音，重複字尾再加 -ed", "stop → stopped, plan → planned"],
        ["不規則（需背誦）", "go → went, buy → bought, break → broke, eat → ate"]
      ]
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "I didn't went to school yesterday.", "right": "I didn't go to school yesterday.", "why": "有 didn't 之後，動詞要回到原形。"},
        {"wrong": "Did you saw the movie last night?", "right": "Did you see the movie last night?", "why": "疑問句的 Did 已經表示過去，主要動詞用原形。"},
        {"wrong": "I have lost my wallet yesterday.", "right": "I lost my wallet yesterday.", "why": "yesterday 這種明確過去時間不能與現在完成式連用。"},
        {"wrong": "When I was getting home, my mother cooked dinner.", "right": "When I got home, my mother was cooking dinner.", "why": "到家是瞬間動作用簡單式；媽媽煮飯是背景動作，用進行式。"},
        {"wrong": "I was knowing his name at that time.", "right": "I knew his name at that time.", "why": "know 是狀態動詞，不用進行式。"}
      ]
    },
    {
      "type": "tip",
      "title": "考試技巧",
      "body": "看到 yesterday, last ..., ... ago, in 2015 等明確過去時間，選過去簡單式。看到 while 或 at + 時刻（at 9 p.m. last night）選過去進行式。一句話中同時有兩個動作時，先判斷哪一個是「背景（長）」、哪一個是「打斷（短）」：背景用 was/were + V-ing，打斷用過去式。"
    }
  ],
  "questions": [
    {"id": "past-tenses-01", "type": "choice", "q": "We ___ to Japan for our holiday last summer.", "options": ["go", "went", "are going", "have gone"], "answer": 1, "explain": "last summer 是明確的過去時間，用過去簡單式 went。go 是現在式；are going 是進行式；have gone 是現在完成式，不能搭配明確的過去時間。", "zh": "我們去年夏天去日本度假。"},
    {"id": "past-tenses-02", "type": "choice", "q": "___ you ___ TV when I called you last night?", "options": ["Did / watch", "Do / watch", "Were / watch", "Were / watching"], "answer": 3, "explain": "詢問過去某個時刻是否正在進行某事，用過去進行式 Were you watching。Did you watch 會變成問「有沒有看過」，與 when I called 的搭配不符；Were 後面不能接原形。", "zh": "我昨晚打電話給你時，你正在看電視嗎？"},
    {"id": "past-tenses-03", "type": "choice", "q": "Mr. Lin ___ the company in 1998.", "options": ["founded", "was founding", "has founded", "founds"], "answer": 0, "explain": "in 1998 是明確過去時間，且動作已完成，用過去簡單式 founded。was founding 強調過程，不適合；has founded 不能搭配 in 1998；founds 是現在式。", "zh": "林先生在 1998 年創辦了這家公司。"},
    {"id": "past-tenses-04", "type": "choice", "q": "While I ___ the news, the lights suddenly went out.", "options": ["watch", "watched", "was watching", "have watched"], "answer": 2, "explain": "while 引導正在進行的背景動作，用過去進行式 was watching；went out 是打斷的短動作，用簡單式。", "zh": "我正在看新聞時，燈突然熄了。"},
    {"id": "past-tenses-05", "type": "choice", "q": "He ___ the exam yesterday because he didn't study.", "options": ["didn't passed", "didn't pass", "doesn't pass", "wasn't pass"], "answer": 1, "explain": "否定過去式為 didn't + 原形動詞，所以是 didn't pass。didn't passed 重複使用過去式；doesn't pass 是現在式；wasn't pass 文法錯誤。", "zh": "他昨天沒有通過考試，因為他沒有念書。"},
    {"id": "past-tenses-06", "type": "choice", "q": "I ___ my wallet on the train yesterday, so I called the station.", "options": ["lose", "have lost", "was losing", "lost"], "answer": 3, "explain": "yesterday 是明確的過去時間，且遺失是已發生的單一事件，用過去簡單式 lost。have lost 不能與 yesterday 連用；was losing 不合邏輯；lose 是現在式。", "zh": "我昨天把錢包忘在火車上，所以打電話給車站。"},
    {"id": "past-tenses-07", "type": "choice", "q": "While Peter ___ in the park, he saw an old friend.", "options": ["was jogging", "is jogging", "has jogged", "jog"], "answer": 0, "explain": "while 後面接過去進行式，表示看到朋友時他正在慢跑。is jogging 是現在進行式；has jogged 是現在完成式；jog 是原形，與 Peter 主詞不合。", "zh": "Peter 在公園慢跑時，遇見了一位老朋友。"},
    {"id": "past-tenses-08", "type": "choice", "q": "The phone rang while I ___ a shower.", "options": ["take", "took", "was taking", "have taken"], "answer": 2, "explain": "while 與 rang 並用，表示洗澡是被打斷的背景動作，用 was taking。take 是現在式；took 無法表示正在進行；have taken 是現在完成式。", "zh": "我在洗澡時，電話響了。"},
    {"id": "past-tenses-09", "type": "choice", "q": "They ___ married in 2015 and have lived here since.", "options": ["get", "got", "were getting", "have got"], "answer": 1, "explain": "in 2015 是過去的一個時間點，結婚是已完成的事件，用過去簡單式 got。get 是現在式；were getting 強調過程，不合語意；have got 不能搭配 in 2015。", "zh": "他們在 2015 年結婚，並從那時起一直住在這裡。"},
    {"id": "past-tenses-10", "type": "choice", "q": "When I looked out the window, it ___ heavily.", "options": ["rain", "rains", "has rained", "was raining"], "answer": 3, "explain": "我往窗外看的那一刻，雨正在下，這是背景狀態，用過去進行式 was raining。rain 是原形，與 it 不合；rains 是現在式；has rained 是現在完成式。", "zh": "我往窗外看時，雨正下得很大。"},
    {"id": "past-tenses-11", "type": "choice", "q": "Sara ___ the door, walked in, and turned on the light.", "options": ["opened", "was opening", "opens", "has opened"], "answer": 0, "explain": "三個動作依序發生，且與 walked, turned 平行，都用過去簡單式，所以是 opened。was opening 會破壞連續動作的結構；opens 與 has opened 時態不一致。", "zh": "Sara 打開門，走進去，然後開了燈。"},
    {"id": "past-tenses-12", "type": "choice", "q": "Mei ___ her leg while she was skiing last winter.", "options": ["breaks", "was breaking", "broke", "has broken"], "answer": 2, "explain": "while she was skiing 是背景動作，摔斷腿是被打斷的短事件，用過去簡單式 broke。was breaking 不能表示一次完成的結果；breaks 與 has broken 不符合 last winter 的時間。", "zh": "Mei 去年冬天滑雪時摔斷了腿。"},
    {"id": "past-tenses-13", "type": "error", "q": "She [go] to the night market [last Saturday] and [bought] some [snacks].", "answer": 0, "fix": "went", "explain": "last Saturday 是明確過去時間，且與 bought 並列，go 應改為過去式 went。", "zh": "她上星期六去逛夜市，買了一些小吃。"},
    {"id": "past-tenses-14", "type": "error", "q": "I [was cooking] dinner when my phone [was ringing], so I [stopped] [and answered it].", "answer": 1, "fix": "rang", "explain": "電話響是打斷煮飯的短事件，應用過去簡單式 rang，而不是 was ringing。", "zh": "我正在煮晚餐時手機響了，所以我停下來接電話。"},
    {"id": "past-tenses-15", "type": "error", "q": "My grandfather [worked] at a factory when he [was] young, but he [didn't liked] the [pay].", "answer": 2, "fix": "didn't like", "explain": "didn't 之後要用原形動詞，應為 didn't like。", "zh": "我爺爺年輕時在工廠工作，但他不喜歡那份薪水。"},
    {"id": "past-tenses-16", "type": "error", "q": "I [was waiting] for the bus [at the station] [when] I [was seeing] my old teacher.", "answer": 3, "fix": "saw", "explain": "看到老師是被打斷的瞬間事件，應用過去簡單式 saw；see 表示看見時也屬於感官動詞，通常不用進行式。", "zh": "我在車站等公車時，看到了我的舊老師。"}
  ]
},
"present-perfect": {
  "id": "present-perfect",
  "title": "現在完成式與完成進行式",
  "summary": "掌握現在完成式如何連結「過去」與「現在」，以及與過去簡單式、完成進行式的差別。for / since / already / yet / ever 等線索是學測與多益的高頻考點。",
  "sections": [
    {
      "type": "text",
      "title": "核心概念：過去與現在的連結",
      "body": "現在完成式談的是「過去發生、但與現在有關」的事，主要有三種用法：\n- **持續到現在的狀態或動作**：I have lived here for ten years.（現在仍住這裡）\n- **人生經驗（有沒有做過）**：Have you ever been to Japan?\n- **過去動作造成現在的結果**：I have lost my keys.（所以現在找不到）\n重點是「現在」：說話者關心的是現在的狀況，而不是事情何時發生。因此**不能**與 yesterday, last week, in 2015, ... ago 等明確過去時間連用。"
    },
    {
      "type": "pattern",
      "title": "句型公式",
      "items": [
        {"form": "S + have/has + p.p.", "note": "第三人稱單數用 has：She has finished."},
        {"form": "S + have/has + not + p.p.", "note": "haven't / hasn't"},
        {"form": "Have/Has + S + p.p. ...?", "note": "Have you eaten yet?"},
        {"form": "S + have/has + been + V-ing", "note": "完成進行式，強調動作持續的過程：I have been waiting for an hour."},
        {"form": "for + 一段時間；since + 起點時間", "note": "for two years / since 2022 / since I was a child"}
      ]
    },
    {
      "type": "table",
      "title": "常見時間副詞",
      "columns": ["副詞", "用法與位置", "例子"],
      "rows": [
        ["for / since", "for 接一段時間，since 接起點", "for three days / since Monday"],
        ["already", "肯定句，位於 have 之後或句尾，表示「已經」", "I have already eaten."],
        ["yet", "否定句、疑問句，通常放句尾", "She hasn't called yet. / Have you finished yet?"],
        ["just", "剛剛，位於 have 之後", "He has just left."],
        ["ever / never", "有沒有做過／從未", "Have you ever tried stinky tofu? / I have never flown."],
        ["so far / recently / lately", "到目前為止、最近", "I have read three books so far this month."],
        ["How long ...?", "問持續多久", "How long have you worked here?"]
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "She **has lived** in Taipei since 2018.", "zh": "她從 2018 年起就住在台北。"},
        {"en": "I **have known** Kevin for ten years.", "zh": "我認識 Kevin 十年了。", "note": "know 是狀態動詞，用完成式而非完成進行式"},
        {"en": "**Have** you ever **eaten** Korean fried chicken?", "zh": "你吃過韓式炸雞嗎？"},
        {"en": "I **haven't finished** the report yet.", "zh": "我還沒完成報告。"},
        {"en": "We **have just arrived** at the hotel.", "zh": "我們剛抵達飯店。"},
        {"en": "It's the first time I **have seen** such a beautiful sunset.", "zh": "這是我第一次看到這麼美的夕陽。", "note": "the first time + 現在完成式"},
        {"en": "Mr. Chen **has gone** to Singapore. He'll be back next week.", "zh": "陳先生去新加坡了，他下星期回來。", "note": "has gone 表示人現在不在這裡"},
        {"en": "I **have been** to Kyoto twice.", "zh": "我去過京都兩次。", "note": "have been to 表示去過並已回來"},
        {"en": "I **have been studying** English for two hours, so my head hurts.", "zh": "我已經念了兩小時的英文，所以頭很痛。", "note": "完成進行式強調持續過程與現在的影響"},
        {"en": "Why are your eyes red? — I **have been crying**.", "zh": "你的眼睛為什麼紅紅的？——我一直在哭。"},
        {"en": "Our company **has hired** twenty new employees this year.", "zh": "我們公司今年已經僱用了二十位新員工。", "note": "this year 尚未結束，視為與現在相連"},
        {"en": "How long **have** you **worked** for this company?", "zh": "你在這家公司工作多久了？"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆：與其他時態的比較",
      "body": "**1. 現在完成式 vs. 過去簡單式**\n- I **lived** in Tainan for five years.（現在已不住了，強調過去）\n- I **have lived** in Tainan for five years.（現在仍住，或影響到現在）\n- 有明確過去時間用過去式：I **saw** him **last night**.\n\n**2. have been to / have gone to**\n- She has been to Paris.（去過，人已回來）\n- She has gone to Paris.（人現在在巴黎或在途中）\n\n**3. 完成式 vs. 完成進行式**\n- 完成式強調「結果、次數、完成」：I have written three emails.\n- 完成進行式強調「過程、持續」：I have been writing emails all morning.\n- **狀態動詞**（know, like, have = 擁有, belong, be）不用進行式：I have known her for years.（不說 have been knowing）\n- lived / worked / taught 等動詞，在 for 或 since 之下，完成式與完成進行式意思幾乎相同。\n\n**4. since 的兩種接法**\n- since + 時間點：since 2019, since last Monday\n- since + 過去式子句：since I **moved** here（子句用過去式，主句用現在完成式）"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "I have seen him yesterday.", "right": "I saw him yesterday.", "why": "yesterday 是明確的過去時間，必須用過去簡單式。"},
        {"wrong": "She has lived here since three years.", "right": "She has lived here for three years.", "why": "一段時間用 for，起點時間才用 since。"},
        {"wrong": "I know him since 2015.", "right": "I have known him since 2015.", "why": "since 表示從過去持續到現在，主句要用現在完成式。"},
        {"wrong": "Have you finished already? — No, I haven't already.", "right": "Have you finished yet? — No, I haven't finished yet.", "why": "否定句與疑問句用 yet，already 用於肯定句。"},
        {"wrong": "I have been knowing her for years.", "right": "I have known her for years.", "why": "know 是狀態動詞，不用進行式。"}
      ]
    },
    {
      "type": "tip",
      "title": "考試技巧",
      "body": "看到 for + 一段時間、since、so far、yet、already、ever、never、recently 這類線索，優先考慮現在完成式；看到 yesterday、last ...、... ago、in + 過去年份，就一定是過去簡單式。若句子描述「結果可見的持續動作」（眼睛紅、全身是汗、手髒），常用完成進行式。另外，the first/second time ... 後面的子句用現在完成式。"
    }
  ],
  "questions": [
    {"id": "present-perfect-01", "type": "choice", "q": "She ___ in Taipei since 2018.", "options": ["lives", "has lived", "is living", "lived"], "answer": 1, "explain": "since 2018 表示從過去持續到現在，用現在完成式 has lived。lives 與 is living 無法表達持續的時間長度；lived 表示現在已經不住了。", "zh": "她從 2018 年起就住在台北。"},
    {"id": "present-perfect-02", "type": "choice", "q": "We ___ each other for ten years.", "options": ["know", "are knowing", "knew", "have known"], "answer": 3, "explain": "for ten years 表示持續到現在，用現在完成式。know 是現在式不能搭配 for ten years；are knowing 誤用進行式；knew 表示已不再認識或與現在無關。", "zh": "我們認識十年了。"},
    {"id": "present-perfect-03", "type": "choice", "q": "___ you ever ___ sushi?", "options": ["Have / eaten", "Did / eaten", "Have / ate", "Do / eaten"], "answer": 0, "explain": "ever 詢問人生經驗，用現在完成式 Have you ever eaten。Did 後面要接原形；ate 是過去式，不能接在 Have 之後；Do 後面也不能用過去分詞。", "zh": "你吃過壽司嗎？"},
    {"id": "present-perfect-04", "type": "choice", "q": "He ___ his homework yet.", "options": ["doesn't finish", "didn't finished", "hasn't finished", "hasn't finish"], "answer": 2, "explain": "yet 用於否定句，搭配現在完成式 hasn't finished。doesn't finish 無法表達「到目前還沒」；didn't finished 重複過去式；hasn't finish 缺少過去分詞。", "zh": "他還沒寫完功課。"},
    {"id": "present-perfect-05", "type": "choice", "q": "I ___ to Kyoto twice.", "options": ["go", "have been", "have gone", "was"], "answer": 1, "explain": "twice 表示去過的次數，且人已回來，用 have been to。have gone to 表示人還在那裡；go 是現在式；was to 結構不通。", "zh": "我去過京都兩次。"},
    {"id": "present-perfect-06", "type": "choice", "q": "Mr. Chen isn't in the office; he ___ to Singapore and will return next week.", "options": ["has been", "was", "goes", "has gone"], "answer": 3, "explain": "他現在不在辦公室、下週才回來，表示人現在去了新加坡，用 has gone。has been 表示去過並已回來；was 與 goes 無法表達與現在的連結。", "zh": "陳先生不在辦公室，他去新加坡了，下星期回來。"},
    {"id": "present-perfect-07", "type": "choice", "q": "I ___ English for five years, and I'm still learning.", "options": ["have studied", "studied", "am studying", "study"], "answer": 0, "explain": "for five years 加上 still learning，顯示持續到現在，用現在完成式。studied 表示已經結束；am studying 與 study 無法搭配 for five years。", "zh": "我已經學英文五年了，而且還在學。"},
    {"id": "present-perfect-08", "type": "choice", "q": "It's the first time I ___ such a beautiful sunset.", "options": ["see", "saw", "have seen", "am seeing"], "answer": 2, "explain": "It's the first time ... 後面的子句固定用現在完成式。see 與 am seeing 不能表達經驗；saw 是過去式，不符此句型。", "zh": "這是我第一次看到這麼美的夕陽。"},
    {"id": "present-perfect-09", "type": "choice", "q": "How long ___ you ___ for this company?", "options": ["did / work", "have / worked", "do / work", "are / worked"], "answer": 1, "explain": "How long 問持續到現在的時間長度，用現在完成式 have you worked。did you work 是問過去已結束的期間；do you work 無法與 How long 搭配；are worked 是錯誤的被動結構。", "zh": "你在這家公司工作多久了？"},
    {"id": "present-perfect-10", "type": "choice", "q": "Why are your eyes red? — I ___ for two hours.", "options": ["cry", "was cried", "am crying", "have been crying"], "answer": 3, "explain": "for two hours 表示持續，且眼睛紅是現在可見的結果，用完成進行式 have been crying。cry 是現在式；was cried 語態錯誤；am crying 不能搭配 for two hours。", "zh": "你的眼睛為什麼是紅的？——我哭了兩個小時。"},
    {"id": "present-perfect-11", "type": "choice", "q": "I ___ three cups of coffee so far this morning.", "options": ["have had", "had", "was having", "am having"], "answer": 0, "explain": "so far 表示到目前為止，這個早上還沒結束，用現在完成式 have had。had 通常用於已結束的時間；was having 與 am having 不適合表示累計次數。", "zh": "今天早上到現在，我已經喝了三杯咖啡。"},
    {"id": "present-perfect-12", "type": "choice", "q": "Jack ___ ill for three days now, so he didn't come to school.", "options": ["was", "is", "has been", "has"], "answer": 2, "explain": "for three days now 表示生病的狀態從過去持續到現在，用 has been。was 表示已經結束；is 沒有表達時間長度；has 後面少了過去分詞。", "zh": "Jack 已經生病三天了，所以沒有來學校。"},
    {"id": "present-perfect-13", "type": "error", "q": "He [have lived] in Taipei [since] 2010 and [likes] it [very much].", "answer": 0, "fix": "has lived", "explain": "主詞 he 是第三人稱單數，助動詞應用 has，不是 have。", "zh": "他從 2010 年起就住在台北，而且非常喜歡這裡。"},
    {"id": "present-perfect-14", "type": "error", "q": "[Have] you [ever visit] [Hualien] [before]?", "answer": 1, "fix": "ever visited", "explain": "現在完成式的疑問句為 Have + S + p.p.，visit 應改成過去分詞 visited。", "zh": "你以前去過花蓮嗎？"},
    {"id": "present-perfect-15", "type": "error", "q": "We [haven't] [heard] from him [since two weeks], so we [are worried].", "answer": 2, "fix": "for two weeks", "explain": "two weeks 是一段時間，應該用 for；since 後面要接起點時間，例如 since last Monday。", "zh": "我們已經兩個星期沒有他的消息了，所以我們很擔心。"},
    {"id": "present-perfect-16", "type": "error", "q": "Mr. Lee [has worked] here [for ten years], [and] he [has become a manager two years ago].", "answer": 3, "fix": "became a manager two years ago", "explain": "two years ago 是明確過去時間，必須用過去簡單式 became，不能與現在完成式連用。", "zh": "李先生在這裡工作十年了，兩年前他成為經理。"}
  ]
},
"past-perfect": {
  "id": "past-perfect",
  "title": "過去完成式",
  "summary": "學會用過去完成式表示「過去的過去」，也就是在某個過去時間點之前已經發生的事。這是敘事、間接引述與假設語氣（與過去事實相反）的重要基礎，也是學測與多益的進階考點。",
  "sections": [
    {
      "type": "text",
      "title": "核心概念：過去的過去",
      "body": "當我們談論兩件過去的事，要表達「哪一件比較早」時，**較早發生**的那件用過去完成式（had + p.p.），**較晚發生**的用過去簡單式。\n- When I arrived at the station, the train **had left**.（我到站時，火車已經開走了；開走在先，到站在後）\n過去完成式像是以過去某一刻為基準，往前回頭看：「在那之前已經……」。\n如果事件的先後順序已經很清楚（例如用 and, then, after, before 並依序敘述），過去簡單式往往就夠了；當順序需要強調，或結果對該時刻有影響時，用過去完成式。"
    },
    {
      "type": "pattern",
      "title": "句型公式",
      "items": [
        {"form": "S + had + p.p.", "note": "所有人稱都用 had：I had / she had / they had finished."},
        {"form": "S + had not (hadn't) + p.p.", "note": "He hadn't eaten anything all day."},
        {"form": "Had + S + p.p. ...?", "note": "Had you met her before the party?"},
        {"form": "By the time + S + 過去式, S + had + p.p.", "note": "By the time we arrived, the show had started."},
        {"form": "S + had been + V-ing", "note": "過去完成進行式，強調在某一過去時刻之前持續的動作：I had been waiting for an hour when she came."}
      ]
    },
    {
      "type": "table",
      "title": "常見連接詞與線索",
      "columns": ["線索", "用法", "例子"],
      "rows": [
        ["before / after", "before 之後是較晚的事（過去式），之前是較早的事；after 相反", "After she had eaten, she went out."],
        ["by the time", "到……的時候已經", "By the time I got home, my family had gone to bed."],
        ["when", "when 子句為較晚的事；主句為較早的事時用過去完成式", "When I called, he had already left."],
        ["already / just / never ... before", "強調早已完成", "I had never seen snow before I went to Japan."],
        ["until / by + 過去時間", "直到某過去時刻為止", "She hadn't spoken a word until he arrived."],
        ["because / so", "說明過去結果的原因", "I was tired because I had worked all night."]
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "When I got to the station, the train **had** already **left**.", "zh": "我到車站時，火車已經開走了。"},
        {"en": "I couldn't open the door because I **had left** my key at home.", "zh": "我打不開門，因為我把鑰匙留在家裡了。"},
        {"en": "By the time we reached the cinema, the movie **had started**.", "zh": "我們到電影院時，電影已經開演了。"},
        {"en": "He told me that he **had read** that book before.", "zh": "他告訴我他以前讀過那本書。", "note": "間接引述時，現在完成式後移成過去完成式"},
        {"en": "After she **had finished** her homework, she went out to play.", "zh": "她寫完功課之後，就出去玩了。"},
        {"en": "I **had never eaten** sushi until I went to Japan.", "zh": "直到去日本之前，我從沒吃過壽司。"},
        {"en": "Yesterday I met Lisa, whom I **hadn't seen** for ten years.", "zh": "昨天我遇到 Lisa，我已經十年沒見到她了。"},
        {"en": "The teacher was angry because nobody **had done** the homework.", "zh": "老師很生氣，因為沒有人做功課。"},
        {"en": "She **had been working** for six hours when her manager finally let her go home.", "zh": "她已經連續工作六小時，經理才終於讓她回家。", "note": "過去完成進行式"},
        {"en": "I **had** just **sat** down when the waiter brought the menu.", "zh": "我才剛坐下，服務生就拿來菜單。"},
        {"en": "If she **had caught** the bus, she wouldn't have been late for the interview.", "zh": "如果她趕上了那班公車，面試就不會遲到了。", "note": "與過去事實相反的假設，if 子句用過去完成式"},
        {"en": "The flight attendants **had** already **served** dinner by the time I woke up.", "zh": "我醒來時，空服員已經送完晚餐了。"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆：與其他時態的比較",
      "body": "**1. 過去完成式 vs. 現在完成式**\n- 現在完成式連結「過去與現在」：I **have lost** my key.（現在沒有鑰匙）\n- 過去完成式連結「更早的過去與某個過去時間」：I **had lost** my key, so I couldn't get in.\n過去完成式可以視為現在完成式「往過去平移一格」。\n\n**2. 過去完成式 vs. 過去簡單式**\n- When I arrived, she **left**.（我到了她才離開）\n- When I arrived, she **had left**.（我到之前她就走了）\n兩句的意思完全不同，這是考試最愛考的對比。\n\n**3. 不必每句都用**\n只要上下文已能分辨先後，用 before / after 時，過去簡單式也正確：After she finished her homework, she went out.　這類題目如果選項同時有兩者，通常要看題目其他線索（如 already, by the time）決定。\n\n**4. 常見搭配**\n- Hardly / No sooner + had + S + p.p. ... when / than ...：No sooner had I sat down than the phone rang.\n- It was the first time (that) + S + had + p.p.：It was the first time I had attended a live concert."
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "When we got to the cinema, the movie already started.", "right": "When we got to the cinema, the movie had already started.", "why": "電影開演在我們抵達之前，較早的動作要用過去完成式。"},
        {"wrong": "She had went home before I called her.", "right": "She had gone home before I called her.", "why": "had 之後必須接過去分詞 gone，不能用過去式 went。"},
        {"wrong": "I have lost my key, so I couldn't get in yesterday.", "right": "I had lost my key, so I couldn't get in yesterday.", "why": "整句敘述過去，原因發生得更早，應用過去完成式，不能用現在完成式。"},
        {"wrong": "If I knew about the traffic, I would have left earlier.", "right": "If I had known about the traffic, I would have left earlier.", "why": "與過去事實相反的假設，if 子句用過去完成式，主句用 would have + p.p.。"},
        {"wrong": "After they have finished dinner, they watched a movie.", "right": "After they had finished dinner, they watched a movie.", "why": "主句是過去式，after 子句中較早完成的動作要用過去完成式。"}
      ]
    },
    {
      "type": "tip",
      "title": "考試技巧",
      "body": "看到句中有兩個過去的動作，先用時間軸排出順序：較早的 → had + p.p.，較晚的 → 過去式。遇到 by the time、already、never ... before、until、before 搭配過去式時，過去完成式的可能性很高。注意別因為句中有 before 或 after 就一律選過去完成式；若題目沒有強調先後，兩者都可能被接受，但選項通常只有一個符合其他線索。"
    }
  ],
  "questions": [
    {"id": "past-perfect-01", "type": "choice", "q": "When I got to the station, the train ___ already.", "options": ["leaves", "had left", "has left", "is leaving"], "answer": 1, "explain": "火車開走發生在我到站之前，較早的動作用過去完成式 had left。leaves 與 is leaving 是現在式；has left 是現在完成式，與過去的 got 時態不一致。", "zh": "我到車站時，火車已經開走了。"},
    {"id": "past-perfect-02", "type": "choice", "q": "I couldn't open the door because I ___ my key at home.", "options": ["leave", "am leaving", "have left", "had left"], "answer": 3, "explain": "打不開門是過去的結果，忘了帶鑰匙是更早發生的原因，用過去完成式 had left。leave 是現在式；am leaving 是進行式；have left 是現在完成式，與過去敘述不符。", "zh": "我打不開門，因為我把鑰匙留在家裡了。"},
    {"id": "past-perfect-03", "type": "choice", "q": "By the time we reached the cinema, the movie ___.", "options": ["had started", "starts", "has started", "was starting"], "answer": 0, "explain": "By the time + 過去式，主句用過去完成式表示在那之前已經發生。starts 與 has started 時態不符；was starting 強調正在開始，語意不如 had started 清楚。", "zh": "我們到電影院時，電影已經開演了。"},
    {"id": "past-perfect-04", "type": "choice", "q": "He told me that he ___ that book before.", "options": ["is reading", "was read", "had read", "reads"], "answer": 2, "explain": "間接引述中，他讀過書發生在告訴我之前，用過去完成式 had read。is reading 與 reads 是現在式；was read 是被動語態，不合語意。", "zh": "他告訴我他以前讀過那本書。"},
    {"id": "past-perfect-05", "type": "choice", "q": "After she ___ her homework, she went out to play.", "options": ["finishes", "had finished", "has finished", "finishing"], "answer": 1, "explain": "先寫完功課，再出去玩，較早的動作用過去完成式 had finished。finishes 與 has finished 時態不符；finishing 不是完整動詞。", "zh": "她寫完功課之後，就出去玩了。"},
    {"id": "past-perfect-06", "type": "choice", "q": "By the time the manager called, Mike ___ the office.", "options": ["leaves", "is leaving", "has left", "had left"], "answer": 3, "explain": "By the time + 過去式（called），主句用過去完成式 had left，表示在經理打電話之前他已離開。其他選項皆不是過去完成式。", "zh": "經理打電話時，Mike 已經離開辦公室了。"},
    {"id": "past-perfect-07", "type": "choice", "q": "I ___ never ___ sushi until I went to Japan.", "options": ["had / eaten", "have / eaten", "was / eating", "did / eat"], "answer": 0, "explain": "until I went to Japan 是過去的基準點，在那之前從未吃過，用 had never eaten。have 與基準點時態不符；was eating 與 did eat 都無法表示「在那之前」的經驗。", "zh": "直到去日本之前，我從沒吃過壽司。"},
    {"id": "past-perfect-08", "type": "choice", "q": "The teacher was angry because nobody ___ the homework before class began.", "options": ["does", "is doing", "had done", "has done"], "answer": 2, "explain": "before class began 提供基準點，沒做功課發生在更早，用過去完成式 had done。does 與 is doing 是現在式；has done 是現在完成式，與過去敘述不符。", "zh": "老師很生氣，因為上課前沒有人完成功課。"},
    {"id": "past-perfect-09", "type": "choice", "q": "Yesterday I met Lisa, whom I ___ for ten years.", "options": ["didn't see", "hadn't seen", "haven't seen", "don't see"], "answer": 1, "explain": "遇見她是過去的基準點，之前十年沒見面，用過去完成式 hadn't seen。haven't seen 是現在完成式，對應的是「現在」；don't see 是現在式；didn't see 並未表達更早的持續狀態。", "zh": "昨天我遇到 Lisa，我已經十年沒見到她了。"},
    {"id": "past-perfect-10", "type": "choice", "q": "If she ___ the bus, she wouldn't have been late for the interview.", "options": ["didn't miss", "doesn't miss", "wouldn't miss", "hadn't missed"], "answer": 3, "explain": "與過去事實相反的假設（第三條件句），if 子句用過去完成式，所以是 hadn't missed。其他選項無法與 would have been 搭配。", "zh": "如果她當時沒有錯過那班公車，面試就不會遲到了。"},
    {"id": "past-perfect-11", "type": "choice", "q": "It was the first time I ___ a live concert.", "options": ["had attended", "have attended", "attend", "was attending"], "answer": 0, "explain": "It was the first time ... 的句型中，主句是過去式，子句要用過去完成式 had attended。have attended 是現在完成式，用於 It is the first time 之後；attend 與 was attending 都不符合句型。", "zh": "那是我第一次參加現場演唱會。"},
    {"id": "past-perfect-12", "type": "choice", "q": "I ___ the dinner when my guests arrived, so we started eating right away.", "options": ["was cooking", "cook", "had cooked", "have cooked"], "answer": 2, "explain": "客人到達前晚餐已經煮好，所以馬上就能開動，用 had cooked。was cooking 表示當時還在煮，與「馬上開動」矛盾；cook 與 have cooked 時態不符。", "zh": "客人抵達時，我已經把晚餐煮好了，所以我們馬上開動。"},
    {"id": "past-perfect-13", "type": "error", "q": "She [has already left] when I called her, so I [left] a [message] [for her].", "answer": 0, "fix": "had already left", "explain": "when I called 是過去基準點，她離開發生在更早，應用過去完成式 had already left。", "zh": "我打電話給她時她已經離開了，所以我留了言給她。"},
    {"id": "past-perfect-14", "type": "error", "q": "When we [got] to the cinema, the movie [already started], so we [missed] [the beginning].", "answer": 1, "fix": "had already started", "explain": "電影開演在我們抵達之前，需用過去完成式 had already started。", "zh": "我們到電影院時電影已經開演了，所以錯過了開頭。"},
    {"id": "past-perfect-15", "type": "error", "q": "By the time the police [arrived], the thief [had already] [ran] [away].", "answer": 2, "fix": "run", "explain": "had 後面必須接過去分詞，run 的過去分詞仍是 run，不是 ran。", "zh": "警察抵達時，小偷已經逃走了。"},
    {"id": "past-perfect-16", "type": "error", "q": "After they [had finished] dinner, they [watched] a movie [and then] [have gone to bed].", "answer": 3, "fix": "went to bed", "explain": "整個敘述都在過去，最後一個動作是依序發生的過去事件，應用過去簡單式 went to bed，不能用現在完成式。", "zh": "他們吃完晚餐後看了電影，然後上床睡覺。"}
  ]
},
"future": {
  "id": "future",
  "title": "未來的表達與未來完成式",
  "summary": "英文沒有單一的「未來式」，而是用 will、be going to、現在進行式、現在簡單式等不同形式表達不同的未來語意；學會分辨它們，再加上未來進行式與未來完成式，就能在學測與多益中穩穩拿分。",
  "sections": [
    {
      "type": "text",
      "title": "先搞懂：未來有很多種說法",
      "body": "中文說「明天會下雨」「我打算去」「火車六點開」都用同一種時態感，但英文會依照**說話者的把握與依據**選擇不同形式：\n- **will**：說話當下才決定、預測（憑意見）、承諾、提議。\n- **be going to**：事先已有計畫，或根據眼前證據預測。\n- **現在進行式**：已經安排好的近期行程（通常有時間地點）。\n- **現在簡單式**：時刻表、行事曆上固定的事。\n- **will be V-ing / will have p.p.**：未來某一時間點正在做／屆時已完成的事。"
    },
    {
      "type": "table",
      "title": "各種未來形式比較",
      "columns": ["形式", "用法", "例"],
      "rows": [
        ["will + V", "臨時決定、意見預測、承諾、提議", "I'll carry that for you."],
        ["be going to + V", "事先的計畫；有眼前證據的預測", "We're going to buy a house."],
        ["be + V-ing", "已安排好的近期行程", "I'm meeting Amy at 6."],
        ["現在簡單式", "時刻表、課表、節慶日期", "The train leaves at 7:10."],
        ["be about to + V", "即將發生（幾乎馬上）", "The show is about to begin."],
        ["be to + V", "正式的安排、命令（新聞、公告）", "The mayor is to visit the school."]
      ]
    },
    {
      "type": "pattern",
      "title": "進階未來時態",
      "items": [
        {"form": "S + will be + V-ing", "note": "未來進行式：未來某個時間點「正在進行」的動作，常搭配 this time tomorrow、at 8 p.m. tonight。"},
        {"form": "S + will have + p.p.", "note": "未來完成式：到未來某時間點「已經完成」，常搭配 by + 時間、by the time + 現在式子句。"},
        {"form": "S + will have been + V-ing", "note": "未來完成進行式：強調到那時為止「已持續了多久」，常搭配 for + 一段時間。"},
        {"form": "時間/條件副詞子句用現在式：when / if / as soon as / before / after / until / unless + 現在式", "note": "主要子句才用 will；子句中不可再放 will。"}
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "The phone is ringing. I **'ll get** it.", "zh": "電話在響，我來接。", "note": "說話當下才決定，用 will。"},
        {"en": "We **are going to move** to Taichung next month. We've already signed the lease.", "zh": "我們下個月要搬到台中，租約已經簽好了。", "note": "事先的計畫。"},
        {"en": "Look at those dark clouds. It **is going to rain**.", "zh": "你看那些烏雲，快要下雨了。", "note": "有眼前證據。"},
        {"en": "I **am having** dinner with my clients tonight, so I can't join you.", "zh": "我今晚要和客戶吃飯，所以不能加入你們。", "note": "已安排好的行程。"},
        {"en": "The last high-speed train to Kaohsiung **leaves** at 11:30 p.m.", "zh": "最後一班往高雄的高鐵晚上 11 點 30 分開。", "note": "時刻表用現在簡單式。"},
        {"en": "Hurry up! The movie **is about to start**.", "zh": "快點！電影就要開始了。"},
        {"en": "This time tomorrow, I **will be lying** on a beach in Okinawa.", "zh": "明天這個時候，我會正躺在沖繩的海灘上。", "note": "未來進行式。"},
        {"en": "By the time you get home, I **will have cooked** dinner.", "zh": "等你到家時，我已經把晚餐煮好了。", "note": "by the time 子句用現在式，主句用未來完成式。"},
        {"en": "By next June, she **will have worked** here for ten years.", "zh": "到明年六月，她在這裡就工作滿十年了。"},
        {"en": "If the typhoon **hits** Taiwan this weekend, the school trip will be canceled.", "zh": "如果颱風這個週末侵襲台灣，校外教學就會取消。", "note": "if 子句用現在式代替未來。"},
        {"en": "I'll text you as soon as the plane **lands**.", "zh": "飛機一降落我就傳訊息給你。"},
        {"en": "At 9 p.m. tomorrow, the team **will be presenting** the plan to the board.", "zh": "明晚九點，團隊將正向董事會簡報這項計畫。"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆：will vs. be going to；未來進行式 vs. 未來完成式",
      "body": "**will vs. be going to**：兩者在一般預測上常可互換；考試判斷關鍵是「有沒有事先計畫或眼前證據」（用 going to）以及「是不是當場決定／承諾」（用 will）。\n**未來進行式 vs. 未來完成式**：看時間點——\n- **at 8 p.m. tomorrow / this time next week**（那個時刻正在做）→ will be V-ing\n- **by 8 p.m. tomorrow / by the time...**（那個時刻之前已做完）→ will have p.p.\n**be about to vs. be going to**：be about to 通常不再加 soon、next week 等遠的時間；表示「馬上」。\n**when 子句的陷阱**：I don't know when he **will come**（名詞子句，可用 will）；Call me when he **comes**（時間副詞子句，用現在式）。"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "If it will rain tomorrow, we will stay home.", "right": "If it rains tomorrow, we will stay home.", "why": "條件副詞子句用現在簡單式表示未來，不可用 will。"},
        {"wrong": "I will call you when I will arrive at the airport.", "right": "I will call you when I arrive at the airport.", "why": "when 引導時間副詞子句，用現在式；只有主要子句用 will。"},
        {"wrong": "By next year, I will finish the course already for two months.", "right": "By next year, I will have finished the course.", "why": "「到某時間點之前已完成」要用未來完成式 will have p.p.，不要只用 will + V。"},
        {"wrong": "This time tomorrow, I will lie on the beach.", "right": "This time tomorrow, I will be lying on the beach.", "why": "未來某一時刻「正在進行」要用未來進行式 will be V-ing。"},
        {"wrong": "The movie is about to starting.", "right": "The movie is about to start.", "why": "be about to 後面接原形動詞，不接 V-ing。"},
        {"wrong": "I will to go shopping tomorrow.", "right": "I will go shopping tomorrow.", "why": "助動詞 will 後面直接接原形動詞，不加 to。"}
      ]
    },
    {
      "type": "tip",
      "title": "考試技巧",
      "body": "看到 **if / when / as soon as / unless / until / before / after** 帶出的子句，先檢查是否誤用 will。看到 **by + 未來時間** 或 **by the time + 現在式子句**，九成是**未來完成式**；看到 **this time tomorrow / at 8 p.m. next Monday**，優先想**未來進行式**。時刻表（train, flight, class）用現在簡單式。"
    }
  ],
  "questions": [
    {"id": "future-01", "type": "choice", "q": "Look at the dark clouds. It ___ soon.", "options": ["is going to rain", "rains", "will be rained", "has rained"], "answer": 0, "explain": "有眼前證據（烏雲）的預測用 be going to。rains 是現在簡單式，不表示即將發生；rain 是不及物動詞，不用被動；has rained 是完成式，與「soon」矛盾。", "zh": "看那些烏雲，快要下雨了。"},
    {"id": "future-02", "type": "choice", "q": "A: The phone is ringing. B: I ___ it!", "options": ["answer", "'ll answer", "am answered", "have answered"], "answer": 1, "explain": "說話當下才決定要做的事用 will（'ll answer）。answer 少了助動詞；am answered 是被動，語意不通；have answered 表示已經接了。", "zh": "A：電話在響。B：我來接！"},
    {"id": "future-03", "type": "choice", "q": "The last bus to the airport ___ at 11:45 p.m. every night.", "options": ["will leaving", "is leave", "leaves", "left"], "answer": 2, "explain": "固定時刻表用現在簡單式，leaves 正確。will leaving、is leave 結構錯誤；left 是過去式，與 every night 的未來時刻表不符。", "zh": "往機場的末班車每晚 11 點 45 分開。"},
    {"id": "future-04", "type": "choice", "q": "Hurry up! The concert ___ begin.", "options": ["will about to", "is going", "about to", "is about to"], "answer": 3, "explain": "「即將」用 be about to + V，需要 be 動詞，故選 is about to。其他選項不是完整的合法結構。", "zh": "快點！演唱會就要開始了。"},
    {"id": "future-05", "type": "choice", "q": "If it ___ tomorrow, we will cancel the picnic.", "options": ["will rain", "is going to rain", "would rain", "rains"], "answer": 3, "explain": "if 條件副詞子句用現在簡單式代替未來，所以用 rains；will、is going to、would 都不能放在 if 子句中表示單純的未來條件。", "zh": "如果明天下雨，我們就取消野餐。"},
    {"id": "future-06", "type": "choice", "q": "I will send you a message as soon as I ___ the airport.", "options": ["will reach", "would reach", "reach", "reaching"], "answer": 2, "explain": "as soon as 引導時間副詞子句，用現在簡單式 reach。will reach 與 would reach 在子句中不適用；reaching 不是完整動詞形式。", "zh": "我一到機場就傳訊息給你。"},
    {"id": "future-07", "type": "choice", "q": "Please wait here until the rain ___ before you leave.", "options": ["will stop", "stops", "will have stopped", "would stop"], "answer": 1, "explain": "until 是時間副詞連接詞，其後子句用現在簡單式表示未來，故選 stops。", "zh": "請在這裡等到雨停了再離開。"},
    {"id": "future-08", "type": "choice", "q": "I can't join you on Friday. I ___ my grandparents in Tainan.", "options": ["am visiting", "visit", "visited", "have visit"], "answer": 0, "explain": "已經安排好的近期行程用現在進行式 am visiting。visit 是一般習慣，visited 是過去式，have visit 文法錯誤。", "zh": "星期五我不能和你們一起，我要去台南看祖父母。"},
    {"id": "future-09", "type": "choice", "q": "We will miss the last train unless we ___ now.", "options": ["will leave", "leave", "would leave", "left"], "answer": 1, "explain": "unless 子句相當於 if...not，用現在簡單式 leave 表示未來；will leave 與 would leave 不可放在 unless 子句。", "zh": "如果我們現在不出發，就會錯過末班車。"},
    {"id": "future-10", "type": "choice", "q": "This time tomorrow, I ___ on a beach in Okinawa.", "options": ["lie", "am lain", "will be lying", "will have lain"], "answer": 2, "explain": "this time tomorrow 指明天那個時刻「正在進行」的動作，用未來進行式 will be lying。will have lain 表示那時已完成，語意不合。", "zh": "明天這個時候，我會正躺在沖繩的海灘上。"},
    {"id": "future-11", "type": "choice", "q": "By next June, she ___ in this company for ten years.", "options": ["will have worked", "will work", "works", "has worked"], "answer": 0, "explain": "by + 未來時間搭配 for ten years（累積時間），用未來完成式 will have worked。has worked 是現在完成式，不指向未來時間點。", "zh": "到明年六月，她在這間公司就工作滿十年了。"},
    {"id": "future-12", "type": "choice", "q": "When the meeting ends at 5 p.m., we ___ for three hours.", "options": ["will talk", "are talking", "would talk", "will have been talking"], "answer": 3, "explain": "強調到未來某時間點為止「已持續了多久」，且 for three hours 表持續時間，用未來完成進行式 will have been talking。其他選項無法表達「到那時已持續」。", "zh": "到下午五點會議結束時，我們已經談了三個小時。"},
    {"id": "future-13", "type": "error", "q": "[Unless] you [will hurry], we [will miss] the last bus [tonight].", "answer": 1, "fix": "hurry", "explain": "unless 引導的條件副詞子句用現在簡單式，不可用 will hurry。", "zh": "如果你不快一點，我們今晚就會錯過末班公車。"},
    {"id": "future-14", "type": "error", "q": "She [will have finished] the report [by the time] the boss [will arrive] at the office [tomorrow].", "answer": 2, "fix": "arrives", "explain": "by the time 引導時間副詞子句，用現在簡單式 arrives，不可用 will arrive。", "zh": "明天老闆到辦公室時，她已經把報告完成了。"},
    {"id": "future-15", "type": "error", "q": "This time next week, I [lie] on the beach, [enjoying] the sun [and forgetting] all [my work].", "answer": 0, "fix": "will be lying", "explain": "this time next week 指未來某一時刻正在進行的動作，要用未來進行式 will be lying。", "zh": "下週的這個時候，我會正躺在沙灘上享受陽光、忘掉所有工作。"},
    {"id": "future-16", "type": "error", "q": "Please [turn off] your phones. The movie [is about to starting] [and the lights] [are dimming].", "answer": 1, "fix": "is about to start", "explain": "be about to 後面接原形動詞，所以是 is about to start，不是 starting。", "zh": "請關閉手機，電影就要開始了，燈光正在變暗。"}
  ]
},
"modals": {
  "id": "modals",
  "title": "助動詞",
  "summary": "情態助動詞（can, must, should, may 等）表達能力、許可、義務、推測等語氣；重點在於分辨各自語意，以及「modal + have + p.p.」對過去的推測與後悔。",
  "sections": [
    {
      "type": "text",
      "title": "情態助動詞的共同規則",
      "body": "情態助動詞（modal verbs）包括 can, could, may, might, will, would, shall, should, must 等，共同特徵：\n- 後面接**原形動詞**，不加 to（ought to 例外，have to、used to 是半助動詞）。\n- 第三人稱單數**不加 s**：She can swim.（不是 cans）\n- 否定直接加 not，疑問句把 modal 移到句首：Can you help me?\n- 一個句子裡**不能連用兩個 modal**：不說 will can，要說 will be able to。\n它們有兩大功能：**① 義務／能力／許可**（根本語意）；**② 推測可能性**（認識語意）。"
    },
    {
      "type": "table",
      "title": "核心語意一覽",
      "columns": ["功能", "常用助動詞", "例"],
      "rows": [
        ["能力", "can / could / be able to", "I can speak Japanese."],
        ["許可、請求", "may / can / could / would", "May I come in?"],
        ["必要、義務", "must / have to / need to", "You must wear a helmet."],
        ["禁止", "must not / may not / can't", "You mustn't smoke here."],
        ["不必", "don't have to / needn't", "You don't have to come."],
        ["建議", "should / ought to / had better", "You should see a doctor."],
        ["肯定推測（現在）", "must be", "He must be tired."],
        ["可能／不確定", "may / might / could", "It may rain later."],
        ["否定推測", "can't be", "That can't be true."]
      ]
    },
    {
      "type": "pattern",
      "title": "modal + have p.p.：對過去的推測與後悔",
      "items": [
        {"form": "must have p.p.", "note": "對過去十分肯定的推測：「一定已經／當時一定」。"},
        {"form": "can't / couldn't have p.p.", "note": "對過去的否定推測：「不可能已經」。"},
        {"form": "may / might / could have p.p.", "note": "過去「也許」發生過（不確定）。"},
        {"form": "should / ought to have p.p.", "note": "早該做卻沒做（責備、後悔）。"},
        {"form": "shouldn't have p.p.", "note": "不該做卻做了。"},
        {"form": "needn't have p.p.", "note": "其實不必做卻做了（白做了）。"},
        {"form": "would rather + 原形 / would rather + S + 過去式", "note": "寧可做…；後者表示希望別人（現在）怎樣。"}
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "I **could** swim when I was five.", "zh": "我五歲就會游泳了。", "note": "could 表過去「一般能力」。"},
        {"en": "Although the road was flooded, the rescue team **was able to** reach the village.", "zh": "雖然道路淹水，救援隊還是順利抵達了村子。", "note": "過去「某次成功做到」用 was able to，不用 could。"},
        {"en": "**May** I use your phone for a minute?", "zh": "我可以借用你的電話一下嗎？"},
        {"en": "Passengers **must not** use their phones during take-off.", "zh": "乘客在起飛期間不得使用手機。", "note": "禁止。"},
        {"en": "Tomorrow is Sunday, so you **don't have to** get up early.", "zh": "明天是星期天，所以你不必早起。", "note": "don't have to = 不必，語意和 must not 完全不同。"},
        {"en": "You **had better** take an umbrella. It looks like rain.", "zh": "你最好帶把傘，看起來要下雨了。"},
        {"en": "She isn't answering her phone. She **must be** in a meeting.", "zh": "她沒接電話，一定是在開會。"},
        {"en": "That **can't be** Tom's bag. His is red.", "zh": "那不可能是湯姆的包包，他的是紅色的。"},
        {"en": "The streets are wet. It **must have rained** last night.", "zh": "街道是濕的，昨晚一定下過雨。"},
        {"en": "We missed the flight. We **should have left** earlier.", "zh": "我們錯過班機了，早該提早出發的。"},
        {"en": "You **needn't have bought** a gift; the party was casual.", "zh": "你其實不必買禮物，這場派對很隨興。"},
        {"en": "I'**d rather stay** home tonight than go out in this cold.", "zh": "在這麼冷的天氣，我寧願今晚待在家也不想出門。"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆的對比",
      "body": "**must not vs. don't have to**：mustn't = 禁止；don't have to / needn't = 沒必要（可做可不做）。\n**must vs. have to**：must 多半是說話者自己的判斷或強烈要求；have to 多是外在規定。否定與過去式時要用 have to 的形式（過去義務：had to；不能說 musted）。\n**can't have p.p. vs. mustn't have p.p.**：表示「過去不可能」要用 can't / couldn't have p.p.，英文不用 mustn't have p.p. 表推測。\n**could have p.p. vs. should have p.p.**：could have = 當時有可能／有能力卻沒做；should have = 當時應該做卻沒做。\n**used to vs. would**：used to 可表過去的狀態或習慣（He used to be shy.）；would 只表過去的反覆動作，不能表狀態。\n**need 的兩種用法**：need to（一般動詞）：You don't need to go；need（情態）多用在否定與疑問：You needn't go。"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "She can sings very well.", "right": "She can sing very well.", "why": "助動詞後接原形動詞，不加 s，也不變形。"},
        {"wrong": "You must not bring lunch tomorrow because the school provides meals.", "right": "You don't have to bring lunch tomorrow because the school provides meals.", "why": "「不必」是 don't have to；must not 是「禁止」，語意相反。"},
        {"wrong": "He had better to see a doctor.", "right": "He had better see a doctor.", "why": "had better 後面接原形動詞，不加 to。"},
        {"wrong": "The streets are wet. It must rain last night.", "right": "The streets are wet. It must have rained last night.", "why": "對過去的推測要用 must have p.p.。"},
        {"wrong": "You should have study harder.", "right": "You should have studied harder.", "why": "should have 後面接過去分詞。"},
        {"wrong": "I will can join you next week.", "right": "I will be able to join you next week.", "why": "兩個助動詞不能連用，can 要換成 be able to。"},
        {"wrong": "I would rather to stay at home.", "right": "I would rather stay at home.", "why": "would rather 後面接原形動詞，不加 to。"}
      ]
    },
    {
      "type": "tip",
      "title": "考試技巧",
      "body": "看到助動詞題，先看有沒有**過去時間線索**（last night, yesterday, 時間副詞）：有的話多半是 **modal + have p.p.**。再依語氣選擇：肯定推測 must、否定推測 can't、不確定 may/might、早該做 should have、白做了 needn't have。出現 **don't have to / mustn't** 時，一定先判斷是「不必」還是「禁止」。"
    }
  ],
  "questions": [
    {"id": "modals-01", "type": "choice", "q": "___ I borrow your pen? — Sure, here you are.", "options": ["May", "Must", "Ought", "Have"], "answer": 0, "explain": "請求許可用 May I...?。Must I 表「我一定要嗎」，語意不合；Ought、Have 不能這樣開頭構成請求。", "zh": "我可以借你的筆嗎？——當然，給你。"},
    {"id": "modals-02", "type": "choice", "q": "My grandfather ___ swim when he was a boy, but now he can't.", "options": ["can", "could", "may", "must"], "answer": 1, "explain": "過去的一般能力用 could。can 是現在式；may 是許可或可能；must 是義務或推測，皆不合。", "zh": "我祖父小時候會游泳，但現在不行了。"},
    {"id": "modals-03", "type": "choice", "q": "You ___ park here. It's a no-parking zone.", "options": ["don't have to", "need not", "must not", "may not to"], "answer": 2, "explain": "禁止停車是 must not。don't have to 與 need not 表「不必」，語意不合；may not to 結構錯誤。", "zh": "你不可以在這裡停車，這裡是禁止停車區。"},
    {"id": "modals-04", "type": "choice", "q": "Tomorrow is Sunday, so you ___ get up early.", "options": ["mustn't", "must", "ought", "don't have to"], "answer": 3, "explain": "星期天不必早起，是「沒必要」，用 don't have to。mustn't 是禁止，must 是必須，ought 後面少了 to。", "zh": "明天是星期天，所以你不必早起。"},
    {"id": "modals-05", "type": "choice", "q": "You look pale. You ___ see a doctor.", "options": ["would better", "had better", "had better to", "have better"], "answer": 1, "explain": "「最好」固定用 had better + 原形動詞。would better、have better 沒有這種用法；had better to 多了 to。", "zh": "你臉色蒼白，你最好去看醫生。"},
    {"id": "modals-06", "type": "choice", "q": "He ___ be at home. I saw him at the station ten minutes ago.", "options": ["mustn't", "shouldn't", "can't", "needn't"], "answer": 2, "explain": "對現在的否定推測用 can't be（不可能在家）。mustn't 表禁止；shouldn't、needn't 語意不符。", "zh": "他不可能在家，我十分鐘前才在車站看到他。"},
    {"id": "modals-07", "type": "choice", "q": "I would rather ___ at home tonight than go out in this cold.", "options": ["to stay", "stayed", "staying", "stay"], "answer": 3, "explain": "would rather 後接原形動詞，故用 stay。其他形式都不符合該句型。", "zh": "在這麼冷的天氣，我寧可今晚待在家也不想出門。"},
    {"id": "modals-08", "type": "choice", "q": "Although the test was very difficult, she ___ pass it with high marks.", "options": ["was able to", "could to", "can", "might to"], "answer": 0, "explain": "過去「某一次成功做到」用 was able to（或 managed to）；could to、might to 結構錯誤；can 是現在式，時態不合。", "zh": "雖然考試很難，她還是順利以高分通過。"},
    {"id": "modals-09", "type": "choice", "q": "I wasn't at the party last night, so you ___ me there.", "options": ["mustn't see", "can't have seen", "shouldn't saw", "couldn't seeing"], "answer": 1, "explain": "對過去事實的否定推測用 can't have p.p.（不可能看到我）。mustn't see 表禁止；後兩項動詞形式錯誤。", "zh": "我昨晚沒去派對，所以你不可能在那裡看到我。"},
    {"id": "modals-10", "type": "choice", "q": "The traffic was terrible, and we missed the train. We ___ earlier.", "options": ["should leave", "must have left", "could leave", "should have left"], "answer": 3, "explain": "表示「早該提早出發卻沒有」是 should have p.p.。should leave 指現在或未來的建議；must have left 是肯定推測；could leave 不表達後悔。", "zh": "交通糟透了，我們錯過了火車，早該提早出發的。"},
    {"id": "modals-11", "type": "choice", "q": "You ___ a taxi; I was going to drive you home.", "options": ["mustn't take", "didn't need take", "needn't have taken", "don't have taken"], "answer": 2, "explain": "做了其實不必做的事用 needn't have p.p.（白搭計程車）。mustn't take 是禁止；didn't need take 缺 to；don't have taken 文法不對。", "zh": "你其實不必搭計程車，我本來要開車送你回家的。"},
    {"id": "modals-12", "type": "choice", "q": "He didn't reply to my email. He ___ it — I'm not sure.", "options": ["may not have received", "may not receive", "can't have received", "must not received"], "answer": 0, "explain": "「也許沒收到」是不確定的過去推測，用 may not have p.p.。can't have received 表示十分肯定地不可能，與 I'm not sure 衝突。", "zh": "他沒回我的電子郵件，他也許沒收到，我不確定。"},
    {"id": "modals-13", "type": "error", "q": "You [mustn't] bring lunch [tomorrow] because the school [will provide] free meals [for all students].", "answer": 0, "fix": "don't have to", "explain": "學校提供午餐，所以是「不必」帶，要用 don't have to；mustn't 是「禁止」。", "zh": "你明天不必帶午餐，因為學校會提供全體學生免費餐點。"},
    {"id": "modals-14", "type": "error", "q": "The streets are wet, so it [must have] [rain] [during] the [night].", "answer": 1, "fix": "rained", "explain": "must have 後面要接過去分詞 rained，推測昨夜下過雨。", "zh": "街道是濕的，所以夜裡一定下過雨。"},
    {"id": "modals-15", "type": "error", "q": "If the pain [continues], he [had better] [to see] [a doctor].", "answer": 2, "fix": "see", "explain": "had better 後面接原形動詞，不加 to。", "zh": "如果疼痛持續，他最好去看醫生。"},
    {"id": "modals-16", "type": "error", "q": "You [ought to] [have] [study] harder [for the exam].", "answer": 2, "fix": "studied", "explain": "ought to have 後面接過去分詞 studied，表示早該念書卻沒有。", "zh": "你早該為考試更用功念書。"}
  ]
},
"passive": {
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
},
"infinitives": {
  "id": "infinitives",
  "title": "不定詞",
  "summary": "掌握 to V 的名詞、形容詞、副詞三種用法，以及否定、完成式、被動、too…to、enough to 等常考變化，是閱讀與寫作的基本功。",
  "sections": [
    {
      "type": "text",
      "title": "什麼是不定詞",
      "body": "不定詞的基本形式是 **to + 原形動詞**（to V）。它沒有時態、也不隨主詞變化，所以叫「不定」。\n不定詞在句中不當動詞，而是扮演三種角色：\n- **名詞**：當主詞、受詞、補語（To learn is fun. / I want to go.）\n- **形容詞**：放在名詞後面修飾（something to eat）\n- **副詞**：表目的、原因、結果，修飾動詞或形容詞（I came to help. / glad to see you）\n注意：to 後面一定接原形，不論主詞是誰、時間是何時。"
    },
    {
      "type": "pattern",
      "title": "常用句型與變化形",
      "items": [
        {"form": "S + V(想要／決定／計畫類) + to V", "note": "want, decide, plan, hope, promise, refuse, afford, manage, learn, pretend, offer 後面接 to V"},
        {"form": "S + V + O + to V", "note": "want, ask, tell, allow, expect, advise, encourage, invite, remind + 人 + to V"},
        {"form": "not to V", "note": "否定要把 not 放在 to 前面：He told me not to wait."},
        {"form": "to have + p.p.", "note": "完成式不定詞，表示動作比主要動詞更早發生：He seems to have left."},
        {"form": "to be + p.p.", "note": "被動不定詞：The work needs to be done today."},
        {"form": "too + adj/adv + (for sb) + to V", "note": "太…而不能…（否定意味）"},
        {"form": "adj/adv + enough + (for sb) + to V", "note": "夠…可以…（enough 放在形容詞／副詞後面）"},
        {"form": "so as to V / in order to V", "note": "表目的；否定為 so as not to V / in order not to V"}
      ]
    },
    {
      "type": "table",
      "title": "不定詞的三種功能",
      "columns": ["功能", "位置", "例子"],
      "rows": [
        ["名詞", "主詞／受詞／補語", "My goal is to pass the test."],
        ["形容詞", "名詞或 -thing/-one 之後", "I need a pen to write with."],
        ["副詞（目的）", "句尾或句首", "She saved money to travel abroad."],
        ["副詞（原因）", "情緒形容詞之後", "We were happy to hear the news."],
        ["副詞（結果）", "動詞之後（only to V 表意外結果）", "He arrived at the station only to find the train gone."]
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "She decided **to study** in Canada next year.", "zh": "她決定明年去加拿大留學。"},
        {"en": "My manager asked me **to send** the file before noon.", "zh": "我的經理要我在中午前把檔案寄出。", "note": "ask + 人 + to V"},
        {"en": "He told his son **not to play** near the road.", "zh": "他告訴兒子不要在馬路邊玩。", "note": "否定：not to V"},
        {"en": "I have a lot of homework **to do** tonight.", "zh": "我今晚有很多功課要寫。", "note": "to do 修飾 homework"},
        {"en": "We went to the night market **to buy** some snacks.", "zh": "我們去夜市買一些小吃。", "note": "表目的"},
        {"en": "I was surprised **to see** my old teacher at the airport.", "zh": "我在機場看到以前的老師，覺得很驚訝。", "note": "情緒形容詞 + to V 表原因"},
        {"en": "The coffee is too hot **for me to drink**.", "zh": "這杯咖啡太燙了，我沒辦法喝。", "note": "too…to，不需再加 it"},
        {"en": "She is old enough **to travel** alone.", "zh": "她已經夠大了，可以自己旅行。", "note": "enough 在形容詞後面"},
        {"en": "He seems **to have missed** the last bus.", "zh": "他似乎錯過了末班公車。", "note": "完成式不定詞：錯過在 seems 之前"},
        {"en": "The report needs **to be submitted** by Friday.", "zh": "這份報告需要在週五前提交。", "note": "被動不定詞"},
        {"en": "She spoke quietly **so as not to wake** the baby.", "zh": "她小聲說話，以免吵醒嬰兒。"},
        {"en": "He was made **to clean** the whole classroom.", "zh": "他被罰把整間教室打掃乾淨。", "note": "make 的被動要補回 to"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆：to V、原形 V 與 V-ing",
      "body": "**1. 原形不定詞（省略 to）**\n- 助動詞後：can, will, should, must, had better, would rather + V\n- 使役動詞：make, let, have + 受詞 + V\n- 感官動詞：see, hear, watch, feel + 受詞 + V（強調看到全程）\n- help + 受詞 + (to) V：to 可省略\n**2. 被動時要補回 to**：They made him wait. → He was made **to wait**.\n**3. 受詞補語的差別**：want／ask／tell／expect／allow + 人 + **to V**；但 enjoy／finish／avoid 這類動詞後面接 V-ing，不能接 to V。\n**4. 疑問詞 + to V**：I don't know what to do. / She asked me where to go. 相當於名詞子句的縮減。\n**5. 形容詞 + of／for + 人 + to V**：描述人的性格用 of（kind, nice, rude, silly, clever），描述事情難易用 for（easy, hard, important, necessary）。\n- It is kind **of you** to help me.\n- It is hard **for me** to wake up early."
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "She wants that I help her.", "right": "She wants me to help her.", "why": "want 後面不能接 that 子句，要用「want + 受詞 + to V」。"},
        {"wrong": "He told me don't be late.", "right": "He told me not to be late.", "why": "間接命令的否定要用 not to V，不能直接放 don't。"},
        {"wrong": "The teacher made us to stay after class.", "right": "The teacher made us stay after class.", "why": "主動語態的 make／let／have 後面接原形動詞，不加 to；被動時才要補 to。"},
        {"wrong": "It is very kind for you to help me.", "right": "It is very kind of you to help me.", "why": "kind 是描述人的性格，要用 of you；難易、重要性才用 for。"},
        {"wrong": "The tea is too hot for me to drink it.", "right": "The tea is too hot for me to drink.", "why": "to drink 的受詞就是主詞 The tea，不能再重複加 it。"},
        {"wrong": "He is enough old to drive.", "right": "He is old enough to drive.", "why": "enough 修飾形容詞時放在形容詞之後；修飾名詞時才放前面（enough money）。"}
      ]
    },
    {
      "type": "tip",
      "body": "**考試技巧**\n1. 看到 want, decide, hope, plan, refuse, afford, manage 就先想 to V；看到 enjoy, mind, avoid, finish 就想 V-ing。\n2. 「為了…」的目的用 to V / in order to V；後面有名詞才用 for + N（for lunch），有動詞就不用 for。\n3. 句中出現 yesterday、last week 等過去時間，而主動詞是現在式（seems, is said, is believed），不定詞很可能是 to have + p.p.。\n4. 被動語態中 make／see／hear 後面的原形要變回 to V：was made to V、was seen to V。"
    }
  ],
  "questions": [
    {"id": "infinitives-01", "type": "choice", "q": "She decided ___ a new job after graduation.", "options": ["find", "to find", "finding", "found"], "answer": 1, "explain": "decide 後面接 to V，表示決定做某事。find、finding、found 都不符合「decide + to V」。", "zh": "她決定畢業後找一份新工作。"},
    {"id": "infinitives-02", "type": "choice", "q": "My boss wants me ___ the report by Friday.", "options": ["finish", "finishing", "finished", "to finish"], "answer": 3, "explain": "want + 受詞 + to V，所以用 to finish。want 後面不接原形或 V-ing 當受詞補語。", "zh": "我的老闆要我在週五前完成報告。"},
    {"id": "infinitives-03", "type": "choice", "q": "You had better ___ an umbrella; it may rain this afternoon.", "options": ["take", "to take", "taking", "took"], "answer": 0, "explain": "had better 屬於助動詞性質的片語，後面接原形動詞，不加 to。", "zh": "你最好帶把傘，今天下午可能會下雨。"},
    {"id": "infinitives-04", "type": "choice", "q": "The soup is too hot ___.", "options": ["for me to drink it", "to drink it for me", "for me to drink", "me to drink"], "answer": 2, "explain": "too…for sb to V 的結構中，不定詞的受詞就是主詞 the soup，所以不能再加 it；me 前面也需要 for。", "zh": "這碗湯太燙了，我沒辦法喝。"},
    {"id": "infinitives-05", "type": "choice", "q": "I have a lot of homework ___ tonight.", "options": ["do", "to do", "doing", "done"], "answer": 1, "explain": "不定詞 to do 放在名詞 homework 後面修飾，表示「要做的功課」。", "zh": "我今晚有很多功課要寫。"},
    {"id": "infinitives-06", "type": "error", "q": "My teacher [told] me [don't forget] [to bring] my passport [on Monday].", "answer": 1, "fix": "not to forget", "explain": "tell + 人 + to V，否定要寫成 not to V，所以 don't forget 應改為 not to forget。", "zh": "我的老師叫我星期一別忘了帶護照。"},
    {"id": "infinitives-07", "type": "choice", "q": "She was the first student ___ the classroom this morning.", "options": ["entering", "entered", "enter", "to enter"], "answer": 3, "explain": "the first／the last／the only 等序數詞後面常用 to V 修飾名詞，表示「第一個做…的人」。", "zh": "她是今天早上第一個進教室的學生。"},
    {"id": "infinitives-08", "type": "choice", "q": "I was surprised ___ Tom at the airport.", "options": ["to see", "seeing", "see", "saw"], "answer": 0, "explain": "情緒形容詞（surprised, glad, sorry）後面用 to V 表示原因。seeing 與 see 的形式不符。", "zh": "我在機場看到湯姆，覺得很驚訝。"},
    {"id": "infinitives-09", "type": "choice", "q": "He pretended ___ asleep when his mother came in.", "options": ["be", "being", "to be", "been"], "answer": 2, "explain": "pretend 後面接 to V，pretend to be asleep 是「假裝睡著」。", "zh": "媽媽進來時，他假裝睡著了。"},
    {"id": "infinitives-10", "type": "error", "q": "[It is] very kind [for you] [to help] me [with the luggage].", "answer": 1, "fix": "of you", "explain": "kind 是形容人的性格，句型為 It is + 性格形容詞 + of + 人 + to V，所以 for you 要改成 of you。", "zh": "你人真好，幫我提行李。"},
    {"id": "infinitives-11", "type": "choice", "q": "He seems ___ the meeting yesterday, because his seat is empty.", "options": ["to miss", "to have missed", "to be missed", "missing"], "answer": 1, "explain": "錯過會議發生在 yesterday，比 seems 的時間更早，所以用完成式不定詞 to have missed。to miss 無法表示更早；to be missed 是被動，語意不通。", "zh": "他似乎錯過了昨天的會議，因為他的座位是空的。"},
    {"id": "infinitives-12", "type": "choice", "q": "She spoke quietly ___ the baby.", "options": ["so as wake", "in order not wake", "for not waking", "so as not to wake"], "answer": 3, "explain": "表示「以免…」的目的否定要用 so as not to V 或 in order not to V，to 不能省。其他選項缺少 to 或結構不通。", "zh": "她小聲說話，以免吵醒寶寶。"},
    {"id": "infinitives-13", "type": "error", "q": "The manager [let] the staff [to leave] early [because of] the [typhoon].", "answer": 1, "fix": "leave", "explain": "主動語態的 let 後面接受詞加原形動詞，不加 to，所以 to leave 應改為 leave。", "zh": "經理因為颱風讓員工提早下班。"},
    {"id": "infinitives-14", "type": "choice", "q": "He was made ___ the whole room again.", "options": ["to clean", "clean", "cleaning", "cleaned"], "answer": 0, "explain": "make + 受詞 + 原形，變成被動後要補回 to：was made to clean。clean 是主動語態才可使用的形式。", "zh": "他被迫把整間房間再打掃一遍。"},
    {"id": "infinitives-15", "type": "choice", "q": "She is old enough ___ alone.", "options": ["travel", "traveling", "to travel", "for traveling"], "answer": 2, "explain": "adj + enough + to V 表示「夠…可以…」，所以用 to travel。", "zh": "她已經夠大了，可以自己旅行。"},
    {"id": "infinitives-16", "type": "error", "q": "My grandfather [is said] [to live] in Tainan [when he was] [a young man].", "answer": 1, "fix": "to have lived", "explain": "when he was a young man 表示過去，比 is said 的時間更早，要用完成式不定詞 to have lived。", "zh": "據說我祖父年輕時住在台南。"}
  ]
},
"gerunds": {
  "id": "gerunds",
  "title": "動名詞與 to V／V-ing 的選擇",
  "summary": "學會動名詞（V-ing）當名詞的用法，並分辨哪些動詞接 V-ing、哪些接 to V，以及 stop、remember、forget、try 等意思會改變的動詞，這是學測與多益的高頻考點。",
  "sections": [
    {
      "type": "text",
      "title": "動名詞是什麼",
      "body": "動名詞是 **V-ing 形式、功能等於名詞**，可以當：\n- **主詞**：Swimming is good exercise.\n- **受詞**：She enjoys reading.\n- **補語**：My hobby is collecting stamps.\n- **介系詞的受詞**：He is good at fixing computers.\n否定是 **not + V-ing**（She regrets not studying harder.）。被動是 being + p.p.，完成式是 having + p.p.。\n關鍵觀念：**介系詞後面的動詞一律用 V-ing**，包括 to 當介系詞的情況（look forward to, be used to, object to, in addition to）。"
    },
    {
      "type": "table",
      "title": "只接 V-ing 與只接 to V 的常見動詞",
      "columns": ["接 V-ing", "接 to V"],
      "rows": [
        ["enjoy, mind, avoid, finish, practice, consider, suggest, admit, deny, keep, miss, risk, postpone, delay, imagine, escape", "want, hope, plan, decide, promise, refuse, afford, manage, offer, agree, expect, learn, pretend, fail, wish"],
        ["can't help, give up, put off, go on（持續）, be worth", "would like, need（主動）, tend, seem, appear, deserve, arrange, choose"]
      ]
    },
    {
      "type": "pattern",
      "title": "固定句型（後面接 V-ing）",
      "items": [
        {"form": "look forward to + V-ing", "note": "期待做…（to 是介系詞）"},
        {"form": "be used to / get used to + V-ing", "note": "習慣於…；對照 used to + V（過去經常）"},
        {"form": "spend time/money + (in) V-ing", "note": "花時間／錢做…"},
        {"form": "It is no use / no good + V-ing", "note": "做…沒有用"},
        {"form": "can't help + V-ing", "note": "忍不住…"},
        {"form": "be worth + V-ing", "note": "值得…（主動形式表被動意義）"},
        {"form": "have trouble / difficulty + (in) V-ing", "note": "做…有困難"},
        {"form": "feel like + V-ing", "note": "想要…"},
        {"form": "S + need + V-ing", "note": "需要被…（= need to be p.p.）"},
        {"form": "object to / be devoted to / in addition to + V-ing", "note": "to 為介系詞，後面接動名詞"}
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "He enjoys **playing** basketball after school.", "zh": "他喜歡放學後打籃球。"},
        {"en": "Would you mind **opening** the window?", "zh": "你介意打開窗戶嗎？", "note": "mind + V-ing"},
        {"en": "I'm looking forward to **seeing** you next week.", "zh": "我很期待下週見到你。", "note": "to 是介系詞"},
        {"en": "She spent two hours **preparing** for the presentation.", "zh": "她花了兩個小時準備簡報。"},
        {"en": "I'm not used to **getting** up so early.", "zh": "我不習慣這麼早起床。"},
        {"en": "It is no use **crying** over spilt milk.", "zh": "為打翻的牛奶哭泣是沒用的（覆水難收）。"},
        {"en": "On the way home, we stopped **to buy** some milk.", "zh": "回家路上，我們停下來買了一些牛奶。", "note": "stop to V：停下來去做另一件事"},
        {"en": "He stopped **talking** when the teacher came in.", "zh": "老師進來時他就不再說話了。", "note": "stop V-ing：停止做這個動作"},
        {"en": "Remember **to turn off** the lights before you leave the office.", "zh": "離開辦公室前記得關燈。", "note": "未做的事用 to V"},
        {"en": "I remember **putting** the key on the desk, but now it's gone.", "zh": "我記得把鑰匙放在桌上，但現在不見了。", "note": "已做的事用 V-ing"},
        {"en": "The old bridge needs **repairing** before winter.", "zh": "這座舊橋在冬天前需要修理。"},
        {"en": "I regret **to inform** you that the flight has been cancelled.", "zh": "我很遺憾通知您，班機已被取消。", "note": "regret to V：遺憾要做（宣布壞消息）"}
      ]
    },
    {
      "type": "table",
      "title": "意思會改變的動詞",
      "columns": ["動詞", "+ to V", "+ V-ing"],
      "rows": [
        ["stop", "停下來去做（stop to rest）", "停止做（stop smoking）"],
        ["remember", "記得要去做（還沒做）", "記得做過（已經做了）"],
        ["forget", "忘了要去做（沒做）", "忘了做過（常用 never forget V-ing）"],
        ["try", "努力嘗試做（try to pass）", "試試看（try adding salt）"],
        ["regret", "遺憾要做（regret to say）", "後悔做過（regret saying）"],
        ["mean", "打算（mean to help）", "意味著（mean waiting longer）"],
        ["go on", "接著做另一件事（go on to explain）", "持續做同一件事（go on talking）"]
      ]
    },
    {
      "type": "text",
      "title": "意思幾乎不變的動詞",
      "body": "- **like, love, hate, prefer, begin, start, continue**：接 to V 或 V-ing 意思差不多。\n- 但 **would like / would love / would prefer** 一定接 to V。\n- **begin / start** 如果主詞是物，或後面是 know, understand 這類狀態動詞，習慣用 to V（It began to rain. 與 It began raining. 皆可）。\n- **need / want / deserve + V-ing** 表被動意義：The car needs washing. = The car needs to be washed.\n- **see, hear, watch + 受詞 + V-ing / V** 屬於感官動詞，另見相關單元。"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "I'm looking forward to see you.", "right": "I'm looking forward to seeing you.", "why": "look forward to 的 to 是介系詞，後面要接 V-ing。"},
        {"wrong": "She suggested to go by MRT.", "right": "She suggested going by MRT.", "why": "suggest 後面接 V-ing（或 that 子句），不能接 to V。"},
        {"wrong": "He is used to stay up late.", "right": "He is used to staying up late.", "why": "be used to 是「習慣於」，to 為介系詞，後面接 V-ing；used to + 原形才是「過去常常」。"},
        {"wrong": "I enjoyed to talk with her.", "right": "I enjoyed talking with her.", "why": "enjoy 後面只接 V-ing。"},
        {"wrong": "He is good at to solve problems.", "right": "He is good at solving problems.", "why": "介系詞 at 後面的動詞必須用動名詞。"},
        {"wrong": "I forgot locking the door, so the cat ran out.", "right": "I forgot to lock the door, so the cat ran out.", "why": "門沒鎖是「忘了去做」，要用 forget to V；forget V-ing 是忘了已經做過的事。"}
      ]
    },
    {
      "type": "tip",
      "body": "**考試技巧**\n1. 先看空格前是不是介系詞（of, at, in, about, without, after, before, by…）：是的話一定填 V-ing。\n2. 遇到 to 時分辨它是「不定詞的 to」還是「介系詞的 to」：後面可以放名詞（look forward to the trip）的，就是介系詞，動詞要變 V-ing。\n3. stop／remember／forget／try／regret：看時間點。還沒做、要去做 → to V；已經做過 → V-ing。\n4. 記憶口訣：**MEGA PACS**（mind, enjoy, give up, avoid / practice, admit, consider, suggest）都接 V-ing。"
    }
  ],
  "questions": [
    {"id": "gerunds-01", "type": "choice", "q": "He enjoys ___ basketball after school.", "options": ["to play", "playing", "play", "played"], "answer": 1, "explain": "enjoy 後面只接 V-ing，所以用 playing。", "zh": "他喜歡放學後打籃球。"},
    {"id": "gerunds-02", "type": "choice", "q": "Would you mind ___ the window?", "options": ["to open", "open", "opened", "opening"], "answer": 3, "explain": "mind 後面接動名詞，Would you mind + V-ing 是客氣的請求句型。", "zh": "你介意打開窗戶嗎？"},
    {"id": "gerunds-03", "type": "choice", "q": "The singer avoided ___ at the photographers.", "options": ["looking", "to look", "look", "to looking"], "answer": 0, "explain": "avoid 後面接 V-ing，沒有 avoid to V 的用法。", "zh": "那位歌手避免看向攝影師。"},
    {"id": "gerunds-04", "type": "choice", "q": "I'm looking forward to ___ you next week.", "options": ["see", "saw", "seeing", "to see"], "answer": 2, "explain": "look forward to 的 to 是介系詞，後面要接 V-ing，所以用 seeing。", "zh": "我很期待下週見到你。"},
    {"id": "gerunds-05", "type": "choice", "q": "He spent two hours ___ his homework.", "options": ["to do", "doing", "do", "for doing"], "answer": 1, "explain": "spend + 時間 + (in) V-ing，表示花時間做某事，所以用 doing。", "zh": "他花了兩個小時寫功課。"},
    {"id": "gerunds-06", "type": "error", "q": "She [is looking forward] [to hear] from you [as soon as] [possible].", "answer": 1, "fix": "to hearing", "explain": "look forward to 的 to 是介系詞，後面要接 V-ing，所以 to hear 要改成 to hearing。", "zh": "她期待盡快收到你的消息。"},
    {"id": "gerunds-07", "type": "choice", "q": "Remember ___ the lights before you leave the office.", "options": ["turning off", "turned off", "having turned off", "to turn off"], "answer": 3, "explain": "離開前才要做的事是還沒發生的動作，用 remember to V（記得要…）。remember V-ing 則是記得做過。", "zh": "離開辦公室前記得關燈。"},
    {"id": "gerunds-08", "type": "choice", "q": "I remember ___ the key on the desk, but now it's gone.", "options": ["putting", "to put", "put", "to putting"], "answer": 0, "explain": "把鑰匙放在桌上是已經發生的事，用 remember + V-ing（記得做過）。", "zh": "我記得把鑰匙放在桌上，但現在不見了。"},
    {"id": "gerunds-09", "type": "choice", "q": "On the way home we stopped ___ some milk.", "options": ["buying", "bought", "to buy", "buy"], "answer": 2, "explain": "停下來是為了去買牛奶，目的用 stop to V。stop buying 則是「不再買」。", "zh": "回家路上我們停下來買了一些牛奶。"},
    {"id": "gerunds-10", "type": "error", "q": "[The company] [suggested] [to postpone] the meeting [until next week].", "answer": 2, "fix": "postponing", "explain": "suggest 後面接 V-ing（或 that 子句），不接 to V，所以 to postpone 應改為 postponing。", "zh": "公司建議將會議延到下週。"},
    {"id": "gerunds-11", "type": "choice", "q": "I'm not used to ___ up so early.", "options": ["get", "getting", "got", "be getting"], "answer": 1, "explain": "be used to 意為「習慣於」，to 是介系詞，後面接 V-ing。used to 後接原形才表示「過去常常」。", "zh": "我不習慣這麼早起床。"},
    {"id": "gerunds-12", "type": "choice", "q": "It is no use ___ over spilt milk.", "options": ["to cry", "cry", "cried", "crying"], "answer": 3, "explain": "It is no use + V-ing 是固定句型，意為「做…是沒有用的」。", "zh": "為打翻的牛奶哭泣是沒有用的。"},
    {"id": "gerunds-13", "type": "error", "q": "My brother [is used to] [stay up] late [because] he [works night shifts].", "answer": 1, "fix": "staying up", "explain": "be used to 的 to 是介系詞，後面要接 V-ing，所以 stay up 應改為 staying up。", "zh": "我哥哥習慣熬夜，因為他上夜班。"},
    {"id": "gerunds-14", "type": "choice", "q": "The old building needs ___ before winter.", "options": ["repairing", "to repair", "repaired", "to repairing"], "answer": 0, "explain": "need + V-ing 具有被動意義，等於 needs to be repaired。needs to repair 的主詞必須是能夠修理的人，不符合語意；need 後面不能直接接過去分詞 repaired；to repairing 不合文法。（補充：needs repair 把 repair 當名詞也正確，但不是本題選項。）", "zh": "這棟老建築在冬天前需要修理。"},
    {"id": "gerunds-15", "type": "choice", "q": "I regret ___ you that the flight has been cancelled.", "options": ["informing", "informed", "to inform", "inform"], "answer": 2, "explain": "宣布壞消息時用 regret to V（遺憾要…）。regret informing 是後悔過去已經通知了某人，不符合這裡的語氣。", "zh": "我很遺憾通知您，班機已被取消。"},
    {"id": "gerunds-16", "type": "error", "q": "I [remember] [to meet] her at a conference [years ago], but I [forgot] her name.", "answer": 1, "fix": "meeting", "explain": "years ago 表示見面已經發生，記得「做過」要用 remember + V-ing，所以 to meet 要改成 meeting。", "zh": "我記得幾年前在研討會上見過她，但我忘了她的名字。"}
  ]
},
"causative-perception": {
  "id": "causative-perception",
  "title": "使役動詞與感官動詞",
  "summary": "make, let, have, get, help 等使役動詞與 see, hear, watch, notice 等感官動詞，後面的受詞補語形式各不相同（原形、V-ing、p.p.、to V），是學測與多益的必考重點。",
  "sections": [
    {
      "type": "text",
      "title": "兩大類動詞，一個共同結構：S + V + O + 補語",
      "body": "**使役動詞**表示「讓／叫／使某人（物）做某事」；**感官動詞**（知覺動詞）表示「看到、聽到、感覺到某人在做某事」。兩者後面都是「**受詞 + 受詞補語**」，補語形式要看動詞與受詞的關係：\n- 受詞**主動**做那個動作 → 原形動詞 / V-ing / to V\n- 受詞**被**做那個動作 → 過去分詞（p.p.）\n例如：I had him **fix** the computer（他修）；I had the computer **fixed**（電腦被修）。"
    },
    {
      "type": "table",
      "title": "使役動詞的結構",
      "columns": ["動詞", "O 主動做", "O 被動承受", "語意"],
      "rows": [
        ["make", "make + O + V", "make + O + p.p.（較少見）", "強迫、使得（語氣強）"],
        ["let", "let + O + V", "let + O + be + p.p.", "允許、讓"],
        ["have", "have + O + V", "have + O + p.p.", "請／叫（付費、正式請託）；遭遇"],
        ["get", "get + O + to V", "get + O + p.p.", "說服、設法使；口語"],
        ["help", "help + O + (to) V", "—", "幫助（to 可省略）"],
        ["force / ask / allow", "force + O + to V", "—", "不是使役動詞，後面接 to V"]
      ]
    },
    {
      "type": "pattern",
      "title": "感官動詞的結構",
      "items": [
        {"form": "see / hear / watch / notice / feel + O + 原形動詞", "note": "強調「看到動作的完整過程（從頭到尾）」。"},
        {"form": "see / hear / watch / notice / feel + O + V-ing", "note": "強調「動作正在進行中」，或只看到一部分。"},
        {"form": "see / hear / feel + O + p.p.", "note": "受詞是「被…」：I heard my name called."},
        {"form": "be made to V / be seen to V / be heard to V", "note": "被動語態中，原本省略的 to 必須補回來。"},
        {"form": "keep / leave / catch / find + O + V-ing / p.p.", "note": "keep somebody waiting；catch someone stealing；leave the door unlocked。"}
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "My boss **made me work** overtime last night.", "zh": "老闆昨晚叫我加班。", "note": "make + O + 原形。"},
        {"en": "My mother **let me go** to the concert with my friends.", "zh": "媽媽讓我和朋友去看演唱會。"},
        {"en": "I **had my hair cut** yesterday.", "zh": "我昨天去剪了頭髮。", "note": "have + O + p.p.：頭髮是被剪的。"},
        {"en": "I **had the waiter bring** another glass of water.", "zh": "我請服務生再拿一杯水來。"},
        {"en": "I **got my brother to help** me with the homework.", "zh": "我說服哥哥幫我做功課。", "note": "get + O + to V。"},
        {"en": "I **had my wallet stolen** on the train.", "zh": "我的皮夾在火車上被偷了。", "note": "have + O + p.p. 也可表示遭遇不幸。"},
        {"en": "This app **helps you save** a lot of time.", "zh": "這個應用程式幫你省下許多時間。"},
        {"en": "I **saw the thief enter** the shop and run away.", "zh": "我看見小偷走進店裡然後跑掉。", "note": "完整動作用原形。"},
        {"en": "When I looked out the window, I **saw a boy crossing** the street.", "zh": "我往窗外看時，看到一個男孩正在過馬路。", "note": "強調進行中用 V-ing。"},
        {"en": "I **heard my name called** at the airport.", "zh": "我在機場聽到有人叫我的名字。", "note": "名字是「被叫」，用 p.p."},
        {"en": "Sorry to **keep you waiting**.", "zh": "抱歉讓你久等了。"},
        {"en": "The students **were made to rewrite** the essay.", "zh": "學生們被要求重寫那篇作文。", "note": "make 的被動要補回 to。"},
        {"en": "The man **was seen to leave** the building at midnight.", "zh": "有人看見那名男子在午夜離開那棟大樓。"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆的對比",
      "body": "**have vs. get**：have + O + V（原形）／get + O + **to V**；兩者接 p.p. 時意思相近，get 比較口語，也常帶「設法讓」的意味。\n**make vs. force**：make + O + V（原形）；force / require / ask / allow / persuade + O + **to V**。\n**let 沒有被動**：「被允許」要改用 be allowed to：Children are **not allowed to** enter. 不說 were let to。\n**help**：help + O + V 或 help + O + to V 皆可；help + V 也可（help save the planet）。\n**V-ing 與原形的語意差**：I saw him **cross** the street（看到他過完馬路）vs. I saw him **crossing** the street（看到他正在過馬路，可能被打斷）。\n**不能用被動的 let**：但 make、see、hear 的被動都必須加 to。"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "The teacher made us to stay after class.", "right": "The teacher made us stay after class.", "why": "主動語態中 make + O + 原形動詞，不加 to。"},
        {"wrong": "I had my computer fix by a technician.", "right": "I had my computer fixed by a technician.", "why": "電腦是被修理的，用 have + O + p.p.。"},
        {"wrong": "She was let to enter the building without a pass.", "right": "She was allowed to enter the building without a pass.", "why": "let 沒有被動，要用 be allowed to。"},
        {"wrong": "We watched the children to play in the park.", "right": "We watched the children play (playing) in the park.", "why": "感官動詞 + O 後接原形或 V-ing，不接 to V。"},
        {"wrong": "The students were made rewrite the essay.", "right": "The students were made to rewrite the essay.", "why": "make 變被動後，原本省略的 to 要補回來。"},
        {"wrong": "I got my brother help me.", "right": "I got my brother to help me.", "why": "get + O + to V，不能用原形。"},
        {"wrong": "I heard my name calling by someone.", "right": "I heard my name called by someone.", "why": "名字是被叫的，補語用過去分詞 called。"}
      ]
    },
    {
      "type": "tip",
      "title": "考試技巧",
      "body": "解題三步驟：**①** 認出動詞（make / let / have / get / help 或 see / hear / watch）。**②** 判斷受詞與動作的關係：受詞自己做 → 原形（get 用 to V、感官動詞可用 V-ing）；受詞被做 → p.p.。**③** 看句子是否為被動：被動時 make、感官動詞後的 to 要補回來，let 則換成 be allowed to。"
    }
  ],
  "questions": [
    {"id": "causative-perception-01", "type": "choice", "q": "My boss made me ___ overtime last night.", "options": ["work", "to work", "working", "worked"], "answer": 0, "explain": "make + O + 原形動詞，主動語態不加 to，所以選 work。", "zh": "老闆昨晚叫我加班。"},
    {"id": "causative-perception-02", "type": "choice", "q": "My mother let me ___ to the concert with my friends.", "options": ["to go", "going", "go", "went"], "answer": 2, "explain": "let + O + 原形動詞，故選 go。", "zh": "媽媽讓我和朋友去看演唱會。"},
    {"id": "causative-perception-03", "type": "choice", "q": "I had my hair ___ yesterday, so I look different today.", "options": ["cutting", "to cut", "cuts", "cut"], "answer": 3, "explain": "頭髮是被剪的，用 have + O + p.p.，所以是 cut（過去分詞與原形同形）。", "zh": "我昨天剪了頭髮，所以今天看起來不一樣。"},
    {"id": "causative-perception-04", "type": "choice", "q": "I finally got my brother ___ me with the homework.", "options": ["helping", "to help", "help", "helped"], "answer": 1, "explain": "get + O + to V，表示說服或設法讓某人做某事，所以選 to help。", "zh": "我終於說服哥哥幫我做功課。"},
    {"id": "causative-perception-05", "type": "choice", "q": "This app helps you ___ a lot of time.", "options": ["save", "saving", "to saving", "saved"], "answer": 0, "explain": "help + O + 原形動詞（to 可省略），所以用 save。其他形式不合。", "zh": "這個應用程式幫你節省許多時間。"},
    {"id": "causative-perception-06", "type": "choice", "q": "I'm sorry to keep you ___ so long.", "options": ["wait", "to wait", "waited", "waiting"], "answer": 3, "explain": "keep + O + V-ing 表示「使某人一直處於…狀態」，keep you waiting 為固定用法。", "zh": "很抱歉讓你等這麼久。"},
    {"id": "causative-perception-07", "type": "choice", "q": "I'll have the waiter ___ you another glass of water.", "options": ["to bring", "bring", "bringing", "brought"], "answer": 1, "explain": "have + O（人）+ 原形動詞，表示請某人做某事，故用 bring。", "zh": "我會請服務生再給你拿一杯水。"},
    {"id": "causative-perception-08", "type": "choice", "q": "Children are not ___ to enter this area without an adult.", "options": ["let", "made", "allowed", "had"], "answer": 2, "explain": "let 沒有被動語態，「被允許」要用 be allowed to。made 與 had 語意與結構皆不合。", "zh": "兒童沒有大人陪同不得進入這個區域。"},
    {"id": "causative-perception-09", "type": "choice", "q": "I saw the thief ___ the shop and run away with the cash.", "options": ["enter", "to enter", "entering", "entered"], "answer": 0, "explain": "動作完整發生，且後面與 run away 並列，兩者都用原形：saw the thief enter ... and run away。entering 與原形 run 不平行。", "zh": "我看見小偷走進店裡，然後拿著現金跑掉。"},
    {"id": "causative-perception-10", "type": "choice", "q": "I saw him ___ the street when a car hit him.", "options": ["to cross", "crossing", "crossed", "cross"], "answer": 1, "explain": "動作正在進行中被打斷（when a car hit him），用 V-ing，所以選 crossing。", "zh": "車子撞到他時，我看見他正在過馬路。"},
    {"id": "causative-perception-11", "type": "choice", "q": "The students were made ___ the essay again.", "options": ["rewrote", "rewriting", "to rewrite", "rewrite"], "answer": 2, "explain": "make 的主動為 make + O + 原形，變成被動時要補回 to：be made to V，所以選 to rewrite。", "zh": "學生們被要求重寫作文。"},
    {"id": "causative-perception-12", "type": "choice", "q": "The man was seen ___ the building at midnight.", "options": ["leave", "left", "leaves", "to leave"], "answer": 3, "explain": "感官動詞 see 的被動，原形要補回 to：was seen to leave。其他選項形式不對。", "zh": "有人看見那名男子在午夜離開那棟大樓。"},
    {"id": "causative-perception-13", "type": "error", "q": "The teacher [made us] [to stay] [after class] [yesterday].", "answer": 1, "fix": "stay", "explain": "make + O + 原形動詞，主動語態不加 to。", "zh": "老師昨天要我們留下來上課後留校。"},
    {"id": "causative-perception-14", "type": "error", "q": "I [had] my computer [fix] [by a technician] [yesterday].", "answer": 1, "fix": "fixed", "explain": "電腦是被修理的，要用 have + O + p.p.，所以是 fixed。", "zh": "我昨天請技術人員修了電腦。"},
    {"id": "causative-perception-15", "type": "error", "q": "She [was let] [to enter] the building [without a pass] [yesterday].", "answer": 0, "fix": "was allowed", "explain": "let 沒有被動語態，「被允許」要用 was allowed to enter。", "zh": "她昨天沒有通行證就被允許進入大樓。"},
    {"id": "causative-perception-16", "type": "error", "q": "I [heard] my name [calling] [by someone] [behind me].", "answer": 1, "fix": "called", "explain": "名字是被叫的，補語要用過去分詞 called（hear + O + p.p.）。", "zh": "我聽到有人在背後叫我的名字。"}
  ]
},
"participles": {
  "id": "participles",
  "title": "分詞當形容詞（-ing／-ed）",
  "summary": "分辨 interesting / interested 這類 -ing 與 -ed 形容詞，並學會用分詞修飾名詞，是學測與多益選擇題、改錯題的常客。",
  "sections": [
    {
      "type": "text",
      "title": "分詞當形容詞的基本觀念",
      "body": "動詞可以變成兩種分詞，在句中當形容詞使用：\n- **現在分詞（V-ing）**：主動、進行，或「令人…的」。\n- **過去分詞（p.p.／V-ed）**：被動、完成，或「感到…的」。\n以情緒動詞 interest, bore, surprise, excite, tire, confuse 為例：\n- **-ing** 描述「引起這種感覺的人事物」：The movie is boring.\n- **-ed** 描述「感受到這種感覺的人」：I am bored.\n判斷方法：問自己「這個名詞是**造成**情緒，還是**感受**到情緒？」造成 → -ing；感受 → -ed。"
    },
    {
      "type": "table",
      "title": "常見情緒形容詞對照",
      "columns": ["原形動詞", "-ing（令人…的）", "-ed（感到…的）"],
      "rows": [
        ["interest 使感興趣", "interesting 有趣的", "interested 感興趣的"],
        ["bore 使厭煩", "boring 無聊的", "bored 感到無聊的"],
        ["surprise 使驚訝", "surprising 令人驚訝的", "surprised 感到驚訝的"],
        ["excite 使興奮", "exciting 刺激的", "excited 感到興奮的"],
        ["tire 使疲累", "tiring 累人的", "tired 感到累的"],
        ["confuse 使困惑", "confusing 令人困惑的", "confused 感到困惑的"],
        ["embarrass 使尷尬", "embarrassing 令人尷尬的", "embarrassed 感到尷尬的"]
      ]
    },
    {
      "type": "pattern",
      "title": "分詞的位置與句型",
      "items": [
        {"form": "分詞 + 名詞", "note": "單獨的分詞放在名詞前面：a broken window, a sleeping baby"},
        {"form": "名詞 + 分詞片語", "note": "分詞帶有其他字詞時放在名詞後面：the girl standing at the door / a book written by Orwell"},
        {"form": "be / feel / look + 分詞", "note": "當主詞補語：She felt embarrassed."},
        {"form": "find / keep / make / leave + O + 分詞", "note": "當受詞補語：I found the lecture boring."},
        {"form": "數字-單數名詞 當形容詞", "note": "a five-year-old boy, a two-hour meeting（名詞不加 s）"},
        {"form": "副詞 + 過去分詞 複合形容詞", "note": "well-known, newly built, home-made, much-loved"}
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "The lecture was so **boring** that I fell asleep.", "zh": "這場演講太無聊了，我睡著了。", "note": "演講造成無聊 → -ing"},
        {"en": "I was **bored** by the long speech.", "zh": "我被冗長的演說弄得很無聊。", "note": "我感受到 → -ed"},
        {"en": "She felt **embarrassed** when she lost her wallet.", "zh": "她弄丟錢包時覺得很尷尬。"},
        {"en": "Be careful with the **broken** glass on the floor.", "zh": "小心地上的碎玻璃。", "note": "被動、已完成 → broken"},
        {"en": "The man **sitting** by the window is my uncle.", "zh": "坐在窗邊的那個男人是我的叔叔。", "note": "主動、進行 → V-ing，放名詞後面"},
        {"en": "I received an email **written** in English.", "zh": "我收到一封用英文寫的電子郵件。", "note": "被動 → p.p."},
        {"en": "We took a **tiring** but **rewarding** trip to Hualien.", "zh": "我們去花蓮旅行，雖然累人但很值得。"},
        {"en": "She has a **five-year-old** son.", "zh": "她有一個五歲的兒子。", "note": "year 不加 s"},
        {"en": "The teacher found the instructions **confusing**.", "zh": "老師覺得這些說明很令人困惑。", "note": "受詞補語"},
        {"en": "Customers **interested** in the new plan should call us.", "zh": "對新方案有興趣的顧客請來電。", "note": "interested in 對…感興趣"},
        {"en": "A **rolling** stone gathers no moss.", "zh": "滾石不生苔。", "note": "主動進行 → rolling"},
        {"en": "He bought a **used** car at a low price.", "zh": "他以低價買了一輛二手車。", "note": "used 是「被使用過的」"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆的地方",
      "body": "**1. 主動 vs. 被動（修飾名詞）**\n- a **developing** country：發展中的國家（正在發展，主動）\n- a **developed** country：已開發國家（被開發完成）\n- **boiling** water：沸騰中的水；**boiled** egg：被煮熟的蛋\n- a **sleeping** baby（睡著中的）；a **sleeping** bag（睡覺用的，此處是動名詞）\n**2. 不及物動詞的過去分詞表「完成」，不是被動**：fallen leaves（落下的葉子）、retired teacher（退休的老師）、graduated students（畢業生）。\n**3. 分詞片語等於省略關係代名詞**：the girl who is standing there → the girl standing there；the book that was written by Orwell → the book written by Orwell。\n**4. 搭配介系詞的 -ed**：interested in、surprised at/by、bored with、worried about、satisfied with、tired of。"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "I was very boring during the lecture.", "right": "I was very bored during the lecture.", "why": "主詞 I 是感受到無聊的人，要用 bored；boring 表示「（人事物）令人無聊」。"},
        {"wrong": "The news was surprised.", "right": "The news was surprising.", "why": "消息是引起驚訝的原因，要用 surprising。"},
        {"wrong": "The girl stood next to me is my classmate.", "right": "The girl standing next to me is my classmate.", "why": "省略關係代名詞後的主動分詞要用 V-ing，不能保留過去式動詞。"},
        {"wrong": "He is a five-years-old boy.", "right": "He is a five-year-old boy.", "why": "數字 + 單數名詞組成複合形容詞，名詞不加 s。"},
        {"wrong": "The students interesting in the course signed up.", "right": "The students interested in the course signed up.", "why": "學生是「感到有興趣」，要用 interested；interested in 是固定搭配。"},
        {"wrong": "Look at the broking window.", "right": "Look at the broken window.", "why": "窗戶是「被打破的」，要用過去分詞 broken；不規則動詞的過去分詞要熟記。"}
      ]
    },
    {
      "type": "tip",
      "body": "**考試技巧**\n1. 先看被修飾的名詞：是人且是「感受者」→ -ed；是事物或造成情緒的原因 → -ing。\n2. 分詞放在名詞後面、與名詞之間沒有連接詞或動詞時，用「主動 → V-ing、被動 → p.p.」判斷。\n3. 看到 a ___-year-old / a ___-hour 結構，單位名詞一定用單數。\n4. 看到 in、about、with、at 等介系詞緊接在空格後面，通常是 -ed 形容詞（interested in, worried about, satisfied with）。"
    }
  ],
  "questions": [
    {"id": "participles-01", "type": "choice", "q": "The movie was so ___ that I fell asleep.", "options": ["bored", "boring", "bore", "bores"], "answer": 1, "explain": "電影是造成無聊的原因，用 -ing 形容詞 boring。bored 用來形容人的感受。", "zh": "這部電影太無聊了，我睡著了。"},
    {"id": "participles-02", "type": "choice", "q": "I was ___ by the long speech.", "options": ["bore", "boring", "bores", "bored"], "answer": 3, "explain": "主詞 I 是感受到無聊的人，用 -ed 形容詞 bored；bore 與 bores 不是形容詞。", "zh": "我被那場冗長的演說弄得很無聊。"},
    {"id": "participles-03", "type": "choice", "q": "The news was ___, and everyone cheered.", "options": ["exciting", "excited", "excite", "excites"], "answer": 0, "explain": "news 是引起興奮的原因，用 exciting。excited 通常形容人。", "zh": "這個消息令人興奮，大家都歡呼起來。"},
    {"id": "participles-04", "type": "choice", "q": "She felt ___ when she lost her wallet in front of everyone.", "options": ["embarrassing", "embarrass", "embarrassed", "embarrasses"], "answer": 2, "explain": "felt 後面接形容詞，she 是感受到尷尬的人，用 embarrassed。", "zh": "她在大家面前弄丟錢包，覺得很尷尬。"},
    {"id": "participles-05", "type": "choice", "q": "Be careful with the ___ glass on the floor.", "options": ["break", "broken", "breaking", "breaks"], "answer": 1, "explain": "玻璃是「被打破的」，用過去分詞 broken 修飾名詞。", "zh": "小心地上的碎玻璃。"},
    {"id": "participles-06", "type": "error", "q": "The [surprised] news [made] everyone [at the meeting] [excited].", "answer": 0, "fix": "surprising", "explain": "news 是引起驚訝的原因，要用 surprising；surprised 用來描述感到驚訝的人。", "zh": "這令人驚訝的消息讓開會的每個人都很興奮。"},
    {"id": "participles-07", "type": "choice", "q": "The man ___ by the window is my uncle.", "options": ["sit", "sat", "is sitting", "sitting"], "answer": 3, "explain": "省略 who is 之後，主動進行用 V-ing，the man sitting by the window。is sitting 會讓句子有兩個動詞卻沒有連接詞；sit、sat 形式也不對。", "zh": "坐在窗邊的那個男人是我的叔叔。"},
    {"id": "participles-08", "type": "choice", "q": "I received an email ___ in English.", "options": ["written", "writing", "wrote", "to write"], "answer": 0, "explain": "email 與 write 是被動關係，用過去分詞 written 修飾名詞（= that was written in English）。", "zh": "我收到一封用英文寫的電子郵件。"},
    {"id": "participles-09", "type": "choice", "q": "The students ___ in the speech contest should sign up today.", "options": ["interesting", "interest", "interested", "to interest"], "answer": 2, "explain": "學生是感到有興趣的人，用 interested in。interesting 表示「有趣的」，語意不合。", "zh": "對演講比賽有興趣的學生今天應報名。"},
    {"id": "participles-10", "type": "error", "q": "I [felt] [boring] [during] [the lecture].", "answer": 1, "fix": "bored", "explain": "I 是感受到無聊的人，要用 bored；boring 是形容令人無聊的事物。", "zh": "上課期間我覺得很無聊。"},
    {"id": "participles-11", "type": "choice", "q": "It was a ___ trip, so we all needed a long rest.", "options": ["tired", "tiring", "tire", "tires"], "answer": 1, "explain": "trip 是造成疲累的原因，用 tiring。tired 修飾人，如 tired travelers。", "zh": "那是一趟累人的旅行，所以我們都需要好好休息。"},
    {"id": "participles-12", "type": "choice", "q": "She has a ___ son.", "options": ["five-years-old", "five years old", "five-year-olds", "five-year-old"], "answer": 3, "explain": "數字加單數名詞形成複合形容詞，修飾 son 時用 five-year-old，year 不加 s，也不能少連字號。", "zh": "她有一個五歲的兒子。"},
    {"id": "participles-13", "type": "error", "q": "The girl [stood] [next to me] is [my new] [classmate].", "answer": 0, "fix": "standing", "explain": "省略 who is 後，主動的分詞用 V-ing：The girl standing next to me。stood 是過去式動詞，不能這樣修飾名詞。", "zh": "站在我旁邊的女孩是我的新同學。"},
    {"id": "participles-14", "type": "choice", "q": "Many students were ___ by the teacher's long explanation.", "options": ["confusing", "confused", "confuse", "to confuse"], "answer": 1, "explain": "學生是「感到困惑」的人，用過去分詞 confused（be confused by 被…搞糊塗）。confusing 形容「令人困惑」的事物，例如 The explanation was confusing.；confuse 是原形動詞，to confuse 是不定詞，都不能放在 were 後面當補語表示這個意思。", "zh": "很多學生被老師冗長的解釋搞糊塗了。"},
    {"id": "participles-15", "type": "choice", "q": "A ___ stone gathers no moss.", "options": ["rolled", "rolls", "rolling", "roll"], "answer": 2, "explain": "石頭正在滾動，是主動、進行的意思，用現在分詞 rolling 修飾 stone。", "zh": "滾石不生苔。"},
    {"id": "participles-16", "type": "error", "q": "[Most of] the students [interesting] in [the course] [have already signed up].", "answer": 1, "fix": "interested", "explain": "學生是「感到有興趣」的人，應用 interested in，而不是 interesting。", "zh": "大部分對這門課有興趣的學生都已經報名了。"}
  ]
},
"participle-clauses": {
  "id": "participle-clauses",
  "title": "分詞構句",
  "summary": "把「連接詞 + 主詞 + 動詞」的副詞子句簡化成分詞片語，讓句子更精簡。重點是主詞一致、主動被動的判斷，以及避免懸垂分詞。",
  "sections": [
    {
      "type": "text",
      "title": "什麼是分詞構句",
      "body": "分詞構句是把**副詞子句**（表時間、原因、條件、讓步、伴隨狀況）簡化成**分詞片語**。\n簡化的前提：**副詞子句與主要子句的主詞相同**。\n步驟：\n- 1. 刪掉連接詞（意思需要清楚時可保留，如 while, after, when, before）。\n- 2. 刪掉與主要子句相同的主詞。\n- 3. 動詞改為分詞：主動 → **V-ing**；被動 → **p.p.**（省略 being）；比主要子句更早發生 → **Having + p.p.**。\n- 4. 否定放前面：**Not + V-ing**。\n例：Because she felt tired, she went to bed early. → **Feeling tired**, she went to bed early."
    },
    {
      "type": "table",
      "title": "四種基本形式",
      "columns": ["類型", "形式", "原句 → 簡化"],
      "rows": [
        ["主動、同時或緊接", "V-ing", "When he opened the door, he saw a cat. → Opening the door, he saw a cat."],
        ["被動", "(Being) p.p.", "Because she was frightened by the noise, she screamed. → (Being) frightened by the noise, she screamed."],
        ["主動、動作較早", "Having + p.p.", "Because he had finished the work, he went home. → Having finished the work, he went home."],
        ["否定", "Not + V-ing", "As I didn't know what to say, I kept silent. → Not knowing what to say, I kept silent."]
      ]
    },
    {
      "type": "pattern",
      "title": "相關句型",
      "items": [
        {"form": "連接詞 + V-ing / p.p., S + V", "note": "保留 while, when, after, before, once, if, although 讓語意更清楚：While waiting for the bus, I read the news."},
        {"form": "Being / Having been + 形容詞或名詞, S + V", "note": "being 常省略：(Being) tired, she went to bed. / (Being) a student, he gets a discount."},
        {"form": "獨立分詞構句：S1 + 分詞, S2 + V", "note": "主詞不同時，分詞前保留自己的主詞：Weather permitting, we will go hiking."},
        {"form": "with + O + 分詞/形容詞/介詞片語", "note": "表示伴隨狀況：She sat there with her eyes closed."},
        {"form": "固定用法", "note": "Generally speaking / Judging from / Considering / Strictly speaking 等不受主詞一致限制"}
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "**Opening** the door, he found the room empty.", "zh": "打開門時，他發現房間是空的。", "note": "主動、時間"},
        {"en": "**Not knowing** what to say, he stayed silent.", "zh": "不知道要說什麼，他保持沉默。", "note": "否定、原因"},
        {"en": "**Frightened** by the noise, the baby began to cry.", "zh": "嬰兒被聲響嚇到，開始哭了起來。", "note": "被動，省略 Being"},
        {"en": "**Having made** a mistake in the first test, he checked carefully this time.", "zh": "他在第一次考試犯了錯，所以這次仔細檢查。", "note": "動作較早 → Having p.p."},
        {"en": "**While waiting** for the bus, I read the news on my phone.", "zh": "等公車時，我用手機看新聞。", "note": "保留 while"},
        {"en": "**After finishing** his homework, Tom turned on the TV.", "zh": "寫完功課後，湯姆打開電視。"},
        {"en": "**Seen** from the top of the hill, the city looks like a toy model.", "zh": "從山頂看下去，這座城市像個玩具模型。", "note": "被動"},
        {"en": "**Weather permitting**, we will have the picnic on Sunday.", "zh": "如果天氣許可，我們週日會去野餐。", "note": "獨立分詞構句，主詞不同"},
        {"en": "The train left at six, **arriving** in Taichung two hours later.", "zh": "火車六點出發，兩小時後抵達台中。", "note": "表示結果／接續動作"},
        {"en": "She sat by the window **with her eyes closed**.", "zh": "她閉著眼睛坐在窗邊。", "note": "with 的附帶狀況"},
        {"en": "**Encouraged** by his teacher, Ming decided to study abroad.", "zh": "受到老師鼓勵，阿明決定出國留學。"},
        {"en": "**Judging from** the clouds, it will rain soon.", "zh": "從雲層判斷，快要下雨了。", "note": "固定用法，不受主詞限制"}
      ]
    },
    {
      "type": "text",
      "title": "判斷主動與被動、時間先後",
      "body": "**1. 主動或被動？** 看分詞前面省略的主詞，與這個動詞是「做」還是「被做」的關係：\n- She heard the news. → **Hearing** the news, she cried.（她聽到）\n- She was told the news. → **Told** the news, she cried.（她被告知）\n**2. 同時或較早？**\n- 兩個動作同時或連續：用 V-ing。\n- 分詞動作明顯比主要動詞早完成：用 **Having p.p.**。**Having finished** the work, he went home. 強調「做完才離開」。\n**3. 分詞構句與關係子句的差別**：分詞構句修飾**整個動作**（放在句首或句尾以逗號隔開），關係詞省略後的分詞片語是直接修飾**名詞**，中間沒有逗號。\n**4. 不是所有連接詞都能保留**：because, as（原因）通常要刪；while, when, after, before, once, if, although 可保留，增加清晰度。"
    },
    {
      "type": "text",
      "title": "懸垂分詞（Dangling Participle）",
      "body": "分詞片語的邏輯主詞**必須**是主要子句的主詞。如果不一致，就叫懸垂分詞，是考試很愛考的錯誤。\n- ✗ Walking along the beach, a beautiful shell caught my eye.（走路的不可能是 shell）\n- ✓ Walking along the beach, **I** found a beautiful shell.\n- ✗ Having finished the exam, the bell rang.\n- ✓ Having finished the exam, **the students** left the room.\n解決方式有兩種：改主要子句的主詞，或把分詞片語還原成完整副詞子句。\n例外：獨立分詞構句（Weather permitting…）以及 generally speaking、judging from、considering、speaking of 等已固定的用法。"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "Surprising by the news, she dropped her cup.", "right": "Surprised by the news, she dropped her cup.", "why": "她是被消息嚇到，是被動關係，要用 p.p.（Surprised）。"},
        {"wrong": "Walking to school, a dog chased me.", "right": "Walking to school, I was chased by a dog.", "why": "走路的人是 I，不是 a dog；主要子句主詞必須與分詞的邏輯主詞一致，否則是懸垂分詞。"},
        {"wrong": "Know not the answer, he raised his hand anyway.", "right": "Not knowing the answer, he raised his hand anyway.", "why": "否定的分詞構句是 Not + V-ing，不能把 not 放在動詞後面。"},
        {"wrong": "Seeing that film three times before, he didn't want to go again.", "right": "Having seen that film three times before, he didn't want to go again.", "why": "看電影發生在「不想去」之前，動作較早，要用 Having + p.p."},
        {"wrong": "Weather permit, we will go hiking tomorrow.", "right": "Weather permitting, we will go hiking tomorrow.", "why": "weather 與 permit 是主動關係，獨立分詞構句要用 V-ing（permitting）。"},
        {"wrong": "Being finished the report, she went home.", "right": "Having finished the report, she went home.", "why": "主動的完成要用 Having + p.p.，不能用 Being + p.p. 表示主動。"}
      ]
    },
    {
      "type": "tip",
      "body": "**考試技巧**\n1. 逗號前是分詞片語時，先找逗號後面主詞，問「這個主詞能不能做這個分詞的動作？」能 → 主動 V-ing；是被…的人事物 → p.p.。\n2. 分詞後面有受詞（opening the door, writing a report）通常是主動；後面接 by + 人（frightened by, written by）通常是被動。\n3. 看到 Not、Having、Being 開頭先想 Not + V-ing、Having + p.p.、Being + p.p. 的組合。\n4. 選項若有 After / While / Before 加分詞，用它們的語意檢查動作順序。\n5. 閱讀與寫作中，分詞構句可讓句子更精簡，但主詞不一致時最好還原成完整子句。"
    }
  ],
  "questions": [
    {"id": "participle-clauses-01", "type": "choice", "q": "___ the door, he found the room empty.", "options": ["Open", "Opening", "Opened", "To opened"], "answer": 1, "explain": "he 是打開門的人，主動關係，用 V-ing。Open 與 Opened 形式不符，To opened 文法錯誤。", "zh": "打開門時，他發現房間是空的。"},
    {"id": "participle-clauses-02", "type": "choice", "q": "___ TV in the living room, she heard a strange noise.", "options": ["Watch", "Watched", "Be watching", "Watching"], "answer": 3, "explain": "she 與 watch 是主動關係，動作同時，用 Watching（等於 While she was watching TV）。", "zh": "在客廳看電視時，她聽到一個奇怪的聲音。"},
    {"id": "participle-clauses-03", "type": "choice", "q": "___ by the noise, the baby began to cry.", "options": ["Frightened", "Frightening", "Frighten", "Having frightening"], "answer": 0, "explain": "嬰兒是被嚇到的，被動關係，用過去分詞 Frightened（省略 Being）。", "zh": "嬰兒被聲音嚇到，開始哭了起來。"},
    {"id": "participle-clauses-04", "type": "choice", "q": "After ___ his homework, Tom turned on the TV.", "options": ["finish", "to finish", "finishing", "finished"], "answer": 2, "explain": "After 是介系詞（也可保留的連接詞），後面接 V-ing，所以用 finishing。", "zh": "寫完功課後，湯姆打開電視。"},
    {"id": "participle-clauses-05", "type": "choice", "q": "___ what to say, he stayed silent.", "options": ["Knowing not", "Not knowing", "Not known", "No knowing"], "answer": 1, "explain": "否定的分詞構句是 Not + V-ing，也就是 Not knowing。其他選項形式或語態都不對。", "zh": "不知道要說什麼，他保持沉默。"},
    {"id": "participle-clauses-06", "type": "error", "q": "[Surprising] by the news, she [dropped] her [coffee] [cup].", "answer": 0, "fix": "Surprised", "explain": "她是被消息嚇到，是被動關係，要用過去分詞 Surprised，不是 Surprising。", "zh": "被消息嚇了一跳，她把咖啡杯掉到地上。"},
    {"id": "participle-clauses-07", "type": "choice", "q": "The letter, ___ in haste, contained several errors.", "options": ["writing", "wrote", "having written", "written"], "answer": 3, "explain": "信是被寫出來的，被動關係，用過去分詞 written（= which was written in haste）。", "zh": "那封倉促寫成的信有好幾處錯誤。"},
    {"id": "participle-clauses-08", "type": "choice", "q": "___ from the top of the hill, the city looks like a toy model.", "options": ["Seen", "Seeing", "Having seen", "To see"], "answer": 0, "explain": "city 是被看的對象，被動關係，用 Seen（= When it is seen from…）。Seeing 表示城市在看，不合邏輯。", "zh": "從山頂看下去，這座城市像個玩具模型。"},
    {"id": "participle-clauses-09", "type": "choice", "q": "Weather ___, we will hold the picnic on Sunday.", "options": ["permit", "permitted", "permitting", "to permit"], "answer": 2, "explain": "這是獨立分詞構句，主詞 weather 與主要子句不同，weather 主動「允許」，所以用 permitting。", "zh": "如果天氣許可，我們週日會舉辦野餐。"},
    {"id": "participle-clauses-10", "type": "error", "q": "[After] [finish] his homework, Tom [turned on] [the TV].", "answer": 1, "fix": "finishing", "explain": "保留連接詞 After 時，後面的分詞要用 V-ing：After finishing his homework。", "zh": "寫完功課後，湯姆打開電視。"},
    {"id": "participle-clauses-11", "type": "choice", "q": "Walking along the beach, ___.", "options": ["a beautiful shell caught my eye", "I found a beautiful shell", "the sunset was breathtaking", "the sea looked calm"], "answer": 1, "explain": "分詞片語 Walking 的邏輯主詞必須與主要子句主詞相同，只有 I 能散步。其餘選項的主詞（shell、sunset、sea）都是懸垂分詞。", "zh": "沿著海灘散步時，我發現了一個漂亮的貝殼。"},
    {"id": "participle-clauses-12", "type": "choice", "q": "___ a mistake in the first test, he checked everything carefully this time.", "options": ["Make", "Made", "To make", "Having made"], "answer": 3, "explain": "犯錯發生在「這次仔細檢查」之前，動作較早且為主動，用 Having made。Made 是過去分詞，語意變成被動，不合。", "zh": "他在第一次考試中犯了錯，所以這次仔細檢查了每一題。"},
    {"id": "participle-clauses-13", "type": "error", "q": "[Weather] [permit], we will go [hiking] [tomorrow].", "answer": 1, "fix": "permitting", "explain": "獨立分詞構句中，weather 與 permit 是主動關係，要用 V-ing：Weather permitting。", "zh": "如果天氣許可，我們明天會去健行。"},
    {"id": "participle-clauses-14", "type": "choice", "q": "With the lights ___, we couldn't see the stage.", "options": ["turned off", "turning off", "turn off", "to turn off"], "answer": 0, "explain": "with + 受詞 + 分詞表示伴隨狀況；lights 是被關掉的，被動關係，用 turned off。turning off 表示燈自己去關別的東西，語意不通。", "zh": "燈被關掉了，我們看不到舞台。"},
    {"id": "participle-clauses-15", "type": "choice", "q": "___ by his teacher, Ming decided to study abroad.", "options": ["Encouraging", "Having encouraging", "Encouraged", "To encourage"], "answer": 2, "explain": "阿明是被老師鼓勵的，被動關係，用 Encouraged（省略 Being）。", "zh": "受到老師鼓勵，阿明決定出國留學。"},
    {"id": "participle-clauses-16", "type": "error", "q": "[Seeing] the film [three times] [before], he [decided not to go] again.", "answer": 0, "fix": "Having seen", "explain": "看電影發生在決定之前，是更早完成的主動動作，要用 Having seen。", "zh": "因為之前已經看過那部電影三次，他決定不再去看了。"}
  ]
},
"conjunctions": {
  "id": "conjunctions",
  "title": "對等連接詞與轉折語",
  "summary": "學會用 for、and、nor、but、or、yet、so 連接句子，並分清楚 however、therefore 這類轉折副詞的標點用法；能避免逗號連接句（comma splice）這種常見錯誤。",
  "sections": [
    {
      "type": "text",
      "title": "概念：兩種「連接」方式",
      "body": "英文把兩個意思相關的句子接起來，主要有兩種工具：\n- **對等連接詞（coordinating conjunctions）**：for、and、nor、but、or、yet、so，記成 **FANBOYS**。它們放在兩個子句**中間**，前面通常加逗號。\n- **轉折語／連接副詞（conjunctive adverbs）**：however、therefore、moreover、otherwise、nevertheless 等。它們**不是**連接詞，不能單獨把兩個句子黏在一起，前面要用**句號或分號**。\n兩個完整句子之間只放逗號、沒有連接詞，就是 **comma splice（逗號連接句）**，是正式寫作與改錯題的錯誤。"
    },
    {
      "type": "table",
      "title": "FANBOYS 七個連接詞",
      "columns": ["連接詞", "功能", "例句"],
      "rows": [
        ["for", "原因（= because，較正式）", "He must be home, for the lights are on."],
        ["and", "並列、補充", "She opened the window, and fresh air came in."],
        ["nor", "否定的並列（後面要倒裝）", "He didn't call, nor did he write."],
        ["but", "轉折、對比", "I wanted to go, but I had to work."],
        ["or", "選擇、否則", "Hurry up, or you will miss the train."],
        ["yet", "出乎意料的轉折（≈ but）", "The room was small, yet it felt cozy."],
        ["so", "結果", "It was raining, so we stayed in."]
      ]
    },
    {
      "type": "pattern",
      "title": "標點公式",
      "items": [
        {"form": "完整句, + FANBOYS + 完整句.", "note": "連接兩個子句：逗號 + 連接詞，如 I was tired, so I went to bed."},
        {"form": "完整句. However, + 完整句.", "note": "轉折語放句首，後接逗號；前一句用句號結束。"},
        {"form": "完整句; however, + 完整句.", "note": "也可用分號連接，轉折語後加逗號。"},
        {"form": "完整句, however, 不可只用逗號接完整句", "note": "The test was hard, however I passed. 是 comma splice，應改 but 或 ; however,。"},
        {"form": "Neither/nor 結構：nor + 助動詞 + 主詞", "note": "nor 連接子句時要倒裝：..., nor did he write."},
        {"form": "祈使句, or/and + S + will V", "note": "or 表示「否則」，and 表示「就會」。"}
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "I wanted to join the trip, **but** I had to work that weekend.", "zh": "我想參加那次旅行，但那個週末我得上班。"},
        {"en": "Leave now, **or** you will miss the last bus.", "zh": "現在出發，否則你會錯過末班車。", "note": "祈使句 + or + S will V。"},
        {"en": "She studied hard, **so** she passed the exam.", "zh": "她很用功，所以通過了考試。"},
        {"en": "The apartment is small, **yet** it feels comfortable.", "zh": "這間公寓很小，卻住起來很舒適。"},
        {"en": "He doesn't drink coffee, **nor** does he drink tea.", "zh": "他不喝咖啡，也不喝茶。", "note": "nor 之後倒裝。"},
        {"en": "It was raining. **However**, we still went to the night market.", "zh": "當時在下雨。不過，我們還是去了夜市。", "note": "However 在句首，後加逗號。"},
        {"en": "The project was delayed; **therefore**, the client was upset.", "zh": "專案延誤了，因此客戶不高興。", "note": "分號 + therefore + 逗號。"},
        {"en": "Book your hotel now; **otherwise**, you may have nowhere to stay.", "zh": "現在就訂旅館，否則你可能沒地方住。"},
        {"en": "Some students prefer online classes. **On the other hand**, others like face-to-face lessons.", "zh": "有些學生偏好線上課程；另一方面，也有人喜歡面對面上課。"},
        {"en": "Ms. Chen is an excellent speaker. **Moreover**, she is very well prepared.", "zh": "陳小姐是很棒的講者，而且她準備得很充分。"},
        {"en": "She was exhausted; **nevertheless**, she finished the report that night.", "zh": "她累壞了，儘管如此，她當晚還是寫完了報告。"}
      ]
    },
    {
      "type": "table",
      "title": "轉折語依功能分類",
      "columns": ["功能", "常用轉折語", "標點示範"],
      "rows": [
        ["對比／讓步", "however, nevertheless, nonetheless, on the other hand, in contrast", "It was cheap. However, it broke quickly."],
        ["結果", "therefore, thus, as a result, consequently", "He missed the bus; as a result, he was late."],
        ["補充", "moreover, furthermore, besides, in addition", "The plan is cheap. Moreover, it is fast."],
        ["否則", "otherwise, or else", "Save the file; otherwise, you will lose it."],
        ["舉例", "for example, for instance", "Many fruits are sweet; for example, mangoes are."],
        ["時間／順序", "first, then, meanwhile, finally", "Meanwhile, the guests were waiting outside."]
      ]
    },
    {
      "type": "text",
      "title": "和相似結構的比較",
      "body": "- **but vs. however**：but 是連接詞，放兩個子句中間，前面用逗號；however 是副詞，放句首或前有分號／句號。\n- **although / though vs. but**：although 是從屬連接詞，Although it rained, we went out；**不能**和 but 同時用在同一句（Although..., but... 是錯的）。\n- **so vs. therefore**：so 是連接詞（, so +子句）；therefore 是副詞（; therefore, ...）。\n- **for vs. because**：for 只能放兩個子句中間，不能放句首；because 句首、句中都可以。\n- **yet vs. but**：兩者都表轉折，yet 帶有「居然、仍然」的意外感，較強調對比。\n- **and 的位置**：連接兩個詞時不加逗號：tea and coffee；三個以上最後一項前常用逗號：tea, coffee, and juice。"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "The bus was late, I walked to school.", "right": "The bus was late, so I walked to school.", "why": "兩個完整句子只用逗號相連是 comma splice，要加連接詞（so），或改用句號／分號。"},
        {"wrong": "The test was difficult, however I passed it.", "right": "The test was difficult, but I passed it.（或：The test was difficult; however, I passed it.）", "why": "however 是副詞不是連接詞，不能只靠逗號接兩個句子。"},
        {"wrong": "Although he was tired, but he kept working.", "right": "Although he was tired, he kept working.", "why": "although 與 but 不能同時使用，英文一句只用一個連接成分表示轉折。"},
        {"wrong": "He didn't call, nor he sent a message.", "right": "He didn't call, nor did he send a message.", "why": "nor 引導子句時，後面要倒裝成「助動詞 + 主詞」。"},
        {"wrong": "For the road was icy, we drove slowly.", "right": "Because the road was icy, we drove slowly.", "why": "連接詞 for（因為）不能放句首，句首要用 because。"}
      ]
    },
    {
      "type": "tip",
      "title": "考試技巧",
      "body": "遇到兩個完整句子之間的空格，先問自己：**中間是逗號、分號還是句號？** 若是逗號，選項要選 FANBOYS（but、so、or...）；若是分號或句號後，選 however、therefore、otherwise 等轉折語（後面常有逗號）。再看語意：因果用 so／therefore，對比用 but／however／yet，否則用 or／otherwise。多益 Part 5、6 常考此判斷。"
    }
  ],
  "questions": [
    {"id": "conjunctions-01", "type": "choice", "q": "I wanted to go hiking, ___ it rained all day.", "options": ["so", "but", "or", "for"], "answer": 1, "explain": "想去健行卻下雨，前後語意相反，用 but。so 表結果，or 表選擇，for 表原因，皆不合。", "zh": "我想去健行，但雨下了一整天。"},
    {"id": "conjunctions-02", "type": "choice", "q": "You should hurry, ___ you will miss the train.", "options": ["or", "and", "but", "so"], "answer": 0, "explain": "祈使／建議句 + or + 未來子句，表示「否則」。and 會變成「趕快就會錯過火車」，語意不合。", "zh": "你該快一點，否則會趕不上火車。"},
    {"id": "conjunctions-03", "type": "choice", "q": "He studied hard, ___ he passed the exam.", "options": ["but", "or", "yet", "so"], "answer": 3, "explain": "用功讀書是原因，通過考試是結果，用 so。but、yet 表轉折，or 表選擇，語意不合。", "zh": "他很用功，所以通過了考試。"},
    {"id": "conjunctions-04", "type": "choice", "q": "It was raining; ___, we still went to the park.", "options": ["because", "although", "however", "so"], "answer": 2, "explain": "分號後接逗號 + 子句，需要連接副詞 however（然而）。because、although、so 都是連接詞，不能這樣用。", "zh": "當時在下雨；然而我們還是去了公園。"},
    {"id": "conjunctions-05", "type": "choice", "q": "The room was small, ___ it was clean and comfortable.", "options": ["so", "or", "yet", "for"], "answer": 2, "explain": "小房間卻乾淨舒適，語意是出乎意料的轉折，用 yet。so 表結果，or 表選擇，for 表原因。", "zh": "房間很小，卻乾淨又舒適。"},
    {"id": "conjunctions-06", "type": "choice", "q": "The project was delayed. ___, the client was not happy.", "options": ["Although", "Therefore", "However", "Because"], "answer": 1, "explain": "專案延誤是原因，客戶不高興是結果，用 Therefore。However 表轉折；Although、Because 是從屬連接詞，不能放在句號後這樣用。", "zh": "專案延誤了。因此客戶不太高興。"},
    {"id": "conjunctions-07", "type": "choice", "q": "She was tired; ___, she finished the report.", "options": ["moreover", "nevertheless", "therefore", "for example"], "answer": 1, "explain": "累了卻仍完成報告，是讓步轉折，用 nevertheless（儘管如此）。其餘語意不合。", "zh": "她很累；儘管如此，她還是完成了報告。"},
    {"id": "conjunctions-08", "type": "choice", "q": "He didn't call me, ___ did he send a message.", "options": ["and", "but", "nor", "or"], "answer": 2, "explain": "nor 表「也不」，後面倒裝 did he send。其他連接詞後不能接倒裝的否定意思。", "zh": "他沒有打電話給我，也沒有傳訊息。"},
    {"id": "conjunctions-09", "type": "choice", "q": "We need to book a hotel now; ___, we may have nowhere to stay.", "options": ["however", "moreover", "for instance", "otherwise"], "answer": 3, "explain": "「現在不訂，否則可能沒地方住」，用 otherwise（否則）。", "zh": "我們現在就得訂旅館，否則可能沒地方住。"},
    {"id": "conjunctions-10", "type": "choice", "q": "Choose the correct sentence.", "options": ["The bus was late, so I walked to school.", "The bus was late, I walked to school.", "The bus was late, therefore I walked to school.", "The bus was late so, I walked to school."], "answer": 0, "explain": "「, so + 子句」是正確的連接方式。B 是 comma splice；C 用逗號接 therefore 仍是 comma splice；D 逗號位置錯。", "zh": "公車誤點了，所以我走路去學校。"},
    {"id": "conjunctions-11", "type": "choice", "q": "Some students prefer online classes. ___, others like face-to-face lessons.", "options": ["Therefore", "Otherwise", "As a result", "On the other hand"], "answer": 3, "explain": "前後是兩種相對的偏好，用 On the other hand（另一方面）。其他轉折語表結果或否則。", "zh": "有些學生偏好線上課程；另一方面，有些人喜歡面對面上課。"},
    {"id": "conjunctions-12", "type": "choice", "q": "He must be at home, ___ the lights are on.", "options": ["for", "so", "but", "nor"], "answer": 0, "explain": "燈亮是「推論他在家」的理由，用 for（因為）。so 把因果顛倒；but、nor 語意不合。", "zh": "他一定在家，因為燈是亮的。"},
    {"id": "conjunctions-13", "type": "error", "q": "[The] movie was [long], [however] we [enjoyed] it very much.", "answer": 2, "fix": "but", "explain": "however 是副詞，不能只靠逗號連接兩個完整句子。應改成 but，或用分號／句號 + However,。", "zh": "那部電影很長，但我們非常喜歡。"},
    {"id": "conjunctions-14", "type": "error", "q": "[Neither] Tom [or] Jane [has] [finished] the report.", "answer": 1, "fix": "nor", "explain": "neither 必須搭配 nor，不是 or。", "zh": "湯姆和珍都還沒完成報告。"},
    {"id": "conjunctions-15", "type": "error", "q": "You should leave now, [and] you [will] [miss] the [last bus].", "answer": 0, "fix": "or", "explain": "語意是「否則會錯過末班車」，應使用 or，而不是 and。", "zh": "你該現在離開，否則會錯過末班車。"},
    {"id": "conjunctions-16", "type": "error", "q": "Sam was sick, [therefore] he [stayed] [at home] and [rested].", "answer": 0, "fix": "so", "explain": "therefore 是連接副詞，不是連接詞，不能只靠逗號連接兩個完整句子（這叫逗號拼接）。用逗號連接要改成連接詞 so；若要保留 therefore，須寫成 Sam was sick; therefore, he stayed...。", "zh": "山姆生病了，所以他待在家休息。"}
  ]
},
"adverb-clauses": {
  "id": "adverb-clauses",
  "title": "副詞子句（時間、條件、原因、讓步）",
  "summary": "副詞子句由 when、if、because、although 等連接詞引導，說明時間、條件、原因、讓步。重點是連接詞的選擇、「時間／條件子句用現在式代替未來式」，以及 although 與 but、because 與 because of 的分辨。",
  "sections": [
    {
      "type": "text",
      "title": "概念：子句也能當副詞",
      "body": "副詞子句是「從屬子句」，不能單獨成句，作用像副詞，修飾主要子句的動詞或整個句子，回答「什麼時候？在什麼條件下？為什麼？儘管如何？」。\n- 結構：**從屬連接詞 + 主詞 + 動詞**，例如 when she arrived。\n- 位置：放句首時，後面加**逗號**；放句尾通常不加逗號。\n  If it rains, we will stay home. = We will stay home if it rains.\n- 一個句子只需要一個連接成分表示關係，不能再疊加 but、so。"
    },
    {
      "type": "table",
      "title": "四類副詞子句與常見連接詞",
      "columns": ["類型", "連接詞", "例子"],
      "rows": [
        ["時間", "when, while, as, before, after, until, since, as soon as, once, by the time", "I'll call you as soon as I arrive."],
        ["條件", "if, unless (= if not), as long as, provided that, in case", "Unless you hurry, you'll be late."],
        ["原因", "because, since, as, now that", "Since it was late, we took a taxi."],
        ["讓步／對比", "although, though, even though, while, whereas, even if", "Although he was tired, he kept working."],
        ["目的／結果", "so that, in order that", "I spoke slowly so that everyone could understand."]
      ]
    },
    {
      "type": "pattern",
      "title": "重要規則",
      "items": [
        {"form": "時間／條件子句用現在式，主要子句用 will", "note": "We will leave when he arrives.（不寫 will arrive）；If it rains tomorrow, we will cancel it."},
        {"form": "By the time + 過去式, 主要子句用過去完成式", "note": "By the time we arrived, the movie had started."},
        {"form": "Although／Though／Even though + S + V, S + V", "note": "不可同時再用 but；although 是「雖然」。"},
        {"form": "Despite／In spite of + 名詞／Ving", "note": "despite 後接名詞，不接子句：Despite the rain, ... 或 Despite being tired, ..."},
        {"form": "Because + 子句；Because of + 名詞", "note": "because it was late／because of the traffic。"},
        {"form": "Unless = if ... not", "note": "Unless you study, you will fail. 後面不再加 not。"},
        {"form": "While／Whereas + S + V, S + V（對比）", "note": "She likes tea, whereas he prefers coffee."}
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "**When I get home**, I will call you.", "zh": "我到家的時候會打電話給你。", "note": "when 子句用現在式表示未來。"},
        {"en": "I was washing the dishes **while my brother was doing his homework**.", "zh": "我在洗碗，而弟弟在寫功課。", "note": "while 表兩個動作同時進行。"},
        {"en": "**By the time we arrived**, the train had left.", "zh": "等我們到達時，火車已經開走了。"},
        {"en": "**If it rains tomorrow**, we will cancel the picnic.", "zh": "如果明天下雨，我們就取消野餐。"},
        {"en": "**Unless you leave now**, you will miss the flight.", "zh": "除非你現在出發，否則你會趕不上班機。"},
        {"en": "**As long as you keep practicing**, you will improve.", "zh": "只要你持續練習，就會進步。"},
        {"en": "**Since the museum is free on Sundays**, it is always crowded.", "zh": "因為博物館週日免費，所以總是很擠。"},
        {"en": "**Although she had studied for months**, she failed the test.", "zh": "雖然她準備了好幾個月，還是沒通過考試。"},
        {"en": "He works in a bank, **whereas his wife works in a hospital**.", "zh": "他在銀行工作，而他太太在醫院工作。", "note": "whereas 表兩者對比。"},
        {"en": "Please wait here **until the doctor calls your name**.", "zh": "請在這裡等到醫生叫你的名字。"},
        {"en": "I turned up the volume **so that everyone could hear**.", "zh": "我把音量調大，好讓大家都聽得到。", "note": "so that 表目的，通常搭配 can／could／will／would。"},
        {"en": "I have lived here **since I started university**.", "zh": "自從上大學以來，我一直住在這裡。", "note": "since 引導過去起點，主要子句常用完成式。"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆的對比",
      "body": "- **because vs. because of**：because + 子句；because of + 名詞。He was late because the bus broke down. / He was late because of the broken bus.\n- **although vs. despite／in spite of**：although + 子句；despite + 名詞／Ving。Although it rained, ... / Despite the rain, ...\n- **although vs. while／whereas**：while、whereas 強調兩者對比，而非「雖然」。\n- **if vs. unless**：If you don't hurry = Unless you hurry。unless 子句本身已經有否定意思，不要再加 not。\n- **when vs. while vs. as**：when 可接瞬間或一般動作；while 接進行中的動作；as 表隨著、同時。\n- **until vs. by the time**：until 表持續到某時（I waited until he came）；by the time 表在某時之前已完成（By the time he came, I had left）。\n- **so that vs. so...that**：so that 是目的；so + adj + that 是結果（見 so／such 單元）。\n- **even if vs. even though**：even if 是假設（即使真的⋯⋯）；even though 是已知事實（儘管⋯⋯）。"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "Although he was tired, but he kept working.", "right": "Although he was tired, he kept working.", "why": "although 與 but 不能同時出現，只留一個。"},
        {"wrong": "When he will arrive, I will tell him.", "right": "When he arrives, I will tell him.", "why": "時間副詞子句即使指未來，也用現在式。"},
        {"wrong": "Because of the bus was late, I was late.", "right": "Because the bus was late, I was late.", "why": "because of 後面接名詞，子句要用 because。"},
        {"wrong": "Despite it was raining, we went out.", "right": "Although it was raining, we went out. / Despite the rain, we went out.", "why": "despite 是介系詞，後面不接子句；子句要用 although。"},
        {"wrong": "Unless you don't study, you will fail.", "right": "Unless you study, you will fail.", "why": "unless 已含 if ... not，不再加 not。"},
        {"wrong": "If it will rain tomorrow, we will stay home.", "right": "If it rains tomorrow, we will stay home.", "why": "條件副詞子句用現在式代替未來式。"}
      ]
    },
    {
      "type": "tip",
      "title": "考試技巧",
      "body": "先看空格後面接的是**子句**（S + V）還是**名詞**：子句選 because／although，名詞選 because of／despite。再看時間、條件子句的**時態**：只要是 when、if、as soon as、until 開頭且表示未來，空格內動詞就用現在式。最後檢查有沒有 although…but、because…so 這類重複連接詞（中文習慣會誤導）。"
    }
  ],
  "questions": [
    {"id": "adverb-clauses-01", "type": "choice", "q": "I'll call you when I ___ home.", "options": ["will get", "get", "would get", "got"], "answer": 1, "explain": "when 引導的時間副詞子句，指未來時用現在式，所以用 get。", "zh": "我到家時會打電話給你。"},
    {"id": "adverb-clauses-02", "type": "choice", "q": "___ it rained, we went hiking.", "options": ["Although", "Because", "So", "Despite"], "answer": 0, "explain": "下雨卻仍去健行，是讓步，用 Although + 子句。Because 語意不合；So 是對等連接詞；Despite 後不可接子句。", "zh": "雖然下雨，我們還是去健行了。"},
    {"id": "adverb-clauses-03", "type": "choice", "q": "Please wait here ___ the doctor calls your name.", "options": ["since", "unless", "while", "until"], "answer": 3, "explain": "「等到⋯⋯為止」用 until。since 表自從，unless 表除非，while 表當⋯⋯的時候，語意皆不合。", "zh": "請在這裡等到醫生叫你的名字。"},
    {"id": "adverb-clauses-04", "type": "choice", "q": "If it ___ tomorrow, we will cancel the picnic.", "options": ["will rain", "would rain", "rains", "rained"], "answer": 2, "explain": "條件副詞子句用現在式表示未來，故用 rains。will rain 不可用在 if 子句；would、rained 是不同時態或虛擬語氣。", "zh": "如果明天下雨，我們就取消野餐。"},
    {"id": "adverb-clauses-05", "type": "choice", "q": "___ you study harder, you won't pass the exam.", "options": ["If", "Because", "Although", "Unless"], "answer": 3, "explain": "「除非你更用功，否則不會及格」用 Unless（= If you don't study harder）。If 後面已有否定的 won't，語意會變成「如果更用功就不會及格」，不合。", "zh": "除非你更用功，否則你不會及格。"},
    {"id": "adverb-clauses-06", "type": "choice", "q": "___ the heavy traffic, we arrived on time.", "options": ["Although", "Despite", "Because", "Even though"], "answer": 1, "explain": "空格後是名詞片語 the heavy traffic，要用介系詞 Despite。Although、Even though 後面要接子句；Because 語意不合。", "zh": "儘管交通壅塞，我們還是準時到了。"},
    {"id": "adverb-clauses-07", "type": "choice", "q": "He was late ___ his car broke down.", "options": ["because of", "despite", "although", "because"], "answer": 3, "explain": "空格後是子句 his car broke down，表原因用 because。because of、despite 後接名詞；although 語意不合。", "zh": "他遲到了，因為他的車拋錨了。"},
    {"id": "adverb-clauses-08", "type": "choice", "q": "By the time we ___ at the station, the train had left.", "options": ["arrive", "will arrive", "arrived", "have arrived"], "answer": 2, "explain": "主要子句用過去完成式 had left，表示過去某時之前已完成，By the time 子句用過去式 arrived。", "zh": "等我們到車站時，火車已經開走了。"},
    {"id": "adverb-clauses-09", "type": "choice", "q": "She speaks Japanese fluently, ___ her sister can hardly say a word.", "options": ["whereas", "because", "so that", "unless"], "answer": 0, "explain": "前後兩人形成對比，用 whereas（然而）。其餘連接詞語意不合。", "zh": "她日語說得很流利，然而她妹妹幾乎說不出一個字。"},
    {"id": "adverb-clauses-10", "type": "choice", "q": "I turned up the volume ___ everyone could hear.", "options": ["in order to", "so that", "because of", "even if"], "answer": 1, "explain": "表目的的子句用 so that + S + could。in order to 後面接原形動詞，because of 後接名詞，even if 語意不合。", "zh": "我把音量調大，好讓每個人都聽得到。"},
    {"id": "adverb-clauses-11", "type": "choice", "q": "___ I was washing the dishes, the phone rang.", "options": ["During", "Until", "While", "Since"], "answer": 2, "explain": "表示「正在洗碗的時候」，用 While + 進行式子句。During 後接名詞；Until、Since 語意不合。", "zh": "我在洗碗的時候電話響了。"},
    {"id": "adverb-clauses-12", "type": "choice", "q": "She will pass the exam ___ she doesn't give up.", "options": ["as long as", "even though", "whereas", "so that"], "answer": 0, "explain": "「只要不放棄就會通過」用 as long as（只要）。even though 是已知事實的讓步，whereas 是對比，so that 是目的，皆不合。", "zh": "只要她不放棄，就會通過考試。"},
    {"id": "adverb-clauses-13", "type": "error", "q": "[Although] he was tired, [but] he [kept] [working].", "answer": 1, "fix": "刪除 but", "explain": "Although 與 but 不能同時使用。刪除 but 即可：Although he was tired, he kept working.", "zh": "雖然他很累，還是繼續工作。"},
    {"id": "adverb-clauses-14", "type": "error", "q": "[I] will call you [as soon as] I [will arrive] at [the hotel].", "answer": 2, "fix": "arrive", "explain": "as soon as 引導時間副詞子句，指未來時用現在式 arrive，不用 will arrive。", "zh": "我一到旅館就會打電話給你。"},
    {"id": "adverb-clauses-15", "type": "error", "q": "[Because of] he [missed] the bus, he [was] [late] for work.", "answer": 0, "fix": "Because", "explain": "後面是子句 he missed the bus，要用 Because；Because of 後面接名詞。", "zh": "因為他錯過公車，所以上班遲到了。"},
    {"id": "adverb-clauses-16", "type": "error", "q": "The match [will] be cancelled [unless] it [doesn't stop] raining [before noon].", "answer": 2, "fix": "stops", "explain": "unless 已經有否定意思（= if ... not），所以後面用肯定形式 stops。", "zh": "除非中午前雨停，否則比賽將取消。"}
  ]
},
"relative-pronouns": {
  "id": "relative-pronouns",
  "title": "關係代名詞",
  "summary": "學會用 who / whom / whose / which / that 把兩個句子合成一句，替名詞加上說明。這是學測與多益閱讀、文法題的核心，也是寫出長句的基本功。",
  "sections": [
    {
      "type": "text",
      "title": "什麼是關係代名詞？",
      "body": "關係代名詞 = **代名詞 + 連接詞**。它放在名詞後面，引導一個形容詞子句（關係子句）來修飾這個名詞，這個名詞叫**先行詞**。\n\n例：I know the girl. + **She** lives next door. → I know the girl **who lives next door**.\n\n選哪一個關係代名詞，看兩件事：\n- 先行詞是**人**還是**物**\n- 關係代名詞在子句中的**功能**：當主詞、受詞，還是表示「…的」（所有格）"
    },
    {
      "type": "table",
      "title": "關係代名詞一覽",
      "columns": ["先行詞", "主格（當主詞）", "受格（當受詞）", "所有格（…的）"],
      "rows": [
        ["人", "who / that", "whom / who / that（可省略）", "whose"],
        ["物", "which / that", "which / that（可省略）", "whose / of which"],
        ["人或物都可", "that", "that（可省略）", "—"]
      ]
    },
    {
      "type": "pattern",
      "title": "基本句型",
      "items": [
        {"form": "先行詞(人) + who + V ...", "note": "主格：who 在子句中當主詞，後面直接接動詞。"},
        {"form": "先行詞 + whom/which/that + S + V ...", "note": "受格：子句已有主詞，關係代名詞是動詞或介系詞的受詞，常可省略。"},
        {"form": "先行詞 + whose + 名詞 + V ...", "note": "所有格：whose 後一定接名詞，不可加 the 或 his/her。"},
        {"form": "先行詞 + 介系詞 + whom/which + S + V ...", "note": "介系詞 + 關係代名詞：介系詞後只能用 whom / which，不能用 who / that。"}
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "The woman **who lives next door** is a nurse.", "zh": "住在隔壁的那位女士是護理師。", "note": "主格 who，修飾人。"},
        {"en": "The book **that I borrowed from the library** is overdue.", "zh": "我從圖書館借的那本書逾期了。", "note": "受格 that，可省略成 The book I borrowed ..."},
        {"en": "I know a boy **whose father is a pilot**.", "zh": "我認識一個爸爸是機師的男孩。", "note": "whose + 名詞。"},
        {"en": "The man **whom I met at the conference** works for an airline.", "zh": "我在研討會上認識的那個人在航空公司工作。", "note": "whom 為受格，口語常用 who 或省略。"},
        {"en": "This is the house **in which I grew up**.", "zh": "這就是我長大的那棟房子。", "note": "等於 the house (which) I grew up in；介系詞提前時只能用 which。"},
        {"en": "My bike, **which I bought last year**, was stolen.", "zh": "我去年買的腳踏車被偷了。", "note": "逗號後的補充說明，不能用 that。"},
        {"en": "She passed the driving test, **which surprised everyone**.", "zh": "她通過了駕照考試，這讓大家很驚訝。", "note": "which 代表前面整句話。"},
        {"en": "Everything **that he said** was true.", "zh": "他說的每一件事都是真的。", "note": "先行詞是 everything，用 that。"},
        {"en": "The company **whose products are sold worldwide** is based in Taipei.", "zh": "產品行銷全球的那家公司總部在台北。", "note": "whose 也可用於物。"},
        {"en": "He has two sons, **both of whom** are doctors.", "zh": "他有兩個兒子，兩個都是醫生。", "note": "數量詞 + of + whom/which。"},
        {"en": "Anyone **who wants to join the trip** should sign up by Friday.", "zh": "任何想參加旅行的人都應在週五前報名。"},
        {"en": "The train **that goes to Hualien** leaves at 8:00.", "zh": "往花蓮的那班火車八點開。", "note": "主格 that，修飾物。"}
      ]
    },
    {
      "type": "text",
      "title": "限定與非限定、that 與省略",
      "body": "**限定用法**（無逗號）：子句是辨識先行詞所必需的資訊。who / which / that 皆可。\n**非限定用法**（有逗號）：只是補充說明，拿掉句子仍完整。只能用 who / whom / which / whose，**不能用 that**。\n\n**只能用 that（或習慣用 that）**的情況：\n- 先行詞含 all, everything, anything, nothing, little, much 等不定代名詞\n- 先行詞有 the only, the very, the first, the last 或**最高級**修飾\n- 先行詞同時包含人與物：the man and his dog that ...\n\n**不能用 that**：逗號後；介系詞後（in that 是固定片語，另當別論）。\n\n**省略規則**：受格關係代名詞可省略（the book I read）；主格不可省略（除了「主格 + be」的分詞簡化，例如 the man (who is) standing there）。\n\n**動詞一致**：關係子句的動詞與**先行詞**一致：He is one of the students who **are** late.（who 指 students）"
    },
    {
      "type": "table",
      "title": "容易混淆的對照",
      "columns": ["結構", "功能", "例句"],
      "rows": [
        ["關係代名詞 that", "修飾前面的名詞，子句缺主詞或受詞", "The thing that he bought is useless."],
        ["名詞子句 what", "自己就是名詞（= the thing which），前面沒有先行詞", "What he bought is useless."],
        ["who / whom 的選擇", "能代入 he/she → who；能代入 him/her → whom", "The girl (whom) I met = I met her."],
        ["who 與 whose", "who 後接動詞；whose 後接名詞", "a man who works / a man whose job is boring"]
      ]
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "The man who he lives next door is a doctor.", "right": "The man who lives next door is a doctor.", "why": "who 已經取代了主詞 he，不能再重複一個代名詞。"},
        {"wrong": "Everything what she said was true.", "right": "Everything that she said was true.", "why": "what 前面不能有先行詞；先行詞是 everything 要用 that。"},
        {"wrong": "My uncle, that lives in Canada, will visit us.", "right": "My uncle, who lives in Canada, will visit us.", "why": "有逗號的補充說明不能用 that。"},
        {"wrong": "The man to that I spoke is the manager.", "right": "The man to whom I spoke is the manager.", "why": "介系詞後面不能接 that，也不宜接 who，要用 whom（人）或 which（物）。"},
        {"wrong": "He is one of the students who is always late.", "right": "He is one of the students who are always late.", "why": "who 的先行詞是 students（複數），動詞用 are。"},
        {"wrong": "She is the girl whose her father is a singer.", "right": "She is the girl whose father is a singer.", "why": "whose 已含「她的」，後面不能再加 her。"}
      ]
    },
    {
      "type": "tip",
      "body": "文法題先把空格所在的子句「拆開」：看空格後面缺不缺主詞。後面直接是動詞 → 主格（who/which/that）；後面已有主詞 + 動詞 → 受格（whom/which/that 或省略）；後面是名詞 → whose。再檢查：有逗號就別選 that，前面有介系詞就別選 that/who。"
    }
  ],
  "questions": [
    {"id": "relative-pronouns-01", "type": "choice", "q": "The woman ___ lives next door is a nurse.", "options": ["which", "who", "whose", "whom"], "answer": 1, "explain": "先行詞 the woman 是人，空格後直接接動詞 lives，需要主格 who。which 用於物，whose 後要接名詞，whom 是受格。", "zh": "住在隔壁的那位女士是護理師。"},
    {"id": "relative-pronouns-02", "type": "choice", "q": "This is the book ___ I bought yesterday.", "options": ["who", "whose", "what", "that"], "answer": 3, "explain": "先行詞是物 the book，空格後有主詞 I 和動詞 bought，缺的是受詞，用 that（which 亦可，但選項中沒有）。who 用於人；whose 後接名詞；what 前面不能有先行詞。", "zh": "這就是我昨天買的那本書。"},
    {"id": "relative-pronouns-03", "type": "choice", "q": "I know a boy ___ father is a pilot.", "options": ["who", "whom", "which", "whose"], "answer": 3, "explain": "空格後是名詞 father，表示「他的爸爸」，要用所有格 whose。", "zh": "我認識一個爸爸是機師的男孩。"},
    {"id": "relative-pronouns-04", "type": "choice", "q": "The teacher ___ we met yesterday is very kind.", "options": ["whom", "which", "whose", "what"], "answer": 0, "explain": "先行詞是人，空格後有主詞 we 和動詞 met，缺受詞，用受格 whom。which 用於物；whose 後須接名詞；what 前面不能有先行詞。", "zh": "我們昨天見到的那位老師非常親切。"},
    {"id": "relative-pronouns-05", "type": "choice", "q": "This is the house in ___ I grew up.", "options": ["that", "what", "which", "whom"], "answer": 2, "explain": "介系詞 in 後面不能接 that 或 what；先行詞 the house 是物，所以用 which。whom 用於人。", "zh": "這就是我成長的那棟房子。"},
    {"id": "relative-pronouns-06", "type": "choice", "q": "Everything ___ she said was true.", "options": ["what", "that", "who", "whose"], "answer": 1, "explain": "先行詞是不定代名詞 everything，習慣用 that。what 前面不能有先行詞；who 用於人；whose 後須接名詞。", "zh": "她說的每一件事都是真的。"},
    {"id": "relative-pronouns-07", "type": "choice", "q": "Tom, ___ is my cousin, works at a bank.", "options": ["that", "whom", "who", "what"], "answer": 2, "explain": "有逗號的補充說明不能用 that；子句缺主詞，要用主格 who。whom 是受格，不能直接接動詞 is。", "zh": "湯姆是我的表哥，在銀行工作。"},
    {"id": "relative-pronouns-08", "type": "choice", "q": "My bike, ___ I bought last year, was stolen.", "options": ["which", "that", "what", "who"], "answer": 0, "explain": "逗號後的非限定用法不能用 that；先行詞是物，用 which。", "zh": "我去年買的腳踏車被偷了。"},
    {"id": "relative-pronouns-09", "type": "choice", "q": "He failed the exam, ___ surprised everyone.", "options": ["that", "what", "it", "which"], "answer": 3, "explain": "空格要代表前面整句話並當主詞，且前面有逗號，用 which。that 不能用在逗號後；what 不能代表前句；it 不能連接兩個子句。", "zh": "他考試沒及格，這讓大家很驚訝。"},
    {"id": "relative-pronouns-10", "type": "choice", "q": "The man to ___ I spoke was the manager.", "options": ["who", "that", "whom", "which"], "answer": 2, "explain": "介系詞 to 後面的關係代名詞，先行詞是人，要用 whom。that 不能放在介系詞後；which 用於物；who 是主格。", "zh": "我跟他說話的那個人是經理。"},
    {"id": "relative-pronouns-11", "type": "choice", "q": "The company ___ products are sold worldwide is based in Taipei.", "options": ["whose", "who", "which", "that"], "answer": 0, "explain": "空格後是名詞 products，表示「這家公司的產品」，用所有格 whose（可用於物）。who / which / that 後面都要接動詞或「主詞 + 動詞」，不能直接接名詞。", "zh": "產品行銷全球的那家公司總部設在台北。"},
    {"id": "relative-pronouns-12", "type": "choice", "q": "He has two sons, both of ___ are doctors.", "options": ["them", "whom", "which", "who"], "answer": 1, "explain": "both of 後面接關係代名詞，先行詞 two sons 是人，介系詞 of 的受詞要用 whom。them 無法連接兩句；which 用於物；who 不能接在介系詞後。", "zh": "他有兩個兒子，兩個都是醫生。"},
    {"id": "relative-pronouns-13", "type": "error", "q": "The students [whom] passed the exam [were] given [a] certificate [by] the school.", "answer": 0, "fix": "who", "explain": "whom 後面直接接動詞 passed，表示它在子句中當主詞，必須用主格 who。", "zh": "通過考試的學生獲學校頒發證書。"},
    {"id": "relative-pronouns-14", "type": "error", "q": "This is the [novel] [that] I [told] you [about it].", "answer": 3, "fix": "about", "explain": "that 已經是 about 的受詞，後面不能再加 it，否則受詞重複。", "zh": "這就是我告訴過你的那本小說。"},
    {"id": "relative-pronouns-15", "type": "error", "q": "He is [one] of the engineers [who] [was] hired [last year].", "answer": 2, "fix": "were", "explain": "who 的先行詞是 the engineers（複數），關係子句動詞要用 were。", "zh": "他是去年被聘用的工程師之一。"},
    {"id": "relative-pronouns-16", "type": "error", "q": "My uncle, [that] lives in Canada, [will] [visit] us [soon].", "answer": 0, "fix": "who", "explain": "逗號隔開的補充說明不能用 that，先行詞是人，要改成 who。", "zh": "住在加拿大的叔叔很快會來看我們。"}
  ]
},
"relative-adverbs": {
  "id": "relative-adverbs",
  "title": "關係副詞與複合關係詞",
  "summary": "掌握 where / when / why 與 whoever / whatever / however 等字的用法，並學會判斷該用關係副詞還是「介系詞 + which」。這些是學測克漏字與多益文法題的常客。",
  "sections": [
    {
      "type": "text",
      "title": "關係副詞是什麼？",
      "body": "關係副詞 = **副詞 + 連接詞**，引導形容詞子句修飾名詞。它在子句中扮演**副詞**（地點、時間、原因），所以子句本身要有完整的「主詞 + 動詞」，不缺名詞成分。\n\n- **where**：先行詞是地點，= in/at/on which\n- **when**：先行詞是時間，= in/on/at which\n- **why**：先行詞只有 reason，= for which\n- **how**：不與 the way 並用，兩者擇一\n\n判斷方法：把先行詞放回子句，需要加介系詞才通順的，就可用關係副詞，或用「介系詞 + which」。"
    },
    {
      "type": "pattern",
      "title": "句型公式",
      "items": [
        {"form": "地點 + where + S + V ...", "note": "= 地點 + in/at/on which + S + V；= 地點 + which/that + S + V + 介系詞"},
        {"form": "時間 + when + S + V ...", "note": "= 時間 + in/on which + S + V；常可省略 when 或換成 that。"},
        {"form": "the reason + why/that + S + V ...", "note": "why 可省略；不可用 which 直接接。"},
        {"form": "the way (that/in which) + S + V ...", "note": "the way how 是錯的；how 與 the way 只留一個。"},
        {"form": "Whoever / Whatever / Whichever + V ...", "note": "複合關係代名詞：引導名詞子句，或以讓步意義引導副詞子句。"},
        {"form": "However + adj/adv + S + V ...", "note": "= No matter how；Whenever / Wherever = No matter when / where。"}
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "This is the school **where I studied** as a child.", "zh": "這就是我小時候就讀的學校。", "note": "= the school at which I studied = the school which I studied at"},
        {"en": "Do you remember the day **when we first met**?", "zh": "你還記得我們第一次見面的那天嗎？"},
        {"en": "That is the reason **why he was late**.", "zh": "那就是他遲到的原因。", "note": "why 可省略：That is the reason he was late."},
        {"en": "I'll never forget the party **at which I met my wife**.", "zh": "我永遠不會忘記我認識我太太的那場派對。", "note": "介系詞 + which，不能寫 at where。"},
        {"en": "The time will come **when you will regret this**.", "zh": "你會後悔的那一天終將到來。", "note": "先行詞與 when 隔開時仍可使用。"},
        {"en": "He explained **the way that the machine works**.", "zh": "他解釋了這台機器的運作方式。", "note": "也可寫 how the machine works 或 the way in which ...。"},
        {"en": "**Whoever** comes first will get a free ticket.", "zh": "不論是誰先到，都能拿到一張免費票。", "note": "Whoever 在名詞子句中當主詞。"},
        {"en": "You can order **whatever** you like on the menu.", "zh": "菜單上你喜歡什麼都可以點。"},
        {"en": "**However** hard I try, I can't beat her at chess.", "zh": "無論我多努力，西洋棋都下不贏她。", "note": "However + 形容詞/副詞 + S + V。"},
        {"en": "Call me **whenever** you need help.", "zh": "你需要幫忙時隨時打給我。"},
        {"en": "**Wherever** you go in Taiwan, you can find a convenience store.", "zh": "不論你在台灣去哪裡，都找得到便利商店。"},
        {"en": "Choose **whichever** seat you prefer; they are all free.", "zh": "喜歡哪個座位就選哪個，全都沒人坐。", "note": "在有限的選項中選，用 whichever。"}
      ]
    },
    {
      "type": "table",
      "title": "關係副詞與關係代名詞的取捨",
      "columns": ["先行詞", "子句缺什麼？", "正確寫法"],
      "rows": [
        ["the city", "缺地點副詞", "the city where I was born ／ the city in which I was born ／ the city (that) I was born in"],
        ["the city", "缺主詞或受詞", "the city which/that has a big park ／ the city (which) I love"],
        ["the day", "缺時間副詞", "the day when we met ／ the day on which we met ／ the day (that) we met"],
        ["the reason", "缺原因副詞", "the reason why he left ／ the reason (that) he left ／ the reason for which he left"]
      ]
    },
    {
      "type": "table",
      "title": "複合關係詞（-ever）",
      "columns": ["字", "名詞子句意思", "讓步副詞子句意思（= no matter ...）"],
      "rows": [
        ["whoever", "任何…的人", "Whoever calls, I won't answer. ＝ No matter who calls ..."],
        ["whatever", "任何…的事物", "Whatever you say, I'll support you. ＝ No matter what ..."],
        ["whichever", "（有限選項中）任何…的一個", "Whichever you choose, you'll like it. ＝ No matter which ..."],
        ["whenever / wherever", "—（本身即副詞，意思是「無論何時／何處」）", "Whenever he comes, he brings gifts."],
        ["however", "—（後接形容詞或副詞）", "However tired she is, she keeps working."]
      ]
    },
    {
      "type": "text",
      "title": "細節與例外",
      "body": "- **where 不限於實際地點**：也可修飾抽象場所，如 a situation where ...、a case where ...、a point where ...\n- **when 常可省略或換成 that**：the day (that) we met 最自然。\n- **why 的先行詞幾乎只有 reason**；the reason because 是錯的，要寫 the reason (why/that) ...；The reason is because ... 口語常見，但正式寫作與考試偏好 The reason is that ...。\n- **whoever 的格由它在自己子句中的功能決定**，不是由整個子句的功能決定：Give it to whoever wants it.（whoever 是 wants 的主詞，不用 whomever）\n- **However 與 how**：However 後面接形容詞/副詞；how 引導名詞子句，不表示讓步。\n- **-ever 作讓步時**，子句內常用現在式表示未來：Whatever happens, I will stay."
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "This is the school which I studied.", "right": "This is the school where I studied.", "why": "studied 後缺地點副詞，不是缺受詞；用 where，或寫成 which I studied at。"},
        {"wrong": "The party at where I met my wife was great.", "right": "The party at which I met my wife was great.", "why": "介系詞後面不能接 where，要用 which；或直接用 where 但去掉 at。"},
        {"wrong": "I don't like the way how he talks to us.", "right": "I don't like the way he talks to us.", "why": "the way 與 how 不能並用；可寫 the way (that) he talks 或 how he talks。"},
        {"wrong": "That is the reason which he quit his job.", "right": "That is the reason why he quit his job.", "why": "原因副詞用 why（或 that、或省略），which 後面需要缺名詞成分的子句。"},
        {"wrong": "Whomever arrives first will get the best seat.", "right": "Whoever arrives first will get the best seat.", "why": "whoever 在子句中當 arrives 的主詞，要用主格，不用 whomever。"},
        {"wrong": "Whatever hard she tries, she can't swim well.", "right": "However hard she tries, she can't swim well.", "why": "後面接形容詞/副詞（hard）時要用 however，不是 whatever。"}
      ]
    },
    {
      "type": "tip",
      "body": "遇到 where / when / why / which 的選擇題，先看「子句還缺不缺名詞」：子句已完整（主詞、受詞都在）→ 關係副詞；子句缺主詞或受詞 → 關係代名詞。看到介系詞 + 空格，答案幾乎一定是 which / whom，不是 where / that。-ever 題則看空格後：接形容詞/副詞用 however，接名詞用 whatever/whichever，後面直接接動詞的人用 whoever。"
    }
  ],
  "questions": [
    {"id": "relative-adverbs-01", "type": "choice", "q": "This is the school ___ I studied as a child.", "options": ["which", "where", "who", "what"], "answer": 1, "explain": "子句 I studied 已有主詞，缺的是地點副詞，先行詞是 school，所以用 where。which 後面需要缺名詞成分的子句（除非寫成 which I studied at）。", "zh": "這就是我小時候就讀的學校。"},
    {"id": "relative-adverbs-02", "type": "choice", "q": "Do you remember the day ___ we first met?", "options": ["when", "where", "why", "how"], "answer": 0, "explain": "先行詞 the day 表示時間，用關係副詞 when。", "zh": "你還記得我們第一次見面的那天嗎？"},
    {"id": "relative-adverbs-03", "type": "choice", "q": "That is the reason ___ he was late.", "options": ["how", "when", "why", "where"], "answer": 2, "explain": "先行詞 the reason 搭配 why。how 不與 reason 並用；when 與 where 分別對應時間與地點。", "zh": "那就是他遲到的原因。"},
    {"id": "relative-adverbs-04", "type": "choice", "q": "Taipei is the city ___ I was born.", "options": ["which", "that", "what", "where"], "answer": 3, "explain": "was born 後缺的是地點副詞，所以用 where。which / that 會使 born 後缺介系詞，除非寫成 which I was born in；what 前面不能有先行詞。", "zh": "台北是我出生的城市。"},
    {"id": "relative-adverbs-05", "type": "choice", "q": "The house ___ roof is red is mine.", "options": ["where", "which", "whose", "that"], "answer": 2, "explain": "空格後面是名詞 roof，表示「這間房子的屋頂」，用 whose。where / which / that 後面都不能直接接名詞再接動詞 is（roof 變成多餘）。", "zh": "屋頂是紅色的那間房子是我的。"},
    {"id": "relative-adverbs-06", "type": "choice", "q": "___ comes first will get a free ticket.", "options": ["Whoever", "Whomever", "Whatever", "Whenever"], "answer": 0, "explain": "空格要當 comes 的主詞，且指「人」，用 Whoever。Whomever 是受格，不能當主詞；Whatever 指事物；Whenever 是副詞。", "zh": "誰先到誰就能拿到一張免費票。"},
    {"id": "relative-adverbs-07", "type": "choice", "q": "You can order ___ you like on the menu.", "options": ["whatever", "whoever", "whenever", "wherever"], "answer": 0, "explain": "order 的受詞是「任何你喜歡的東西」，用 whatever。whoever 指人，whenever 與 wherever 是副詞。", "zh": "菜單上你喜歡什麼都可以點。"},
    {"id": "relative-adverbs-08", "type": "choice", "q": "___ hard I try, I can't beat her at chess.", "options": ["Whatever", "Whoever", "However", "Whichever"], "answer": 2, "explain": "空格後接形容詞 hard，表示「無論多麼努力」，用 However（= No matter how）。其他三者後面要接名詞或直接接動詞。", "zh": "無論我多努力，西洋棋都下不贏她。"},
    {"id": "relative-adverbs-09", "type": "choice", "q": "Call me ___ you need help.", "options": ["whoever", "whatever", "however", "whenever"], "answer": 3, "explain": "意思是「任何你需要幫忙的時候」，用 whenever（= any time that）。whoever 與 whatever 是名詞性的，However 後要接形容詞或副詞。", "zh": "你需要幫忙時隨時打給我。"},
    {"id": "relative-adverbs-10", "type": "choice", "q": "He explained the way ___ the machine works.", "options": ["how", "that", "why", "where"], "answer": 1, "explain": "the way 後面可接 that、in which，或省略，但不能與 how 並用。why 對應 reason，where 對應地點。", "zh": "他解釋了這台機器的運作方式。"},
    {"id": "relative-adverbs-11", "type": "choice", "q": "I enjoyed the party at ___ I met many old friends.", "options": ["that", "where", "when", "which"], "answer": 3, "explain": "介系詞 at 之後只能接 which（先行詞是物）。at that 與 at where 都不合文法；when 是副詞，前面不能有介系詞。", "zh": "我很喜歡那場讓我遇見許多老朋友的派對。"},
    {"id": "relative-adverbs-12", "type": "choice", "q": "The time will come ___ you will regret this.", "options": ["where", "when", "why", "which"], "answer": 1, "explain": "先行詞 The time 表時間，用 when 引導形容詞子句，子句 you will regret this 已完整，所以不用 which。", "zh": "你會為此後悔的那一天終將到來。"},
    {"id": "relative-adverbs-13", "type": "error", "q": "I don't like [the way] [how] he [talks] [to us].", "answer": 1, "fix": "that", "explain": "the way 與 how 不可並用，可改成 the way that he talks（或刪除 how，或改 how he talks）。", "zh": "我不喜歡他跟我們說話的方式。"},
    {"id": "relative-adverbs-14", "type": "error", "q": "He [didn't] tell us the reason [which] he [quit] [the job].", "answer": 1, "fix": "why", "explain": "reason 後的子句 he quit the job 已完整，缺的是原因副詞，要用 why（或 that），不用 which。", "zh": "他沒有告訴我們他辭職的原因。"},
    {"id": "relative-adverbs-15", "type": "error", "q": "[Please] [give] this ticket to [whomever] wants it [first].", "answer": 2, "fix": "whoever", "explain": "whoever / whomever 的格由它在自己子句裡的功能決定。這裡它是 wants 的主詞，要用主格 whoever；to 只是決定整個子句當受詞。", "zh": "請把這張票給最先想要的人。"},
    {"id": "relative-adverbs-16", "type": "error", "q": "I [still] remember the party [at where] I [met] [my wife].", "answer": 1, "fix": "at which", "explain": "介系詞後面不能接 where，要用 at which；或直接寫 the party where I met my wife。", "zh": "我仍記得我認識我太太的那場派對。"}
  ]
},
"noun-clauses": {
  "id": "noun-clauses",
  "title": "名詞子句與間接問句",
  "summary": "名詞子句是整個子句當名詞用，可當主詞、受詞或補語。重點是分清 that / whether / if / what，並記住間接問句要用「肯定句語序」，這是學測與多益最常考的地方。",
  "sections": [
    {
      "type": "text",
      "title": "什麼是名詞子句？",
      "body": "一個含有主詞與動詞的子句，在句中擔任**名詞**的角色，就是名詞子句。它可以當：\n- **主詞**：**What he said** surprised me.\n- **動詞的受詞**：I know **that he is honest**.\n- **介系詞的受詞**：We talked about **what we should do**.\n- **補語**：The problem is **that we have no time**.\n- **同位語**（說明前面的名詞）：the news **that he won**\n\n引導名詞子句的字有三類：**that**（陳述句）、**whether / if**（是非問句）、**疑問詞**（who, what, which, when, where, why, how ...）。"
    },
    {
      "type": "pattern",
      "title": "三種引導方式",
      "items": [
        {"form": "that + S + V", "note": "把陳述句變成名詞子句；that 在動詞後的受詞子句中常可省略，但在主詞、補語、同位語子句中通常保留。"},
        {"form": "whether (or not) / if + S + V", "note": "把 Yes/No 問句變成名詞子句，意思是「是否」。"},
        {"form": "疑問詞 + S + V", "note": "間接問句：疑問詞後面用肯定句語序，不要倒裝，也不要加 do/does/did。疑問詞本身當主詞時語序不變：Who called? → I know who called."}
      ]
    },
    {
      "type": "table",
      "title": "直接問句變間接問句",
      "columns": ["直接問句", "間接問句（名詞子句）"],
      "rows": [
        ["Where is the station?", "Do you know where the station is?"],
        ["What time does the train leave?", "Can you tell me what time the train leaves?"],
        ["Did he pass the test?", "I wonder whether / if he passed the test."],
        ["Who broke the window?", "I don't know who broke the window."],
        ["Do you think he is right?（想法類動詞）", "Who do you think is right?（疑問詞移到句首）"]
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "I know **that he is a good teacher**.", "zh": "我知道他是個好老師。", "note": "that 子句當 know 的受詞，that 可省略。"},
        {"en": "Could you tell me **where the post office is**?", "zh": "可以告訴我郵局在哪裡嗎？", "note": "肯定語序 the post office is，不是 where is the post office。"},
        {"en": "She asked me **whether I liked coffee**.", "zh": "她問我喜不喜歡咖啡。"},
        {"en": "**That he will come** is not certain.", "zh": "他會不會來還不確定。", "note": "that 子句當主詞，較正式；口語改用 It is not certain that he will come."},
        {"en": "**What you said** made me angry.", "zh": "你說的話讓我很生氣。", "note": "what = the thing(s) that，且 what 在子句中也有功能（said 的受詞）。"},
        {"en": "The problem is **that we have no time**.", "zh": "問題是我們沒有時間。", "note": "that 子句當補語。"},
        {"en": "I'm not sure **whether to take the bus or the MRT**.", "zh": "我不確定要搭公車還是捷運。", "note": "whether + to 不定詞；if 不能這樣用。"},
        {"en": "We talked about **what we should do next**.", "zh": "我們討論了接下來該怎麼做。", "note": "介系詞後的名詞子句。"},
        {"en": "She didn't believe the news **that he had won the lottery**.", "zh": "她不相信他中樂透的消息。", "note": "that 子句當 news 的同位語，that 不可省略，也不是關係代名詞。"},
        {"en": "The decision depends on **whether the manager agrees**.", "zh": "這個決定取決於經理是否同意。", "note": "介系詞後要用 whether。"},
        {"en": "**Who** do you think will win the match?", "zh": "你覺得誰會贏得比賽？", "note": "do you think 插入，疑問詞提到句首。"},
        {"en": "It is obvious **that she is telling the truth**.", "zh": "很明顯她說的是實話。", "note": "It 是虛主詞，真主詞是 that 子句。"}
      ]
    },
    {
      "type": "table",
      "title": "容易混淆：that / what、whether / if",
      "columns": ["比較", "規則", "例句"],
      "rows": [
        ["that 與 what", "that 只是連接詞，後面子句完整；what 在子句中要當主詞或受詞（缺名詞成分），意思是「…的事物」", "I know that he is rich. ／ I know what he wants."],
        ["whether 與 if", "兩者都可在動詞後引導受詞子句。但只能用 whether：主詞位置、介系詞後、接 to 不定詞、緊接 or not、當補語", "Whether he agrees is unclear. ／ It depends on whether he agrees. ／ I don't know whether to go."],
        ["if 的另一個身分", "if 也可表示條件「如果」，要看語意：I don't know if he comes（是否）vs. I'll call you if he comes（如果）", "I wonder if she is free.（是否）"],
        ["that 同位語與關係代名詞", "同位語 that 子句完整、說明前面名詞的內容；關係代名詞 that 子句缺主詞或受詞", "the fact that he lied ／ the lie that he told"]
      ]
    },
    {
      "type": "text",
      "title": "補充重點",
      "body": "- **間接問句的動詞時態**：主要子句與名詞子句各依自己的時間決定時態；主要動詞是過去式時，名詞子句多用過去系列：He asked me where I **lived**.\n- **wonder, ask, know, tell me, can you tell me, do you know** 後面都用間接語序。\n- **Yes/No 問句**變間接問句一律用 whether 或 if，**不能用 that**：She asked me whether I liked it.（不是 that）。\n- **suggest, demand, insist, require** 等動詞後的 that 子句用「(should) + 原形動詞」：He insisted that she **go** alone.\n- **句尾標點**：整句是敘述就用句號：I wonder where he is.；整句是問句才用問號：Do you know where he is?"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "Could you tell me where is the post office?", "right": "Could you tell me where the post office is?", "why": "間接問句用肯定句語序：疑問詞 + 主詞 + 動詞。"},
        {"wrong": "I wonder what time does the train leave.", "right": "I wonder what time the train leaves.", "why": "間接問句不要加助動詞 do/does/did，動詞也要回到一般變化。"},
        {"wrong": "She asked me that I liked the movie.", "right": "She asked me if I liked the movie.", "why": "Yes/No 問句變名詞子句要用 whether 或 if，不是 that。"},
        {"wrong": "That you said yesterday was very rude.", "right": "What you said yesterday was very rude.", "why": "子句中 said 缺受詞，要用 what；that 後面的子句必須完整。"},
        {"wrong": "I'm not sure if to go abroad.", "right": "I'm not sure whether to go abroad.", "why": "後接 to 不定詞時只能用 whether。"},
        {"wrong": "It is obvious what he is lying.", "right": "It is obvious that he is lying.", "why": "he is lying 是完整的句子，不缺名詞成分，要用 that，不用 what。"}
      ]
    },
    {
      "type": "tip",
      "body": "選引導詞三步驟：（1）原句是 Yes/No 問句 → whether / if；（2）後面的子句缺主詞或受詞 → what（或其他疑問詞）；（3）後面子句已完整 → that。看到 know / tell me / wonder / ask 加疑問詞，立刻檢查語序是否為「疑問詞 + 主詞 + 動詞」，這是找錯題的固定考點。"
    }
  ],
  "questions": [
    {"id": "noun-clauses-01", "type": "choice", "q": "I know ___ he is a good teacher.", "options": ["what", "that", "which", "whose"], "answer": 1, "explain": "he is a good teacher 是完整的句子，只需要連接詞 that。what / which / whose 都表示子句缺少名詞成分，不符合。", "zh": "我知道他是個好老師。"},
    {"id": "noun-clauses-02", "type": "choice", "q": "Do you know where ___?", "options": ["the station is", "is the station", "does the station be", "the station does"], "answer": 0, "explain": "間接問句用肯定句語序「疑問詞 + 主詞 + 動詞」，所以是 where the station is。其他選項倒裝或多加助動詞。", "zh": "你知道車站在哪裡嗎？"},
    {"id": "noun-clauses-03", "type": "choice", "q": "Can you tell me what time ___?", "options": ["does the train leave", "leaves the train", "did the train leave", "the train leaves"], "answer": 3, "explain": "間接問句不倒裝也不加助動詞，用 the train leaves。", "zh": "你能告訴我火車幾點開嗎？"},
    {"id": "noun-clauses-04", "type": "choice", "q": "She asked me ___ I liked coffee.", "options": ["that", "what", "whether", "which"], "answer": 2, "explain": "原句是 Yes/No 問句（Do you like coffee?），變名詞子句要用 whether（或 if）。that 用於陳述；what 與 which 表示缺名詞成分，但 I liked coffee 已完整。", "zh": "她問我喜不喜歡咖啡。"},
    {"id": "noun-clauses-05", "type": "choice", "q": "___ he will come is not certain.", "options": ["That", "What", "If", "Whether"], "answer": 3, "explain": "句意是「他會不會來」，表示「是否」的名詞子句放在句首當主詞，只能用 Whether。If 雖然也有「是否」的意思，但不能引導句首的主詞子句；That 表示「他會來」這件事實，和後面的 not certain 語意衝突；What 要求子句缺成分，he will come 是完整句子。", "zh": "他會不會來還不確定。"},
    {"id": "noun-clauses-06", "type": "choice", "q": "___ you said made me angry.", "options": ["That", "What", "Whether", "Who"], "answer": 1, "explain": "said 缺受詞，要用 what（= the thing that）。That 後面的子句要完整；Whether 表「是否」；Who 指人且不合語意。", "zh": "你說的話讓我很生氣。"},
    {"id": "noun-clauses-07", "type": "choice", "q": "The problem is ___ we have no time.", "options": ["what", "if", "that", "which"], "answer": 2, "explain": "we have no time 是完整句子，當 is 的補語，用 that。what 與 which 要求缺成分；if 不能引導補語子句。", "zh": "問題是我們沒有時間。"},
    {"id": "noun-clauses-08", "type": "choice", "q": "I'm not sure ___ to take the bus or the MRT.", "options": ["if", "that", "what", "whether"], "answer": 3, "explain": "後面接 to 不定詞時只能用 whether。if 不能接 to 不定詞；that 不能接不定詞；what to take the bus 語意不通。", "zh": "我不確定要搭公車還是捷運。"},
    {"id": "noun-clauses-09", "type": "choice", "q": "We talked about ___ we should do next.", "options": ["that", "if", "what", "whether"], "answer": 2, "explain": "do 缺受詞，要用 what；about 是介系詞，後面不能接 that 子句。介系詞後的 whether 子句要完整，而 we should do next 缺受詞。", "zh": "我們討論了接下來該做什麼。"},
    {"id": "noun-clauses-10", "type": "choice", "q": "The decision depends on ___ the manager agrees.", "options": ["that", "what", "which", "whether"], "answer": 3, "explain": "表示「是否」，且前面是介系詞 on，要用 whether。介系詞後不能接 that；what 與 which 要求缺成分，但 the manager agrees 已完整。", "zh": "這個決定取決於經理是否同意。"},
    {"id": "noun-clauses-11", "type": "choice", "q": "She didn't believe the news ___ he had won the lottery.", "options": ["that", "which", "what", "if"], "answer": 0, "explain": "子句 he had won the lottery 完整，說明 news 的內容，是同位語子句，用 that。which 為關係代名詞，要求缺成分；what 前面不能有名詞；if 不用於同位語。", "zh": "她不相信他中樂透的消息。"},
    {"id": "noun-clauses-12", "type": "choice", "q": "___ do you think will win the match?", "options": ["Whom", "Who", "What", "Whether"], "answer": 1, "explain": "Who 是 will win 的主詞，do you think 是插入結構，疑問詞要移到句首。Whom 是受格，不能當 will win 的主詞；What 不指人；Whether 無法放在疑問句首。", "zh": "你覺得誰會贏得比賽？"},
    {"id": "noun-clauses-13", "type": "error", "q": "The teacher [asked] us [why] [were we] [late for class].", "answer": 2, "fix": "we were", "explain": "why 引導的間接問句要用肯定句語序，were we 要改成 we were。", "zh": "老師問我們為什麼上課遲到。"},
    {"id": "noun-clauses-14", "type": "error", "q": "[That] [you] [said] [yesterday] was very rude.", "answer": 0, "fix": "What", "explain": "said 缺受詞，要用 What 當主詞子句的引導詞；That 後面的子句必須完整。", "zh": "你昨天說的話非常無禮。"},
    {"id": "noun-clauses-15", "type": "error", "q": "[It] is [obvious] [what] he [is lying].", "answer": 2, "fix": "that", "explain": "he is lying 是完整句子，名詞子句用 that，不是 what。", "zh": "很明顯他在說謊。"},
    {"id": "noun-clauses-16", "type": "error", "q": "I [am] not sure [if] to [study] abroad [or] stay.", "answer": 1, "fix": "whether", "explain": "後面接 to 不定詞時只能用 whether，不能用 if。", "zh": "我不確定要出國讀書還是留下來。"}
  ]
},
"comparison": {
  "id": "comparison",
  "title": "比較級與最高級",
  "summary": "學會用原級、比較級、最高級比較人事物，並掌握 the + 比較級…, the + 比較級、倍數比較與比較對象一致等學測、多益常考重點。",
  "sections": [
    {
      "type": "text",
      "title": "比較的三個層次",
      "body": "英文用形容詞或副詞的三種形式表達比較：\n- **原級**：兩者程度相同或不同，用 as…as / not as…as。\n- **比較級**：**兩者**之間比較，用 -er 或 more，後接 than。\n- **最高級**：**三者以上**中比較，用 the + -est / the most，後接 in + 範圍（地點、團體）或 of + 複數／數字。\n比較級前面不加 the（除非是 the + 比較級 的特殊句型），最高級前面通常要加 the。"
    },
    {
      "type": "pattern",
      "title": "基本句型",
      "items": [
        {"form": "A + be + as + 形容詞原級 + as + B", "note": "A 和 B 一樣……；否定用 not as / not so … as，表示 A 不如 B。"},
        {"form": "A + be + 比較級 + than + B", "note": "A 比 B 更……。"},
        {"form": "A + be + the + 最高級 + in / of …", "note": "A 是（範圍內）最……的。"},
        {"form": "A + be + one of the + 最高級 + 複數名詞", "note": "A 是最……的其中之一，名詞要用複數。"},
        {"form": "The + 比較級 + S1 + V1, the + 比較級 + S2 + V2", "note": "愈……就愈……。"},
        {"form": "A + be + 倍數 + as + 原級 + as + B", "note": "A 是 B 的幾倍（twice, three times, half）。"}
      ]
    },
    {
      "type": "table",
      "title": "變化規則與常見不規則變化",
      "columns": ["原級", "比較級", "最高級", "說明"],
      "rows": [
        ["tall", "taller", "tallest", "單音節字加 -er / -est"],
        ["big", "bigger", "biggest", "「子音+母音+子音」結尾，重複字尾再加"],
        ["happy", "happier", "happiest", "子音 + y 結尾，y 改 i"],
        ["beautiful", "more beautiful", "most beautiful", "多音節字用 more / most"],
        ["good / well", "better", "best", "不規則"],
        ["bad / badly", "worse", "worst", "不規則"],
        ["many / much", "more", "most", "不規則（修飾可數與不可數名詞）"],
        ["little", "less", "least", "不規則（程度、數量少）"],
        ["far", "farther / further", "farthest / furthest", "距離用 farther；further 也可指程度或進一步的"],
        ["old", "older / elder", "oldest / eldest", "elder 只用於家人長幼，且不接 than"]
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "My brother is **taller than** I am.", "zh": "我哥哥比我高。", "note": "than 後面的 I am 可省略 am，口語常用 me。"},
        {"en": "This laptop is **not as expensive as** that one.", "zh": "這台筆電沒有那台貴。"},
        {"en": "She is **the most careful** student in our class.", "zh": "她是我們班上最仔細的學生。", "note": "in + 範圍。"},
        {"en": "Mt. Jade is **the highest** mountain in Taiwan.", "zh": "玉山是台灣最高的山。"},
        {"en": "Of all the flights, this one is **the cheapest**.", "zh": "所有班機中，這班最便宜。", "note": "of + 複數名詞。"},
        {"en": "The exam was **much easier than** I expected.", "zh": "這次考試比我預期的容易多了。", "note": "強調比較級用 much / far / a lot / even / still，不用 very。"},
        {"en": "Taipei is **one of the most crowded cities** in Asia.", "zh": "台北是亞洲最擁擠的城市之一。"},
        {"en": "The new train is **twice as fast as** the old one.", "zh": "新火車的速度是舊火車的兩倍。"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆的比較結構",
      "body": "**1. the + 比較級…, the + 比較級…**：兩個子句都把比較級放到句首。\n**2. the + 比較級 + of the two**：只有兩者時，用 the + 比較級，不用最高級。\n**3. 比較對象要一致**：比較的兩邊必須是同類事物，常用 that of / those of 代替重複的名詞。\n**4. 其他表達**：no more than（僅僅）、not more than（至多）、no less than（多達）、prefer A to B、be superior / inferior / senior / junior to（這些字本身是比較級意義，後面接 to，不接 than）。\n**5. 比較級 + and + 比較級**：愈來愈……，如 It is getting colder and colder."
    },
    {
      "type": "examples",
      "title": "進階句型例句",
      "items": [
        {"en": "**The more** you practice, **the better** you will become.", "zh": "你練習得愈多，就會變得愈好。"},
        {"en": "**The sooner** we leave, **the earlier** we will arrive.", "zh": "我們愈早出發，就愈早到達。"},
        {"en": "Of the two candidates, Amy is **the more experienced**.", "zh": "兩位應徵者中，艾咪經驗較豐富。", "note": "只有兩者，用 the + 比較級。"},
        {"en": "The population of Tokyo is larger than **that of** Taipei.", "zh": "東京的人口比台北多。", "note": "that of 代替 the population of；複數名詞則用 those of。"},
        {"en": "Tom is **senior to** me by two years at work.", "zh": "湯姆在公司的資歷比我深兩年。", "note": "senior / junior / superior / inferior 後面接 to。"}
      ]
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "He is more taller than his father.", "right": "He is taller than his father.", "why": "tall 是單音節字，已用 -er 變成比較級，不可再加 more（雙重比較級）。"},
        {"wrong": "This is the most best restaurant in town.", "right": "This is the best restaurant in town.", "why": "best 已是最高級，不可再加 most。"},
        {"wrong": "The weather in Kaohsiung is warmer than Taipei.", "right": "The weather in Kaohsiung is warmer than that in Taipei.", "why": "比較對象必須同類：weather 要和 weather 比，不能拿天氣和城市比。"},
        {"wrong": "Ken is the tallest of the two brothers.", "right": "Ken is the taller of the two brothers.", "why": "只有兩者比較時用比較級，不用最高級。"},
        {"wrong": "The test was very harder than I thought.", "right": "The test was much harder than I thought.", "why": "very 不能修飾比較級，要改用 much / far / even / a lot。"}
      ]
    },
    {
      "type": "tip",
      "body": "看到 than 就想比較級；看到 the … in / of 就想最高級；看到 of the two 要用 the + 比較級。the + 比較級 句型每個子句都要把比較級放前面，且兩個 the 都不能漏。選擇題中若出現 more + -er 形式（如 more taller）或 most + 最高級（most best），一律是陷阱。"
    }
  ],
  "questions": [
    {"id": "comparison-01", "type": "choice", "q": "My brother is ___ than I am.", "options": ["tall", "taller", "more tall", "the tallest"], "answer": 1, "explain": "than 表示兩者比較，要用比較級。tall 是單音節字，比較級是 taller；more tall 是錯誤形式；the tallest 是最高級。", "zh": "我哥哥比我高。"},
    {"id": "comparison-02", "type": "choice", "q": "This is ___ movie I have ever seen.", "options": ["good", "better", "best", "the best"], "answer": 3, "explain": "ever seen 表示「到目前為止所有看過的電影中」，要用最高級，且最高級前面要加 the，所以選 the best。", "zh": "這是我看過最好看的電影。"},
    {"id": "comparison-03", "type": "choice", "q": "This laptop is ___ than that one.", "options": ["more expensive", "most expensive", "expensiver", "the more expensive"], "answer": 0, "explain": "expensive 是多音節字，比較級用 more expensive。expensiver 不存在；most expensive 是最高級；than 前面的比較級不加 the。", "zh": "這台筆電比那台貴。"},
    {"id": "comparison-04", "type": "choice", "q": "She is not as ___ as her sister.", "options": ["more tall", "the tallest", "tall", "taller"], "answer": 2, "explain": "as … as 中間要放形容詞原級，所以用 tall。比較級與最高級都不能放在 as…as 之間。", "zh": "她沒有她姊姊那麼高。"},
    {"id": "comparison-05", "type": "choice", "q": "The exam was ___ easier than I expected.", "options": ["very", "much", "more", "most"], "answer": 1, "explain": "修飾比較級要用 much、far、a lot、even 等，不能用 very。more、most 與 easier 重複成雙重比較級。", "zh": "這次考試比我預期的容易多了。"},
    {"id": "comparison-06", "type": "choice", "q": "The more you practice, ___ you will become.", "options": ["the better", "better", "the best", "best"], "answer": 0, "explain": "「The + 比較級…, the + 比較級…」是「愈……愈……」，後半句也要用 the + 比較級，所以選 the better。", "zh": "你練習得愈多，就會變得愈好。"},
    {"id": "comparison-07", "type": "choice", "q": "Of the three candidates, Amy is ___.", "options": ["more qualified", "most qualified", "qualified most", "the most qualified"], "answer": 3, "explain": "Of the three 是三者以上，要用最高級，且需加 the，所以選 the most qualified。more qualified 用於兩者比較。", "zh": "三位候選人中，艾咪最有資格。"},
    {"id": "comparison-08", "type": "choice", "q": "Taipei is one of the ___ cities in Asia.", "options": ["more crowded", "crowdest", "most crowded", "much crowded"], "answer": 2, "explain": "one of the + 最高級 + 複數名詞。the 後面要接最高級 most crowded。crowdest 的構詞錯誤，因為 crowded 是多音節字。", "zh": "台北是亞洲最擁擠的城市之一。"},
    {"id": "comparison-09", "type": "choice", "q": "The population of Tokyo is much larger than ___ of Taipei.", "options": ["those", "that", "it", "one"], "answer": 1, "explain": "為了讓比較對象一致，用 that 代替前面單數不可數的 the population。those 用來代替複數名詞；it、one 都不能接 of Taipei 這樣使用。", "zh": "東京的人口比台北多得多。"},
    {"id": "comparison-10", "type": "choice", "q": "The price of this phone is twice as ___ as that one.", "options": ["higher", "more high", "the highest", "high"], "answer": 3, "explain": "倍數比較的句型是 twice as + 原級 + as，所以用原級 high。其餘選項都是比較級或最高級形式。", "zh": "這支手機的價格是那支的兩倍。"},
    {"id": "comparison-11", "type": "choice", "q": "Of the two brothers, Ken is ___ one.", "options": ["the taller", "tallest", "taller", "the tallest"], "answer": 0, "explain": "Of the two 只有兩者，用「the + 比較級」，所以是 the taller。the tallest 是三者以上；沒有 the 的 taller 與 one 搭配也不通順。", "zh": "兩兄弟之中，肯比較高。"},
    {"id": "comparison-12", "type": "choice", "q": "Tom is senior ___ me, so he got the manager's office.", "options": ["than", "from", "to", "over"], "answer": 2, "explain": "senior、junior、superior、inferior 本身含有比較意味，後面接 to，不接 than。", "zh": "湯姆的資歷比我深，所以他得到了經理的辦公室。"},
    {"id": "comparison-13", "type": "error", "q": "Jenny is [more taller] than [her sister], and she [studies] [harder].", "answer": 0, "fix": "taller", "explain": "tall 是單音節字，比較級是 taller，不可寫成 more taller（雙重比較級）。", "zh": "珍妮比她姊姊高，而且她讀書也更用功。"},
    {"id": "comparison-14", "type": "error", "q": "This is [one of] the [most beautiful] [place] I have [ever] visited.", "answer": 2, "fix": "places", "explain": "one of the + 最高級 + 複數名詞，所以 place 要改成 places。", "zh": "這是我去過最美的地方之一。"},
    {"id": "comparison-15", "type": "error", "q": "[The harder] you study, [more likely] you are [to pass] the exam [on time].", "answer": 1, "fix": "the more likely", "explain": "「The + 比較級…, the + 比較級…」的後半句也需要 the，所以應是 the more likely。", "zh": "你愈用功，就愈有可能準時通過考試。"},
    {"id": "comparison-16", "type": "error", "q": "[The weather] in Kaohsiung [is] [warmer] than [Taipei].", "answer": 3, "fix": "that in Taipei", "explain": "比較對象必須一致：高雄的天氣要和台北的天氣比，用 that in Taipei，不能直接和城市 Taipei 比。", "zh": "高雄的天氣比台北溫暖。"}
  ]
},
"conditionals": {
  "id": "conditionals",
  "title": "條件句與假設語氣",
  "summary": "掌握零、第一、第二、第三條件句與混合條件句，以及省略 if 的倒裝寫法，是學測與多益文法題的核心。",
  "sections": [
    {
      "type": "text",
      "title": "條件句在說什麼",
      "body": "條件句由 **if 子句**（條件）和**主要子句**（結果）組成。判斷時態的關鍵不是「過去或現在」，而是**這件事有多可能發生**：\n- **可能發生或普遍事實**：if 子句用現在式。\n- **與現在事實相反**：if 子句用過去式（be 動詞一律用 were）。\n- **與過去事實相反**：if 子句用過去完成式。\n注意：**if 子句裡不用 will / would**（表示請求或堅持的 If you will…「若你願意……」除外）。"
    },
    {
      "type": "pattern",
      "title": "四種基本條件句",
      "items": [
        {"form": "If + S + 現在式, S + 現在式", "note": "零條件句：科學事實、習慣。If you heat ice, it melts."},
        {"form": "If + S + 現在式, S + will / can / may + V原形（或祈使句）", "note": "第一條件句：未來很可能發生。"},
        {"form": "If + S + 過去式 / were, S + would / could / might + V原形", "note": "第二條件句：與現在事實相反，或不太可能發生。"},
        {"form": "If + S + had + p.p., S + would / could / might + have + p.p.", "note": "第三條件句：與過去事實相反。"},
        {"form": "If + S + had + p.p., S + would + V原形（現在結果）", "note": "混合條件句（過去原因、現在結果）。"},
        {"form": "If + S + 過去式, S + would + have + p.p.（過去結果）", "note": "混合條件句（現在狀態、過去結果）。"}
      ]
    },
    {
      "type": "table",
      "title": "時態對照表",
      "columns": ["類型", "if 子句", "主要子句", "意義"],
      "rows": [
        ["零條件句", "現在式", "現在式", "一定會發生的事實"],
        ["第一條件句", "現在式", "will + V", "未來可能"],
        ["第二條件句", "過去式 / were", "would + V", "與現在事實相反"],
        ["第三條件句", "had + p.p.", "would have + p.p.", "與過去事實相反"]
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "If you **heat** ice, it **melts**.", "zh": "如果把冰加熱，它就會融化。", "note": "零條件句。"},
        {"en": "If it **rains** tomorrow, we **will cancel** the picnic.", "zh": "如果明天下雨，我們就取消野餐。", "note": "tomorrow 是未來，但 if 子句仍用現在式。"},
        {"en": "If I **were** you, I **would apologize** to her.", "zh": "如果我是你，我會向她道歉。", "note": "與事實相反時 be 動詞用 were。"},
        {"en": "If I **had** more money, I **would travel** around the world.", "zh": "如果我有更多錢，我就會環遊世界。"},
        {"en": "If she **had studied** harder, she **would have passed** the exam.", "zh": "如果她之前更用功，就會通過考試了。"},
        {"en": "If he **hadn't missed** the bus, he **wouldn't be** late now.", "zh": "如果他沒錯過公車，現在就不會遲到了。", "note": "混合條件句：過去的原因，影響現在。"},
        {"en": "If I **were** better at math, I **would have chosen** engineering.", "zh": "要是我數學更好，當初就選工程了。", "note": "混合條件句：現在的狀態，影響過去的選擇。"},
        {"en": "If the company **were to** move to Taichung, many staff **would** quit.", "zh": "萬一公司搬到台中，許多員工會離職。", "note": "were to + V 表示假設性、可能性低的未來。"}
      ]
    },
    {
      "type": "text",
      "title": "省略 if 的倒裝與其他連接詞",
      "body": "正式英文可省略 if，把助動詞移到主詞前：\n- **Should + S + V原形**：萬一……（第一條件句）。**Should you need** help, call me.\n- **Were + S（to V）**：與現在事實相反。**Were I** you, I would wait. / **Were it not for** your help, I would fail.\n- **Had + S + p.p.**：與過去事實相反。**Had I known**, I would have told you. / **Had it not been for** the traffic, we would have arrived on time.\n其他可取代 if 的字：\n- **unless**＝if…not，後面接肯定句：Unless you hurry, you will miss the train.\n- **as long as / provided (that) / so long as**：只要。\n- **in case**：以防萬一（不是「如果」）。\n- **otherwise**：否則（副詞，連接兩個句子，前面常用分號或句號）。\n- **suppose / supposing (that)**：假如。\n- **but for + 名詞**：若非，約等於 Were it not for / Had it not been for。"
    },
    {
      "type": "examples",
      "title": "倒裝與連接詞例句",
      "items": [
        {"en": "**Should you need** any help, please call me.", "zh": "如果你需要任何協助，請打電話給我。"},
        {"en": "**Had I known** the truth, I would have acted differently.", "zh": "如果我早知道真相，我就會採取不同的做法。"},
        {"en": "**Were it not for** the rain, we would go hiking.", "zh": "若不是下雨，我們就去健行了。"},
        {"en": "You may borrow my car **as long as** you drive carefully.", "zh": "只要你小心開車，就可以借我的車。"},
        {"en": "Take an umbrella **in case** it rains.", "zh": "帶把傘，以防下雨。", "note": "in case 是「預防」，不是「如果」。"}
      ]
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "If it will rain tomorrow, we will stay home.", "right": "If it rains tomorrow, we will stay home.", "why": "表示時間或條件的子句用現在式代替未來式，if 子句不用 will。"},
        {"wrong": "If I would have known, I would have told you.", "right": "If I had known, I would have told you.", "why": "第三條件句的 if 子句用 had + p.p.，不用 would have。"},
        {"wrong": "If I were rich, I would bought a house.", "right": "If I were rich, I would buy a house.", "why": "would / could / might 後面接原形動詞。"},
        {"wrong": "Unless you don't hurry, you will be late.", "right": "Unless you hurry, you will be late.", "why": "unless 本身已含 if…not，後面不再加否定，否則變成雙重否定。"},
        {"wrong": "Had I known, I would told you.", "right": "Had I known, I would have told you.", "why": "倒裝只是省略 if，主要子句仍須是 would have + p.p.。"}
      ]
    },
    {
      "type": "tip",
      "body": "解題三步驟：(1) 看 if 子句或時間線索（yesterday、now、tomorrow），判斷是現在、過去還是未來；(2) 看是不是倒裝（句首是 Had / Were / Should）；(3) 確認主要子句的對應形式。見到 Had + S + p.p. 就搭配 would have + p.p.；見到 Were + S 搭配 would + V；見到 Should + S + V 搭配 will / 祈使句。"
    }
  ],
  "questions": [
    {"id": "conditionals-01", "type": "choice", "q": "If it ___ tomorrow, we will stay at home.", "options": ["will rain", "rains", "rained", "would rain"], "answer": 1, "explain": "第一條件句：if 子句用現在式代替未來式，主要子句才用 will。所以選 rains。", "zh": "如果明天下雨，我們就待在家裡。"},
    {"id": "conditionals-02", "type": "choice", "q": "If she ___ here now, she would help us.", "options": ["is", "will be", "would be", "were"], "answer": 3, "explain": "主要子句是 would help，表示與現在事實相反的第二條件句，if 子句要用過去式／were。", "zh": "如果她現在在這裡，她就會幫我們。"},
    {"id": "conditionals-03", "type": "choice", "q": "If you heat ice, it ___.", "options": ["melts", "would melt", "will have melted", "melted"], "answer": 0, "explain": "這是普遍的科學事實，屬零條件句，兩個子句都用現在式，所以選 melts。", "zh": "如果把冰加熱，它就會融化。"},
    {"id": "conditionals-04", "type": "choice", "q": "If she had studied harder, she ___ the exam.", "options": ["will pass", "would pass", "would have passed", "had passed"], "answer": 2, "explain": "if 子句是 had studied，表示與過去事實相反，主要子句要用 would have + p.p.。", "zh": "如果她當初更用功，她就會通過考試了。"},
    {"id": "conditionals-05", "type": "choice", "q": "Unless you ___ now, you will miss the last train.", "options": ["don't leave", "leave", "won't leave", "left"], "answer": 1, "explain": "unless 已含否定意味（= if you don't leave），後面用肯定動詞；時間或條件子句也不用 will，所以選 leave。", "zh": "除非你現在離開，否則你會錯過末班車。"},
    {"id": "conditionals-06", "type": "choice", "q": "If I ___ more money, I would travel around the world.", "options": ["had", "have", "would have", "had had"], "answer": 0, "explain": "主要子句是 would travel，與現在事實相反，if 子句用過去式 had。", "zh": "如果我有更多錢，我就會環遊世界。"},
    {"id": "conditionals-07", "type": "choice", "q": "___ you need any help, please call me.", "options": ["Would", "Do", "Were", "Should"], "answer": 3, "explain": "Should + S + V原形 是省略 if 的倒裝，表示萬一，後面接祈使句。Were 後面要接 to 或形容詞，不能直接接原形動詞 need。", "zh": "如果你需要任何協助，請打電話給我。"},
    {"id": "conditionals-08", "type": "choice", "q": "If he ___ the bus, he wouldn't be late now.", "options": ["didn't miss", "doesn't miss", "hadn't missed", "wouldn't miss"], "answer": 2, "explain": "now 顯示結果在現在，原因（錯過公車）發生在過去，是混合條件句：if 子句用 had + p.p.，主要子句用 would + V。", "zh": "如果他沒有錯過公車，他現在就不會遲到了。"},
    {"id": "conditionals-09", "type": "choice", "q": "___ it not for her advice, I would be lost now.", "options": ["Had", "Were", "Should", "Unless"], "answer": 1, "explain": "Were it not for + 名詞 = If it were not for，表示與現在事實相反，主要子句是 would be。Had it not been for 才搭配過去的結果。", "zh": "若不是有她的建議，我現在就會不知所措。"},
    {"id": "conditionals-10", "type": "choice", "q": "You may borrow my car ___ you drive carefully.", "options": ["as long as", "unless", "so that", "until"], "answer": 0, "explain": "as long as 意為「只要」，表示條件。unless 的語意相反；so that 表目的；until 表時間。", "zh": "只要你小心開車，就可以借我的車。"},
    {"id": "conditionals-11", "type": "choice", "q": "You won't pass the test ___ you study harder.", "options": ["if", "when", "unless", "although"], "answer": 2, "explain": "意思是「除非你更用功，否則不會通過」，用 unless = if…not。用 if 會變成「如果你更用功就不會通過」，語意不通。", "zh": "除非你更用功，否則你不會通過這項測驗。"},
    {"id": "conditionals-12", "type": "choice", "q": "If I ___ to win the lottery, I would donate half of it.", "options": ["am", "will be", "would be", "were"], "answer": 3, "explain": "If + S + were to + V 表示假設性、可能性很低的未來，be 動詞用 were。", "zh": "如果我中了樂透，我會捐出一半。"},
    {"id": "conditionals-13", "type": "error", "q": "[If it] [will rain] tomorrow, [we will] [cancel] the picnic.", "answer": 1, "fix": "rains", "explain": "if 引導的條件子句用現在式代替未來式，不可用 will rain。", "zh": "如果明天下雨，我們就取消野餐。"},
    {"id": "conditionals-14", "type": "error", "q": "If I [were] rich, I [would] [bought] a house [by the sea].", "answer": 2, "fix": "buy", "explain": "would 後面要接原形動詞 buy，不能用過去式 bought。", "zh": "如果我很有錢，我會買一棟海邊的房子。"},
    {"id": "conditionals-15", "type": "error", "q": "[If I would have] known about the meeting, I [would] [have] [attended] it.", "answer": 0, "fix": "If I had", "explain": "第三條件句的 if 子句要用 had + p.p.（If I had known），不可用 would have。", "zh": "如果我早知道有這場會議，我就會參加了。"},
    {"id": "conditionals-16", "type": "error", "q": "We [will] [go] hiking tomorrow [unless] it [doesn't] rain.", "answer": 3, "fix": "rains", "explain": "unless 本身已含否定（= if it doesn't rain），後面不能再加 doesn't；且用現在式表示未來，應為 unless it rains。", "zh": "除非明天下雨，否則我們會去健行。"}
  ]
},
"wish-as-if": {
  "id": "wish-as-if",
  "title": "wish、as if 與其他假設用法",
  "summary": "學會 wish、if only、as if、It's time、would rather 與「要求、建議」後的假設語氣動詞形式，這些是學測與多益常考的細節。",
  "sections": [
    {
      "type": "text",
      "title": "核心概念：往後退一個時態",
      "body": "假設語氣（subjunctive）表達**不是事實**的願望或想像。共同規律是：**時態往後退一格**，用來表示「與現實不符」。\n- 與**現在**事實相反 → 用**過去式**（be 動詞一律用 were）。\n- 與**過去**事實相反 → 用 **had + p.p.**。\n- 對**未來**或他人行為的不滿、期望 → 用 **would / could**。\n另一類是**要求、建議、命令**之後的 that 子句，動詞用**原形**（或 should + 原形），不受主要子句時態影響。"
    },
    {
      "type": "pattern",
      "title": "核心句型",
      "items": [
        {"form": "S + wish + (that) + S + 過去式 / were", "note": "希望現在能……（現在無法實現）。"},
        {"form": "S + wish + (that) + S + had + p.p.", "note": "後悔過去沒有……。"},
        {"form": "S + wish + (that) + S + would / could + V", "note": "希望未來……，或抱怨別人的行為（I wish you would stop.）。"},
        {"form": "If only + 過去式 / had + p.p. / would + V", "note": "要是……就好了，語氣比 wish 更強烈。"},
        {"form": "as if / as though + S + 過去式 / had + p.p.", "note": "彷彿……（與事實相反）。"},
        {"form": "It's (high / about) time + S + 過去式", "note": "該是……的時候了（其實已經晚了）。"},
        {"form": "S + would rather + S + 過去式 / had + p.p.", "note": "寧願別人……（現在或未來用過去式，過去用 had p.p.）。"},
        {"form": "suggest / insist / demand / require / recommend / propose + that + S + (should) + V原形", "note": "要求、建議之後的 that 子句。"}
      ]
    },
    {
      "type": "table",
      "title": "wish 的時態對照",
      "columns": ["想表達", "動詞形式", "例句"],
      "rows": [
        ["現在的遺憾", "過去式 / were", "I wish I had a car."],
        ["過去的後悔", "had + p.p.", "I wish I had studied harder."],
        ["對未來的期望／抱怨", "would + V", "I wish it would stop raining."],
        ["現在無法做到", "could + V", "I wish I could fly."],
        ["過去本來可以", "could have + p.p.", "I wish I could have gone."]
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "I wish I **had** a bigger apartment.", "zh": "我真希望自己有一間更大的公寓。", "note": "現實是沒有。"},
        {"en": "She wishes she **had taken** the job offer in Tokyo.", "zh": "她真希望當初接受了東京的工作機會。", "note": "對過去的後悔。"},
        {"en": "I wish my neighbors **would stop** making noise at night.", "zh": "我真希望鄰居晚上別再製造噪音。", "note": "wish + would 表示對他人行為的不滿。"},
        {"en": "If only I **knew** the answer now!", "zh": "要是我現在知道答案就好了！"},
        {"en": "He speaks as if he **were** the boss, but he is only an intern.", "zh": "他說話的口氣好像他是老闆，但其實他只是實習生。", "note": "與事實相反，be 動詞用 were。"},
        {"en": "She looked at me as if she **had never seen** me before.", "zh": "她看著我，彷彿從沒見過我。"},
        {"en": "It's high time you **went** to bed.", "zh": "你早該去睡覺了。", "note": "雖然指現在，但用過去式。"},
        {"en": "I'd rather you **didn't smoke** in here.", "zh": "我寧願你不要在這裡抽菸。"},
        {"en": "The manager insisted that every employee **attend** the training.", "zh": "經理堅持要求每位員工參加培訓。", "note": "attend 用原形，不加 s。"},
        {"en": "It is essential that she **submit** the form by Friday.", "zh": "她必須在週五前交出表格，這點很重要。"}
      ]
    },
    {
      "type": "text",
      "title": "比較與延伸",
      "body": "**1. as if 不一定是假設**：若事情**很可能是真的**，用直述語氣。It looks as if it **is going to** rain.（真的像要下雨）。與事實相反時才用假設語氣：He talks as if he **knew** everything.\n**2. would rather 的三種結構**：\n- 主詞自己的偏好：S + would rather + V原形（than V原形）。I'd rather stay home than go out.\n- 要求他人（現在／未來）：S + would rather + S2 + **過去式**。\n- 要求他人（過去）：S + would rather + S2 + **had p.p.**。\n**3. It's time 的結構**：It's time **to** V（不定詞）；It's time **for sb to** V；It's time + S + **過去式**。\n**4. suppose / what if**：Suppose you won the lottery, what would you do?（假設性）。\n**5. 要求、建議類動詞**：suggest、insist、demand、require、recommend、propose、request、order，以及 it is important / essential / necessary / vital that。以 insist 表示「堅持要求」時用原形；表示「堅稱某事是事實」時用直述語氣：He insisted that he **was** innocent."
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "I wish I can speak French fluently.", "right": "I wish I could speak French fluently.", "why": "wish 後面接與事實相反的內容，can 要退成 could。"},
        {"wrong": "I wish I studied harder last year.", "right": "I wish I had studied harder last year.", "why": "last year 是過去，後悔過去的事要用 had + p.p.。"},
        {"wrong": "It's high time we leave now.", "right": "It's high time we left now.", "why": "It's high time + S 後面要用過去式（或用 It's time to leave）。"},
        {"wrong": "The teacher suggested that he apologizes.", "right": "The teacher suggested that he apologize.", "why": "suggest 等要求、建議動詞後的 that 子句用原形動詞（或 should + 原形），不加 s。"},
        {"wrong": "He talks as if he is the boss, but he is just a clerk.", "right": "He talks as if he were the boss, but he is just a clerk.", "why": "與事實相反的 as if 子句用過去式 were。"}
      ]
    },
    {
      "type": "tip",
      "body": "看到 wish、if only、as if 先問：「這件事是事實嗎？」不是事實就退一格時態。再看時間詞：now 用過去式、yesterday 或 last year 用 had p.p.。遇到 suggest、insist、demand、require 等動詞加 that，看到選項有原形動詞就優先選，即使主要動詞是過去式（suggested that he go）。"
    }
  ],
  "questions": [
    {"id": "wish-as-if-01", "type": "choice", "q": "I wish I ___ a car, but I can't afford one.", "options": ["have", "had", "would have", "have had"], "answer": 1, "explain": "與現在事實相反的願望，wish 後接過去式，所以用 had。", "zh": "我真希望自己有一輛車，但我買不起。"},
    {"id": "wish-as-if-02", "type": "choice", "q": "He speaks as if he ___ the boss, but he is only an intern.", "options": ["will be", "being", "has been", "were"], "answer": 3, "explain": "他其實只是實習生，與現在事實相反，as if 後面用過去式，be 動詞用 were。", "zh": "他說話的口氣好像他是老闆，但他只是個實習生。"},
    {"id": "wish-as-if-03", "type": "choice", "q": "I wish I ___ the answers more carefully last night; I made so many mistakes.", "options": ["had checked", "checked", "would check", "have checked"], "answer": 0, "explain": "last night 是過去，對過去的後悔要用 had + p.p.，所以選 had checked。", "zh": "我真希望昨晚有更仔細檢查答案，我犯了好多錯。"},
    {"id": "wish-as-if-04", "type": "choice", "q": "It's high time you ___ to bed.", "options": ["go", "will go", "went", "gone"], "answer": 2, "explain": "It's high time + S + 過去式，雖然指現在，但動詞用過去式。", "zh": "你早該上床睡覺了。"},
    {"id": "wish-as-if-05", "type": "choice", "q": "I'd rather you ___ smoke here.", "options": ["don't", "didn't", "won't", "hadn't"], "answer": 1, "explain": "would rather 後面接另一個人做某事（現在或未來），子句用過去式，否定用 didn't。hadn't 是用在過去的情況。", "zh": "我寧願你不要在這裡抽菸。"},
    {"id": "wish-as-if-06", "type": "choice", "q": "If only I ___ the answer now!", "options": ["knew", "know", "had known", "would know"], "answer": 0, "explain": "now 表示現在，與事實相反，If only 後面用過去式 knew。had known 用於過去的遺憾。", "zh": "要是我現在知道答案就好了！"},
    {"id": "wish-as-if-07", "type": "choice", "q": "I wish the bus ___ soon; I've been waiting for an hour.", "options": ["comes", "coming", "has come", "would come"], "answer": 3, "explain": "表達對未來事情的期望，wish 後面接 would + 原形，所以選 would come。", "zh": "我真希望公車快點來，我已經等了一個小時。"},
    {"id": "wish-as-if-08", "type": "choice", "q": "He looked at me as if he ___ me before.", "options": ["doesn't see", "would never see", "had never seen", "never seeing"], "answer": 2, "explain": "表示「彷彿以前從沒見過」，是比主要動詞 looked 更早的事，要用 had + p.p.。", "zh": "他看著我，彷彿以前從沒見過我。"},
    {"id": "wish-as-if-09", "type": "choice", "q": "Mary wishes she ___ the party last night, but she was sick.", "options": ["can attend", "could have attended", "could attend", "would attend"], "answer": 1, "explain": "last night 是過去的事，後悔當時無法參加，用 could have + p.p.。", "zh": "瑪麗真希望昨晚能去參加派對，但她當時生病了。"},
    {"id": "wish-as-if-10", "type": "choice", "q": "I would rather you ___ me the truth yesterday.", "options": ["had told", "told", "tell", "would tell"], "answer": 0, "explain": "would rather + S + had p.p. 表示希望別人過去曾經做某事；yesterday 是過去，所以選 had told。", "zh": "我寧願你昨天就告訴我真相。"},
    {"id": "wish-as-if-11", "type": "choice", "q": "Suppose you ___ the chance, would you study abroad?", "options": ["have", "will have", "had", "would have"], "answer": 2, "explain": "主要子句是 would you，suppose 引導的是假設情況，要用過去式 had。", "zh": "假如你有機會，你會出國念書嗎？"},
    {"id": "wish-as-if-12", "type": "choice", "q": "He demanded that the report ___ by Friday.", "options": ["is finished", "was finished", "has been finished", "be finished"], "answer": 3, "explain": "demand 後面的 that 子句要用「(should) + 原形動詞」，被動語態是 be + p.p.，所以選 be finished。", "zh": "他要求報告在週五前完成。"},
    {"id": "wish-as-if-13", "type": "error", "q": "I [wish] I [can] [speak] English [fluently].", "answer": 1, "fix": "could", "explain": "wish 後面表示與現實相反的願望，can 要變成 could。", "zh": "我真希望我能說流利的英語。"},
    {"id": "wish-as-if-14", "type": "error", "q": "[It's high time] [that we] [leave] [now].", "answer": 2, "fix": "left", "explain": "It's high time + S 後面用過去式，所以 leave 應改為 left。", "zh": "我們現在該離開了。"},
    {"id": "wish-as-if-15", "type": "error", "q": "[I wish I studied] harder for [the test] [last week], but it is [too late] now.", "answer": 0, "fix": "I wish I had studied", "explain": "last week 是過去，對過去的後悔要用 wish + had p.p.。", "zh": "我真希望上週為考試更用功一點，但現在太遲了。"},
    {"id": "wish-as-if-16", "type": "error", "q": "[It is] [essential] that [every student] [submits] the form.", "answer": 3, "fix": "submit", "explain": "it is essential / important / necessary that 之後的子句動詞用原形（或 should + 原形），不加 s。", "zh": "每位學生都必須繳交表格，這點很重要。"}
  ]
},
"inversion": {
  "id": "inversion",
  "title": "倒裝句",
  "summary": "學會把否定副詞、only、so...that、省略 if 的條件子句放在句首時的倒裝規則，這是學測與多益常考的高階文法。",
  "sections": [
    {
      "type": "text",
      "title": "什麼是倒裝",
      "body": "一般句子是「主詞 + 動詞」。**倒裝（inversion）**是把部分動詞移到主詞前面，常用來**強調**，或出現在正式、書面英文。\n**如何倒裝：**\n- 有 be 動詞、助動詞（have / will / can…）或情態動詞：把它移到主詞前。\n- 只有一般動詞：加上 do / does / did，並把動詞改回原形。\n- 完整動詞倒裝（把整個動詞移到主詞前）只出現在「地方副詞 + 不及物動詞 + 名詞主詞」的句型。"
    },
    {
      "type": "pattern",
      "title": "主要倒裝句型",
      "items": [
        {"form": "否定副詞（Never / Rarely / Seldom / Hardly / Little…）+ 助動詞 + S + V", "note": "Never have I seen such a sunset."},
        {"form": "Not only + 助動詞 + S + V, but (S) also + V", "note": "只有 not only 子句倒裝，but also 子句不倒裝。"},
        {"form": "Hardly / Scarcely + had + S + p.p. + when / before … ；No sooner + had + S + p.p. + than …", "note": "一……就……。"},
        {"form": "Not until + 時間／子句 + 助動詞 + S + V", "note": "直到……才……；倒裝發生在主要子句。"},
        {"form": "Only + 副詞（片語／子句）+ 助動詞 + S + V", "note": "Only then / Only after / Only when / Only by…。"},
        {"form": "So + 形容詞／副詞 + 助動詞 + S + that … ；Such + be + 名詞 + that …", "note": "如此……以致於。"},
        {"form": "Should / Were / Had + S …（省略 if）", "note": "條件句倒裝。"},
        {"form": "So / Neither / Nor + 助動詞 + S", "note": "附和句：S 也是這樣。"},
        {"form": "地方副詞 / Here / There + 動詞 + 名詞主詞", "note": "Here comes the bus. 主詞若是代名詞則不倒裝：Here it comes."}
      ]
    },
    {
      "type": "table",
      "title": "常見倒裝觸發詞",
      "columns": ["觸發詞", "意義", "倒裝例句"],
      "rows": [
        ["Never / Rarely / Seldom", "從不、很少", "Rarely do we meet such a talented pianist."],
        ["Little", "完全不（知道、想到）", "Little did she know about the party."],
        ["Not only … but also", "不但……而且", "Not only did he arrive late, but he also forgot the files."],
        ["Hardly … when / No sooner … than", "一……就……", "No sooner had we sat down than it began to rain."],
        ["Not until", "直到……才", "Not until midnight did the storm stop."],
        ["Only + 副詞", "只有……才", "Only after the meeting did we find the problem."],
        ["Under no circumstances / On no account / At no time", "無論如何都不", "Under no circumstances should you open this door."],
        ["So + adj / adv", "如此……以致", "So tired was she that she fell asleep at her desk."]
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "**Never have I seen** such a beautiful sunset.", "zh": "我從未見過如此美麗的夕陽。"},
        {"en": "**Not only did he arrive** late, but he also forgot his homework.", "zh": "他不僅遲到，還忘了帶作業。"},
        {"en": "**Little did she know** that the party was for her.", "zh": "她完全不知道這場派對是為她舉辦的。"},
        {"en": "**Hardly had I left** the house when it began to rain.", "zh": "我才剛離開家就開始下雨了。"},
        {"en": "**Only after the meeting did we discover** the real problem.", "zh": "直到會議結束後，我們才發現真正的問題。"},
        {"en": "**Not until** the rain stopped **did the game continue**.", "zh": "直到雨停了，比賽才繼續進行。"},
        {"en": "**So tired was she** that she fell asleep at her desk.", "zh": "她累到在書桌前睡著了。"},
        {"en": "**Rarely do we meet** such a talented pianist.", "zh": "我們很少遇到這麼有才華的鋼琴家。"},
        {"en": "He can't swim, and **neither can his brother**.", "zh": "他不會游泳，他弟弟也不會。"},
        {"en": "**Had the company reacted** earlier, it could have avoided the loss.", "zh": "如果公司早一點做出反應，就能避免損失了。"},
        {"en": "Beside the river **stands an old temple**.", "zh": "河邊矗立著一座古老的廟。", "note": "地方副詞 + 不及物動詞 + 名詞主詞，整個動詞移到主詞前。"}
      ]
    },
    {
      "type": "text",
      "title": "容易搞混的地方",
      "body": "**1. Only 的陷阱**：Only 後面接**副詞或副詞子句**才倒裝；Only 修飾主詞則不倒裝。Only **after the meeting did we** know. / Only **Tom** knows the answer.\n**2. 倒裝的位置**：Not until 子句、Only when 子句本身不倒裝，倒裝的是後面的主要子句。Not until **he came** did **I** realize…（he came 不倒裝）。\n**3. so 與 such**：So + adj + be + S + that；Such + be + 名詞 + that。So difficult was the exam…；Such was his anger that…\n**4. Hardly / No sooner**：子句用過去完成式，主要子句後接 when（hardly）或 than（no sooner）。\n**5. so / neither 附和句**：肯定句後用 So + 助動詞 + S；否定句後用 Neither / Nor + 助動詞 + S。助動詞要與前一句相同。I like coffee, and **so does** my wife. 若前面是 be 動詞，附和也用 be。\n**6. 不倒裝的 not only**：若 Not only 連接的是名詞或形容詞而非子句，不需倒裝：Not only Tom but also Amy came."
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "Never I have seen such a long queue.", "right": "Never have I seen such a long queue.", "why": "否定副詞放句首時，助動詞要移到主詞前。"},
        {"wrong": "Not only he was late, but he also forgot the files.", "right": "Not only was he late, but he also forgot the files.", "why": "Not only 位於句首時，後面的子句要倒裝（was he）。"},
        {"wrong": "Not until the rain stopped the game continued.", "right": "Not until the rain stopped did the game continue.", "why": "Not until 子句後面的主要子句要倒裝，一般動詞借助 did，動詞回原形。"},
        {"wrong": "So tired she was that she fell asleep.", "right": "So tired was she that she fell asleep.", "why": "So + 形容詞放句首時，be 動詞要移到主詞前。"},
        {"wrong": "Only when you finish your homework you can go out.", "right": "Only when you finish your homework can you go out.", "why": "Only + 副詞子句放句首時，後面的主要子句要倒裝。"}
      ]
    },
    {
      "type": "tip",
      "body": "看到句首是 Never、Rarely、Seldom、Hardly、Little、Not only、Not until、Only + 副詞、Under no circumstances、So + 形容詞，立刻檢查後面是不是「助動詞 + 主詞」。選擇題中若有一個選項是「助動詞 + 主詞 + 動詞」，那通常是答案；一般動詞要借 do / does / did，動詞回到原形。"
    }
  ],
  "questions": [
    {"id": "inversion-01", "type": "choice", "q": "Never ___ such a beautiful sunset.", "options": ["I have seen", "I saw", "have I seen", "did I seen"], "answer": 2, "explain": "Never 位於句首要倒裝，助動詞 have 移到主詞 I 前面：Never have I seen。did I seen 的動詞形式錯誤。", "zh": "我從未見過如此美麗的夕陽。"},
    {"id": "inversion-02", "type": "choice", "q": "Not only ___ late, but he also forgot his homework.", "options": ["did he arrive", "he arrived", "arrived he", "he did arrive"], "answer": 0, "explain": "Not only 在句首，後面子句要倒裝；一般動詞借用 did，動詞回原形：did he arrive。", "zh": "他不僅遲到，還忘了帶作業。"},
    {"id": "inversion-03", "type": "choice", "q": "Little ___ about the surprise party.", "options": ["she knew", "knew she", "she did know", "did she know"], "answer": 3, "explain": "Little 在這裡有否定意義（完全不），放句首要倒裝：did she know。", "zh": "她對驚喜派對一無所知。"},
    {"id": "inversion-04", "type": "choice", "q": "Hardly ___ the house when it began to rain.", "options": ["I had left", "had I left", "I left", "did I leave"], "answer": 1, "explain": "Hardly 位於句首需倒裝，且與 when 搭配的前半句用過去完成式：Hardly had I left… when…。", "zh": "我才剛離開家，就開始下雨了。"},
    {"id": "inversion-05", "type": "choice", "q": "Only after the meeting ___ the real problem.", "options": ["did we discover", "we discovered", "discovered we", "we did discover"], "answer": 0, "explain": "Only + 副詞片語放句首，主要子句要倒裝，一般動詞借 did，動詞用原形：did we discover。", "zh": "直到會議結束後，我們才發現真正的問題。"},
    {"id": "inversion-06", "type": "choice", "q": "So tired ___ that she fell asleep at her desk.", "options": ["she was", "she is", "is she", "was she"], "answer": 3, "explain": "So + 形容詞放句首，be 動詞要移到主詞前；句子是過去式，所以用 was she。", "zh": "她累到在書桌前睡著了。"},
    {"id": "inversion-07", "type": "choice", "q": "Rarely ___ such a talented pianist.", "options": ["we meet", "do we met", "do we meet", "we do meet"], "answer": 2, "explain": "Rarely 放句首要倒裝：do we meet。do 後面要接原形動詞，所以 do we met 錯誤。", "zh": "我們很少遇到這麼有才華的鋼琴家。"},
    {"id": "inversion-08", "type": "choice", "q": "___ the rain stopped did the game continue.", "options": ["Until", "Not until", "Since", "As soon as"], "answer": 1, "explain": "後面 did the game continue 是倒裝，表示「直到……才」，要用 Not until。其餘選項不會造成主要子句倒裝。", "zh": "直到雨停了，比賽才繼續進行。"},
    {"id": "inversion-09", "type": "choice", "q": "Beside the river ___ an old temple.", "options": ["stands", "is stand", "does stand", "standing"], "answer": 0, "explain": "地方副詞片語放句首、主詞是 an old temple（單數）時，整個動詞移到主詞前：stands an old temple。", "zh": "河邊矗立著一座古老的廟。"},
    {"id": "inversion-10", "type": "choice", "q": "Should you ___ any problems, contact us.", "options": ["had", "will have", "are having", "have"], "answer": 3, "explain": "Should + S + V原形 是省略 if 的倒裝，should 後面接原形動詞 have。", "zh": "如果你遇到任何問題，請聯絡我們。"},
    {"id": "inversion-11", "type": "choice", "q": "He can't swim, and ___ can his brother.", "options": ["so", "also", "neither", "either"], "answer": 2, "explain": "前一句是否定句，附和用 Neither + 助動詞 + 主詞，表示「也不」。so 用於肯定句；also、either 後面不倒裝。", "zh": "他不會游泳，他弟弟也不會。"},
    {"id": "inversion-12", "type": "choice", "q": "Had the company ___ earlier, it could have avoided the loss.", "options": ["react", "reacted", "reacting", "to react"], "answer": 1, "explain": "Had + S + p.p. 是省略 if 的過去條件句倒裝，所以用過去分詞 reacted。", "zh": "如果公司早一點做出反應，就能避免損失了。"},
    {"id": "inversion-13", "type": "error", "q": "[Rarely she eats] out, [because] she [enjoys] [cooking at home].", "answer": 0, "fix": "Rarely does she eat", "explain": "Rarely 位於句首要倒裝，一般動詞借 does，動詞回原形：Rarely does she eat out。", "zh": "她很少外食，因為她喜歡在家煮飯。"},
    {"id": "inversion-14", "type": "error", "q": "[No sooner] had the concert started [when] [the lights] [went out].", "answer": 1, "fix": "than", "explain": "No sooner … than … 才是固定搭配；when 與 hardly / scarcely 搭配。", "zh": "演唱會才剛開始，燈就熄了。"},
    {"id": "inversion-15", "type": "error", "q": "[Not until midnight] [did] the storm [stopped], and the roads [reopened] the next day.", "answer": 2, "fix": "stop", "explain": "did 已經是助動詞，後面的動詞要回原形 stop。", "zh": "直到午夜暴風雨才停，隔天道路才重新開放。"},
    {"id": "inversion-16", "type": "error", "q": "[Only] [after] [the meeting] [we realized] the mistake.", "answer": 3, "fix": "did we realize", "explain": "Only after + 片語放句首，主要子句要倒裝：did we realize。", "zh": "直到會議之後，我們才發現那個錯誤。"}
  ]
},
"emphasis": {
  "id": "emphasis",
  "title": "強調句與分裂句",
  "summary": "學會用 It is ... that ... 強調句、What 分裂句、助動詞 do/does/did 與反身代名詞等方式強調句中的某個部分。學測、多益偏愛考 It is ... that 與 not until 的句型。",
  "sections": [
    {
      "type": "text",
      "title": "為什麼需要強調句？",
      "body": "英文平常用重音強調，寫作時則靠**句型**把重點放到焦點位置。常見的四種方法：\n- **It is/was ... that ...**（強調句）：強調主詞、受詞或副詞成分\n- **What ... is/was ...**（wh- 分裂句）：把重點放在句尾\n- **do / does / did + 原形動詞**：強調動詞本身，常帶有「真的」「確實」的語氣\n- **反身代名詞、副詞、片語**：myself, very, at all, on earth 等\n\n這些句型都是把一個普通句子「切開」，讓焦點成分前移或後置。"
    },
    {
      "type": "pattern",
      "title": "句型公式",
      "items": [
        {"form": "It + is/was + 被強調的部分 + that + 其餘部分", "note": "被強調的若是人可用 who；其餘部分缺少被強調的成分，其他結構不變。It 後面的 be 動詞依原句時態用 is 或 was。"},
        {"form": "It was not until + 時間 + that + S + V（過去式）", "note": "「直到…才…」：強調「not until」片語；that 後語序是肯定句，不倒裝。"},
        {"form": "What + S + V + is/was + 名詞／to V／that 子句", "note": "wh- 分裂句：What I need is a rest.（= A rest is what I need.）"},
        {"form": "S + do/does/did + 原形動詞", "note": "強調動詞：I do like it. 否定句不使用，改強調 not / at all。"},
        {"form": "疑問詞 + on earth / in the world / the hell ...?", "note": "疑問句中的強調：What on earth are you doing?"}
      ]
    },
    {
      "type": "table",
      "title": "把 Tom broke the window yesterday. 的各部分強調",
      "columns": ["強調的部分", "強調句"],
      "rows": [
        ["主詞 Tom", "It was Tom who/that broke the window yesterday."],
        ["受詞 the window", "It was the window that Tom broke yesterday."],
        ["時間 yesterday", "It was yesterday that Tom broke the window."],
        ["動詞 broke", "Tom did break the window yesterday.（動詞無法放進 It was ... that）"]
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "**It was Tom who** broke the window.", "zh": "打破窗戶的人是湯姆。", "note": "強調人可用 who 或 that。"},
        {"en": "**It was in 2015 that** he moved to Tainan.", "zh": "他是在 2015 年搬到台南的。", "note": "強調時間副詞片語，用 that，不用 when。"},
        {"en": "**It is** the quality, not the price, **that** matters most.", "zh": "最重要的是品質，不是價格。", "note": "強調物用 that。"},
        {"en": "**It was not until** the rain stopped **that** we went out.", "zh": "直到雨停了我們才出門。", "note": "that 後面用肯定語序、過去式。"},
        {"en": "**What I need is** a long rest.", "zh": "我需要的是好好休息。", "note": "= A long rest is what I need."},
        {"en": "**What he did was** apologize to everyone.", "zh": "他做的就是向大家道歉。", "note": "分裂句中 what 子句含 do 時，be 後可用不帶 to 的原形動詞。"},
        {"en": "I **do** like her new song. It's really catchy.", "zh": "我真的很喜歡她的新歌，非常洗腦。", "note": "do 重讀，帶有「確實」的語氣。"},
        {"en": "He **did** call you yesterday; he told me so.", "zh": "他昨天確實有打給你，他有跟我說。", "note": "過去式用 did，動詞回到原形。"},
        {"en": "She made the cake **herself**.", "zh": "這個蛋糕是她自己做的。", "note": "反身代名詞作同位語，強調「親自」。"},
        {"en": "**What on earth** are you doing?", "zh": "你到底在做什麼？", "note": "on earth 讓疑問更強烈，語氣較不禮貌。"},
        {"en": "**It was only after the meeting that** I realized my mistake.", "zh": "直到會議結束後我才意識到自己的錯誤。"},
        {"en": "**It is** surprising **that** he failed the exam.", "zh": "他考試不及格真令人驚訝。", "note": "這是虛主詞結構，不是強調句：去掉 It is ... that 句子不成立。"}
      ]
    },
    {
      "type": "table",
      "title": "容易混淆：強調句、虛主詞句與關係子句",
      "columns": ["類型", "辨別方法", "例句"],
      "rows": [
        ["強調句 It is ... that", "去掉 It is 與 that，剩下的句子完整且語意不變", "It was last night that he called. ＝ He called last night."],
        ["虛主詞 It is + 形容詞 + that", "that 子句是真主詞，無法拿掉 It is ... that 還原", "It is true that he left. ＝ That he left is true."],
        ["關係子句 (the 名詞) + that", "that 前面是名詞，修飾它；It 是真正的代名詞", "It is the book that I bought. 兩種解讀皆可，要看上下文。"],
        ["what 分裂句 vs 一般名詞子句", "what 分裂句有 be 連結兩邊，重點在 be 後面", "What I want is peace. ／ I know what I want."]
      ]
    },
    {
      "type": "text",
      "title": "使用時的注意事項",
      "body": "- **be 動詞與時態**：看原句時間，原句過去 → It was；原句現在 → It is。\n- **強調 who 與 that 的選擇**：強調人時 who 和 that 皆可；強調物或副詞成分只用 that。\n- **動詞一致**：It is I who am ... 很正式；日常寫成 It is me who is ... 或 It's me that ... 較自然。考試中請依 who 前面的名詞決定動詞：It is Mary who **is** responsible. It is the teachers who **are** responsible.\n- **強調疑問句**：Was it Tom who broke the window? / Who was it that broke the window?\n- **not until 的倒裝**：Not until the rain stopped did we go out.（句首否定，主要子句倒裝）與 It was not until ... that ... 意思相同，不要兩者混用。\n- **do 的強調不用於 be 動詞與情態助動詞**：be 動詞直接重讀即可：He **is** honest.。"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "I do really liked the new cafe near school.", "right": "I really do like the new cafe near school.", "why": "do 之後一定接原形動詞，不可再用過去式。"},
        {"wrong": "He did came to the party, although he said he wouldn't.", "right": "He did come to the party, although he said he wouldn't.", "why": "強調用 did + 原形動詞，came 要改成 come。"},
        {"wrong": "It was Mary who were late for the meeting.", "right": "It was Mary who was late for the meeting.", "why": "who 的先行詞是 Mary（單數），動詞用 was。"},
        {"wrong": "It was not until midnight when she finished the report.", "right": "It was not until midnight that she finished the report.", "why": "此句型固定用 that，不用 when。"},
        {"wrong": "Which I need most is a vacation.", "right": "What I need most is a vacation.", "why": "分裂句要用 what，which 沒有「…的事物」的意思。"},
        {"wrong": "It was in Kyoto where I first tried takoyaki.", "right": "It was in Kyoto that I first tried takoyaki.", "why": "強調句的連接詞是 that，不是 where 或 when（考試請一律用 that）。"}
      ]
    },
    {
      "type": "tip",
      "body": "看到 It is/was 開頭、句中又有 that，先做「還原測試」：把 It was ... that 拿掉，剩下是否是完整的句子？是 → 強調句（填 that 或 who）。再注意三個高頻考點：（1）It was not until ... that ...；（2）do/does/did 後面接原形；（3）What 開頭的分裂句用 what，不用 which 或 that。"
    }
  ],
  "questions": [
    {"id": "emphasis-01", "type": "choice", "q": "It was Tom ___ broke the window.", "options": ["who", "whom", "what", "whose"], "answer": 0, "explain": "強調主詞（人）Tom，後面接動詞 broke，用 who（或 that）。whom 為受格；what 與 whose 不合。", "zh": "打破窗戶的是湯姆。"},
    {"id": "emphasis-02", "type": "choice", "q": "It was yesterday ___ I met her.", "options": ["which", "who", "that", "what"], "answer": 2, "explain": "強調時間副詞 yesterday，用 that。which、who 與 what 都不能用於強調句的連接。", "zh": "我是昨天遇到她的。"},
    {"id": "emphasis-03", "type": "choice", "q": "I ___ like her new song. It's really great.", "options": ["am", "do", "did", "does"], "answer": 1, "explain": "強調一般動詞 like，主詞 I 搭配 do。does 用於第三人稱單數；did 是過去式，與時態不符。", "zh": "我真的很喜歡她的新歌，非常棒。"},
    {"id": "emphasis-04", "type": "choice", "q": "He ___ call you yesterday; he told me so.", "options": ["does", "do", "was", "did"], "answer": 3, "explain": "yesterday 是過去時間，強調用 did + 原形動詞 call。does / do 是現在式；was 後不能接原形動詞。", "zh": "他昨天確實有打給你，他有告訴我。"},
    {"id": "emphasis-05", "type": "choice", "q": "___ I need is a long rest.", "options": ["That", "Which", "What", "It"], "answer": 2, "explain": "分裂句中的 What I need = the thing that I need，當句子的主詞。That、Which 與 It 都不能用來表示「…的事物」。", "zh": "我需要的是好好休息。"},
    {"id": "emphasis-06", "type": "choice", "q": "It was ___ the rain stopped that we went out.", "options": ["not until", "until", "after", "when"], "answer": 0, "explain": "「直到…才…」的強調句型是 It was not until ... that ...。單用 until、after 或 when 都不是這個固定句型。", "zh": "直到雨停了我們才出門。"},
    {"id": "emphasis-07", "type": "choice", "q": "It is the quality, not the price, ___ matters most.", "options": ["what", "who", "whom", "that"], "answer": 3, "explain": "被強調的 the quality 是物，用 that 連接。who / whom 用於人；what 前面不能有被強調的名詞。", "zh": "最重要的是品質，不是價格。"},
    {"id": "emphasis-08", "type": "choice", "q": "It was in 2015 ___ he moved to Tainan.", "options": ["which", "who", "what", "that"], "answer": 3, "explain": "強調時間副詞片語 in 2015，連接詞固定用 that。which / who / what 都不適用。", "zh": "他是在 2015 年搬到台南的。"},
    {"id": "emphasis-09", "type": "choice", "q": "She made the cake ___.", "options": ["herself", "her", "she", "hers"], "answer": 0, "explain": "要強調「她親手做」，用反身代名詞 herself 放在句尾。her、she、hers 放在這裡文法不對。", "zh": "這個蛋糕是她親手做的。"},
    {"id": "emphasis-10", "type": "choice", "q": "What he did ___ to apologize to everyone.", "options": ["were", "did", "was", "does"], "answer": 2, "explain": "分裂句的主詞是 What he did（單數），過去時間，be 動詞用 was；was 後面接 to apologize 當補語。", "zh": "他做的就是向大家道歉。"},
    {"id": "emphasis-11", "type": "choice", "q": "It was only after the meeting ___ I realized my mistake.", "options": ["did", "that", "when", "which"], "answer": 1, "explain": "強調時間片語 only after the meeting，用 that 連接。did 會變成倒裝句型，與 It was 不合；when 與 which 都不是強調句的連接詞。", "zh": "直到會議結束後我才意識到自己的錯誤。"},
    {"id": "emphasis-12", "type": "choice", "q": "What ___ earth are you doing?", "options": ["in", "on", "at", "by"], "answer": 1, "explain": "強調疑問句的固定片語是 on earth（到底）。其他介系詞不構成此片語。", "zh": "你到底在做什麼？"},
    {"id": "emphasis-13", "type": "error", "q": "He [did] [came] to the party, [although] he [said] he wouldn't.", "answer": 1, "fix": "come", "explain": "did 為強調助動詞，後面一定接原形動詞，came 要改成 come。", "zh": "他確實有來參加派對，雖然他說過不會來。"},
    {"id": "emphasis-14", "type": "error", "q": "It [was] Mary [who] [were] late [for class].", "answer": 2, "fix": "was", "explain": "who 的先行詞是 Mary（單數），關係子句動詞用 was。", "zh": "遲到的是瑪麗。"},
    {"id": "emphasis-15", "type": "error", "q": "It was [not until] midnight [when] she [finished] [the report].", "answer": 1, "fix": "that", "explain": "It was not until ... 的固定結構要接 that，不接 when。", "zh": "直到半夜她才完成報告。"},
    {"id": "emphasis-16", "type": "error", "q": "[Which] I need [most] [is] [a vacation].", "answer": 0, "fix": "What", "explain": "分裂句表示「我需要的事物」，要用 What 開頭，不能用 Which。", "zh": "我最需要的是度假。"}
  ]
},
"so-such-too-enough": {
  "id": "so-such-too-enough",
  "title": "so／such、too／enough 句型",
  "summary": "so...that、such...that 表示「太⋯⋯以致於」，too...to 表示「太⋯⋯而不能」，enough to 表示「足夠⋯⋯可以」。關鍵在詞性、位置與 to／for 的搭配。",
  "sections": [
    {
      "type": "text",
      "title": "概念：程度與結果",
      "body": "這四組詞都在談「程度」：\n- **so / such ... that**：程度很高，**結果是**⋯⋯（that 子句說明結果，口語常省略 that）。\n- **too ... (for sb) to V**：程度過高，所以**不能**⋯⋯（否定意味）。\n- **adj／adv + enough (for sb) to V**：程度夠，所以**能夠**⋯⋯。\n選哪一個，先看後面接的詞性：形容詞／副詞用 so，**名詞**用 such；再看語意是「結果」「不能」還是「夠格」。"
    },
    {
      "type": "pattern",
      "title": "句型公式",
      "items": [
        {"form": "S + V + so + adj／adv + that + S + V", "note": "so 後面接形容詞或副詞：The bag was so heavy that I couldn't lift it."},
        {"form": "S + V + such + (a／an) + (adj) + 名詞 + that + S + V", "note": "such 後面接名詞（可有形容詞）：It was such a heavy bag that ..."},
        {"form": "so many／few + 複數名詞；so much／little + 不可數名詞 + that ...", "note": "so many people that..., so little time that..."},
        {"form": "so + adj + a／an + 單數名詞（較正式）", "note": "so interesting a lecture = such an interesting lecture"},
        {"form": "too + adj／adv + (for sb) + to V", "note": "太⋯⋯而不能：too young to drive；too heavy for me to lift"},
        {"form": "adj／adv + enough + (for sb) + to V", "note": "enough 放在形容詞／副詞「後面」：tall enough to reach"},
        {"form": "enough + 名詞 + (for sb) + to V", "note": "enough 放在名詞「前面」：enough money to buy"}
      ]
    },
    {
      "type": "table",
      "title": "so vs. such 一覽",
      "columns": ["後面接", "用法", "例句"],
      "rows": [
        ["形容詞／副詞", "so + adj／adv", "so fast, so quickly, so nice"],
        ["a／an + 形容詞 + 單數名詞", "such a(n) + adj + n", "such a nice day"],
        ["形容詞 + 複數／不可數名詞", "such + adj + n", "such nice people, such good weather"],
        ["many／few + 複數名詞", "so many／so few", "so many students"],
        ["much／little + 不可數名詞", "so much／so little", "so much noise, so little time"],
        ["a lot of + 名詞", "such a lot of + 名詞", "such a lot of noise（= so much noise）"]
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "The coffee was **so hot that** I couldn't drink it.", "zh": "咖啡燙到我沒辦法喝。"},
        {"en": "It was **such a good movie that** we watched it twice.", "zh": "那部電影太好看了，我們看了兩遍。", "note": "such + a + adj + 名詞。"},
        {"en": "They are **such nice people that** everyone likes them.", "zh": "他們人太好了，每個人都喜歡他們。", "note": "複數名詞前用 such，沒有 a。"},
        {"en": "There were **so many people that** we couldn't find seats.", "zh": "人多到我們找不到位子。"},
        {"en": "He has **so little time that** he never goes to the gym.", "zh": "他時間少到從不去健身房。"},
        {"en": "She is **too young to** drive a car.", "zh": "她年紀太小，不能開車。"},
        {"en": "The box is **too heavy for me to** lift.", "zh": "這個箱子太重，我搬不動。", "note": "for + 受詞 + to V 指出動作者；不可再加 it。"},
        {"en": "He is **old enough to** vote.", "zh": "他已經夠大，可以投票了。", "note": "enough 放在形容詞後面。"},
        {"en": "We don't have **enough money to** buy a new car.", "zh": "我們錢不夠買新車。", "note": "enough 放在名詞前面。"},
        {"en": "This room isn't **big enough for** ten people.", "zh": "這個房間不夠大，容納不了十個人。"},
        {"en": "She spoke **so quietly that** nobody could hear her.", "zh": "她說話太小聲了，沒有人聽得到。", "note": "so 修飾副詞。"},
        {"en": "It was **so interesting a lecture that** nobody left early.", "zh": "那場演講太有趣，沒有人提早離開。", "note": "so + adj + a + n 的書面用法。"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆的對比",
      "body": "- **too vs. very**：very 只是「很」，沒有否定結果；too 帶有「太過、所以不能」的意思。This bag is very heavy, but I can carry it. / This bag is too heavy for me to carry.\n- **too ... to vs. so ... that ... can't**：兩者意思相近，too ... to 更簡潔。The soup is too hot to drink. = The soup is so hot that I can't drink it.\n- **enough ... to vs. so ... that ... can**：He is tall enough to reach the shelf. = He is so tall that he can reach the shelf.\n- **not ... enough vs. too**：This room isn't big enough. = This room is too small.\n- **too ... to 後面不加 it**：The soup is too hot to drink（不是 drink it）。受詞已經是主詞。\n- **such ... as**：such a man as you 是「像你這樣的人」，與 such...that 不同。"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "She is so a kind person that everyone likes her.", "right": "She is such a kind person that everyone likes her.", "why": "後面是名詞 person，要用 such；so a 是錯的（書面可寫 so kind a person）。"},
        {"wrong": "It was such cold that we stayed home.", "right": "It was so cold that we stayed home.", "why": "cold 是形容詞，沒有名詞，要用 so。"},
        {"wrong": "The coffee is too hot to drink it.", "right": "The coffee is too hot to drink.", "why": "too...to 的 to 後動詞受詞就是主詞 the coffee，不可再加 it。"},
        {"wrong": "He isn't enough tall to reach the shelf.", "right": "He isn't tall enough to reach the shelf.", "why": "enough 修飾形容詞時放在形容詞後面。"},
        {"wrong": "The room was too small that we couldn't move.", "right": "The room was so small that we couldn't move. / The room was too small for us to move.", "why": "too 後不接 that 子句；那是 so...that 的句型。"},
        {"wrong": "There was such much noise that I couldn't sleep.", "right": "There was so much noise that I couldn't sleep.", "why": "much／many／few／little 前面一律用 so。"}
      ]
    },
    {
      "type": "tip",
      "title": "考試技巧",
      "body": "三步驟：**① 看空格後面是名詞還是形容詞／副詞**（名詞 such、形容詞 so）；**② 看句尾有 that 子句還是 to V**（that → so/such；to V → too/enough）；**③ 檢查語意**：「太⋯⋯不能」才用 too。另外記住：**enough 在形容詞後、在名詞前**；**much／many／few／little 前永遠是 so**。"
    }
  ],
  "questions": [
    {"id": "so-such-too-enough-01", "type": "choice", "q": "The coffee was ___ hot that I couldn't drink it.", "options": ["such", "so", "too", "enough"], "answer": 1, "explain": "hot 是形容詞，後面有 that 子句表結果，用 so...that。such 後須接名詞；too 後不接 that 子句；enough 不放在形容詞前。", "zh": "咖啡燙到我沒辦法喝。"},
    {"id": "so-such-too-enough-02", "type": "choice", "q": "It was ___ a good movie that we watched it twice.", "options": ["so", "too", "very", "such"], "answer": 3, "explain": "a good movie 是「a + 形容詞 + 名詞」，用 such a ... that。so 後面不能直接接 a + 名詞。", "zh": "那是部很棒的電影，我們看了兩次。"},
    {"id": "so-such-too-enough-03", "type": "choice", "q": "She is ___ young to drive a car.", "options": ["so", "enough", "too", "such"], "answer": 2, "explain": "太年輕而不能開車，用 too ... to V。enough 要放在 young 後面；so 後面要接 that 子句。", "zh": "她太年輕，不能開車。"},
    {"id": "so-such-too-enough-04", "type": "choice", "q": "He is old ___ to vote.", "options": ["too", "so", "such", "enough"], "answer": 3, "explain": "enough 放在形容詞後面，old enough to vote 表示夠大可以投票。", "zh": "他夠大了，可以投票了。"},
    {"id": "so-such-too-enough-05", "type": "choice", "q": "There were ___ many people that we couldn't find seats.", "options": ["so", "such", "enough", "too"], "answer": 0, "explain": "many 前面用 so（so many + 複數名詞 + that）。such many 是錯的；enough、too many 不符合 that 子句表結果。", "zh": "人多到我們找不到座位。"},
    {"id": "so-such-too-enough-06", "type": "choice", "q": "They are ___ nice people that everyone likes them.", "options": ["so", "very", "such", "too"], "answer": 2, "explain": "nice people 是「形容詞 + 複數名詞」，用 such...that。so nice people 是錯的。", "zh": "他們人太好了，大家都喜歡他們。"},
    {"id": "so-such-too-enough-07", "type": "choice", "q": "The box is too heavy ___ me to lift.", "options": ["to", "for", "of", "that"], "answer": 1, "explain": "too ... for + 人 + to V，for me 表示動作者。", "zh": "這個箱子太重，我搬不動。"},
    {"id": "so-such-too-enough-08", "type": "choice", "q": "I don't have ___ money to buy a new laptop.", "options": ["enough", "too", "so", "such"], "answer": 0, "explain": "enough 放在名詞 money 前面，表示「足夠」，enough money to buy。其他選項不能直接接 money 再接 to V。", "zh": "我的錢不夠買新筆電。"},
    {"id": "so-such-too-enough-09", "type": "choice", "q": "The test was ___ difficult for me to finish in an hour.", "options": ["so", "such", "enough", "too"], "answer": 3, "explain": "for me to finish 是 too ... for sb to V 的結構。so 後需接 that；such 後需接名詞；enough 不放在形容詞前。", "zh": "這份考試對我來說太難，一小時內做不完。"},
    {"id": "so-such-too-enough-10", "type": "choice", "q": "He has ___ little time that he never goes to the gym.", "options": ["so", "such", "too", "enough"], "answer": 0, "explain": "little 前面用 so（so little + 不可數名詞 + that）。such little 不是此處的標準用法。", "zh": "他時間少到從來不去健身房。"},
    {"id": "so-such-too-enough-11", "type": "choice", "q": "This room isn't ___ for ten people.", "options": ["too big", "big enough", "enough big", "so big"], "answer": 1, "explain": "enough 放在形容詞後面：big enough for ten people。enough big 位置錯誤；too big 語意相反；so big 後缺 that 子句。", "zh": "這個房間不夠大，容納不了十個人。"},
    {"id": "so-such-too-enough-12", "type": "choice", "q": "It was ___ interesting a lecture that nobody left early.", "options": ["such", "very", "so", "too"], "answer": 2, "explain": "語序是 so + adj + a + 單數名詞 + that。such interesting a lecture 語序錯；too 不接 that 子句；very 不能連結 that 結果子句。", "zh": "那場演講太有趣，沒有人提早離開。"},
    {"id": "so-such-too-enough-13", "type": "error", "q": "She is [so] a kind person [that] everyone [likes] [her].", "answer": 0, "fix": "such", "explain": "後面是 a kind person（a + 形容詞 + 名詞），要用 such：She is such a kind person that ...", "zh": "她是個很善良的人，大家都喜歡她。"},
    {"id": "so-such-too-enough-14", "type": "error", "q": "The coffee is [too] hot [for me] [to drink it] [now].", "answer": 2, "fix": "to drink", "explain": "too...to V 句型中，不定詞的受詞就是主詞 the coffee，不可再加 it。", "zh": "咖啡太燙，我現在沒辦法喝。"},
    {"id": "so-such-too-enough-15", "type": "error", "q": "He [isn't] [enough tall] to [reach] the [shelf].", "answer": 1, "fix": "tall enough", "explain": "enough 修飾形容詞時要放在形容詞後面：tall enough。", "zh": "他不夠高，搆不到架子。"},
    {"id": "so-such-too-enough-16", "type": "error", "q": "There was [such] [much] noise [that] I [couldn't sleep].", "answer": 0, "fix": "so", "explain": "much 前面要用 so，不是 such：so much noise that ...（或 such a lot of noise）。", "zh": "噪音大到我睡不著。"}
  ]
},
"nouns-articles": {
  "id": "nouns-articles",
  "title": "名詞、冠詞與數量詞",
  "summary": "學會分辨可數與不可數名詞、正確使用 a／an／the，以及 few／little／many／much 等數量詞。這些是學測與多益最常考、也最容易粗心失分的基本功。",
  "sections": [
    {
      "type": "text",
      "title": "先判斷：可數還是不可數？",
      "body": "英文名詞要先分成兩類，後面的冠詞、數量詞、動詞都跟著這個判斷走。\n- **可數名詞**：可以數 1、2、3 個，有單數與複數（a book / two books）。\n- **不可數名詞**：不能直接數，沒有複數，不能加 a／an（water, information, advice）。\n- 不可數名詞要數量時，用單位詞：**a piece of** information、**a cup of** tea、**a loaf of** bread。\n中文會說「一個資訊」「兩個建議」，但英文的 information、advice 是不可數，這是台灣學習者最常踩的地雷。"
    },
    {
      "type": "table",
      "title": "常考的不可數名詞與單位詞",
      "columns": ["不可數名詞（不加 s、不加 a）", "常用的數法"],
      "rows": [
        ["information, advice, news", "a piece of information / advice / news"],
        ["equipment, furniture, luggage (baggage)", "a piece of equipment / furniture；an item of luggage"],
        ["homework, work, traffic, weather", "a lot of work；some homework"],
        ["bread, paper, chalk", "a loaf of bread；a sheet of paper；a piece of chalk"],
        ["money, time, progress, knowledge", "a sum of money；some progress"]
      ]
    },
    {
      "type": "text",
      "title": "名詞複數與特殊情況",
      "body": "- 規則：多數加 -s；s／x／ch／sh 結尾加 -es（boxes, watches）；子音＋y 改 -ies（city → cities）。\n- 不規則：man → men, woman → women, child → children, foot → feet, tooth → teeth, person → people。\n- 單複數同形：fish, sheep, series, species。\n- **只有複數形**：glasses, pants, scissors, jeans；要數時用 a pair of（a pair of glasses）。\n- **看起來是複數、其實是單數**：news, economics, mathematics，動詞用單數（The news is good.）。\n- **集合名詞當複數**：the police、the people 搭配複數動詞（The police are here.）。"
    },
    {
      "type": "pattern",
      "title": "冠詞 a／an／the 的用法",
      "items": [
        {"form": "a / an + 單數可數名詞", "note": "第一次提到、泛指「某一個」。a／an 看發音決定：a university, a one-day trip（子音音）；an hour, an honest man, an MBA（母音音）。"},
        {"form": "the + 名詞", "note": "雙方都知道是哪一個：已提過、獨一無二（the sun, the Internet）、最高級（the highest）、序數（the first）。"},
        {"form": "零冠詞：複數名詞／不可數名詞（泛指）", "note": "Dogs are loyal. Water is important. 不加 the，表示泛稱。"}
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "Could you give me some **advice** about which laptop to buy?", "zh": "關於該買哪一台筆電，你可以給我一些建議嗎？", "note": "advice 不可數，不能寫 advices 或 an advice。"},
        {"en": "The manager gave us **a piece of information** that changed our plan.", "zh": "經理給了我們一則改變計畫的資訊。"},
        {"en": "I bought a jacket and a scarf. **The** jacket was on sale, but the scarf wasn't.", "zh": "我買了一件外套和一條圍巾。外套有打折，圍巾沒有。", "note": "第二次提到，用 the。"},
        {"en": "The flight takes **an hour** and a half.", "zh": "這班飛機要飛一個半小時。", "note": "hour 的 h 不發音，所以用 an。"},
        {"en": "She studies at **a university** in Tainan.", "zh": "她在台南的一所大學念書。", "note": "university 以 /j/ 子音開頭，用 a。"},
        {"en": "**The news** about the typhoon **was** worrying.", "zh": "有關颱風的消息令人擔心。", "note": "news 是不可數，動詞用單數。"},
        {"en": "**The police are** investigating the case.", "zh": "警方正在調查這個案子。"},
        {"en": "I have **a few** friends in Tokyo, so I won't be lonely.", "zh": "我在東京有幾個朋友，所以不會寂寞。", "note": "a few：有一些（肯定語氣）。"},
        {"en": "There is **little** hope that the flight will leave on time.", "zh": "這班飛機準時起飛的希望很渺茫。", "note": "little：幾乎沒有（否定語氣）。"},
        {"en": "Mt. Jade is **the highest** mountain in Taiwan.", "zh": "玉山是台灣最高的山。", "note": "最高級前面加 the。"},
        {"en": "Don't spend **too much** money on snacks; you have **too many** bags already.", "zh": "別花太多錢買零食；你的袋子已經太多了。", "note": "much 搭不可數，many 搭可數。"},
        {"en": "We need **some** new equipment for the office.", "zh": "辦公室需要一些新設備。"}
      ]
    },
    {
      "type": "table",
      "title": "對照：few／a few／little／a little／many／much",
      "columns": ["數量詞", "搭配", "語氣與意思"],
      "rows": [
        ["a few", "可數複數", "有一些（肯定）"],
        ["few", "可數複數", "幾乎沒有（否定）"],
        ["a little", "不可數", "有一點（肯定）"],
        ["little", "不可數", "幾乎沒有（否定）"],
        ["many / a number of", "可數複數", "許多（多用於否定句、疑問句，肯定句多用 a lot of）"],
        ["much / an amount of", "不可數", "許多（多用於否定句、疑問句）"],
        ["a lot of / lots of / some / any", "可數、不可數皆可", "some 用於肯定句，any 用於否定、疑問句"]
      ]
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "She gave me many informations.", "right": "She gave me a lot of information.", "why": "information 不可數，沒有複數；many 只能接可數複數，要改用 a lot of／much。"},
        {"wrong": "I want to give you an advice.", "right": "I want to give you a piece of advice.", "why": "advice 不可數，不能加 an；要數就用 a piece of。"},
        {"wrong": "He is a honest man.", "right": "He is an honest man.", "why": "a／an 看發音：honest 的 h 不發音，以母音音開頭，用 an。"},
        {"wrong": "We have a little students in this class.", "right": "We have a few students in this class.", "why": "students 是可數複數，要用 a few；a little 只接不可數名詞。"},
        {"wrong": "The news are very surprising.", "right": "The news is very surprising.", "why": "news 雖然以 s 結尾，卻是不可數名詞，動詞用單數。"}
      ]
    },
    {
      "type": "tip",
      "body": "遇到數量詞題，先看名詞後面的詞形：有 -s 的複數用 few／many／a few，沒有 -s 的不可數用 little／much／a little。再看語氣：「有一些」用 a few／a little，「幾乎沒有」用 few／little。多益常考的不可數名詞：information, advice, equipment, furniture, luggage, news, feedback, staff（staff 當集合名詞也常見）。看到它們前面有 a／an 或後面有 -s，多半就是陷阱。"
    }
  ],
  "questions": [
    {"id": "nouns-articles-01", "type": "choice", "q": "I need some ___ about the train schedule.", "options": ["informations", "information", "an information", "informationes"], "answer": 1, "explain": "information 是不可數名詞，沒有複數形，也不能加 an。some information 才正確。", "zh": "我需要一些關於火車時刻表的資訊。"},
    {"id": "nouns-articles-02", "type": "choice", "q": "The meeting will take ___ hour.", "options": ["a", "some", "the", "an"], "answer": 3, "explain": "hour 的 h 不發音，以母音音 /aʊ/ 開頭，所以用 an。a 用於子音音前；some 不接單數可數名詞。", "zh": "這場會議會花一個小時。"},
    {"id": "nouns-articles-03", "type": "choice", "q": "There are only ___ seats left, so please hurry.", "options": ["a few", "a little", "little", "much"], "answer": 0, "explain": "seats 是可數複數，且 only 表示「只剩一些」，用 a few。a little、little、much 都只能接不可數名詞。", "zh": "只剩下幾個座位了，請快一點。"},
    {"id": "nouns-articles-04", "type": "choice", "q": "We have ___ time before the train leaves, so let's have coffee.", "options": ["few", "a few", "a little", "many"], "answer": 2, "explain": "time 在這裡是不可數名詞，要用 little 系列；而「我們去喝咖啡吧」表示還有一點時間，語氣肯定，所以用 a little。few、a few、many 都只接可數複數。", "zh": "火車開走前我們還有一點時間，去喝杯咖啡吧。"},
    {"id": "nouns-articles-05", "type": "choice", "q": "I bought two ___ of bread at the bakery.", "options": ["breads", "loaves", "bread", "slice"], "answer": 1, "explain": "bread 不可數，要用單位詞表示數量。two 後面要接複數單位詞 loaves（loaf 的複數）。breads 不自然、bread 不是單位詞、slice 缺少複數。", "zh": "我在麵包店買了兩條麵包。"},
    {"id": "nouns-articles-06", "type": "choice", "q": "___ sun rises in the east.", "options": ["A", "An", "Some", "The"], "answer": 3, "explain": "sun 是獨一無二的事物，前面用 the。", "zh": "太陽從東方升起。"},
    {"id": "nouns-articles-07", "type": "choice", "q": "Mt. Jade is ___ highest mountain in Taiwan.", "options": ["the", "a", "an", "one"], "answer": 0, "explain": "最高級前面要加 the，所以用 the highest。", "zh": "玉山是台灣最高的山。"},
    {"id": "nouns-articles-08", "type": "choice", "q": "Three ___ were playing in the park after school.", "options": ["child", "childs", "children", "childrens"], "answer": 2, "explain": "child 的複數是不規則變化 children，已經是複數，不能再加 s。three 後面要接複數。", "zh": "放學後有三個孩子在公園裡玩。"},
    {"id": "nouns-articles-09", "type": "choice", "q": "The news about the new subway line ___ very exciting.", "options": ["were", "was", "are", "have been"], "answer": 1, "explain": "news 是不可數名詞，視為單數，動詞用 was。were、are、have been 都是複數動詞。", "zh": "有關新捷運路線的消息非常令人興奮。"},
    {"id": "nouns-articles-10", "type": "choice", "q": "The police ___ looking for the missing wallet.", "options": ["is", "has", "was", "are"], "answer": 3, "explain": "the police 是集合名詞，當複數用，動詞用 are。is、has、was 都是單數形。", "zh": "警方正在尋找遺失的皮夾。"},
    {"id": "nouns-articles-11", "type": "choice", "q": "I bought a jacket and a scarf. ___ jacket was on sale, but the scarf wasn't.", "options": ["The", "A", "An", "Some"], "answer": 0, "explain": "jacket 是前一句已經提過的東西，雙方都知道指哪一件，所以用 the。a／an 用於第一次提到；some 不接單數可數名詞。", "zh": "我買了一件外套和一條圍巾。外套有打折，圍巾沒有。"},
    {"id": "nouns-articles-12", "type": "choice", "q": "How ___ money do you spend on lunch every day?", "options": ["many", "few", "much", "a few"], "answer": 2, "explain": "money 是不可數名詞，疑問句用 How much。many、few、a few 都只接可數複數。", "zh": "你每天花多少錢在午餐上？"},
    {"id": "nouns-articles-13", "type": "error", "q": "The manager gave [us] [some] useful [advices] [before the meeting].", "answer": 2, "fix": "advice", "explain": "advice 是不可數名詞，沒有複數 advices。some useful advice 才正確。", "zh": "經理在會議前給了我們一些有用的建議。"},
    {"id": "nouns-articles-14", "type": "error", "q": "[A] hour ago, my sister [called] me and [said] she would be [late].", "answer": 0, "fix": "An", "explain": "hour 的 h 不發音，以母音音開頭，所以要用 An hour ago。", "zh": "一小時前，我姊姊打電話給我，說她會晚到。"},
    {"id": "nouns-articles-15", "type": "error", "q": "The students [were] told to [bring] their [own] [equipments] to class.", "answer": 3, "fix": "equipment", "explain": "equipment 是不可數名詞，不加 s。要表示數量可說 pieces of equipment。", "zh": "學生被告知要自己帶設備來上課。"},
    {"id": "nouns-articles-16", "type": "error", "q": "We [have] [too many] work to [finish] [today].", "answer": 1, "fix": "too much", "explain": "work（工作）是不可數名詞，要用 too much，而不是 too many。many 只接可數複數。", "zh": "我們今天有太多工作要完成。"}
  ]
},
"pronouns": {
  "id": "pronouns",
  "title": "代名詞",
  "summary": "掌握人稱代名詞的格、反身代名詞，以及 one／another／the other／others 這組不定代名詞。代名詞用錯是最常見的基本錯誤，指代不清也會讓句意混亂。",
  "sections": [
    {
      "type": "text",
      "title": "代名詞是什麼？",
      "body": "代名詞用來代替前面出現過的名詞，避免重複。選對代名詞要看兩件事：\n- **它代替誰**：人稱（我、你、他）與單複數要和所代替的名詞一致。\n- **它在句中的功能**：當主詞、受詞、所有格，還是強調／反身用法，形態不同。"
    },
    {
      "type": "table",
      "title": "人稱代名詞變化表",
      "columns": ["主格", "受格", "所有格形容詞", "所有格代名詞", "反身代名詞"],
      "rows": [
        ["I", "me", "my", "mine", "myself"],
        ["you", "you", "your", "yours", "yourself / yourselves"],
        ["he", "him", "his", "his", "himself"],
        ["she", "her", "her", "hers", "herself"],
        ["it", "it", "its", "—", "itself"],
        ["we", "us", "our", "ours", "ourselves"],
        ["they", "them", "their", "theirs", "themselves"]
      ]
    },
    {
      "type": "text",
      "title": "各種格的用法",
      "body": "- **主格**放在動詞前當主詞：She works here. 兩人並列時也用主格：My sister and **I** went home.（不是 me）\n- **受格**放在動詞或介系詞後：Call **me**. This is for **her**. between you and **me**。\n- **所有格形容詞**後面一定接名詞：my book；**所有格代名詞**自己就是「名詞」，後面不接名詞：This book is **mine**.\n- **反身代名詞**：(1) 主詞和受詞是同一人：She hurt **herself**. (2) 強調：I did it **myself**.（我自己做的）(3) by oneself 表示獨自：He lives **by himself**.\n- 注意 its（它的）沒有撇號，it's 是 it is／it has 的縮寫。"
    },
    {
      "type": "pattern",
      "title": "one／another／the other／others 的搭配",
      "items": [
        {"form": "one ... the other ...", "note": "只有兩個：一個…另一個（剩下的那一個，特定）。"},
        {"form": "one ... another ... the other ...", "note": "三個：一個…另一個…最後一個。"},
        {"form": "some ... others ...", "note": "不特定的一些…另外一些（還有別的）。"},
        {"form": "some ... the others ...", "note": "一部分…其餘全部（範圍固定，剩下的全包含在內）。"},
        {"form": "another + 單數名詞 / another one", "note": "再一個、另一個（不特定，可以是第三個以上）。another = an + other，所以不能接複數。"}
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "My friend and **I** are going to Hualien this weekend.", "zh": "我朋友和我這個週末要去花蓮。", "note": "並列主詞用主格 I。"},
        {"en": "The manager promised to send **us** the report by Friday.", "zh": "經理答應星期五前把報告寄給我們。", "note": "send 後面接受格。"},
        {"en": "Is this umbrella **yours**, or is it Tom's?", "zh": "這把傘是你的，還是 Tom 的？", "note": "yours 取代 your umbrella。"},
        {"en": "She taught **herself** to play the guitar.", "zh": "她自學彈吉他。", "note": "主詞與受詞同一人，用反身代名詞。"},
        {"en": "I don't like this color. Do you have **another**?", "zh": "我不喜歡這個顏色。你們有別的嗎？", "note": "不特定的另一個。"},
        {"en": "I have two brothers. **One** lives in Taipei, and **the other** lives in Canada.", "zh": "我有兩個哥哥。一個住在台北，另一個住在加拿大。"},
        {"en": "**Some** students take the MRT to school; **others** ride scooters.", "zh": "有些學生搭捷運上學；另一些騎機車。"},
        {"en": "**Everyone** in my team **has** to attend the training.", "zh": "我們團隊每一個人都必須參加訓練。", "note": "everyone 視為單數。"},
        {"en": "The two roommates don't talk to **each other** very much.", "zh": "那兩個室友彼此不太說話。", "note": "兩者互相用 each other；三者以上也可用 one another。"},
        {"en": "**It** is hard to learn a new language without practice.", "zh": "不練習就很難學會一種新語言。", "note": "it 是虛主詞，代替後面的不定詞片語。"},
        {"en": "The air in Hualien is cleaner than **that** in Taipei.", "zh": "花蓮的空氣比台北的乾淨。", "note": "that 代替 the air，避免重複；代替複數名詞用 those。"},
        {"en": "My old laptop broke, so I bought a new **one**.", "zh": "我的舊筆電壞了，所以我買了一台新的。", "note": "one 代替「同一類的不特定單數可數名詞」。"}
      ]
    },
    {
      "type": "text",
      "title": "容易混淆的對比",
      "body": "- **it vs one**：it 指前面那個「特定的同一個」；one 指「同類但不是同一個」。I lost my pen, so I need to buy **one**.（買一支新的）；I found my pen, and I gave **it** to him.（就是那一支）。\n- **someone／anyone／everyone／nobody** 等不定代名詞視為單數：Everyone **is** here. 若要回指，現代英文常用 they：Everyone should bring **their** ID.\n- **none／neither／either**：Neither of the answers **is** correct.（正式用單數）。\n- **that／those 代替前面的名詞**用於比較句，避免重複主詞，需和被代替名詞單複數一致。\n- **others vs the others**：others 是「另外一些」（不是全部剩下的）；the others 是「剩下的全部」。"
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "Me and my sister went to the zoo.", "right": "My sister and I went to the zoo.", "why": "當主詞要用主格 I，且禮貌上把自己放在後面。"},
        {"wrong": "This bag is not my. It is her.", "right": "This bag is not mine. It is hers.", "why": "後面沒有名詞時，要用所有格代名詞 mine／hers，不能用 my／her。"},
        {"wrong": "She looked at her in the mirror.", "right": "She looked at herself in the mirror.", "why": "主詞和受詞是同一人，要用反身代名詞 herself；用 her 會被理解成另一個人。"},
        {"wrong": "I have two cousins. One is a doctor and another is a pilot.", "right": "I have two cousins. One is a doctor and the other is a pilot.", "why": "只有兩個人，剩下的那一位是特定的，用 the other；another 是不特定的「再一個」。"},
        {"wrong": "Everyone are ready for the exam.", "right": "Everyone is ready for the exam.", "why": "everyone、everybody、someone 等視為單數，動詞用單數。"}
      ]
    },
    {
      "type": "tip",
      "body": "one／another／the other 題的解法：先數總數。總數只有 2 個，剩下的就是 the other；總數是 3 個以上，「再來一個」用 another，「剩下全部」用 the others，「還有別的」用 others。反身代名詞題則問自己：動作的人和被動作的對象是同一人嗎？是就用 -self，不是就用受格。"
    }
  ],
  "questions": [
    {"id": "pronouns-01", "type": "choice", "q": "My sister and ___ went to the night market.", "options": ["me", "myself", "I", "mine"], "answer": 2, "explain": "這裡是主詞，要用主格 I。me 是受格；myself 需要主詞 I 同時出現才合理；mine 是所有格代名詞。", "zh": "我姊姊和我去了夜市。"},
    {"id": "pronouns-02", "type": "choice", "q": "This umbrella is not mine. Is it ___?", "options": ["yours", "your", "you", "yourself"], "answer": 0, "explain": "is it 後面沒有名詞，要用所有格代名詞 yours（= your umbrella）。your 後面必須接名詞；you 是主格／受格；yourself 是反身代名詞。", "zh": "這把傘不是我的。是你的嗎？"},
    {"id": "pronouns-03", "type": "choice", "q": "She never took lessons; she taught ___ to play the piano.", "options": ["her", "she", "hers", "herself"], "answer": 3, "explain": "她沒上過課，教的人與被教的人是同一人，要用反身代名詞 herself（teach oneself 自學）。her 會指另一個女生；she 是主格不能當受詞；hers 是所有格代名詞。", "zh": "她自己學會彈鋼琴。"},
    {"id": "pronouns-04", "type": "choice", "q": "I don't like this shirt. Please show me ___.", "options": ["other", "another", "others", "the other"], "answer": 1, "explain": "這裡是要看另外「一件」不特定的襯衫，用 another（單數、不特定）。other 不能單獨當單數代名詞；others 是複數；the other 是特定的唯一剩下一件。", "zh": "我不喜歡這件襯衫。請給我看另一件。"},
    {"id": "pronouns-05", "type": "choice", "q": "Everyone in the class ___ finished the test.", "options": ["have", "are", "has", "were"], "answer": 2, "explain": "everyone 視為單數，所以用 has。have、are、were 是複數形式。", "zh": "班上每個人都已經完成測驗。"},
    {"id": "pronouns-06", "type": "choice", "q": "I have two sisters. One is a nurse, and ___ is a teacher.", "options": ["the other", "another", "others", "other"], "answer": 0, "explain": "總共只有兩位姊妹，剩下的那一位是特定的，用 the other。another 暗示還有第三個；others 是複數；other 不能單獨當代名詞。", "zh": "我有兩個姊姊。一個是護理師，另一個是老師。"},
    {"id": "pronouns-07", "type": "choice", "q": "Some students like math; ___ prefer art.", "options": ["other", "another", "the others", "others"], "answer": 3, "explain": "Some ... others ... 表示「有些人…另一些人…」，others 是複數代名詞。other 不能單獨當代名詞；another 是單數；the others 指剩下的全部，與句意「還有其他人」不同，且 some ... others 才是固定搭配。", "zh": "有些學生喜歡數學，另一些則比較喜歡美術。"},
    {"id": "pronouns-08", "type": "choice", "q": "The two friends often help ___ with their homework.", "options": ["themselves", "each other", "them", "theirs"], "answer": 1, "explain": "兩人互相幫忙，要用 each other（彼此）。themselves 表示各自幫自己；them 會被理解成其他人。", "zh": "這兩個朋友常互相幫忙寫功課。"},
    {"id": "pronouns-09", "type": "choice", "q": "The weather in Taipei is warmer than ___ in Taichung.", "options": ["it", "one", "that", "those"], "answer": 2, "explain": "要代替前面的 the weather（不可數、單數）以避免重複，用 that。those 代替複數名詞；it 與 one 不能放在比較句裡代替帶 the 的特定名詞。", "zh": "台北的天氣比台中的暖和。"},
    {"id": "pronouns-10", "type": "choice", "q": "___ is important to wear a helmet when you ride a scooter.", "options": ["It", "This", "That", "There"], "answer": 0, "explain": "後面的不定詞片語 to wear a helmet 是真主詞，句首用虛主詞 It。this／that 指特定事物，不適用；There is 需接名詞。", "zh": "騎機車時戴安全帽很重要。"},
    {"id": "pronouns-11", "type": "choice", "q": "I lost my phone, so I need to buy ___.", "options": ["it", "that", "them", "one"], "answer": 3, "explain": "遺失的手機找不到，要買的是同類的「另一支」，用 one 代替 a phone。it 指的是那支特定、遺失的手機，不合邏輯。", "zh": "我的手機掉了，所以我得買一支。"},
    {"id": "pronouns-12", "type": "choice", "q": "Of the three brothers, one is a doctor, another is a lawyer, and ___ is still a student.", "options": ["other", "the other", "others", "the others"], "answer": 1, "explain": "三個人：one ... another ... the other，最後剩下的一位是特定的單數，用 the other。others／the others 是複數。", "zh": "三個兄弟中，一個是醫生，一個是律師，最後一個還是學生。"},
    {"id": "pronouns-13", "type": "error", "q": "[My] mother and [I] went shopping, and [we] bought a gift for [she].", "answer": 3, "fix": "her", "explain": "for 是介系詞，後面要接受格 her，不是主格 she。", "zh": "我媽媽和我去購物，我們還買了一份禮物給她。"},
    {"id": "pronouns-14", "type": "error", "q": "[Him] and his sister [moved] to Kaohsiung [last year] and [opened] a cafe.", "answer": 0, "fix": "He", "explain": "Him and his sister 是整句的主詞，要用主格 He。", "zh": "他和他妹妹去年搬到高雄，並開了一家咖啡店。"},
    {"id": "pronouns-15", "type": "error", "q": "There are two [coats] in the closet: [one] is mine and [another] is [my brother's].", "answer": 2, "fix": "the other", "explain": "衣櫥裡只有兩件外套，剩下的那一件是特定的，要用 the other，不是 another。", "zh": "衣櫥裡有兩件外套：一件是我的，另一件是我哥哥的。"},
    {"id": "pronouns-16", "type": "error", "q": "I [hurt] [me] when I [fell] off [my bike].", "answer": 1, "fix": "myself", "explain": "傷到的對象就是自己，主詞與受詞相同，要用反身代名詞 myself。", "zh": "我從腳踏車上摔下來，傷到了自己。"}
  ]
},
"adjectives-adverbs": {
  "id": "adjectives-adverbs",
  "title": "形容詞與副詞",
  "summary": "分清楚形容詞修飾名詞、副詞修飾動詞／形容詞／副詞，並掌握 hard／hardly、-ed／-ing 形容詞、形容詞順序與比較級。這些都是學測與多益詞類題的核心。",
  "sections": [
    {
      "type": "text",
      "title": "形容詞與副詞：各自修飾誰？",
      "body": "- **形容詞**修飾名詞或代名詞，也放在 be 動詞與連綴動詞後當補語：a **quiet** room / The room is **quiet**.\n- **副詞**修飾動詞、形容詞、其他副詞或整句：She sings **beautifully**. / **very** tired / **quite** slowly.\n- 多數副詞由「形容詞 + -ly」構成（slow → slowly, careful → carefully；-y 結尾改 -ily：happy → happily）。\n- **連綴動詞**（be, become, seem, look, sound, feel, smell, taste, get）後面接形容詞，不接副詞：The soup smells **good**.（不是 well）。"
    },
    {
      "type": "table",
      "title": "容易搞混的形容詞／副詞",
      "columns": ["詞", "詞性與意思", "例"],
      "rows": [
        ["good / well", "good 是形容詞「好的」；well 是副詞「好地」（也可當形容詞「健康的」）", "a good singer / sings well / I don't feel well."],
        ["hard / hardly", "hard：形容詞「困難的、硬的」，也是副詞「努力地」；hardly：副詞「幾乎不」", "work hard / hardly ever"],
        ["late / lately", "late：晚的、遲地；lately：最近", "arrive late / I haven't seen him lately."],
        ["near / nearly", "near：近的、靠近；nearly：幾乎", "live near here / nearly finished"],
        ["fast", "形容詞與副詞同形（沒有 fastly）", "a fast train / runs fast"],
        ["friendly, lovely, lonely, costly", "以 -ly 結尾卻是形容詞", "a friendly clerk（要說 in a friendly way，沒有 friendlily）"]
      ]
    },
    {
      "type": "pattern",
      "title": "重要句型",
      "items": [
        {"form": "a/an + 副詞 + 形容詞 + 名詞", "note": "副詞修飾形容詞：a **very** useful app, an **extremely** busy day。"},
        {"form": "-ed 形容詞（人感到…） vs -ing 形容詞（事物令人…）", "note": "I am **bored**. / The movie is **boring**. 修飾人的感受用 -ed，修飾引起感受的事物用 -ing。"},
        {"form": "A + 比較級 + than + B / the + 最高級 + (in/of ...)", "note": "短形容詞加 -er／-est；多音節用 more／most；不規則：good → better → best、bad → worse → worst。"},
        {"form": "The + 比較級, the + 比較級", "note": "愈…愈…：The more you practice, the better you become."}
      ]
    },
    {
      "type": "text",
      "title": "多個形容詞的順序",
      "body": "名詞前有多個形容詞時，通常依下列順序排列：\n**意見 → 大小 → 年齡／新舊 → 形狀 → 顏色 → 來源 → 材質 → 名詞**\n- a **beautiful small old round brown Italian wooden** table（極端例子，實際很少超過三個）。\n- 常見：a **small black leather** bag；a **nice new** apartment；a **big red** car。\n- 兩個以上的形容詞在名詞前，通常不用逗號隔開（不同類型時）；放在 be 動詞後才用 and 連接：The bag is small, black and leather."
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "He drives **carefully** in the rain.", "zh": "下雨時他開車很小心。", "note": "carefully 修飾動詞 drives。"},
        {"en": "The soup smells **good**.", "zh": "這湯聞起來很香。", "note": "smell 是連綴動詞，接形容詞 good。"},
        {"en": "She works **hard** and always finishes early.", "zh": "她工作很努力，總是提早完成。", "note": "hard 當副詞時和形容詞同形。"},
        {"en": "I could **hardly** believe my eyes when I saw the price.", "zh": "看到價格時我幾乎不敢相信自己的眼睛。", "note": "hardly = 幾乎不，帶否定意味。"},
        {"en": "I haven't seen Kevin **lately**. Is he on a business trip?", "zh": "我最近都沒看到 Kevin。他出差了嗎？"},
        {"en": "The new clerk was very **friendly** and helped us find our seats.", "zh": "新來的店員很友善，幫我們找到座位。", "note": "friendly 是形容詞。"},
        {"en": "I was **bored** because the lecture was **boring**.", "zh": "因為這場演講很無聊，我覺得很無聊。", "note": "人用 -ed，事物用 -ing。"},
        {"en": "She bought a **small black leather** bag at the airport.", "zh": "她在機場買了一個黑色小皮包。", "note": "大小 → 顏色 → 材質。"},
        {"en": "This route is **much faster** than the highway.", "zh": "這條路線比高速公路快多了。", "note": "much／far／even 可加強比較級。"},
        {"en": "This is **the most interesting** book I have ever read.", "zh": "這是我讀過最有趣的書。", "note": "最高級前面要加 the。"},
        {"en": "The **more** you practice, the **better** you become.", "zh": "你愈練習，就愈進步。"},
        {"en": "Our flight arrived **later** than expected because of the typhoon.", "zh": "因為颱風，我們的班機比預期的還晚抵達。"}
      ]
    },
    {
      "type": "text",
      "title": "比較級的注意事項",
      "body": "- 比較對象要對等：The population of Taipei is larger than **that of** Kaohsiung.（that = the population）\n- 不要重複加強：不可說 more better、most tallest。\n- 修飾比較級的副詞用 **much／far／a lot／even／still**，不用 very：much **cheaper**（不是 very cheaper）。\n- 比較同類時，「比其他任何一個」用單數：Mt. Jade is higher than **any other mountain** in Taiwan."
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "She speaks English very good.", "right": "She speaks English very well.", "why": "修飾動詞 speaks 要用副詞 well，good 是形容詞。"},
        {"wrong": "He studied hardly for the test.", "right": "He studied hard for the test.", "why": "hardly 是「幾乎不」，不是 hard 的副詞形式；「努力地」仍是 hard。"},
        {"wrong": "The movie was so bored that I left early.", "right": "The movie was so boring that I left early.", "why": "形容事物令人感到無聊用 -ing；-ed 用於描述人的感受（I was bored）。"},
        {"wrong": "She looked happily when she got the gift.", "right": "She looked happy when she got the gift.", "why": "look 在此是連綴動詞，後面接形容詞補語，不是副詞。"},
        {"wrong": "This phone is more cheaper than that one.", "right": "This phone is cheaper than that one.", "why": "cheap 是單音節，用 -er 構成比較級，不能同時加 more（雙重比較）。"}
      ]
    },
    {
      "type": "tip",
      "body": "詞類題的判斷：先找被修飾的字。修飾名詞用形容詞；修飾動詞、形容詞或整句用副詞；連綴動詞（be／become／seem／look／feel／smell／taste／sound）後面用形容詞。看到 hard／hardly、late／lately、-ed／-ing 這類「長得像」的詞，先查意思再選，不要憑感覺。"
    }
  ],
  "questions": [
    {"id": "adjectives-adverbs-01", "type": "choice", "q": "He drives very ___ in the rain.", "options": ["careful", "care", "carefulness", "carefully"], "answer": 3, "explain": "修飾動詞 drives 要用副詞 carefully。careful 是形容詞，care 與 carefulness 是名詞。", "zh": "下雨時他開車非常小心。"},
    {"id": "adjectives-adverbs-02", "type": "choice", "q": "The soup smells ___.", "options": ["well", "good", "goodly", "nicely"], "answer": 1, "explain": "smell 在此是連綴動詞，後面接形容詞 good。well 與 nicely 是副詞；goodly 並非日常用法。", "zh": "這碗湯聞起來很香。"},
    {"id": "adjectives-adverbs-03", "type": "choice", "q": "He worked ___ and finished the report before noon.", "options": ["hard", "hardly", "hardness", "harden"], "answer": 0, "explain": "「努力地」的副詞是 hard。hardly 是「幾乎不」，意思相反。", "zh": "他很努力工作，中午前就完成了報告。"},
    {"id": "adjectives-adverbs-04", "type": "choice", "q": "She was so tired that she could ___ keep her eyes open.", "options": ["hard", "hardness", "hardly", "harden"], "answer": 2, "explain": "could hardly keep her eyes open 意思是「幾乎無法保持清醒」，hardly 是表示「幾乎不」的副詞，修飾動詞。", "zh": "她累到幾乎睜不開眼睛。"},
    {"id": "adjectives-adverbs-05", "type": "choice", "q": "She bought a ___ bag at the airport.", "options": ["leather small black", "black small leather", "small leather black", "small black leather"], "answer": 3, "explain": "形容詞順序：大小（small）→ 顏色（black）→ 材質（leather）。", "zh": "她在機場買了一個黑色的小皮包。"},
    {"id": "adjectives-adverbs-06", "type": "choice", "q": "The movie was so ___ that I fell asleep.", "options": ["bored", "boring", "bore", "bores"], "answer": 1, "explain": "形容電影（事物）令人感到無聊，用 -ing 形容詞 boring。bored 用來形容人的感受。", "zh": "這部電影太無聊了，我睡著了。"},
    {"id": "adjectives-adverbs-07", "type": "choice", "q": "I was ___ by the long speech, so I checked my phone.", "options": ["bored", "boring", "bore", "boredom"], "answer": 0, "explain": "主詞 I 是感到無聊的人，用 -ed 形容詞 bored。boring 描述令人無聊的事物。", "zh": "那場冗長的演講讓我很無聊，所以我看了手機。"},
    {"id": "adjectives-adverbs-08", "type": "choice", "q": "Tom is the ___ of the three brothers.", "options": ["taller", "more tall", "tallest", "most tall"], "answer": 2, "explain": "三者以上比較用最高級；tall 是單音節，變成 tallest。taller 用於兩者比較，more／most tall 構詞錯誤。", "zh": "Tom 是三兄弟中最高的。"},
    {"id": "adjectives-adverbs-09", "type": "choice", "q": "This is the ___ movie I have ever seen.", "options": ["more interesting", "interesting", "interestinger", "most interesting"], "answer": 3, "explain": "the 後面接最高級，interesting 是多音節，變成 most interesting。more interesting 是比較級；interestinger 構詞錯誤。", "zh": "這是我看過最有趣的電影。"},
    {"id": "adjectives-adverbs-10", "type": "choice", "q": "The train arrived ___ than we expected.", "options": ["late", "later", "latest", "more lately"], "answer": 1, "explain": "後面有 than，要用比較級 later。late 是原級，latest 是最高級，more lately 並非「更晚」的意思。", "zh": "火車比我們預期的還晚到。"},
    {"id": "adjectives-adverbs-11", "type": "choice", "q": "I haven't seen Kevin ___. Is he abroad?", "options": ["lately", "late", "latest", "lateness"], "answer": 0, "explain": "lately 的意思是「最近」，常和現在完成式否定句連用。late 是「晚」，意思不符。", "zh": "我最近沒看到 Kevin。他出國了嗎？"},
    {"id": "adjectives-adverbs-12", "type": "choice", "q": "The more you practice, the ___ you will become.", "options": ["good", "best", "better", "more good"], "answer": 2, "explain": "The + 比較級, the + 比較級 的句型。good 的比較級是不規則的 better。", "zh": "你愈練習，就會愈進步。"},
    {"id": "adjectives-adverbs-13", "type": "error", "q": "She [speaks] English [fluent] and [works] as a [translator].", "answer": 1, "fix": "fluently", "explain": "修飾動詞 speaks 要用副詞 fluently，不能用形容詞 fluent。", "zh": "她英文說得很流利，並擔任翻譯。"},
    {"id": "adjectives-adverbs-14", "type": "error", "q": "The speech was [so] long that [most] of us [felt] [boring].", "answer": 3, "fix": "bored", "explain": "felt 後面接的是「人的感受」，要用 -ed 形容詞 bored。boring 是形容事物令人無聊。", "zh": "那場演講太長了，我們大部分人都覺得無聊。"},
    {"id": "adjectives-adverbs-15", "type": "error", "q": "[Hard] anyone [came] to the meeting because of the [heavy] [rain].", "answer": 0, "fix": "Hardly", "explain": "句意是「幾乎沒有人來」，要用 hardly（幾乎不）。Hard 是「努力、困難」，意思不對。", "zh": "因為下大雨，幾乎沒有人來開會。"},
    {"id": "adjectives-adverbs-16", "type": "error", "q": "Mt. Jade is [higher] than [any] other [mountains] in [Taiwan].", "answer": 2, "fix": "mountain", "explain": "any other 後面接單數名詞：higher than any other mountain，表示和「其他任何一座」比較。", "zh": "玉山比台灣任何其他的山都高。"}
  ]
},
"prepositions": {
  "id": "prepositions",
  "title": "介系詞（時間、地點、搭配）",
  "summary": "整理 in／on／at 的時間與地點用法、by 與 until、for／during／since 的差別，以及多益常考的介系詞搭配。介系詞沒有太多規則可推理，要靠分類與搭配整組記。",
  "sections": [
    {
      "type": "text",
      "title": "介系詞的基本概念",
      "body": "介系詞放在名詞、代名詞或動名詞（V-ing）前面，表示時間、地點、方向或關係：in the morning, at the station, to Taipei, for dinner。\n- 介系詞後面如果接動詞，一定要用 **V-ing**：Thank you for **helping** me.\n- 介系詞後面的代名詞用受格：with **them**, for **me**。\n- 很多介系詞要和特定的動詞、形容詞、名詞一起記成搭配（depend on, interested in, reason for），不能憑中文直譯。"
    },
    {
      "type": "table",
      "title": "時間：in／on／at",
      "columns": ["介系詞", "用法（由大範圍到小範圍）", "例"],
      "rows": [
        ["in", "年、月、季節、世紀、一天中較長的時段", "in 2026, in March, in summer, in the morning / afternoon / evening"],
        ["on", "特定的日期、星期、某天的早晚", "on May 5, on Monday, on Friday night, on Christmas Day"],
        ["at", "時刻與某一個時間點、固定用語", "at 7:30, at noon, at night, at the weekend (英式), at the moment"]
      ]
    },
    {
      "type": "table",
      "title": "地點：in／on／at",
      "columns": ["介系詞", "用法", "例"],
      "rows": [
        ["in", "在空間「裡面」；較大的地方（城市、國家）", "in the room, in Taipei, in Taiwan, in the car"],
        ["on", "在表面「上」；在街道、樓層；搭乘大型交通工具", "on the table, on Zhongshan Road, on the third floor, on the bus / train / plane"],
        ["at", "在某一個點、地址、場所（強調功能）", "at the bus stop, at 25 Main Street, at school, at the airport, at the door"]
      ]
    },
    {
      "type": "pattern",
      "title": "必須區分的組合",
      "items": [
        {"form": "by + 時間點", "note": "「不遲於…、在…之前」，動作在期限前完成：Finish it **by** Friday."},
        {"form": "until / till + 時間點", "note": "「直到…」，狀態或動作持續到那個時間：I waited **until** 6 p.m."},
        {"form": "for + 一段時間 / during + 特定期間或事件 / since + 起點", "note": "for two hours；during the meeting（名詞，回答「何時」）；since 2020（搭配完成式）。"},
        {"form": "between + 兩者 / among + 三者以上", "note": "between you and me；among the students。"},
        {"form": "in + 一段時間（之後）/ within + 期限內", "note": "in two days（兩天後）；within two days（兩天之內）。"}
      ]
    },
    {
      "type": "examples",
      "title": "例句",
      "items": [
        {"en": "The train leaves **at** 7:45 **on** Monday morning.", "zh": "火車在星期一早上 7:45 開出。", "note": "時刻用 at，星期幾的早上用 on。"},
        {"en": "She was born **in** 2001 **in** Taichung.", "zh": "她 2001 年出生於台中。"},
        {"en": "Please submit your application **by** Friday.", "zh": "請在星期五之前提交申請。", "note": "by = 最晚到期限。"},
        {"en": "The office is closed **until** next Monday.", "zh": "辦公室到下週一前都不開放。", "note": "closed 是持續的狀態，用 until。"},
        {"en": "We stayed in Kyoto **for** five days **during** the holiday.", "zh": "假期期間我們在京都待了五天。"},
        {"en": "He has worked at this company **since** 2019.", "zh": "他從 2019 年起就在這間公司工作。"},
        {"en": "I'll meet you **at** the bus stop **in** ten minutes.", "zh": "十分鐘後我在公車站跟你碰面。", "note": "in + 時間段 = 多久之後。"},
        {"en": "There is a coffee shop **on** the corner **of** Main Street.", "zh": "主街轉角有一間咖啡店。"},
        {"en": "She is good **at** math but afraid **of** spiders.", "zh": "她數學很好，卻怕蜘蛛。", "note": "形容詞 + 介系詞的固定搭配。"},
        {"en": "Mr. Lin is in charge **of** the new project.", "zh": "林先生負責這個新專案。"},
        {"en": "We are looking forward **to** meeting you next week.", "zh": "我們期待下週與您見面。", "note": "這個 to 是介系詞，後面接 V-ing。"},
        {"en": "**Despite** the heavy rain, the match went ahead.", "zh": "儘管下大雨，比賽還是照常舉行。", "note": "despite = in spite of，後面接名詞，不加 of。"}
      ]
    },
    {
      "type": "table",
      "title": "多益常考的搭配",
      "columns": ["類型", "搭配"],
      "rows": [
        ["動詞 + 介系詞", "depend on, rely on, consist of, participate in, apologize to sb for sth, result in（導致）, result from（起因於）, deal with"],
        ["形容詞 + 介系詞", "interested in, famous for, responsible for, similar to, different from, capable of, aware of, satisfied with, afraid of"],
        ["名詞 + 介系詞", "reason for, access to, increase in, demand for, answer to, solution to"],
        ["片語", "in charge of, on time（準時）/ in time（及時）, in addition to + N/V-ing, according to, because of, instead of, on behalf of, in spite of"],
        ["to 是介系詞（接 V-ing）", "look forward to, be used to, object to, be committed to, in addition to"]
      ]
    },
    {
      "type": "mistakes",
      "title": "常見錯誤",
      "items": [
        {"wrong": "I will see you in Monday.", "right": "I will see you on Monday.", "why": "星期幾用 on，不用 in。"},
        {"wrong": "The bus arrives in 8:30.", "right": "The bus arrives at 8:30.", "why": "時刻用 at。"},
        {"wrong": "I will stay here by 5 p.m.", "right": "I will stay here until 5 p.m.", "why": "停留是持續的狀態，要用 until；by 表示「最晚在…之前完成」。"},
        {"wrong": "She fell asleep for the lecture.", "right": "She fell asleep during the lecture.", "why": "後面接特定事件（名詞）用 during；for 後面接一段長度（for an hour）。"},
        {"wrong": "He is interested about jazz.", "right": "He is interested in jazz.", "why": "interested 固定搭配 in。"},
        {"wrong": "I look forward to see you.", "right": "I look forward to seeing you.", "why": "look forward to 的 to 是介系詞，後面接 V-ing。"}
      ]
    },
    {
      "type": "tip",
      "body": "考 in／on／at 時先判斷「大、中、小」：年月季節 in → 日期星期 on → 時刻 at；城市國家 in → 街道樓層表面 on → 定點 at。by／until 題看動詞：能「持續」的（wait, stay, work, remain, closed）用 until；「完成一次就結束」的（finish, submit, arrive, return）用 by。搭配題直接背整組，不要翻成中文再選。"
    }
  ],
  "questions": [
    {"id": "prepositions-01", "type": "choice", "q": "The class starts ___ 9:00 a.m.", "options": ["in", "at", "on", "by"], "answer": 1, "explain": "具體的時刻用 at。", "zh": "這堂課早上九點開始。"},
    {"id": "prepositions-02", "type": "choice", "q": "My birthday is ___ March 15.", "options": ["in", "at", "by", "on"], "answer": 3, "explain": "有「月 + 日」的具體日期用 on。只有月份才用 in March。", "zh": "我的生日是三月十五日。"},
    {"id": "prepositions-03", "type": "choice", "q": "Many tourists visit Hokkaido ___ winter.", "options": ["in", "on", "at", "by"], "answer": 0, "explain": "季節用 in。", "zh": "很多遊客在冬天造訪北海道。"},
    {"id": "prepositions-04", "type": "choice", "q": "I'll wait for you ___ the bus stop.", "options": ["on", "in", "at", "to"], "answer": 2, "explain": "公車站是一個定點，用 at。", "zh": "我會在公車站等你。"},
    {"id": "prepositions-05", "type": "choice", "q": "The report must be finished ___ Friday at the latest.", "options": ["until", "by", "at", "during"], "answer": 1, "explain": "at the latest 表示「最晚」，搭配的是「不遲於」的 by。until 表示持續到某時；during 與 at 不符。", "zh": "報告最晚必須在星期五前完成。"},
    {"id": "prepositions-06", "type": "choice", "q": "I stayed at the office ___ 8 p.m. to finish the work.", "options": ["by", "in", "on", "until"], "answer": 3, "explain": "stay 是持續的狀態，用 until 表示持續到晚上八點。by 表示最晚在八點前完成，不符合 stay。", "zh": "我在辦公室待到晚上八點才把工作做完。"},
    {"id": "prepositions-07", "type": "choice", "q": "He has been living in Taipei ___ five years.", "options": ["for", "since", "during", "in"], "answer": 0, "explain": "five years 是一段時間的長度，用 for。since 要接起點（since 2021）；during 接特定期間或事件。", "zh": "他已經在台北住了五年。"},
    {"id": "prepositions-08", "type": "choice", "q": "She fell asleep ___ the movie.", "options": ["while", "for", "during", "in"], "answer": 2, "explain": "the movie 是名詞（一段事件），用 during。while 後面要接子句；for 後面接時間長度。", "zh": "她看電影時睡著了。"},
    {"id": "prepositions-09", "type": "choice", "q": "I'm interested ___ learning Japanese.", "options": ["on", "in", "at", "about"], "answer": 1, "explain": "be interested in 是固定搭配，介系詞後面接 V-ing。", "zh": "我對學日文有興趣。"},
    {"id": "prepositions-10", "type": "choice", "q": "Ms. Chen is in charge ___ the marketing team.", "options": ["for", "with", "on", "of"], "answer": 3, "explain": "in charge of 是固定片語，表示「負責、掌管」。", "zh": "陳小姐負責行銷團隊。"},
    {"id": "prepositions-11", "type": "choice", "q": "The meeting has been postponed ___ next Tuesday.", "options": ["until", "by", "for", "during"], "answer": 0, "explain": "postpone until 表示延期到某個時間點。by 表示最晚在…之前；for 與 during 不能接這種搭配。", "zh": "會議已延期到下週二。"},
    {"id": "prepositions-12", "type": "choice", "q": "The manager apologized ___ the customer for the delay.", "options": ["with", "about", "to", "at"], "answer": 2, "explain": "apologize to sb for sth：向某人為某事道歉。其餘介系詞都不是這個固定搭配。", "zh": "經理為延誤向客戶道歉。"},
    {"id": "prepositions-13", "type": "error", "q": "We [will] meet [at] the station [in] Friday [morning].", "answer": 2, "fix": "on", "explain": "星期幾（包含星期幾的早上）要用 on，所以是 on Friday morning。", "zh": "我們星期五早上會在車站碰面。"},
    {"id": "prepositions-14", "type": "error", "q": "[In] the weekend, we [went] hiking [with] some [friends].", "answer": 0, "fix": "On", "explain": "weekend 前面，美式英文用 on the weekend（英式用 at the weekend），不用 in。", "zh": "週末我們和一些朋友去健行。"},
    {"id": "prepositions-15", "type": "error", "q": "She is [good] [at] math, but she is [afraid] [for] spiders.", "answer": 3, "fix": "of", "explain": "be afraid of 是固定搭配，表示怕某物。afraid for 是「為…擔心」，語意不同。", "zh": "她數學很好，但是怕蜘蛛。"},
    {"id": "prepositions-16", "type": "error", "q": "We [waited] [during] two hours [for] the [bus].", "answer": 1, "fix": "for", "explain": "two hours 是一段時間的長度，要用 for；during 後面接特定的期間或事件（during the meeting）。", "zh": "我們等了兩個小時的公車。"}
  ]
}
}
};
