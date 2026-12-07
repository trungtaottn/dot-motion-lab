/* index.html?taste=<tên>: chỉ hiện các mục Dot, tô bằng token của hồ sơ gu. Dùng để xem và kiểm tra gu. */
(() => {
  const name = document.documentElement.dataset.taste;
  if (!name) return;
  const slug = (s) => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const main = document.createElement('main');
  main.className = 'tv';

  const add = (id, title, body, wide) => {
    const t = dotTags(id);
    const item = document.createElement('figure');
    item.dataset.id = id;
    item.dataset.taste = t.taste || 'none';
    if (wide) item.className = 'wide';
    const cap = document.createElement('figcaption');
    cap.innerHTML = '<b></b><span></span>';
    cap.firstChild.textContent = title;
    cap.lastChild.textContent = [t.motif, t.role, t.energy, t.taste === 'cut' ? 'ẩn' : ''].filter(Boolean).join(' · ') || 'chưa gắn nhãn';
    item.append(body, cap);
    main.append(item);
  };
  E.forEach((e, i) => { if (e.s === 'dot') add('fx:' + slug(e.n), e.n, document.querySelector('#e-' + i + ' .fig'), e.k === 'wide' || e.k === 'hero'); });
  document.querySelectorAll('#blocks .blk[data-old]').forEach((b) => add('block:' + slug(b.dataset.name), b.dataset.name, b.querySelector('.pv'), true));

  const head = document.createElement('header');
  head.innerHTML = '<h1>Mục Dot · gu ' + name + '</h1><nav>' + ['ink', 'paper', 'graphite'].map((n) => '<a href="?taste=' + n + '"' + (n === name ? ' aria-current="page"' : '') + '>' + n + '</a>').join('') + '</nav>';

  document.querySelectorAll('body style:not(#uicss), link[href="lib/guide.css"], head style:not(#dotkit):not(#uicss)').forEach((s) => { if (!main.contains(s)) s.remove(); });
  const css = document.createElement('style');
  css.textContent = `
    * { box-sizing: border-box; min-width: 0; }
    body { margin: 0; background: var(--ground); color: var(--ink); font: var(--fs-body)/1.5 var(--sans); overflow-x: clip; }
    header, .tv { max-width: 1440px; margin: 0 auto; padding: var(--space-4) 20px; }
    header { display: flex; flex-wrap: wrap; gap: var(--space-3) var(--space-5); align-items: baseline; }
    h1, h2, h3 { margin: 0; }
    h1 { font-size: var(--fs-h2); font-weight: var(--weight-display); }
    nav { display: flex; gap: var(--space-3); }
    nav a { color: var(--ink-soft); } nav a[aria-current] { color: var(--ink); }
    .tv { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); gap: var(--space-4); align-items: start; }
    figure { margin: 0; border: 1px solid var(--line); }
    figure.wide { grid-column: 1 / -1; }
    figure[data-taste="cut"] { opacity: .4; }
    figcaption { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-2); padding: var(--space-2) var(--space-3); border-top: 1px solid var(--line); font-size: var(--fs-sm); }
    figcaption b { font-weight: var(--weight-strong); } figcaption span { color: var(--ink-soft); font-family: var(--mono); }
    .fig { position: relative; height: 260px; overflow: hidden; touch-action: pan-y; }
    .wide .fig { height: 380px; }
    .fig > canvas, .hbtn canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
    .ust { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: var(--space-3); }
    .ust .u-again { position: relative; z-index: 2; }
    .pages { position: absolute; inset: 0; }
    .pg { position: absolute; inset: 0; padding: var(--space-4); display: flex; flex-direction: column; gap: var(--space-2); visibility: hidden; }
    .pages[data-p=a] .pa, .pages[data-p=b] .pb { visibility: visible; }
    .pg i { display: block; height: 8px; width: var(--w); background: currentColor; opacity: .25; }
    .pg .row { display: flex; gap: var(--space-2); margin-top: auto; } .pg .row i { height: 60px; flex: 1; }
    .btnfig { display: grid; place-items: center; }
    .hbtn { position: relative; width: min(78%, 300px); height: 64px; padding: 0; overflow: hidden; background: transparent; cursor: pointer; }
    .hbtn span { position: relative; pointer-events: none; }
    .hint { position: absolute; bottom: var(--space-3); left: 0; right: 0; text-align: center; pointer-events: none; }
  `;
  document.head.append(css);
  const keep = [document.getElementById('toast'), document.getElementById('cd')].filter(Boolean);
  document.body.replaceChildren(head, main, ...keep);
})();
