"""檢查發音網站資料格式與音標寫法：data/core.js（核心內容）與 data/extra-drills.js（補充練習題）。
用法（在 pronunciation 資料夾內）：python tools/check_data.py [項目 ...]
項目：vowels consonants topics pairs words stress endings，不給時全部檢查。
補充練習題會和 core.js 的原有題目合併後一起檢查（包括重複）。
音標慣例：美式（General American），見 README.md「音標慣例」。
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'data')
# allowed IPA characters (General American, dictionary style)
IPA_RE = re.compile(r"^/[abdefghijklmnoprstuvwzæɑɔəɚɝɛɪʊʌθðʃʒŋˈˌ ]+/$")
CONTRASTS = ['i/ɪ', 'eɪ/ɛ', 'ɛ/æ', 'æ/ʌ', 'ɑ/ʌ', 'æ/ɑ', 'u/ʊ', 'ɔ/oʊ', 'ʌ/ɝ', 'θ/s', 'ð/d', 'ð/z', 'v/b', 'v/w', 'l/r', 'n/l', 'n/ŋ', 'm/n', 'ʃ/s', 'tʃ/ʃ', 'dʒ/j', 't/d', 's/z', 'f/h']
PHONEME_TYPES = {'vowel': {'front', 'central', 'back', 'r-colored'}, 'diphthong': {'diphthong'},
                 'consonant': {'plosive', 'fricative', 'affricate', 'nasal', 'approximant'}}
SECTION_TYPES = {'text': {'body'}, 'tip': {'body'}, 'pattern': {'items'}, 'table': {'columns', 'rows'},
                 'examples': {'items'}, 'mistakes': {'items'}}
errs = []


def err(m):
    errs.append(m)


def load(fname, var):
    path = os.path.join(DATA, fname)
    text = '\n'.join(l for l in open(path, encoding='utf-8-sig').read().splitlines() if not l.strip().startswith('//'))
    m = re.search(r'window\.' + var + r'\s*=\s*', text)
    if not m:
        raise ValueError(f'{fname}: 找不到 window.{var} = ...')
    return json.loads(text[m.end():].strip().rstrip(';'))


DRILLS = ('pairs', 'words', 'stress', 'endings')
_files = {}


def section(key):
    """core.js 的某一段；練習題會接上 extra-drills.js 的補充題。"""
    if not _files:
        _files['core'] = load('core.js', 'IPA_DATA')
        try:
            _files['extra'] = load('extra-drills.js', 'IPA_EXTRA')
        except FileNotFoundError:
            _files['extra'] = {}
        extra = _files['extra']
        if not isinstance(extra, dict):
            err('extra-drills.js 必須是 {"pairs": [...], "words": [...], ...}'); _files['extra'] = {}
        else:
            for k in set(extra) - set(DRILLS):
                err(f'extra-drills.js 的 "{k}" 不是 {"/".join(DRILLS)} 之一')
            for k in DRILLS:
                if not isinstance(extra.get(k, []), list): err(f'extra-drills.js 的 "{k}" 要是陣列')
    core = _files['core'].get(key)
    if not isinstance(core, list):
        raise ValueError(f'core.js 缺少 "{key}" 陣列')
    more = _files['extra'].get(key, []) if key in DRILLS else []
    return core + (more if isinstance(more, list) else [])


def ipa(where, s):
    if not isinstance(s, str) or not IPA_RE.match(s):
        err(f'{where}: 音標格式不符慣例：{s!r}')


def check_phonemes(fname, expect_types):
    data = section(fname)
    ids = set()
    for p in data:
        pid = p.get('id', '?')
        w = f'{fname}:{pid}'
        if pid in ids: err(f'{w}: id 重複')
        ids.add(pid)
        allowed = {'id', 'ipa', 'kk', 'type', 'group', 'voiced', 'commons', 'name', 'how', 'tips', 'spellings', 'examples', 'pairs', 'sentence'}
        if set(p) - allowed: err(f'{w}: 多餘欄位 {set(p) - allowed}')
        t = p.get('type')
        if t not in expect_types: err(f'{w}: type 必須是 {expect_types}')
        elif p.get('group') not in PHONEME_TYPES[t]: err(f'{w}: group 不合法 {p.get("group")}')
        if t == 'consonant' and not isinstance(p.get('voiced'), bool): err(f'{w}: 子音要有 voiced true/false')
        for k in ('ipa', 'kk', 'name', 'how', 'tips'):
            if not p.get(k): err(f'{w}: 缺少 {k}')
        sp = p.get('spellings') or []
        if not 1 <= len(sp) <= 6: err(f'{w}: spellings 要 1–6 筆')
        for s in sp:
            if set(s) != {'pattern', 'words'} or not s['words']: err(f'{w}: spellings 格式錯誤 {s}')
        ex = p.get('examples') or []
        if len(ex) < 6: err(f'{w}: examples 至少 6 個')
        for e in ex:
            if set(e) != {'word', 'ipa', 'zh'}: err(f'{w}: examples 格式錯誤 {e}')
            else: ipa(f'{w} 例字 {e["word"]}', e['ipa'])
        for pr in p.get('pairs') or []:
            if set(pr) != {'a', 'ai', 'b', 'bi', 'vs'}: err(f'{w}: pairs 格式錯誤 {pr}'); continue
            ipa(f'{w} pair {pr["a"]}', pr['ai']); ipa(f'{w} pair {pr["b"]}', pr['bi'])
        s = p.get('sentence')
        if not s or set(s) != {'en', 'zh'}: err(f'{w}: sentence 要有 en、zh')
    return data


def check_topics():
    data = section('topics')
    ids = set()
    for t in data:
        tid = t.get('id', '?')
        if tid in ids: err(f'topics:{tid}: id 重複')
        ids.add(tid)
        if set(t) - {'id', 'title', 'summary', 'sections'}: err(f'topics:{tid}: 多餘欄位')
        for k in ('title', 'summary'):
            if not t.get(k): err(f'topics:{tid}: 缺少 {k}')
        secs = t.get('sections') or []
        if len(secs) < 3: err(f'topics:{tid}: sections 至少 3 個')
        for i, s in enumerate(secs):
            st = s.get('type')
            if st not in SECTION_TYPES: err(f'topics:{tid}[{i}]: type 不合法 {st}'); continue
            if set(s) - (SECTION_TYPES[st] | {'type', 'title'}): err(f'topics:{tid}[{i}]: 多餘欄位')
            for k in SECTION_TYPES[st]:
                if k not in s: err(f'topics:{tid}[{i}]: 缺少 {k}')
            if st == 'table':
                for r in s.get('rows', []):
                    if len(r) != len(s.get('columns', [])): err(f'topics:{tid}[{i}]: 表格列長度不符 {r}')
            if st == 'examples':
                for it in s.get('items', []):
                    if not it.get('en') or not it.get('zh') or set(it) - {'en', 'zh', 'ipa', 'note'}: err(f'topics:{tid}[{i}]: 例句格式錯誤 {it}')
                    if it.get('ipa'): ipa(f'topics:{tid} 例句 {it["en"]}', it['ipa'])
            if st == 'pattern':
                for it in s.get('items', []):
                    if not it.get('form') or set(it) - {'form', 'note'}: err(f'topics:{tid}[{i}]: pattern 格式錯誤')
            if st == 'mistakes':
                for it in s.get('items', []):
                    if set(it) != {'wrong', 'right', 'why'}: err(f'topics:{tid}[{i}]: mistakes 格式錯誤')
    return data


def check_pairs():
    data = section('pairs')
    seen = set()
    count = {}
    for p in data:
        w = f'pairs:{p.get("a")}/{p.get("b")}'
        if set(p) != {'a', 'ai', 'b', 'bi', 'c'}: err(f'{w}: 欄位必須是 a, ai, b, bi, c'); continue
        if p['c'] not in CONTRASTS: err(f'{w}: c 必須是 {CONTRASTS} 之一')
        count[p['c']] = count.get(p['c'], 0) + 1
        key = tuple(sorted([p['a'].lower(), p['b'].lower()]))
        if key in seen: err(f'{w}: 重複')
        seen.add(key)
        if p['a'].lower() == p['b'].lower(): err(f'{w}: 兩個字相同')
        ipa(w, p['ai']); ipa(w, p['bi'])
    for c in CONTRASTS:
        if count.get(c, 0) < 8: err(f'pairs: 對比 {c} 只有 {count.get(c, 0)} 組（至少 8）')
    return data


def check_words():
    data = section('words')
    seen = set()
    for q in data:
        w = f'words:{q.get("word")}'
        if set(q) != {'word', 'ipa', 'wrong', 'focus', 'zh'}: err(f'{w}: 欄位必須是 word, ipa, wrong, focus, zh'); continue
        if q['word'].lower() in seen: err(f'{w}: 重複')
        seen.add(q['word'].lower())
        ipa(w, q['ipa'])
        if len(q['wrong']) != 3 or len(set(q['wrong'] + [q['ipa']])) != 4: err(f'{w}: wrong 要 3 個且彼此與正解不同')
        for x in q['wrong']: ipa(w + ' 錯誤選項', x)
    if len(data) < 120: err(f'words: 只有 {len(data)} 題（至少 120）')
    return data


def check_stress():
    data = section('stress')
    seen = set()
    for q in data:
        w = f'stress:{q.get("word")}'
        if set(q) - {'word', 'syll', 'answer', 'ipa', 'zh', 'note'} or not {'word', 'syll', 'answer', 'ipa', 'zh'} <= set(q): err(f'{w}: 欄位錯誤'); continue
        if q['word'].lower() in seen: err(f'{w}: 重複')
        seen.add(q['word'].lower())
        if ''.join(q['syll']).lower() != q['word'].lower(): err(f'{w}: syll 接起來必須等於 word')
        if not 2 <= len(q['syll']) <= 5: err(f'{w}: 音節數 2–5')
        if not isinstance(q['answer'], int) or not 0 <= q['answer'] < len(q['syll']): err(f'{w}: answer 必須是音節索引')
        ipa(w, q['ipa'])
        if q['ipa'].count('ˈ') != 1: err(f'{w}: 音標要剛好一個主重音 ˈ')
    if len(data) < 100: err(f'stress: 只有 {len(data)} 題（至少 100）')
    return data


def check_endings():
    data = section('endings')
    seen = set()
    for q in data:
        w = f'endings:{q.get("word")}'
        if set(q) != {'word', 'base', 'kind', 'answer', 'ipa', 'zh'}: err(f'{w}: 欄位必須是 word, base, kind, answer, ipa, zh'); continue
        if q['word'].lower() in seen: err(f'{w}: 重複')
        seen.add(q['word'].lower())
        if q['kind'] == 'ed' and q['answer'] not in ('t', 'd', 'ɪd'): err(f'{w}: -ed 的 answer 必須是 t、d、ɪd')
        if q['kind'] == 's' and q['answer'] not in ('s', 'z', 'ɪz'): err(f'{w}: -s 的 answer 必須是 s、z、ɪz')
        if q['kind'] not in ('ed', 's'): err(f'{w}: kind 必須是 ed 或 s')
        ipa(w, q['ipa'])
        if not q['ipa'].rstrip('/').endswith(q['answer']): err(f'{w}: 音標結尾必須是 {q["answer"]}')
    if len(data) < 70: err(f'endings: 只有 {len(data)} 題（至少 70）')
    return data


CHECKS = {
    'vowels': lambda: check_phonemes('vowels', {'vowel', 'diphthong'}),
    'consonants': lambda: check_phonemes('consonants', {'consonant'}),
    'topics': check_topics,
    'pairs': check_pairs,
    'words': check_words,
    'stress': check_stress,
    'endings': check_endings,
}


def main():
    only = sys.argv[1:] or list(CHECKS)
    for f in only:
        try:
            d = CHECKS[f]()
            print(f'{f}: {len(d)} 筆')
        except FileNotFoundError:
            err(f'{f}: 檔案不存在')
        except Exception as e:
            err(f'{f}: 無法解析：{e}')
    for e in errs[:150]:
        print('錯誤：', e)
    print('OK' if not errs else f'共 {len(errs)} 個錯誤')
    return 1 if errs else 0


if __name__ == '__main__':
    sys.exit(main())
