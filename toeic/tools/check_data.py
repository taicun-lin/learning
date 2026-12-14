"""檢查 TOEIC 題庫：index.json、各題庫的 test.json 與 explanation.json。

用法（在 toeic 資料夾執行）：
  python tools/check_data.py                 檢查 index.json 與全部題庫
  python tools/check_data.py data/news/...   只檢查指定的題庫資料夾

規則和 index.html 載入時的檢查一致，另外檢查網頁不會報錯、但會讓內容缺漏的問題
（圖片檔不存在、題組題號對不上、Part 6 空格、解析版本不符等）。
"""
import json, re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / 'data'
PARTS = {1: 'listening', 2: 'listening', 3: 'listening', 4: 'listening', 5: 'reading', 6: 'reading', 7: 'reading'}
SEG_RE = re.compile(r'^[\w .-]+$')
CAT_RE = re.compile(r'^[\w.-]+$')
TABLE_LIKE = {'form', 'receipt', 'ticket', 'schedule', 'menu', 'invoice'}
SECTION_TYPES = {'text', 'quote', 'example', 'list', 'table'}
HTML_RE = re.compile(r'<\s*/?\s*[a-zA-Z][^>]*>|javascript:', re.I)


def safe_path(p):
    return isinstance(p, str) and all(s and s not in ('.', '..') and SEG_RE.match(s) for s in p.split('/'))


def is_str(v):
    return isinstance(v, str) and v.strip() != ''


def load_json(path, errs):
    try:
        return json.loads(path.read_text(encoding='utf-8'))
    except FileNotFoundError:
        errs.append(f'找不到 {path.name}')
    except Exception as ex:
        errs.append(f'{path.name} JSON 解析失敗：{ex}')
    return None


# ---------- test.json ----------

def material_problem(m):
    """回傳 None 表示合法，否則回傳原因。對應 index.html 的 validMaterial()。"""
    if not isinstance(m, dict):
        return '不是物件'
    t = m.get('type')
    if t == 'message':
        t = 'chat'
    if t == 'text' and m.get('format') in ('email', 'article', 'notice', 'ad'):
        t = m['format']
    if t == 'image':
        return None if any(isinstance(m.get(k), str) for k in ('asset_id', 'path', 'data_url')) else 'image 缺 asset_id / path'
    if t == 'composite':
        blocks = m.get('blocks')
        if not isinstance(blocks, list) or not blocks:
            return 'composite 缺 blocks'
        for i, b in enumerate(blocks):
            if isinstance(b, dict) and b.get('type') == 'transcript':
                return f'composite.blocks[{i}] 不能是 transcript'
            p = material_problem(b)
            if p:
                return f'composite.blocks[{i}] {p}'
        return None
    if t == 'chart':
        if m.get('chart_type') not in ('bar', 'line', 'pie'):
            return 'chart_type 要是 bar / line / pie'
        vals = m.get('values')
        if not isinstance(vals, list) or not vals or not all(
                isinstance(v, dict) and isinstance(v.get('label'), str) and isinstance(v.get('value'), (int, float))
                and not isinstance(v.get('value'), bool) and v['value'] >= 0 for v in vals):
            return 'chart.values 每筆要有 label 與非負數 value'
        return None
    if t == 'map':
        rooms = m.get('rooms')
        if not isinstance(rooms, list) or not rooms:
            return 'map 缺 rooms'
        for r in rooms:
            nums = [r.get(k) if isinstance(r, dict) else None for k in ('x', 'y', 'width', 'height')]
            if not (isinstance(r, dict) and isinstance(r.get('label'), str) and all(isinstance(n, (int, float)) for n in nums)):
                return 'map.rooms 每筆要有 label、x、y、width、height'
            x, y, w, h = nums
            if x < 0 or y < 0 or w <= 0 or h <= 0 or x + w > 100 or y + h > 100:
                return f'map.rooms「{r["label"]}」超出 0–100 範圍'
        return None
    if t == 'calendar':
        y, mo = m.get('year'), m.get('month')
        if not (isinstance(y, int) and 1900 <= y <= 2200 and isinstance(mo, int) and 1 <= mo <= 12):
            return 'calendar 的 year / month 不合法'
        return None
    if t in TABLE_LIKE:
        t = 'table'
    if t == 'audio':
        return None if isinstance(m.get('path'), str) or isinstance(m.get('asset_id'), str) else 'audio 缺 path / asset_id'
    if t == 'transcript':
        turns = m.get('turns')
        if not isinstance(turns, list) or not turns or not all(isinstance(x, dict) and isinstance(x.get('text'), str) for x in turns):
            return 'transcript.turns 每句要有 text'
        return None
    if t == 'chat':
        msgs = m.get('messages')
        if not isinstance(msgs, list) or not all(isinstance(x, dict) and isinstance(x.get('sender'), str) and isinstance(x.get('text'), str) for x in msgs):
            return 'chat.messages 每則要有 sender 與 text'
        return None
    if t == 'table':
        cols, rows = m.get('columns'), m.get('rows')
        if not (isinstance(cols, list) and cols and all(isinstance(c, str) for c in cols)):
            return 'table.columns 要是字串陣列'
        if not isinstance(rows, list):
            return 'table.rows 要是陣列'
        for i, r in enumerate(rows):
            if not isinstance(r, list) or len(r) != len(cols):
                return f'table.rows[{i}] 格數 {len(r) if isinstance(r, list) else "?"} 不等於欄數 {len(cols)}'
        return None
    if not isinstance(m.get('text'), str):
        return f'類型 {t} 缺 text'
    items = m.get('items')
    if items is not None and not (isinstance(items, list) and all(
            isinstance(it, list) and len(it) == 2 and all(isinstance(s, str) for s in it) for it in items)):
        return 'items 每筆要是 [標籤, 內容]'
    return None


def walk_materials(mats):
    for m in mats or []:
        if isinstance(m, dict):
            yield m
            if m.get('type') == 'composite':
                yield from walk_materials(m.get('blocks'))


def material_text(mats):
    """收集素材中的所有字串，用來找 Part 6 的 {{題號}}。"""
    out = []
    def rec(v):
        if isinstance(v, str):
            out.append(v)
        elif isinstance(v, list):
            for x in v:
                rec(x)
        elif isinstance(v, dict):
            for x in v.values():
                rec(x)
    rec(mats)
    return '\n'.join(out)


def check_test(folder: pathlib.Path):
    errs = []
    e = errs.append
    data = load_json(folder / 'test.json', errs)
    if data is None:
        return errs, None
    if data.get('schema_version') not in (1, 2, 3):
        e('schema_version 要是 1、2 或 3')
    qs, parts, groups, assets = data.get('questions'), data.get('parts'), data.get('groups'), data.get('assets') or {}
    if not isinstance(qs, list) or not qs:
        e('缺少 questions'); return errs, data
    if not isinstance(parts, list):
        e('缺少 parts'); parts = []
    if not isinstance(groups, dict):
        e('缺少 groups（沒有題組也要給 {}）'); groups = {}
    if not isinstance(assets, dict):
        e('assets 要是物件'); assets = {}
    if data.get('schema_version') == 3:
        if not is_str(data.get('test_id')):
            e('schema_version 3 要有 test_id')
        if not isinstance(data.get('test_version'), int) or data['test_version'] < 1:
            e('test_version 要是 1 以上的整數')
        meta = data.get('metadata')
        if not isinstance(meta, dict) or not is_str(meta.get('title')):
            e('metadata 缺 title')
        else:
            srcs = meta.get('sources', [])
            if not isinstance(srcs, list):
                e('metadata.sources 要是陣列')
            else:
                for i, s in enumerate(srcs):
                    if not isinstance(s, dict) or not is_str(s.get('title')):
                        e(f'metadata.sources[{i}] 缺 title')
                    elif s.get('url') and not str(s['url']).startswith(('https://', 'http://')):
                        e(f'metadata.sources[{i}].url 不是網址')

    # 素材與圖片
    def check_mats(mats, where):
        if mats is None:
            return
        if not isinstance(mats, list):
            e(f'{where}.materials 要是陣列'); return
        for i, m in enumerate(mats):
            p = material_problem(m)
            if p:
                e(f'{where}.materials[{i}] {p}')
        for m in walk_materials(mats):
            if m.get('type') in ('image', 'audio'):
                aid = m.get('asset_id')
                if aid is not None and aid not in assets:
                    e(f'{where} 引用的 asset_id「{aid}」不在 assets')
                if m.get('type') == 'image' and not m.get('data_url'):
                    name = m.get('path') or (assets.get(aid) or {}).get('path')
                    if name and not (safe_path(name) and (folder / name).is_file()):
                        e(f'{where} 的圖片 {name} 不存在')

    for k, a in assets.items():
        if not isinstance(a, dict):
            e(f'assets.{k} 要是物件'); continue
        if a.get('path') and not a.get('data_url'):
            if not safe_path(a['path']):
                e(f'assets.{k}.path「{a["path"]}」不合法')
            elif not (folder / a['path']).is_file():
                e(f'assets.{k}.path {a["path"]} 不存在')

    # 題目
    numbers = {}
    for i, q in enumerate(qs):
        if not isinstance(q, dict):
            e(f'questions[{i}] 不是物件'); continue
        n = q.get('number')
        where = f'第 {n} 題' if isinstance(n, int) else f'questions[{i}]'
        if not isinstance(n, int):
            e(f'{where} 缺整數 number'); continue
        if n in numbers:
            e(f'{where} 題號重複')
        numbers[n] = q
        part = q.get('part')
        if part not in PARTS:
            e(f'{where} part 要是 1–7'); continue
        labels = 'ABC' if part == 2 else 'ABCD'
        ch = q.get('choices')
        if not isinstance(ch, dict) or sorted(ch) != list(labels):
            e(f'{where} 選項要剛好是 {"/".join(labels)}')
        elif not all(is_str(v) for v in ch.values()):
            e(f'{where} 有空白選項')
        elif q.get('answer') not in ch:
            e(f'{where} answer「{q.get("answer")}」不是選項')
        gid = q.get('group_id')
        if gid is not None and gid not in groups:
            e(f'{where} 的 group_id「{gid}」不在 groups')
        if part in (3, 4, 6) and gid is None and not q.get('materials'):
            e(f'{where}（Part {part}）沒有 group_id 也沒有 materials')
        check_mats(q.get('materials'), where)
        if part == 1 and not any(m.get('type') == 'image' for m in walk_materials(q.get('materials'))):
            e(f'{where}（Part 1）沒有照片')

    # 題組
    for gid, g in groups.items():
        where = f'題組 {gid}'
        if not isinstance(g, dict) or not isinstance(g.get('materials'), list):
            e(f'{where} 缺 materials'); continue
        check_mats(g['materials'], where)
        members = sorted(n for n, q in numbers.items() if q.get('group_id') == gid)
        if not members:
            e(f'{where} 沒有任何題目引用')
        listed = g.get('question_numbers')
        if listed is not None and sorted(listed) != members:
            e(f'{where} 的 question_numbers {listed} 與實際引用的題目 {members} 不同')
        if members and numbers[members[0]].get('part') == 6:
            text = material_text(g['materials'])
            for n in members:
                if '{{%d}}' % n not in text:
                    e(f'{where}（Part 6）文章裡找不到空格 {{{{{n}}}}}')

    # parts
    covered = []
    for p in parts:
        if not isinstance(p, dict) or p.get('part') not in PARTS:
            e('parts 裡有不合法的項目'); continue
        nums = p.get('question_numbers') or []
        covered += nums
        wrong = [n for n in nums if n not in numbers or numbers[n].get('part') != p['part']]
        if wrong:
            e(f'parts（Part {p["part"]}）的 question_numbers 有不屬於這個 Part 的題號：{wrong[:5]}')
    if parts:
        missing = sorted(set(numbers) - set(covered))
        if missing:
            e(f'有題目沒列在 parts.question_numbers：{missing[:10]}')
        dup = sorted({n for n in covered if covered.count(n) > 1})
        if dup:
            e(f'parts.question_numbers 有重複題號：{dup[:10]}')
    if isinstance(data.get('question_count'), int) and data['question_count'] != len(numbers):
        e(f'question_count {data["question_count"]} 與實際題數 {len(numbers)} 不同')
    return errs, data


# ---------- explanation.json ----------

def check_sections(entry, where, e):
    if not isinstance(entry, dict):
        e(f'{where} 要是物件'); return
    for k in ('topic', 'summary'):
        if k in entry and not isinstance(entry[k], str):
            e(f'{where}.{k} 要是字串')
    secs = entry.get('sections', [])
    if not isinstance(secs, list):
        e(f'{where}.sections 要是陣列'); return
    for i, s in enumerate(secs):
        w = f'{where}.sections[{i}]'
        if not isinstance(s, dict) or s.get('type') not in SECTION_TYPES:
            e(f'{w} type 要是 {"/".join(sorted(SECTION_TYPES))}'); continue
        t = s['type']
        if t in ('text', 'quote', 'example') and not is_str(s.get('content')):
            e(f'{w} 缺 content')
        if t == 'list' and not (isinstance(s.get('items'), list) and any(is_str(x) for x in s['items'])):
            e(f'{w} 缺 items')
        if t == 'table':
            cols = s.get('columns')
            if not (isinstance(cols, list) and cols and all(is_str(c) for c in cols)):
                e(f'{w} 缺 columns')
            elif not isinstance(s.get('rows'), list) or any(not isinstance(r, list) or len(r) != len(cols) for r in s['rows']):
                e(f'{w} 的 rows 格數要等於欄數')
    if HTML_RE.search(json.dumps(entry, ensure_ascii=False)):
        e(f'{where} 含 HTML 或 JavaScript')


def check_explanation(folder, data):
    path = folder / 'explanation.json'
    if not path.exists():
        return [], 0
    errs = []
    e = errs.append
    x = load_json(path, errs)
    if x is None or data is None:
        return errs, 0
    if x.get('schema_version') != 1:
        e('explanation.json 的 schema_version 要是 1')
    if not data.get('test_id'):
        e('test.json 沒有 test_id，網頁不會顯示解析')
    elif x.get('test_id') != data.get('test_id') or x.get('test_version') != (data.get('test_version') or 1):
        e(f'explanation.json 的 test_id / test_version（{x.get("test_id")} v{x.get("test_version")}）'
          f'與 test.json（{data.get("test_id")} v{data.get("test_version") or 1}）不同，網頁不會顯示解析')
    numbers = {str(q.get('number')) for q in data.get('questions') or [] if isinstance(q, dict)}
    groups = set((data.get('groups') or {}).keys())
    qx = x.get('questions', {})
    gx = x.get('groups', {})
    if not isinstance(qx, dict):
        e('explanation.json 的 questions 要是物件'); qx = {}
    if not isinstance(gx, dict):
        e('explanation.json 的 groups 要是物件'); gx = {}
    for k, v in qx.items():
        if k not in numbers:
            e(f'解析的題號 {k} 不在 test.json')
        check_sections(v, f'解析第 {k} 題', e)
    for k, v in gx.items():
        if k not in groups:
            e(f'解析的題組 {k} 不在 test.json')
        check_sections(v, f'解析題組 {k}', e)
    srcs = x.get('sources', [])
    if not isinstance(srcs, list):
        e('explanation.json 的 sources 要是陣列')
    return errs, len(qx)


# ---------- index.json ----------

def category_of(item):
    c = item.get('category')
    if isinstance(c, str) and all(CAT_RE.match(s) for s in c.split('/')):
        return c
    segs = item['path'].split('/')
    if segs[0] == 'data':
        segs = segs[1:]
    return '/'.join(segs[:-1])


def check_index():
    errs = []
    e = errs.append
    idx = load_json(ROOT / 'index.json', errs)
    if idx is None:
        return errs, []
    tests = idx.get('tests')
    if not isinstance(tests, list):
        e('index.json 缺少 tests 陣列'); return errs, []
    cats = idx.get('categories', [])
    cat_ids = set()
    for i, c in enumerate(cats if isinstance(cats, list) else []):
        if not isinstance(c, dict) or not is_str(c.get('id')) or not is_str(c.get('title')):
            e(f'categories[{i}] 要有 id 與 title'); continue
        if c['id'] in cat_ids:
            e(f'categories 的 id「{c["id"]}」重複')
        cat_ids.add(c['id'])
    items, seen = [], set()
    for i, t in enumerate(tests):
        item = {'path': t} if isinstance(t, str) else t
        if not isinstance(item, dict) or not safe_path(item.get('path')):
            e(f'tests[{i}] 的 path 不合法（每段只能用英數、空白、. _ -）'); continue
        p = item['path']
        if p in seen:
            e(f'tests 重複列出 {p}')
        seen.add(p)
        if not p.startswith('data/'):
            e(f'{p}：path 要從 data/ 開始')
        if not (ROOT / p / 'test.json').is_file():
            e(f'{p}：找不到 test.json'); continue
        cat = category_of(item)
        if cat_ids and cat not in cat_ids:
            e(f'{p}：類別「{cat}」沒有列在 categories（網頁會自動補上，但名稱會直接顯示 id）')
        expected = '/'.join(p.split('/')[1:-1])
        if item.get('category') and item['category'] != expected:
            e(f'{p}：category「{item["category"]}」與資料夾位置 {expected} 不同')
        items.append(item)
    on_disk = {f.parent.relative_to(ROOT).as_posix() for f in DATA.rglob('test.json')}
    for p in sorted(on_disk - seen):
        e(f'{p} 有 test.json，但沒有列在 index.json')
    return errs, items


def main():
    args = sys.argv[1:]
    all_errs = 0
    if args:
        folders = [pathlib.Path(a).resolve() for a in args]
        items = {}
    else:
        errs, entries = check_index()
        print(f'index.json：{len(entries)} 份題庫' + ('' if not errs else f'，{len(errs)} 個問題'))
        for x in errs:
            print('  ✗', x)
        all_errs += len(errs)
        folders = [ROOT / it['path'] for it in entries]
        items = {(ROOT / it['path']).resolve(): it for it in entries}
    for folder in folders:
        name = folder.relative_to(ROOT).as_posix() if folder.is_relative_to(ROOT) else str(folder)
        errs, data = check_test(folder)
        xerrs, n_exp = check_explanation(folder, data)
        errs += xerrs
        n_q = len(data.get('questions') or []) if isinstance(data, dict) else 0
        item = items.get(folder.resolve())
        if item and isinstance(item.get('question_count'), int) and item['question_count'] != n_q:
            errs.append(f'index.json 的 question_count {item["question_count"]} 與實際題數 {n_q} 不同')
        exp = f'、解析 {n_exp} 題' if n_exp else '、無解析'
        print(f'{name}：{n_q} 題{exp}' + ('' if not errs else f'，{len(errs)} 個問題'))
        for x in errs[:30]:
            print('  ✗', x)
        if len(errs) > 30:
            print(f'  …另有 {len(errs) - 30} 個問題')
        all_errs += len(errs)
    print('OK' if not all_errs else f'失敗：{all_errs} 個問題')
    sys.exit(1 if all_errs else 0)


if __name__ == '__main__':
    main()
