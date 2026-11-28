import json, sys, time, os
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8817'
OUT = sys.argv[2] if len(sys.argv) > 2 else '/home/yogik/.hermes/cache/scratch/demo-lamaran/v2'
os.makedirs(OUT, exist_ok=True)
ROUTES = ['/', '/menu/', '/cerita/', '/galeri/', '/kontak/', '/proses/']
GUARD = 'a.btn, button.btn, [data-cta], .chip, .car-btn, input, textarea, select, .tile, .foot-links a'

OVERLAP_JS = """(sel) => {
  const g = document.querySelector('.guide');
  if (!g || g.hasAttribute('data-tucked')) return {guide: !!g, tucked: g ? g.hasAttribute('data-tucked') : null, hits: []};
  const parts = [g.querySelector('.guide-fig'), g.querySelector('.guide-bubble')].filter(p => p && getComputedStyle(p).visibility !== 'hidden');
  const vh = innerHeight; const hits = [];
  document.querySelectorAll(sel).forEach(el => {
    if (g.contains(el)) return;
    const r = el.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > vh) return;
    const cs = getComputedStyle(el); if (cs.visibility === 'hidden') return;
    for (const p of parts) { const q = p.getBoundingClientRect();
      if (r.left < q.right && r.right > q.left && r.top < q.bottom && r.bottom > q.top)
        hits.push((el.innerText || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 40) + ' @' + Math.round(scrollY)); }
  });
  return {guide: true, tucked: false, hits};
}"""

res = {'runs': [], 'errors': []}
with sync_playwright() as p:
    b = p.chromium.launch()
    def ctx(w, reduce=False):
        mobile = w < 800
        return b.new_context(viewport={'width': w, 'height': 844 if mobile else 800}, is_mobile=mobile, has_touch=mobile,
                             device_scale_factor=2 if mobile else 1, reduced_motion='reduce' if reduce else 'no-preference')
    for reduce in (False, True):
        for w in (1366, 390):
            c = ctx(w, reduce)
            for r in ROUTES:
                pg = c.new_page()
                errs = []
                pg.on('console', lambda m, errs=errs: errs.append(m.text) if m.type == 'error' else None)
                pg.on('pageerror', lambda e, errs=errs: errs.append(str(e)))
                resp = pg.goto(BASE + r, wait_until='load')
                pg.wait_for_timeout(2600)
                info = pg.evaluate("""() => ({sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
                  motion: document.documentElement.classList.contains('motion-ok'), guide: !!document.querySelector('.guide'),
                  bubble: (document.querySelector('.guide-bubble')||{}).innerText || null, h: document.documentElement.scrollHeight})""")
                hits = []
                y = 0
                while y < info['h']:
                    pg.evaluate(f'window.scrollTo(0,{y})')
                    pg.wait_for_timeout(260)
                    o = pg.evaluate(OVERLAP_JS, GUARD)
                    hits += o['hits']
                    y += 380
                    info['h'] = pg.evaluate('document.documentElement.scrollHeight')
                if r == '/' and reduce:
                    info['chapVisible'] = pg.evaluate("[...document.querySelectorAll('.chap')].map(e=>getComputedStyle(e).opacity)")
                run = {'route': r, 'w': w, 'reduce': reduce, 'status': resp.status, 'overflow': info['sw'] - info['cw'], 'motion': info['motion'],
                       'guide': info['guide'], 'bubble0': (info['bubble'] or '')[:60], 'overlaps': sorted(set(hits))[:8], 'errors': errs[:5]}
                if r == '/' and reduce: run['chap'] = info['chapVisible']
                res['runs'].append(run)
                print(json.dumps(run, ensure_ascii=False))
                pg.close()
            c.close()

    # Screenshots + interaction tests
    c = ctx(1366)
    pg = c.new_page()
    pg.goto(BASE + '/'); pg.wait_for_timeout(3000)
    pg.screenshot(path=f'{OUT}/desktop-home.png')
    pg.evaluate('window.scrollTo(0, 700)'); pg.wait_for_timeout(1400)
    pg.screenshot(path=f'{OUT}/desktop-home-hero-scrub.png')
    pg.evaluate('window.scrollTo(0, 1500)'); pg.wait_for_timeout(1400)
    pg.screenshot(path=f'{OUT}/desktop-home-hero-scrub2.png')
    # page transition via nav
    pg.click('.nav-desktop a[href="/menu/"]'); pg.wait_for_timeout(150)
    curtain = pg.evaluate("!!document.querySelector('.curtain')")
    pg.wait_for_timeout(1500)
    print('transition', pg.url, 'curtain', curtain)
    pg.click('.chip:has-text("Minuman")'); pg.wait_for_timeout(900)
    n = pg.evaluate("document.querySelectorAll('.pgrid > li').length")
    print('filter minuman ->', n)
    pg.screenshot(path=f'{OUT}/desktop-menu-filter.png')
    pg.goto(BASE + '/galeri/'); pg.wait_for_timeout(2000)
    pg.click('.tile >> nth=0'); pg.wait_for_timeout(900)
    print('lightbox', pg.evaluate("!!document.querySelector('.lb')"))
    pg.screenshot(path=f'{OUT}/desktop-galeri-lightbox.png')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(700)
    print('lightbox closed', not pg.evaluate("!!document.querySelector('.lb')"))
    # guide toggle + reaction
    pg.goto(BASE + '/'); pg.wait_for_timeout(2600)
    pg.click('.guide-char'); pg.wait_for_timeout(600)
    print('reaction bubble:', pg.evaluate("(document.querySelector('.guide-bubble')||{}).innerText"))
    pg.click('.guide-close'); pg.wait_for_timeout(400)
    print('after close pill:', pg.evaluate("!!document.querySelector('.guide-pill')"), 'pressed', pg.get_attribute('.tour-toggle', 'aria-pressed'))
    pg.click('.tour-toggle'); pg.wait_for_timeout(400)
    print('after toggle guide:', pg.evaluate("!!document.querySelector('.guide')"))
    c.close()

    c = ctx(390)
    pg = c.new_page()
    pg.goto(BASE + '/'); pg.wait_for_timeout(2800)
    pg.screenshot(path=f'{OUT}/mobile-home-bubble.png')
    pg.screenshot(path=f'{OUT}/mobile-home-full.png', full_page=True)
    pg.click('.burger'); pg.wait_for_timeout(600)
    print('menu open', pg.is_visible('#mobile-menu'))
    pg.screenshot(path=f'{OUT}/mobile-menu-open.png')
    pg.click('#mobile-menu a[href="/proses/"]'); pg.wait_for_timeout(1800)
    print('menu nav ->', pg.url, 'menu closed', not pg.is_visible('#mobile-menu'))
    pg.evaluate('window.scrollTo(0, 900)'); pg.wait_for_timeout(1500)
    pg.screenshot(path=f'{OUT}/mobile-proses.png')
    pg.goto(BASE + '/menu/'); pg.wait_for_timeout(2600)
    pg.screenshot(path=f'{OUT}/mobile-menu-page.png')
    pg.goto(BASE + '/kontak/'); pg.wait_for_timeout(2000)
    pg.click('button[type=submit]'); pg.wait_for_timeout(500)
    print('form errors', pg.evaluate("document.querySelectorAll('.err').length"), 'focused', pg.evaluate('document.activeElement.name'))
    c.close()
    c = ctx(390, True)
    pg = c.new_page()
    pg.goto(BASE + '/'); pg.wait_for_timeout(2800)
    pg.screenshot(path=f'{OUT}/mobile-home-reduced.png')
    c.close()
    b.close()
json.dump(res, open(f'{OUT}/qa.json', 'w'), ensure_ascii=False, indent=1)
