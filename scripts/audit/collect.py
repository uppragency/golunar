"""Colectează datele pentru analiza completă a unui site (lead de audit).
Folosire: python3 scripts/audit/collect.py https://site.ro /tmp/audit/<slug>
Produce în directorul de ieșire: date.json (SEO, contrast, poziții), m_fold.png (cu banner cookie),
m_fold_clean.png, m_benefits.png, m_full.png, m_pdp.png (prima pagină de produs găsită), d_fold.png (desktop)."""
import asyncio, json, re, sys, os, urllib.request
from playwright.async_api import async_playwright

UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"

def seo(html):
    g = lambda p: re.findall(p, html, re.I | re.S)
    strip = lambda x: re.sub(r"<[^>]+>", "", x).strip()
    imgs = g(r"<img[^>]*>")
    return {
        "title": (g(r"<title[^>]*>(.*?)</title>") or [None])[0],
        "description": (g(r'<meta[^>]+name=["\']description["\'][^>]*content=["\']([^"\']*)') or [None])[0],
        "h1": [strip(x)[:100] for x in g(r"<h1[^>]*>(.*?)</h1>")],
        "h2": [strip(x)[:80] for x in g(r"<h2[^>]*>(.*?)</h2>")][:15],
        "ldjson": len(g(r"application/ld\+json")),
        "images": len(imgs), "images_no_alt": len([i for i in imgs if not re.search(r'alt=["\'][^"\']+', i)]),
        "canonical": (g(r'<link[^>]+rel=["\']canonical["\'][^>]*>') or [None])[0],
        "html_kb": len(html) // 1024,
        # numărul de apariții: platforma reală are de obicei zeci; verifică vizual subsolul și meta generator
        "platform_hints": {k: len(re.findall(k, html, re.I)) for k in ["sellavi", "merchantpro", "gomag", "cdn.shopify", "wp-content", "woocommerce", "catalog/view", "prestashop", "wixstatic", "squarespace", "webflow"] if re.search(k, html, re.I)},
        "generator": (g(r'<meta[^>]+name=["\']generator["\'][^>]*content=["\']([^"\']*)') or [None])[0],
        "double_encoded": bool(re.search(r"&amp;[a-z]+;", html)),
    }

def contrast(a, b):
    def L(c):
        r = [(v / 255) / 12.92 if v / 255 <= 0.03928 else ((v / 255 + 0.055) / 1.055) ** 2.4 for v in c]
        return 0.2126 * r[0] + 0.7152 * r[1] + 0.0722 * r[2]
    x, y = sorted([L(a), L(b)], reverse=True)
    return round((x + 0.05) / (y + 0.05), 2)

async def main(url, out):
    os.makedirs(out, exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
    data = {"url": url, "seo": seo(html)}
    async with async_playwright() as p:
        b = await p.chromium.launch()
        m = await b.new_context(viewport={"width": 393, "height": 852}, device_scale_factor=2, is_mobile=True, has_touch=True, user_agent=UA)
        pg = await m.new_page()
        await pg.goto(url, wait_until="networkidle", timeout=60000); await pg.wait_for_timeout(2500)
        await pg.screenshot(path=f"{out}/m_fold.png")
        for t in ["Acceptă tot", "Accept toate", "Accept", "Sunt de acord", "Accepta", "Acceptă", "OK", "Allow all", "Accept all"]:
            try:
                await pg.get_by_role("button", name=t, exact=True).first.click(timeout=1200); break
            except Exception:
                pass
        await pg.wait_for_timeout(800)
        await pg.screenshot(path=f"{out}/m_fold_clean.png")
        info = await pg.evaluate("""()=>{
          const rgb=s=>(s.match(/\\d+/g)||[]).slice(0,3).map(Number);
          const H=document.documentElement.scrollHeight;
          const price=[...document.querySelectorAll('*')].find(e=>e.childElementCount==0&&/\\d+[.,]\\d{2}\\s*(lei|ron)/i.test(e.textContent)&&e.getBoundingClientRect().height>0);
          const card=price?price.closest('li,article,div[class*=product],div[class*=item]'):null;
          const name=card?[...card.querySelectorAll('a,h2,h3,h4,p,span,div')].find(e=>e.childElementCount==0&&e.textContent.trim().length>6&&!/lei|ron|coș|cos|cart/i.test(e.textContent)):null;
          const btn=[...document.querySelectorAll('button,a')].find(e=>/(adaug|coș|cos|cart|cumpăr)/i.test(e.textContent)&&e.getBoundingClientRect().height>0);
          const st=e=>{if(!e)return null;const s=getComputedStyle(e);return {color:rgb(s.color),bg:rgb(s.backgroundColor),bgRaw:s.backgroundColor,font:s.fontFamily.slice(0,60),size:s.fontSize,text:e.textContent.trim().slice(0,60)}};
          const links=[...document.querySelectorAll('a[href]')].map(a=>a.href).filter(h=>h.startsWith(location.origin));
          return {H, firstPriceY: price?Math.round(price.getBoundingClientRect().top+scrollY):null, name:st(name), btn:st(btn), body:st(document.body),
                  hero:(document.querySelector('h1,h2')||{}).textContent?.trim().slice(0,120), links:[...new Set(links)].slice(0,80)};}""")
        data["mobile"] = info
        if info.get("firstPriceY"):
            data["screens_to_first_price"] = round(info["firstPriceY"] / 852, 1)
        if info.get("name") and info["name"]["color"]:
            data["contrast_product_name"] = contrast(info["name"]["color"], (255, 255, 255))
        if info.get("btn") and info["btn"]["bg"] and "0, 0, 0, 0" not in info["btn"]["bgRaw"]:
            data["contrast_button_bg_vs_white"] = contrast(info["btn"]["bg"], (255, 255, 255))
            data["contrast_button_text"] = contrast(info["btn"]["color"], info["btn"]["bg"])
        await pg.evaluate("window.scrollTo(0,400)"); await pg.wait_for_timeout(600)
        await pg.screenshot(path=f"{out}/m_benefits.png")
        await pg.screenshot(path=f"{out}/m_full.png", full_page=True)
        prod = [l for l in info["links"] if re.search(r"/(produs|product|p)/|-\d+\.html|set-|/products/[^/]+/[^/]+", l)] or info["links"][5:6]
        if prod:
            try:
                await pg.goto(prod[0], wait_until="networkidle", timeout=45000); await pg.wait_for_timeout(1500)
                await pg.screenshot(path=f"{out}/m_pdp.png"); data["pdp_url"] = prod[0]
                data["pdp_text"] = (await pg.evaluate("document.body.innerText"))[:1500]
            except Exception as e:
                data["pdp_error"] = str(e)
        d = await b.new_context(viewport={"width": 1440, "height": 900})
        dp = await d.new_page(); await dp.goto(url, wait_until="networkidle", timeout=60000); await dp.wait_for_timeout(2000)
        await dp.screenshot(path=f"{out}/d_fold.png")
        await b.close()
    json.dump(data, open(f"{out}/date.json", "w"), ensure_ascii=False, indent=2)
    print(json.dumps({k: v for k, v in data.items() if k not in ("pdp_text",)}, ensure_ascii=False)[:3000])

if __name__ == "__main__":
    asyncio.run(main(sys.argv[1], sys.argv[2]))
