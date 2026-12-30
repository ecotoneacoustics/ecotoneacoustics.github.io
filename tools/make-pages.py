#!/usr/bin/env python3
"""Builds every page of the website from the templates in tools/pages and the content in content/.
    python3 tools/make-pages.py
Change the texts of a page in tools/pages/NAME.html, projects in content/projects.json, address, phone and links in content/site.json, then run this.
Files called index.html are written by this script: changes made in them directly are lost with the next run."""
import gzip, html, json, pathlib, re, struct
root = pathlib.Path(__file__).resolve().parent.parent; T = root/'tools/pages'; site = json.loads((root/'content/site.json').read_text()); projects = [p for p in json.loads((root/'content/projects.json').read_text())['projects'] if not p.get('hidden')]
esc = lambda s: html.escape(s, quote=True); read = lambda n: (T/f'{n}.html').read_text()
old = root/'index.html'; version = (re.search(r'data-version="([^"]*)"', old.read_text()) or [0, '0'])[1] if old.exists() else '0'
NAV = [('home', 'Home', ''), ('about', 'About Us', 'about/'), ('services', 'Services', 'services/'), ('products', 'Products', 'products/'), ('projects', 'Projects', 'projects/'), ('vr', 'VR Visualisation', 'vr-visualisation/'), ('contact', 'Contact Us', 'contact/')]
SERVICES = {s['id']: s for s in site['services']}; by_slug = {p['slug']: p for p in projects}

# ---------------------------------------------------------------- pieces that a template can ask for
def arguments(s): return {k: a if a else b for k, a, b in re.findall(r'([\w-]+)=(?:"([^"]*)"|(\S+))', s)}
def model(name):
    raw = gzip.decompress((root/f'assets/models/bench/{name}.bin.gz').read_bytes()); n = struct.unpack('<I', raw[:4])[0]; return json.loads(raw[4:4+n])
FACES = [('timber', 'Grooved timber'), ('holes', 'Perforated timber'), ('fabric', 'Fabric'), ('woodwool', 'Woodwool'), ('felt', 'Felt')]
def bench(a):
    """[[bench model=trio id=trio class=wide alt="..."]]: a place for a 3D model, with the picture that stands there until it is loaded"""
    m = a['model']; face = a.get('face'); data = ''.join(f' data-{k}="{esc(a[k])}"' for k in ('model', 'face', 'way', 'span', 'stops', 'yaw', 'pitch', 'zoom', 'shift', 'dark', 'p', 'sway', 'most') if k in a); still = f'assets/images/bench/{m}{"-"+face if face else ""}.webp'
    dots = '' if a.get('dots') == 'no' else '<div class="bench-dots" aria-hidden="true"></div>'; slide = '' if a.get('slider') == 'no' else f'<label class="bench-way"><span>{esc(a.get("from", "Together"))}</span><input type="range" min="0" max="100" value="{0 if a.get("way") == "none" else 100}" aria-label="{esc(a.get("does", "Take the model apart"))}"><span>{esc(a.get("to", "Apart"))}</span></label>'
    return f'<div class="bench {a.get("class", "")}" id="{a.get("id", m)}"{data}><img class="bench-still" src="@/{still}" alt="{esc(a.get("alt", ""))}" width="{a.get("w", 1200)}" height="{a.get("h", 900)}" {"fetchpriority=high" if a.get("eager") else "loading=lazy"} decoding="async"><canvas class="bench-view" aria-hidden="true"></canvas>{dots}{slide}</div>'
def parts(a):
    """[[parts model=trio for=trio only="0 1 2"]]: the numbered list of the parts of a model, or of some of them"""
    P = model(a['model'])['parts']; q, n, shared = [], 0, 0
    for i, p in enumerate(P):
        if not p.get('label'): continue
        if p.get('group') and shared: k = shared                      # the faces of a wall panel take turns in one place, so they share a number
        else: n += 1; k = n; shared = n if p.get('group') else shared
        if 'only' not in a or str(i) in a['only'].split(): q.append((k, i, p['label'], p.get('group')))
    show = a.get('face', 'timber'); return f'<ol class="bench-parts {a.get("class", "")}" data-for="{a.get("for", a["model"])}">'+''.join(f'<li{" hidden" if g and g != show else ""}><button type="button" data-part="{i}" aria-pressed="false"><b>{k}</b>{esc(l)}</button></li>' for k, i, l, g in q)+'</ol>'
def faces(a): return f'<div class="bench-faces" data-for="{a["for"]}" role="group" aria-label="Face of the wall panel">'+''.join(f'<button type="button" data-face="{k}" aria-pressed="{"true" if k == a.get("face", "timber") else "false"}"><i class="face-{k}"></i>{l}</button>' for k, l in FACES)+'</div>'
def photo(n, sizes='100vw', alt='', eager=False, cls=''):
    w, h = site['photos'][str(n)]; at = site.get('photoFocus', {}).get(str(n)); focus = f' style="object-position: {at}"' if at else ''; return f'<img{f" class={cls}" if cls else ""} src="@/assets/images/projects/{n}.webp" srcset="@/assets/images/projects/{n}-s.webp 760w, {f"@/assets/images/projects/{n}-m.webp 1280w, " if w > 1280 else ""}@/assets/images/projects/{n}.webp {w}w" sizes="{sizes}" alt="{esc(alt)}" width="{w}" height="{h}"{focus} {"fetchpriority=high" if eager else "loading=lazy"} decoding="async">'
def related(a):
    """[[related of=acoustics]]: up to two projects in which this service can be seen, chosen in seenIn in content/site.json"""
    q = [by_slug[s] for s in site['seenIn'].get(a['of'], []) if s in by_slug] or [p for p in projects if a['of'] in p['services']][:2]
    if not q: return ''
    return '<div class="seen-in"><h3>Seen in</h3><ul>'+''.join(f'<li><a href="@/projects/{p["slug"]}/"><i>{photo(p["photos"][0]["n"], "120px", "")}</i><span>{esc(p["title"])}<small>{esc(p["kind"])}</small></span></a></li>' for p in q)+'</ul></div>'
def ask(a): s = SERVICES[a['of']]; return f'<a class="button" href="@/contact/?for={s["id"]}"><span>{esc(a.get("text") or s["ask"])}</span></a>'
def asklink(a): s = SERVICES[a['of']]; return f'<a class="link" href="@/contact/?for={s["id"]}">{esc(a.get("text") or s["ask"])}</a>'
def sample(a):
    """a small line that says the pictures are samples, until sampleImages in content/site.json is false"""
    return f'<p class="sample {a.get("class", "")}">{esc(a["text"])}</p>' if site.get('sampleImages') else ''
def missing(what): return f'<span class="to-come">{esc(what)}</span>' if site['showMissing'] else ''
def works(a):
    """six projects on the landing page"""
    out = []
    for i, slug in enumerate(site['landingProjects']):
        p = by_slug[slug]; q = p['photos'][0]
        out.append(f'        <figure class="work work-{i+1}">\n          <a href="projects/{slug}/">\n            <div class="frame" data-frame>{photo(q["n"], f"(max-width: 760px) 100vw, {(67, 34, 50, 34, 42, 59)[i % 6]}vw", q["alt"])}</div>\n            <figcaption><b>{esc(p["title"])}</b><span>{esc(p["kind"])}</span></figcaption>\n          </a>\n        </figure>')
    return '\n'.join(out)
def folio(a):
    """the portfolio: every project, large and small"""
    out = []
    for i, p in enumerate(projects):
        q = p['photos'][0]
        out.append(f'''        <li class="piece {p["size"]}" data-kind="{esc(p["kind"])}">
          <a href="{p["slug"]}/">
            <div class="frame" data-frame style="--r:{p.get("ratio", "16 / 9")}">{photo(q["n"], f"(max-width: 760px) 100vw, {round(int(p['size'].split()[0][1:])/12*100)}vw", q["alt"], i == 0)}</div>
            <h2>{esc(p["title"])}</h2>
            <p>{esc(p["kind"])}<span>{esc(p["materials"][0])}</span></p>{f"<p class=piece-where>{esc(p['location'])}</p>" if p.get("location") else ""}
          </a>
        </li>''')
    return '\n'.join(out)
def filters(a):
    kinds = list(dict.fromkeys(p['kind'] for p in projects)); return ''.join(f'<button type="button" data-kind="{esc(k)}" aria-pressed="false">{esc(k)} <small>{sum(p["kind"] == k for p in projects)}</small></button>' for k in kinds)
def chips(a): return ''.join(f'<label><input type="checkbox" name="need" value="{esc(s["name"])}" data-id="{s["id"]}"><span>{esc(s["short"])}</span></label>' for s in site['services'])
def titles(a): return json.dumps({p['slug']: p['title'] for p in projects}, ensure_ascii=False)
ARROW = '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 9h13M10 4l5 5-5 5"/><path d="M2 9h13M10 4l5 5-5 5"/></svg>'
def wide(a):
    """[[wide n=ceilings alt="..."]]: the large picture of a service, assets/images/services/large/NAME.webp and NAME-m.webp"""
    f = f'@/assets/images/services/large/{a["n"]}'; w, h = webp_size(root/f'assets/images/services/large/{a["n"]}.webp'); return f'<img src="{f}.webp" srcset="{f}-m.webp 960w, {f}.webp {w}w" sizes="{a.get("sizes", "100vw")}" alt="{esc(a.get("alt", ""))}" width="{w}" height="{h}" loading="lazy" decoding="async">'
def webp_size(f):
    b = f.read_bytes()[:40]; k = b[12:16]
    if k == b'VP8X': return 1+int.from_bytes(b[24:27], 'little'), 1+int.from_bytes(b[27:30], 'little')
    if k == b'VP8L': n = int.from_bytes(b[21:25], 'little'); return 1+(n & 0x3FFF), 1+(n >> 14 & 0x3FFF)
    return int.from_bytes(b[26:28], 'little') & 0x3FFF, int.from_bytes(b[28:30], 'little') & 0x3FFF
def looks(a):
    """the pictures behind the list of services: the first at once, the others when they are asked for"""
    return ''.join(f'<img {"" if i == 0 else "data-"}src="@/assets/images/services/large/{s["id"]}-m.webp" alt="" width="960" height="540" decoding="async"{" class=on fetchpriority=high" if i == 0 else ""}>' for i, s in enumerate(site['services']))
SHOP = dict(acoustics='panels', panelling='panels', ceilings='ceilings', flooring='carpets', partitions='more', insulation='more', doors='more')
def more(a):
    """[[more of=ceilings]]: the links under a service: to its products, and to the enquiry"""
    k = a['of']; s = SERVICES[k]; shop = f'<a class="link" href="@/products/#{SHOP[k]}">See the products</a>' if k in SHOP else f'<a class="link" href="@/projects/">See projects</a>' if k in ('auditoriums', 'interiors') else ''
    return f'<div class="actions">{shop}<a class="link" href="@/contact/?for={k}">{esc(s["ask"])}</a></div>'
def slices(a):
    """one room in several finishes, side by side: assets/images/vr/cut-1.webp and so on, taken on the VR page"""
    L = sorted((root/'assets/images/vr').glob('cut-?.webp')); alts = site.get('cutAlts', [])
    return '\n'.join(f'        <img src="@/assets/images/vr/{f.name}" srcset="@/assets/images/vr/{f.stem}-m.webp 960w, @/assets/images/vr/{f.name} 1920w" sizes="100vw" alt="{esc(alts[i] if i < len(alts) else "")}" width="1920" height="1080" loading="lazy" decoding="async">' for i, f in enumerate(L))+'\n'+''.join('<i aria-hidden="true"></i>' for f in L[1:])
def index(a): return ''.join(f'<li><a href="#{s["id"]}">{esc(s["name"])}</a></li>' for s in site['services'])
def clients(a): return (T/'_clients.html').read_text()
def names(a):
    """the wall of client logos on the About page: 36 panels in two rows around the visitor, from tools/pages/_clients.html"""
    L = re.findall(r'--x:(\d+);--y:(\d+)"><span role="img" aria-label="([^"]*)"', (T/'_clients.html').read_text()); half = (len(L)+1)//2
    return '\n'.join(f'          <li style="--i:{i % half};--row:{i//half};--x:{x};--y:{y}"><span role="img" aria-label="{n}"></span></li>' for i, (x, y, n) in enumerate(L))
def plan(a): return (T/'_plan.svg').read_text()
RANGE = json.loads((root/'content/products.json').read_text()); GOODS = {p['id']: p for p in RANGE['products']}
def range_(a):
    """what the VR page has to know about the products"""
    return json.dumps(dict(categories=[dict(id=c['id'], name=c['name']) for c in RANGE['categories']], products=[{k: p[k] for k in ('id', 'cat', 'name', 'picture', 'finishes')} for p in RANGE['products']]), ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/').replace('[[', '[ [')
KINDS = {c['id']: c['name'] for c in RANGE['categories']}
def goods_picture(p, f, sizes, alt='', eager=False, cls=''):
    """a finish of a product: assets/images/products/card is 640 wide, large 1120"""
    n = f'{p["picture"]}-{f["id"]}.webp'; return f'<img{f" class={cls}" if cls else ""} src="@/assets/images/products/card/{n}" srcset="@/assets/images/products/card/{n} 640w, @/assets/images/products/large/{n} 1120w" sizes="{sizes}" alt="{esc(alt)}" width="640" height="480" {"" if eager else "loading=lazy "}decoding="async">'
def shelves(a):
    """[[shelves]]: all products, category by category"""
    out = []; F = lambda p: next((f for f in p['finishes'] if f['id'] == p.get('first')), p['finishes'][0])
    for c in RANGE['categories']:
        out.append(f'      <section class="shelf wrap" id="{c["id"]}" data-cat="{c["id"]}">\n        <header class="shelf-head"><h2>{esc(c["name"])}</h2><p>{esc(c["line"])}</p></header>\n        <ul class="goods">')
        for p in (q for q in RANGE['products'] if q['cat'] == c['id']):
            f = F(p); deep = next((o for o in p['options'] if o['unit'] == 'mm' and all(re.fullmatch(r'[\d.]+', str(v)) for v in o['values'])), None) if p.get('depth') else None; mid = deep['values'][len(deep['values'])//2] if deep else None
            swatches = ''.join(f'<button type="button" data-finish="{q["id"]}" aria-pressed="{"true" if q is f else "false"}" aria-label="{esc(q["name"])}" title="{esc(q["name"])}" style="--c:{q["colour"]}"></button>' for q in p['finishes']) if len(p['finishes']) > 1 else ''
            depth = f'<div class="good-depth" role="group" aria-label="{esc(deep["label"])}">'+''.join(f'<button type="button" data-depth="{v}" aria-pressed="{"true" if v == mid else "false"}">{v}</button>' for v in deep['values'])+'<span>mm</span></div>' if deep else ''
            out.append(f'''          <li class="good" id="{p["id"]}" data-finish="{f["id"]}"{f' data-depth="{mid}" style="--mm:{mid};--most:{deep["values"][-1]}"' if deep else ""}>
            <a class="good-pic" href="@/assets/brochures/{p["id"]}.pdf" data-view tabindex="-1" aria-hidden="true">{goods_picture(p, f, "(max-width: 760px) 100vw, 50vw")}<i class="good-edge" style="--c:{f["colour"]}"></i></a>
            <div class="good-name"><h3>{esc(p["name"])}</h3><p>{esc(p["line"])}</p></div>
            <div class="good-ways">{f'<div class="good-finish" role="group" aria-label="Finish">{swatches}</div>' if swatches else ""}{depth}</div>
            <div class="good-do"><button type="button" class="button line" data-add><span>Add to quote</span></button><a class="link" href="@/assets/brochures/{p["id"]}.pdf" data-view>View<span class="sr"> {esc(p["name"])}, brochure</span></a></div>
          </li>''')
        out.append('        </ul>\n      </section>')
    return '\n'.join(out)
def cattabs(a): return ''.join(f'<button type="button" data-cat="{k}" aria-pressed="false">{esc(v)}</button>' for k, v in KINDS.items())
BOARD = [('slatted-timber', 'oak'), ('arcs', 'petrol'), ('fabric-panel', 'sand'), ('grooved-timber', 'walnut'), ('woodwool-board', 'natural'), ('metal-tile', 'graphite'), ('velour', 'wine'), ('felt-panel', 'mist'), ('grid', 'sand')]
def board(a):
    """[[board]]: samples lying on a table, on the first screen of the Products page"""
    return ''.join(f'<li><a href="#{i}">{goods_picture(GOODS[i], next(f for f in GOODS[i]["finishes"] if f["id"] == v), "(max-width: 760px) 40vw, 20vw", "", True)}<span>{esc(GOODS[i]["name"])}</span></a></li>' for i, v in BOARD)
def shop(a): return json.dumps(dict(sample=RANGE['sampleSpecs'], kind=KINDS, phone=site['phone'], mail=site['mail'], products=RANGE['products']), ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/').replace('[[', '[ [')
MAKE = dict(range=range_, shelves=shelves, cattabs=cattabs, board=board, shop=shop, sample=sample, bench=bench, parts=parts, faces=faces, related=related, ask=ask, asklink=asklink, works=works, folio=folio, filters=filters, chips=chips, titles=titles, index=index, clients=clients, names=names, wide=wide, slices=slices, looks=looks, more=more, arrow=lambda a: ARROW, plan=plan, photo=lambda a: photo(a['n'], a.get('sizes', '100vw'), a.get('alt', ''), 'eager' in a), missing=lambda a: missing(a['what']))
def fill(t, more=None):
    for k, v in {**{k: v for k, v in site.items() if isinstance(v, str)}, **(more or {})}.items(): t = t.replace('{{'+k+'}}', v)
    t = re.sub(r'\[\[(\w+)([^\]]*)\]\]', lambda m: MAKE[m[1]](arguments(m[2])), t); assert '{{' not in t and '[[' not in t, re.findall(r'\{\{.*?\}\}|\[\[.*?\]\]', t)[:3]; return t

# ---------------------------------------------------------------- a page: head, header, content, footer
def write_alone(path, name, title, text):
    """a page without the header and the footer of the website"""
    up = '../'*path.count('/'); t = fill(read(name), dict(title=esc(title), text=esc(text), root=up, version=version)).replace('@/', up); f = root/path; f.parent.mkdir(parents=True, exist_ok=True); f.write_text(t); return path
def write(path, name, title, text, main, scripts='', head='', cls='', index=True):
    depth = path.count('/'); up = '../'*depth; nav = '\n      '.join(f'<a href="@/{h}"{" aria-current=page" if k == name.split("/")[0] else ""}{" class=menu-last" if k == "contact" else ""}>{l}</a>' for k, l, h in NAV)
    t = read('_page').replace('<!--HEAD-->', head).replace('<!--MAIN-->', main).replace('<!--SCRIPTS-->', scripts); t = fill(t, dict(title=esc(title), text=esc(text), nav=nav, root='/' if name == '404' else up, version=version, cls=f' class="{cls}"' if cls else '', robots='' if index else '\n  <meta name="robots" content="noindex">', current=' aria-current=page' if name == 'contact' else ''))
    t = t.replace('@/', up or './') if name != '404' else t.replace('@/', '/')
    t = t.replace('href="./"', 'href="./"').replace('"./assets', '"assets').replace(', ./assets', ', assets').replace('"./js', '"js').replace('"./css', '"css').replace('"./vendor', '"vendor')
    first = re.search(r'<main.*?<section[^>]*data-tone="(\w+)"', t, re.S); t = t.replace('<header class="top" data-tone="dark">', f'<header class="top" data-tone="{first.group(1) if first else "dark"}">', 1)      # the bar has the right colors from the first moment
    f = root/path; f.parent.mkdir(parents=True, exist_ok=True); f.write_text(t); return path
INNER = ''.join(f'\n  <script src="@/{s}" defer></script>' for s in ('js/bench.js', 'js/form.js', 'js/inner.js')); CSS = '\n  <link rel="stylesheet" href="@/css/pages.css">'
done = []
home = read('home'); done.append(write('index.html', 'home', 'Khushnuma Enterprise | Acoustic and interior solutions', site['text'], home.split('<!--MAIN-->')[1], home.split('<!--SCRIPTS-->')[1].split('<!--MAIN-->')[0], home.split('<!--SCRIPTS-->')[0]))
done.append(write_alone('vr-visualisation/index.html', 'vr', 'VR: Visualise Your Space | Khushnuma Enterprise', 'Walk through an auditorium, a mini theatre, an office or a classroom and change carpets, panels, ceilings and wall colours in real time.'))
SHOPJS = ''.join(f'\n  <script src="@/{s}" defer></script>' for s in ('js/brochure.js', 'js/products.js')); SHOPCSS = ''.join(f'\n  <link rel="stylesheet" href="@/css/{c}.css">' for c in ('products', 'brochure'))
for name, path, title, text, idx in site['pages']: done.append(write(path, name, title, text, read(name), INNER+(SHOPJS if name == 'products' else ''), CSS+(SHOPCSS if name == 'products' else ''), f'inner page-{name}', idx))

# ---------------------------------------------------------------- one page for every project
def fact(label, value, want): return f'<div><dt>{label}</dt><dd>{esc(value) if value else missing(want)}</dd></div>' if value or site['showMissing'] else ''
for i, p in enumerate(projects):
    before, after = projects[i-1], projects[(i+1) % len(projects)]; P = p['photos']; m = p['model']; near = [q for q in projects if q is not p and q['kind'] == p['kind']]; near += sorted((q for q in projects if q is not p and q not in near), key=lambda q: -len(set(q['services']) & set(p['services']))); like = [q for q in near if q not in (before, after)][:2]
    gallery = '\n'.join(f'          <figure class="shot {"tall" if site["photos"][str(q["n"])][1] > site["photos"][str(q["n"])][0] else "wide"}"><div class="frame" data-frame style="--r:{site["photos"][str(q["n"])][0]} / {site["photos"][str(q["n"])][1]}">{photo(q["n"], f"(max-width: 760px) 100vw, {84 if len(P) == 2 else 60 if site['photos'][str(q['n'])][0] > site['photos'][str(q['n'])][1] else 42}vw", q["alt"])}</div><figcaption>{esc(q["note"])}</figcaption></figure>' for q in P[1:])
    about = ''.join(f'<p>{esc(x)}</p>' for x in p['overview']); scope = f'<ul class="scope">{"".join(f"<li>{esc(x)}</li>" for x in p["scope"])}</ul>' if p.get('scope') else (f'<p>{missing("Scope of work: to be supplied by Khushnuma")}</p>' if site['showMissing'] else '')
    data = dict(p_title=esc(p['title']), p_kind=esc(p['kind']), p_hero=photo(P[0]['n'], '100vw', P[0]['alt'], True), p_look=p.get('look', 'full'), p_ground='slate' if p.get('look', 'full') == 'full' else 'paper', p_tone='dark' if p.get('look', 'full') == 'full' else 'light', p_about=about, p_scope=scope,
        p_facts=fact('Location', p.get('location'), 'To be supplied')+f'<div><dt>Category</dt><dd>{esc(p["kind"])}</dd></div>'+fact('Client', p.get('client'), 'To be supplied')+fact('Completed', p.get('year'), 'To be supplied')+('<div><dt>Pictures</dt><dd>Sample images</dd></div>' if site.get('sampleImages') else ''),
        p_services=''.join(f'<li><a href="@/services/#{s}">{esc(SERVICES[s]["name"])}</a></li>' for s in p['services']), p_materials=''.join(f'<li>{esc(x)}</li>' for x in p['materials']),
        p_gallery=f'<section class="shots" data-tone="light"><div class="wrap shots-grid n{len(P)-1}">\n{gallery}\n        </div></section>' if len(P) > 1 else '',
        p_bench=bench({'model': m['name'], 'id': 'build-up', 'class': 'case-bench', 'alt': m['alt'], **({'face': m['face']} if m.get('face') else {}), **m.get('view', {})}), p_parts=parts({'model': m['name'], 'for': 'build-up', 'face': m.get('face', 'timber')}), p_tech=esc(m['title']), p_techtext=esc(m['text']),
        p_like=''.join(f'<li><a href="@/projects/{q["slug"]}/"><div class="frame" style="--r:4 / 3">{photo(q["photos"][0]["n"], "(max-width: 760px) 100vw, 40vw", q["photos"][0]["alt"])}</div><span>{esc(q["title"])}<small>{esc(q["kind"])}</small></span></a></li>' for q in like),
        p_before=f'@/projects/{before["slug"]}/', p_beforename=esc(before['title']), p_after=f'@/projects/{after["slug"]}/', p_aftername=esc(after['title']), p_ask=f'@/contact/?for={p["services"][0]}&amp;like={p["slug"]}')
    t = read('project')
    for k, v in data.items(): t = t.replace('{{'+k+'}}', v)
    done.append(write(f'projects/{p["slug"]}/index.html', 'projects/one', f'{p["title"]} | Projects | Khushnuma Enterprise', p['overview'][0], t, INNER, CSS, 'inner page-project'))
known = {str(root/d) for d in done}; stray = [f for f in (root/'projects').glob('*/index.html') if str(f) not in known]
print(len(done), 'pages'); [print('no longer in content/projects.json, delete it by hand:', f.parent.relative_to(root)) for f in stray]
