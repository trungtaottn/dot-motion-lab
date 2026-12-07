"""Regenerate data/catalog.json and data/patterns.json (and the copies in lib/) from the library.

Usage:  pip install playwright && playwright install chromium
        python scripts/export-data.py
"""
import asyncio, json, os, shutil
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page()
        await pg.goto('file://' + os.path.join(ROOT, 'index.html') + '#ux')
        await pg.wait_for_timeout(1500)
        patterns = await pg.evaluate("JSON.stringify(uxExport(),null,1)")
        catalog = await pg.evaluate("JSON.stringify(buildCatalog())")
        await b.close()
    for d in ('data', 'lib'):
        open(os.path.join(ROOT, d, 'patterns.json'), 'w', encoding='utf-8').write(patterns)
        open(os.path.join(ROOT, d, 'catalog.json'), 'w', encoding='utf-8').write(catalog)
    c = json.loads(catalog)
    ids = [i['id'] for i in c['items']]
    dup = sorted({x for x in ids if ids.count(x) > 1})
    print('counts', c['counts'], 'total', len(ids), 'duplicate ids', dup)
    dot = [i for i in c['items'] if i.get('style') == 'dot']
    untagged = [i['id'] for i in dot if not i.get('taste')]
    print('dot', len(dot), 'cut', sum(i.get('taste') == 'cut' for i in dot), 'untagged', untagged)

asyncio.run(main())
