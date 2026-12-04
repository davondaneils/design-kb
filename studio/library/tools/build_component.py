"""Build one self-contained preview page for a component: python3 tools/build_component.py buttons
Inlines the <!--INLINE-CSS:path--> and <!--INLINE-JS:path--> markers in components/<name>/index.html
and writes preview/components/<name>.html (preview/ is not committed)."""
import pathlib, re, sys
lib = pathlib.Path(__file__).resolve().parent.parent
name = sys.argv[1] if len(sys.argv) > 1 else 'buttons'
src = lib / 'components' / name / 'index.html'
html = src.read_text()
def css(m): return '<style>\n' + (src.parent / m.group(1)).read_text() + '\n</style>'
def js(m): return '<script>\n' + (src.parent / m.group(1)).read_text() + '\n</script>'
html = re.sub(r'<!--INLINE-CSS:([^>]+)-->', css, html)
html = re.sub(r'<!--INLINE-JS:([^>]+)-->', js, html)
out = lib / 'preview' / 'components' / f'{name}.html'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(html)
print('wrote', out)
