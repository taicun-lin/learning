"""檢查 data/words.js 與 data/extra-examples.js 的格式。
用法（在 vocabulary 資料夾內）：python tools/check_data.py
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def load_js(path, var):
    text = open(path, encoding='utf-8').read()
    # strip // comments that occupy whole lines
    text = '\n'.join(l for l in text.splitlines() if not l.strip().startswith('//'))
    m = re.search(r'window\.' + var + r'\s*=\s*', text)
    if not m:
        raise ValueError(f'{path}: 找不到 window.{var} = ...')
    body = text[m.end():].strip().rstrip(';').strip()
    return json.loads(body)


def main():
    errs = []
    words = load_js(os.path.join(ROOT, 'data', 'words.js'), 'VOCAB_WORDS')
    ids = set()
    for w in words:
        wid = w.get('id')
        if not wid or wid in ids:
            errs.append(f'id 重複或缺少：{wid}')
        ids.add(wid)
        for k in ('w', 's', 'l', 'p', 'd'):
            if k not in w:
                errs.append(f'{wid}: 缺少 {k}')
        if w.get('l') not in (1, 2, 3, 4, 5, 6):
            errs.append(f'{wid}: 級別 l 必須是 1–6')
        for d in w.get('d', []):
            if not d.get('pos') or not d.get('zh'):
                errs.append(f'{wid}: 解釋缺 pos 或 zh')
            for ex in d.get('ex', []):
                if not ex.get('en') or not ex.get('zh'):
                    errs.append(f'{wid}: 例句缺 en 或 zh')
    extra = load_js(os.path.join(ROOT, 'data', 'extra-examples.js'), 'VOCAB_EXTRA')
    n_extra = 0
    for wid, exs in extra.items():
        if wid not in ids:
            errs.append(f'extra-examples: 找不到單字 id「{wid}」')
        if not isinstance(exs, list):
            errs.append(f'extra-examples: {wid} 的值必須是陣列')
            continue
        for ex in exs:
            n_extra += 1
            if not isinstance(ex, dict) or not ex.get('en') or not ex.get('zh') or set(ex) - {'en', 'zh'}:
                errs.append(f'extra-examples: {wid} 有格式錯誤的例句：{ex}')
    print(f'單字 {len(words)} 個，補充例句 {n_extra} 句（{len(extra)} 個單字）')
    for e in errs[:100]:
        print('錯誤：', e)
    print('OK' if not errs else f'共 {len(errs)} 個錯誤')
    return 1 if errs else 0


if __name__ == '__main__':
    sys.exit(main())
