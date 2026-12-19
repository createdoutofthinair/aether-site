"""Optional pre-processing for new PDF editions. Requires PyMuPDF."""
import json
from pathlib import Path
import fitz

root = Path(__file__).resolve().parents[1]
guides = root / 'public' / 'guides'


def extract(page):
    title = ''
    notes = []
    terms = []
    # The original guides use Space Grotesk for headings and DM Sans for prose.
    for block in page.get_text('dict', flags=0)['blocks']:
        if block['bbox'][1] < 40 or block['bbox'][1] > 550:
            continue
        spans = [s for line in block['lines'] for s in line['spans']]
        text = ' '.join(' '.join(s['text'] for s in spans).split())
        if not text:
            continue
        style = spans[0]
        title_span = next((s for s in spans if 'SpaceGrotesk' in s['font'] and s['size'] >= 24), None)
        if title_span and not title:
            title = title_span['text'].strip()
        elif ('SpaceGrotesk' in style['font'] and style['size'] >= 13
              and text not in {'Prairie', 'Tropical coastal woodland', 'WebGPU', '5²'}
              and not text.startswith('Selene 0.39')):
            notes.append({'heading': text})
        elif style['font'] == 'DMSans-Regular' and (len(text) >= 48 or text.endswith('.')):
            notes.append({'body': text})
        else:
            terms.append(text)
    assert title, page.number
    # Keep chart labels searchable, but only pair headings with actual paragraphs.
    prose = []
    for i, item in enumerate(notes):
        if 'body' in item or (i + 1 < len(notes) and 'body' in notes[i + 1]):
            prose.append(item)
        else:
            terms.append(item['heading'])
    return dict(title=title, notes=prose, keywords=' '.join(terms))


volumes = {}
for slug, file in [('world', 'AETHER-Field-Guide.pdf'), ('motion', 'AETHER-Motion-Control-and-Physics.pdf')]:
    with fitz.open(guides / file) as pdf:
        volumes[slug] = [extract(page) for page in pdf]
(root / 'src' / 'pages.json').write_text(json.dumps(volumes, ensure_ascii=False, indent=2) + '\n', encoding='utf8')
