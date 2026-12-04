#!/usr/bin/env python3
"""Build the library's preview pages.

  python3 studio/library/tools/demo.py [--theme PATH_TO_THEME.css] [--skin "shape=pill depth=hard ..."] [--out DIR]

Writes, under DIR (default studio/library/preview/):
  sections/<name>.html  one real page per section: nav, the section, footer, with the theme, core and that section's CSS and JS
                        inlined. Behaviour (sticky steps, the film that grows, tabs, sliders) works here, exactly as on a site.
  index.html            every section in order, each in a frame that sizes itself to its page.
Images point at ../assets/ (the library's placeholders), so keep preview/ beside assets/.
--theme swaps the neutral theme for a client's theme file, to see the library in that brand.
The skin comes from the theme's "skin:" line (see themes/template.css) and goes on <body> as attributes;
--skin overrides any of its layers.
"""
import json, re, sys, pathlib, shutil

LIB = pathlib.Path(__file__).resolve().parent.parent
read = lambda p: pathlib.Path(p).read_text(encoding='utf-8')
args = sys.argv[1:]
theme = pathlib.Path(args[args.index('--theme') + 1]) if '--theme' in args else LIB / 'themes' / 'neutral.css'
out = pathlib.Path(args[args.index('--out') + 1]) if '--out' in args else LIB / 'preview'
(out / 'sections').mkdir(parents=True, exist_ok=True)

index = json.loads(read(LIB / 'sections.json'))
by = {s['name']: s for s in index}
order = [s for s in index if s['name'] not in ('nav', 'footer')]

theme_css = read(theme)
SKIN = dict(shape='round', stroke='hair', depth='soft', fill='solid', type='semibold', density='regular', motion='smooth', focus='ring')
m = re.search(r'skin:\s*([^\n*]+)', theme_css)
for src in ([m.group(1)] if m else []) + ([args[args.index('--skin') + 1]] if '--skin' in args else []):
    SKIN.update(kv.split('=', 1) for kv in src.split() if '=' in kv)
skin_attrs = 'data-skin ' + ' '.join(f'data-{k}="{v}"' for k, v in SKIN.items())
imports = ''.join(re.findall(r'@import url\("[^"]*"\);\n?', theme_css))
theme_css = re.sub(r'@import url\("[^"]*"\);\n?', '', theme_css)
C = LIB / 'components'
shared = [read(LIB / 'tokens/base.css'), theme_css, read(LIB / 'core.css'), read(C / 'skin/skin.css'), read(C / 'buttons/buttons.css'),
          read(C / 'skin/library.css'), read(LIB / 'sections/footer/section.css')]
nav = read(LIB / 'sections/nav/section.html').replace('src="assets/', 'src="../../assets/')
footer = read(LIB / 'sections/footer/section.html').replace('src="assets/', 'src="../../assets/')
core_js = read(LIB / 'core.js') + '\n' + read(C / 'buttons/buttons.js') + '\n' + read(C / 'skin/skin.js')

# Each frame reports its height to the index page, so the index shows every section at full height.
REPORT = '''(function(){if(parent===window)return;function send(){parent.postMessage({lib:location.pathname.split('/').pop(),h:document.documentElement.scrollHeight},'*')}
addEventListener('load',send);new ResizeObserver(send).observe(document.body)})();'''

def page(s, framed):
    d = LIB / 'sections' / s['name']
    html = read(d / 'section.html').replace('src="assets/', 'src="../../assets/').replace('url("assets/', 'url("../../assets/')
    css = shared + [read(d / 'section.css').replace('url("assets/', 'url("../../assets/')]
    js = [core_js] + ([read(d / 'section.js')] if (d / 'section.js').exists() else []) + [REPORT]
    # The nav turns into the pill at the page's third section; on a one-section page, at the section itself.
    n = nav.replace('data-capsule-at="#hm-03"', f'data-capsule-at="#{s["id"]}"' if s.get('id') else '')
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{s["name"]} section</title>
<meta name="description" content="{s["what"]}">
<style>
{imports}{chr(10).join(css)}
</style>
</head>
<body {skin_attrs}>
{n}
<main id="main">
{html}
</main>
{footer}
{''.join(f'<script>{j}</script>' + chr(10) for j in js)}
</body>
</html>
'''

for s in order:
    (out / 'sections' / f'{s["name"]}.html').write_text(page(s, True), encoding='utf-8')

groups = []
for s in order:
    if not groups or groups[-1][0] != s['group']:
        groups.append((s['group'], []))
    groups[-1][1].append(s)

rows = []
for g, items in groups:
    rows.append(f'<h2 class="g">{g}</h2>')
    for s in items:
        rows.append(f'''<article class="s" id="{s["name"]}">
  <header><h3>{s["name"]}</h3><p>{s["what"]}</p><a href="sections/{s["name"]}.html">Open on its own page</a></header>
  <iframe src="sections/{s["name"]}.html" title="{s["name"]} section" loading="lazy" data-lib="{s["name"]}.html"></iframe>
</article>''')

toc = ''.join(f'<li><a href="#{s["name"]}">{s["name"]}</a></li>' for s in order)
(out / 'index.html').write_text(f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Section library</title>
<meta name="description" content="Every section in the studio library, each on a real page in the current theme.">
<style>
:root{{--bg:#f6f5f2;--ink:#161513;--muted:#55524c;--rule:#dcd9d1;color-scheme:light}}
@media (prefers-color-scheme:dark){{:root:not([data-theme="light"]){{--bg:#161513;--ink:#f6f5f2;--muted:#b4b0a8;--rule:#34312d}}}}
:root[data-theme="dark"]{{--bg:#161513;--ink:#f6f5f2;--muted:#b4b0a8;--rule:#34312d}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.5 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}}
.top{{padding:48px 16px 24px;max-width:1312px;margin:0 auto}}
.top h1{{font:600 clamp(28px,5vw,44px)/1.1 Georgia,serif;margin:0 0 12px;letter-spacing:-.01em}}
.top p{{margin:0;max-width:60ch;color:var(--muted)}}
.toc{{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:24px 0 0}}
.toc a{{display:inline-block;padding:6px 12px;border:1px solid var(--rule);border-radius:999px;color:var(--ink);text-decoration:none;font-size:14px}}
.toc a:hover{{border-color:var(--ink)}}
.g{{font:600 13px/1.2 ui-monospace,Menlo,monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:56px auto 0;padding:0 16px;max-width:1312px}}
.s{{margin:16px 0 0;border-top:1px solid var(--rule)}}
.s header{{display:flex;flex-wrap:wrap;gap:4px 16px;align-items:baseline;padding:12px 16px;max-width:1312px;margin:0 auto}}
.s h3{{margin:0;font:600 16px/1.3 ui-monospace,Menlo,monospace}}
.s p{{margin:0;color:var(--muted);flex:1 1 320px}}
.s header a{{color:var(--ink);font-size:14px}}
.s iframe{{display:block;width:100%;height:900px;border:0;background:#fff}}
</style>
</head>
<body>
<div class="top">
<h1>Section library</h1>
<p>{len(order)} sections, each on a real page with the nav and footer, in the {theme.stem} theme (skin: {' '.join(f"{k}={v}" for k, v in SKIN.items())}). Copy and photos are placeholders that say what goes there. Open any section on its own page to see its motion and scroll behaviour.</p>
<ul class="toc">{toc}</ul>
</div>
{chr(10).join(rows)}
<script>
addEventListener('message',function(e){{if(!e.data||!e.data.lib)return;var f=document.querySelector('iframe[data-lib="'+e.data.lib+'"]');if(f)f.style.height=Math.max(200,e.data.h)+'px'}});
</script>
</body>
</html>
''', encoding='utf-8')
old = LIB / 'demo.html'
if old.exists():
    old.unlink()
print(f'wrote {out}/index.html and {len(order)} section pages')
