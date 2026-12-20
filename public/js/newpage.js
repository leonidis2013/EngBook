// EngBook — "New page" sheet: pick the kind of page (live previews), where it goes, and a name.
// Copyright (c) 2026 Jerod Ulicki
import { h, modal, askText, uid } from './util.js';
import { icon } from './icons.js';
import { drawBackground, canvasAdapter, pageSize, styleOf, TONE_COLORS } from './backgrounds.js';

export const TEMPLATES = [
  { k: 'default', label: 'Notebook default', style: null },
  { k: 'blank', label: 'Blank', style: { type: 'blank' } },
  { k: 'lined', label: 'Lined', style: { type: 'lined', ruling: 'college', margin: true } },
  { k: 'graph', label: 'Engineering graph', style: { type: 'graph', graph: '5' } },
  { k: 'graph5mm', label: 'Graph 5 mm', style: { type: 'graph', graph: '5mm' } },
  { k: 'dot', label: 'Dot grid', style: { type: 'dot' } },
  { k: 'iso', label: 'Isometric', style: { type: 'iso' } },
  { k: 'calc', label: 'Calc pad', style: { type: 'calc' } },
  { k: 'drawing', label: 'Drawing sheet', style: { type: 'graph', graph: '5', titleBlock: true } },
  { k: 'blueprint', label: 'Blueprint sheet', style: { type: 'graph', graph: '5', titleBlock: true, tone: 'blueprint' } },
  { k: 'polar', label: 'Polar', style: { type: 'polar' } },
  { k: 'semilog', label: 'Semi-log', style: { type: 'semilog', decades: 3 } },
  { k: 'endless', label: 'Endless canvas', style: { type: 'graph', graph: '5', size: 'endless' } },
];

function preview(style, w = 72) {
  const s = styleOf(style);
  const size = pageSize(s) || { w: 816, h: 1056 };
  const k = w / size.w, hh = Math.round(size.h * k);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const c = h('canvas', { width: w * dpr, height: hh * dpr, style: { width: `${w}px`, height: `${hh}px` }, class: 'tpl-thumb' });
  const ctx = c.getContext('2d');
  ctx.setTransform(k * dpr, 0, 0, k * dpr, 0, 0);
  ctx.fillStyle = (TONE_COLORS[s.tone] || TONE_COLORS.paper).bg;
  ctx.fillRect(0, 0, size.w, size.h);
  // draw at a "zoomed" level so fine grids still show in the thumbnail
  const z = k * dpr * 1.1; // line widths in real pixels, fine detail kept where it is still visible
  const g = canvasAdapter(ctx, s.tone, z, 1.5);
  drawBackground(g, { ...s, size: s.size === 'endless' ? 'letter' : s.size }, { x0: 0, y0: 0, x1: size.w, y1: size.h }, z, { no: 1, count: 1 });
  g.flush();
  return c;
}

/** Open the New page sheet. where: { nbId, sectionId } to preselect. */
export function openNewPage(app, where = {}) {
  const t = app.store.tree;
  const cur = app.currentMeta?.();
  let nbId = where.nbId ?? cur?.notebookId ?? app.prefs.get('lastNewPage')?.nbId ?? t.notebooks.find((n) => !n.archived)?.id;
  let sectionId = where.nbId ? (where.sectionId ?? null) : (cur?.sectionId ?? app.prefs.get('lastNewPage')?.sectionId ?? null);
  if (!t.notebooks.some((n) => n.id === nbId)) { nbId = t.notebooks.find((n) => !n.archived)?.id; sectionId = null; }
  let tpl = app.prefs.get('lastTemplate') || 'default';
  let size = 'letter', orient = 'portrait';

  const whereSel = h('select', { class: 'input' });
  const fillWhere = () => {
    const opts = [];
    for (const nb of app.store.tree.notebooks.filter((n) => !n.archived)) {
      opts.push(h('option', { value: `${nb.id}|`, selected: nb.id === nbId && !sectionId }, nb.name));
      for (const s of app.store.tree.sections.filter((x) => x.notebookId === nb.id && !x.parentId)) {
        opts.push(h('option', { value: `${nb.id}|${s.id}`, selected: s.id === sectionId }, `   ${nb.name} › ${s.name}`));
        for (const sub of app.store.tree.sections.filter((x) => x.parentId === s.id)) opts.push(h('option', { value: `${nb.id}|${sub.id}`, selected: sub.id === sectionId }, `      ${s.name} › ${sub.name}`));
      }
    }
    opts.push(h('option', { value: '__new' }, '+ New notebook…'));
    whereSel.replaceChildren(...opts);
  };
  fillWhere();
  whereSel.addEventListener('change', async () => {
    if (whereSel.value === '__new') {
      const nb = await createNotebook(app);
      if (nb) { nbId = nb.id; sectionId = null; }
      fillWhere(); hintTitle(); return;
    }
    const [a, b] = whereSel.value.split('|'); nbId = a; sectionId = b || null;
    hintTitle();
  });

  const title = h('input', { class: 'input', placeholder: 'Title (optional)', maxlength: 120 });
  const hintTitle = () => { const d = app.defaultPageTitle(nbId, sectionId); title.placeholder = d ? `${d} (notebook default)` : 'Title (optional)'; };
  hintTitle();
  const grid = h('div', { class: 'tpl-grid' });
  const drawGrid = () => grid.replaceChildren(...TEMPLATES.map((T) => {
    const st = T.style ? { ...T.style, size: T.style.size || size, orient } : defaultStyleFor(app, nbId, sectionId);
    return h('button', { type: 'button', class: `tpl ${tpl === T.k ? 'on' : ''}`, onclick: () => { tpl = T.k; drawGrid(); } },
      preview(st), h('span', {}, T.label));
  }));
  const seg = (value, options, onChange) => {
    const wrap = h('div', { class: 'seg' });
    const draw = (v) => wrap.replaceChildren(...Object.entries(options).map(([k, l]) => h('button', { type: 'button', class: k === v ? 'on' : '', onclick: () => { onChange(k); draw(k); } }, l)));
    draw(value); return wrap;
  };
  drawGrid();

  const create = async () => {
    const T = TEMPLATES.find((x) => x.k === tpl) || TEMPLATES[0];
    const style = T.style ? styleOf({ ...defaultStyleFor(app, nbId, sectionId), ...T.style, size: T.style.size || size, orient }) : null;
    app.prefs.set('lastTemplate', tpl);
    app.prefs.set('lastNewPage', { nbId, sectionId });
    m.close();
    const page = await app.createPage(nbId, sectionId, title.value.trim(), style);
    app.library.reveal(page); app.library.render();
  };

  const m = modal('New page', h('form', { class: 'stack newpage', onsubmit: (e) => { e.preventDefault(); create(); } },
    h('div', { class: 'field' }, h('span', {}, 'Kind of page'), grid),
    h('div', { class: 'row gap wrap' },
      h('div', { class: 'field grow' }, h('span', {}, 'Size'), seg(size, { letter: 'Letter', tabloid: 'Tabloid' }, (v) => { size = v; drawGrid(); })),
      h('div', { class: 'field grow' }, h('span', {}, 'Orientation'), seg(orient, { portrait: 'Portrait', landscape: 'Landscape' }, (v) => { orient = v; drawGrid(); }))),
    h('label', { class: 'field' }, h('span', {}, 'Where'), whereSel),
    h('label', { class: 'field' }, h('span', {}, 'Name'), title),
    h('div', { class: 'row end' }, h('button', { type: 'button', class: 'btn ghost', onclick: () => m.close() }, 'Cancel'), h('button', { type: 'submit', class: 'btn primary' }, icon('plus'), 'Create page'))), { wide: true, sticky: true });
}

function defaultStyleFor(app, nbId, sectionId) {
  const t = app.store.tree;
  const sec = t.sections.find((s) => s.id === sectionId);
  const parent = sec?.parentId ? t.sections.find((s) => s.id === sec.parentId) : null;
  const nb = t.notebooks.find((n) => n.id === nbId);
  return [sec?.defaultStyle, parent?.defaultStyle, nb?.defaultStyle].find((s) => s && Object.keys(s).length) || app.prefs.get('defaultStyle');
}

const NB_COLORS = ['#22c3e6', '#f5a524', '#ef4444', '#22c55e', '#a78bfa', '#f472b6', '#94a3b8', '#eab308'];

/** Ask for a name and create a notebook (no page). */
export async function createNotebook(app) {
  const name = await askText('New notebook', '', { placeholder: 'e.g. RHCC AVL, Voron, WaterBox', okLabel: 'Create' });
  if (!name) return null;
  const nb = await app.store.mutate('nb.create', { id: uid(), name, color: NB_COLORS[app.store.tree.notebooks.length % NB_COLORS.length], stack: '', defaultStyle: {}, legend: [], archived: false });
  app.library.open.add(nb.id); app.library.saveOpen(); app.library.render();
  return nb;
}
