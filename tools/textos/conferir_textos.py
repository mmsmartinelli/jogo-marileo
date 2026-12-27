# Confere js/textos.js: toda frase nos dois idiomas, mesmas variáveis, nada faltando nem sobrando. Uso: python3 tools/textos/conferir_textos.py .
import re, json, sys, pathlib
R = pathlib.Path(sys.argv[1]); src = (R/'js/textos.js').read_text()
T = json.loads('{' + re.sub(r'^\s*//.*$', '', re.search(r'// TEXTOS-INICIO\n(.*?)// TEXTOS-FIM', src, re.S).group(1), flags=re.M) + '}')
err = []
# chaves repetidas somem no JSON: conta no texto
ks = re.findall(r'^  "([\w.]+)": \[', src, re.M); 
if len(ks) != len(set(ks)): err.append(('repetidas', [k for k in set(ks) if ks.count(k) > 1]))
for k, v in T.items():
    if len(v) != 2 or not v[0] or not v[1]: err.append(('falta idioma', k)); continue
    if isinstance(v[0], list):
        if len(v[0]) != len(v[1]) or not all(v[1]): err.append(('lista diferente', k))
    else:
        if set(re.findall(r'\{\w+\}', v[0])) != set(re.findall(r'\{\w+\}', v[1])): err.append(('variáveis diferentes', k))
        if sorted(re.findall(r'</?\w+', v[0])) != sorted(re.findall(r'</?\w+', v[1])): err.append(('html diferente', k))
code = '\n'.join(p.read_text() for p in R.glob('js/**/*.js') if p.name != 'textos.js')
html = (R/'index.html').read_text()
used = set(re.findall(r"\b(?:t|tx|frase)\('([\w.]+)'", code)) | set(re.findall(r'data-i18n(?:-\w+)?="([\w.]+)"', html))
used |= set(re.findall(r"'((?:diff|daily|res|ch|ad)\.[\w]+)'", code))
dyn = ('mode.', 'cup.', 'pod.medal')
for u in used:
    if u not in T: err.append(('usada e não existe', u))
for k in T:
    if k not in used and not k.startswith(dyn): err.append(('sem uso', k))
# português do index.html = português do arquivo
for m in re.finditer(r'<(\w+)[^<>]*\sdata-i18n="([\w.]+)"[^<>]*>(.*?)</\1>', html, re.S):
    if m.group(3) != T[m.group(2)][0]: err.append(('html diferente do arquivo', m.group(2), m.group(3)[:60]))
print(len(T), 'chaves;', len(used), 'usadas no código;', 'ERROS:' if err else 'sem erros'); [print('  ', e) for e in err]
