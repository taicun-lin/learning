"""（選用）產生 data/index.json 文章清單。

網頁在 GitHub Pages 上會自動用 GitHub API 列出資料夾，在本機 http.server 會讀目錄列表，
所以平常不需要執行這支程式。只有在其他主機（沒有目錄列表、也不是 GitHub Pages）時才需要。
用法：python tools/build_index.py
"""
import json, pathlib, datetime

ROOT = pathlib.Path(__file__).resolve().parent.parent / 'data'
items = []
for f in sorted(ROOT.glob('*/*.json')):
    try:
        a = json.loads(f.read_text(encoding='utf-8'))
    except Exception as ex:
        print('略過（JSON 錯誤）', f, ex); continue
    items.append({'path': f'{f.parent.name}/{f.name}', 'category': f.parent.name,
                  'title': a.get('title', ''), 'title_zh': a.get('title_zh', ''),
                  'date': a.get('date', ''), 'tags': a.get('tags', [])})
out = {'generated': datetime.datetime.now().isoformat(timespec='seconds'), 'articles': items}
(ROOT / 'index.json').write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
print(f'data/index.json：{len(items)} 篇')
