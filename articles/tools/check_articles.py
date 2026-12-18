"""檢查 data/ 底下所有文章 JSON 的格式。用法：python tools/check_articles.py [檔案...]"""
import json, re, sys, pathlib

from build_index import INDEX_PATH, build_index, index_json

ROOT = pathlib.Path(__file__).resolve().parent.parent / 'data'
CATEGORIES = {'news', 'technical'}
NAME_RE = re.compile(r'^\d{8}-[a-z0-9]+(?:-[a-z0-9]+)*\.json$')
CJK = re.compile(r'[㐀-鿿]')
BLOCK_TYPES = {'h', 'p', 'list', 'quote', 'code'}

def check(path: pathlib.Path):
    errs = []
    def e(msg): errs.append(f'{path.relative_to(ROOT.parent)}: {msg}')
    if not NAME_RE.match(path.name):
        e('檔名要是 YYYYMMDD-keyword.json（小寫英數，可用 -）')
    cat = path.parent.name
    if cat not in CATEGORIES:
        e(f'資料夾 {cat} 不是已知類別 {sorted(CATEGORIES)}')
    try:
        a = json.loads(path.read_text(encoding='utf-8'))
    except Exception as ex:
        e(f'JSON 解析失敗：{ex}'); return errs, 0
    for k in ('title', 'title_zh', 'date', 'category', 'summary_zh', 'blocks'):
        if not a.get(k): e(f'缺少 {k}')
    if a.get('category') and a['category'] != cat:
        e(f'category "{a.get("category")}" 與資料夾 {cat} 不同')
    if a.get('date') and not re.match(r'^\d{4}-\d{2}-\d{2}$', a['date']):
        e('date 要是 YYYY-MM-DD')
    if not isinstance(a.get('tags', []), list): e('tags 要是陣列')
    srcs = a.get('sources', [])
    if not isinstance(srcs, list): e('sources 要是陣列'); srcs = []
    for i, s in enumerate(srcs):
        if not s.get('title') or not s.get('url'): e(f'sources[{i}] 缺 title 或 url')
        elif not str(s['url']).startswith(('https://', 'http://')): e(f'sources[{i}].url 不是網址')
    n = 0
    all_en = []
    for bi, b in enumerate(a.get('blocks') or []):
        t = b.get('type')
        if t not in BLOCK_TYPES: e(f'blocks[{bi}].type "{t}" 不是 {sorted(BLOCK_TYPES)}'); continue
        if t == 'code':
            if not isinstance(b.get('code'), str) or not b['code'].strip(): e(f'blocks[{bi}] code 區塊缺 code')
            if 'sentences' in b: e(f'blocks[{bi}] code 區塊不要放 sentences（說明放 zh）')
            continue
        ss = b.get('sentences')
        if not isinstance(ss, list) or not ss: e(f'blocks[{bi}] 缺 sentences'); continue
        if t == 'h' and len(ss) != 1: e(f'blocks[{bi}] 標題只能有一句')
        for si, s in enumerate(ss):
            en, zh = s.get('en', ''), s.get('zh', '')
            where = f'blocks[{bi}].sentences[{si}]'
            if not isinstance(en, str) or not en.strip(): e(f'{where} 缺 en'); continue
            if not isinstance(zh, str) or not zh.strip(): e(f'{where} 缺 zh')
            if CJK.search(en): e(f'{where}.en 含中文')
            if zh and not CJK.search(zh): e(f'{where}.zh 沒有中文')
            if '\n' in en or '\n' in zh: e(f'{where} 不能有換行')
            if en.count('`') % 2: e(f'{where}.en 的 ` 沒有成對')
            n += 1
            all_en.append(en.lower())
    if n == 0: e('沒有任何句子')
    text = ' '.join(all_en)
    gl = a.get('glossary', [])
    if not isinstance(gl, list): e('glossary 要是陣列'); gl = []
    seen = set()
    for i, g in enumerate(gl):
        term = str(g.get('term', '')).strip()
        if not term or not g.get('zh'): e(f'glossary[{i}] 缺 term 或 zh'); continue
        if term.lower() in seen: e(f'glossary 重複：{term}')
        seen.add(term.lower())
        if not re.search(r'(?<![a-z0-9])' + re.escape(term.lower()) + r'(?![a-z0-9])', text):
            e(f'glossary「{term}」沒有出現在文章中（要用文章裡的原形或實際出現的形式）')
    return errs, n

def main():
    files = [pathlib.Path(p).resolve() for p in sys.argv[1:]] or sorted(ROOT.glob('*/*.json'))
    errs, total = [], 0
    for f in files:
        if f.name == 'index.json' and f.parent == ROOT: continue
        er, n = check(f)
        errs += er; total += n
        print(f'{f.parent.name}/{f.name}: {n} 句' + ('' if not er else f'，{len(er)} 個問題'))
    if not sys.argv[1:] and not errs:
        expected = index_json(build_index())
        if not INDEX_PATH.is_file() or INDEX_PATH.read_text(encoding='utf-8') != expected:
            errs.append('data/index.json 缺少或與文章不一致，請執行 python tools/build_index.py')
    for x in errs: print('  ✗', x)
    print('OK' if not errs else f'失敗：{len(errs)} 個問題')
    sys.exit(1 if errs else 0)

if __name__ == '__main__':
    main()
