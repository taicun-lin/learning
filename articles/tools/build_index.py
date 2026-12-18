"""產生供列表與搜尋使用的靜態索引。用法：python tools/build_index.py"""
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent / 'data'
INDEX_PATH = ROOT / 'index.json'


def build_index():
    items = []
    for path in sorted(ROOT.glob('*/*.json')):
        article = json.loads(path.read_text(encoding='utf-8'))
        sentences = [
            sentence['en']
            for block in article['blocks']
            for sentence in block.get('sentences', [])
        ]
        items.append({
            'path': path.relative_to(ROOT).as_posix(),
            'category': path.parent.name,
            'title': article['title'],
            'title_zh': article['title_zh'],
            'date': article['date'],
            'tags': article.get('tags', []),
            'summary_zh': article['summary_zh'],
            'level': article.get('level', ''),
            'words': sum(len(sentence.split()) for sentence in sentences),
            'sentences': len(sentences),
        })
    return {'articles': items}


def index_json(index):
    return json.dumps(index, ensure_ascii=False, indent=2) + '\n'


if __name__ == '__main__':
    index = build_index()
    INDEX_PATH.write_text(index_json(index), encoding='utf-8', newline='\n')
    print(f'data/index.json：{len(index["articles"])} 篇')
