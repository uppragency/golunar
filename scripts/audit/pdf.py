"""HTML → PDF A4 (Chromium). Folosire: python3 scripts/audit/pdf.py raport.html iesire.pdf"""
import asyncio, sys, os
from playwright.async_api import async_playwright
async def main(src, out):
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto("file://" + os.path.abspath(src), wait_until="networkidle")
        await pg.pdf(path=out, format="A4", print_background=True, margin={"top": "0", "bottom": "0", "left": "0", "right": "0"})
        await b.close()
asyncio.run(main(sys.argv[1], sys.argv[2]))
