"""Regenerate data/catalog.json and data/patterns.json from the library, then the agent files (scripts/agent-data.mjs).

Usage:  pip install playwright && playwright install chromium
        python scripts/export-data.py
"""
import asyncio, json, os, subprocess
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
    open(os.path.join(ROOT, 'data', 'patterns.json'), 'w', encoding='utf-8').write(patterns)
    open(os.path.join(ROOT, 'data', 'catalog.json'), 'w', encoding='utf-8').write(catalog)
    c = json.loads(catalog)
    ids = [i['id'] for i in c['items']]
    dup = sorted({x for x in ids if ids.count(x) > 1})
    print('counts', c['counts'], 'total', len(ids), 'duplicate ids', dup)
    subprocess.run(['node', os.path.join(ROOT, 'scripts', 'agent-data.mjs')], check=True)

asyncio.run(main())
