"""檢查文法資料格式：data/units.js（核心內容）與 data/extra-questions.js（補充題目）。
用法（在 grammar 資料夾內）：python tools/check_data.py [單元id ...]
不給單元 id 時檢查全部單元。
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SECTION_TYPES = {
    'text': {'body'},
    'tip': {'body'},
    'pattern': {'items'},
    'table': {'columns', 'rows'},
    'examples': {'items'},
    'mistakes': {'items'},
}


def strip_comments(text):
    return '\n'.join(l for l in text.splitlines() if not l.strip().startswith('//'))


def load_js(fname, var):
    """讀 data/<fname> 裡 window.<var> = {...}; 的內容。等號後面必須是合法 JSON（整行 // 註解可以）。"""
    text = strip_comments(open(os.path.join(ROOT, 'data', fname), encoding='utf-8-sig').read())
    m = re.search(r'window\.' + var + r'\s*=\s*', text)
    if not m:
        raise ValueError(f'{fname}: 找不到 window.{var} = ...')
    return json.loads(text[m.end():].strip().rstrip(';'))


def check_question(q, uid, e, qids):
    qid = q.get('id', '?') if isinstance(q, dict) else '?'
    if not isinstance(q, dict): e(f'題目不是物件：{q}'); return 0
    if not str(qid).startswith(uid + '-'): e(f'題目 id 必須以 {uid}- 開頭：{qid}')
    if qid in qids: e(f'題目 id 重複：{qid}')
    qids.add(qid)
    if not q.get('explain'): e(f'{qid} 缺少 explain')
    if q.get('type') == 'choice':
        if set(q) - {'id', 'type', 'q', 'options', 'answer', 'explain', 'zh'}: e(f'{qid} 多餘欄位')
        opts = q.get('options')
        if not isinstance(opts, list) or not 3 <= len(opts) <= 4: e(f'{qid} options 要 3–4 個'); return 0
        if len(set(opts)) != len(opts): e(f'{qid} 選項重複')
        if not isinstance(q.get('answer'), int) or not 0 <= q['answer'] < len(opts): e(f'{qid} answer 必須是選項索引')
        if not q.get('q'): e(f'{qid} 缺少 q')
        return 0
    if q.get('type') == 'error':
        if set(q) - {'id', 'type', 'q', 'answer', 'fix', 'explain', 'zh'}: e(f'{qid} 多餘欄位')
        marks = re.findall(r'\[([^\[\]]+)\]', q.get('q', ''))
        if len(marks) != 4: e(f'{qid} 找錯題必須剛好 4 個 [標記]，目前 {len(marks)}')
        if not isinstance(q.get('answer'), int) or not 0 <= q['answer'] < 4: e(f'{qid} answer 必須是 0–3')
        if not q.get('fix'): e(f'{qid} 缺少 fix（正確寫法）')
        return 1
    e(f'{qid} type 必須是 choice 或 error')
    return 0


def check_unit(uid, meta, u, errs, qids):
    def e(msg):
        errs.append(f'{uid}: {msg}')
    if not isinstance(u, dict):
        e('content 裡缺少這個單元'); return None
    if u.get('id') != uid: e('content 的鍵與單元 id 不同')
    if u.get('title') != meta['title']: e(f'title 必須與 units 目錄相同：{meta["title"]}')
    if not isinstance(u.get('summary'), str) or not u['summary'].strip(): e('缺少 summary')
    secs = u.get('sections')
    if not isinstance(secs, list) or len(secs) < 3: e('sections 至少 3 個'); secs = []
    n_examples = n_mistakes = 0
    for i, s in enumerate(secs):
        t = s.get('type') if isinstance(s, dict) else None
        if t not in SECTION_TYPES: e(f'sections[{i}] type 不合法：{t}'); continue
        allowed = SECTION_TYPES[t] | {'type', 'title'}
        if set(s) - allowed: e(f'sections[{i}] 多餘欄位 {set(s) - allowed}')
        for k in SECTION_TYPES[t]:
            if k not in s: e(f'sections[{i}] ({t}) 缺少 {k}')
        if t in ('text', 'tip') and not str(s.get('body', '')).strip(): e(f'sections[{i}] body 空白')
        if t == 'pattern':
            for it in s.get('items', []):
                if not isinstance(it, dict) or not it.get('form') or set(it) - {'form', 'note'}: e(f'sections[{i}] pattern 項目格式錯誤：{it}')
        if t == 'table':
            cols = s.get('columns', [])
            if not cols: e(f'sections[{i}] table 沒有 columns')
            for r in s.get('rows', []):
                if not isinstance(r, list) or len(r) != len(cols): e(f'sections[{i}] table 列長度與 columns 不同：{r}')
        if t == 'examples':
            for it in s.get('items', []):
                n_examples += 1
                if not isinstance(it, dict) or not it.get('en') or not it.get('zh') or set(it) - {'en', 'zh', 'note'}: e(f'sections[{i}] 例句格式錯誤：{it}')
        if t == 'mistakes':
            for it in s.get('items', []):
                n_mistakes += 1
                if not isinstance(it, dict) or set(it) != {'wrong', 'right', 'why'}: e(f'sections[{i}] 常見錯誤格式錯誤：{it}')
    if n_examples < 8: e(f'例句只有 {n_examples} 句（至少 8）')
    if n_mistakes < 3: e(f'常見錯誤只有 {n_mistakes} 個（至少 3）')
    qs = u.get('questions')
    if not isinstance(qs, list): e('缺少 questions'); qs = []
    n_err = sum(check_question(q, uid, e, qids) for q in qs)
    if len(qs) < 12: e(f'題目只有 {len(qs)} 題（至少 12）')
    if n_err < 3: e(f'找錯題只有 {n_err} 題（至少 3）')
    return {'examples': n_examples, 'questions': len(qs)}


def main():
    errs, qids = [], set()
    try:
        data = load_js('units.js', 'GRAMMAR_DATA')
    except Exception as ex:
        print(f'錯誤： units.js 無法解析：{ex}'); return 1
    try:
        extra = load_js('extra-questions.js', 'GRAMMAR_EXTRA')
    except FileNotFoundError:
        extra = {}
    except Exception as ex:
        errs.append(f'extra-questions.js 無法解析：{ex}'); extra = {}
    if not isinstance(extra, dict):
        errs.append('extra-questions.js 必須是 {"單元id": [題目...]}'); extra = {}
    cats = {c['id'] for c in data.get('categories', [])}
    units = data.get('units', [])
    content = data.get('content', {})
    ids = [u['id'] for u in units]
    if len(set(ids)) != len(ids): errs.append('units 目錄有重複的單元 id')
    for u in units:
        if u.get('category') not in cats: errs.append(f'{u["id"]}: category 不在 categories')
        if u.get('level') not in (1, 2, 3): errs.append(f'{u["id"]}: level 必須是 1–3')
    for k in set(content) - set(ids): errs.append(f'content 的單元 {k} 沒有列在 units 目錄')
    for k in set(extra) - set(ids): errs.append(f'extra-questions.js 的鍵 {k} 不是單元 id')
    only = set(sys.argv[1:])
    total_q = total_extra = 0
    for u in units:
        uid = u['id']
        r = check_unit(uid, u, content.get(uid), errs, qids)
        # 補充題目：題目規則相同；id 不可與原有題目重複
        qs = extra.get(uid, [])
        if not isinstance(qs, list):
            errs.append(f'extra-questions.js 的 {uid} 必須是題目陣列'); qs = []
        for q in qs:
            check_question(q, uid, lambda m, uid=uid: errs.append(f'{uid}（補充）: {m}'), qids)
        if only and uid not in only:
            continue
        if r:
            total_q += r['questions']; total_extra += len(qs)
            print(f"{uid}: 例句 {r['examples']}、題目 {r['questions']}" + (f' + 補充 {len(qs)}' if qs else ''))
    print(f'題目合計 {total_q}' + (f' + 補充 {total_extra}' if total_extra else ''))
    for x in errs[:120]:
        print('錯誤：', x)
    print('OK' if not errs else f'共 {len(errs)} 個錯誤')
    return 1 if errs else 0


if __name__ == '__main__':
    sys.exit(main())
