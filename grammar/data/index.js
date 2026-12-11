// 文法單元目錄：網頁依這個順序顯示。每個單元的內容在 data/units/<id>.js。
// 新增單元：在 units 加一筆（id 與檔名相同），再建立 data/units/<id>.js，最後執行 python tools/check_data.py。
// level：1 基礎（國中程度）、2 高中、3 進階（學測／多益常考的難點）。
window.GRAMMAR_INDEX = {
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
  ]
};
