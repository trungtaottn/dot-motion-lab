/* Phần đo chạy trong trang của `dml.py lint`. Nạp trước mọi script của trang. */
(() => {
  if (window.__dml) return;
  const D = (window.__dml = {});

  /* Đếm lệnh vẽ theo canvas, để biết canvas nào đang chạy và vòng lặp có dừng khi khuất không. */
  const count = (proto, names) => proto && names.forEach((n) => {
    const orig = proto[n];
    proto[n] = function (...a) { const c = this.canvas; if (c) c.__draws = (c.__draws || 0) + 1; return orig.apply(this, a); };
  });
  count(window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype, ['fill', 'stroke', 'fillRect', 'drawImage', 'fillText', 'clearRect', 'putImageData']);
  count(window.WebGLRenderingContext && WebGLRenderingContext.prototype, ['drawArrays', 'drawElements']);
  D.resetDraws = () => document.querySelectorAll('canvas').forEach((c) => { c.__draws = 0; });

  const name = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') +
    [...el.classList].slice(0, 2).map((c) => '.' + c).join('');
  const px = (v) => parseFloat(v) || 0;

  let probe;
  const rgba = (s) => {
    let m = /^rgba?\(([^)]+)\)/.exec(s);
    if (m) { const p = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; }
    m = /^color\(srgb ([^)]+)\)/.exec(s);
    if (m) { const p = m[1].split(/[ /]+/).filter(Boolean).map(parseFloat); return [p[0] * 255, p[1] * 255, p[2] * 255, p.length > 3 ? p[3] : 1]; }
    if (!s || s === 'none' || s === 'transparent' || s.startsWith('url')) return [0, 0, 0, 0];
    probe = probe || Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
    probe.clearRect(0, 0, 1, 1); probe.fillStyle = s; probe.fillRect(0, 0, 1, 1);
    const d = probe.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], d[3] / 255];
  };
  const hex = (c) => '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const chroma = (c) => Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]);

  const opacityOf = (el) => { let o = 1; for (let e = el; e; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o; };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    const s = getComputedStyle(el);
    if (s.visibility !== 'visible' || opacityOf(el) < .05) return false;
    if (r.right <= 0 || r.left >= Math.max(innerWidth, document.documentElement.scrollWidth) || r.bottom + scrollY <= 0) return false;
    for (let e = el; e; e = e.parentElement) {
      const c = getComputedStyle(e);
      if ((c.clip && c.clip !== 'auto') || /inset\((50|100)%/.test(c.clipPath)) return false;
    }
    return true;
  };
  const all = () => [...document.body.querySelectorAll('*')].filter((e) => !['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE'].includes(e.tagName));
  const ownText = (el) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
  const art = (el) => !!el.closest('[data-art]');

  const fontPx = (el) => {
    let size = px(getComputedStyle(el).fontSize);
    if (el instanceof SVGElement && el.getScreenCTM) { const m = el.getScreenCTM(); if (m) size *= Math.hypot(m.a, m.b); }
    return size;
  };

  D.texts = () => all().filter((el) => ownText(el) && el.tagName !== 'OPTION' && visible(el))
    .map((el) => ({ el: name(el), size: Math.round(fontPx(el) * 10) / 10, text: ownText(el).slice(0, 30), art: art(el) }));

  /* ---- luật đọc từ style đã tính ---- */
  D.audit = (cfg) => {
    const out = { radius: [], colors: [], gradient: [], glow: [], stripe: [], perf: [], feedback: [], names: [], radii: [], accents: [] };
    const hit = (list, el, why) => list.push({ el: name(el), why });
    const resolve = (v, prop) => {
      const d = document.createElement('div'); d.style[prop] = v; document.body.appendChild(d);
      const r = getComputedStyle(d)[prop]; d.remove(); return r;
    };
    const tokens = Object.values(cfg.colors).map((v) => rgba(resolve(v, 'color')));
    const okRadius = [0, ...cfg.radii.map((v) => px(resolve(v, 'borderTopLeftRadius')))];
    const isToken = (c) => tokens.some((t) => Math.abs(t[0] - c[0]) < 8 && Math.abs(t[1] - c[1]) < 8 && Math.abs(t[2] - c[2]) < 8);
    const radii = new Set(), accents = new Set();

    const gradientIssue = (s) => {
      const bg = s.backgroundImage;
      if (!bg || !bg.includes('gradient(')) return null;
      const stops = (bg.match(/rgba?\([^)]*\)|color\([^)]*\)|#[0-9a-f]{3,8}\b/gi) || []).map(rgba);
      const solid = stops.filter((c) => c[3] > 0);
      const oneInk = solid.every((c) => hex(c) === hex(solid[0]));
      const tile = px(s.backgroundSize.split(' ')[0]);
      if (oneInk && /px/.test(s.backgroundSize) && tile > 0 && tile <= 48) return null; /* hoạ tiết chấm lặp, không phải gradient */
      if (!cfg.gradient) return 'gradient';
      const hues = new Set(solid.filter((c) => chroma(c) > 40).map((c) => {
        const [r, g, b] = c, max = Math.max(r, g, b), d = chroma(c);
        const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
        return Math.round(h * 60 / 30);
      }));
      return [...hues].some((h) => h >= 9 && h <= 10) ? 'gradient tím' : hues.size > 2 ? 'gradient nhiều màu' : null;
    };
    const glowIn = (value) => (value || '').split(/,(?![^(]*\))/).some((part) => {
      if (part.includes('inset') || part === 'none') return false;
      const color = (part.match(/rgba?\([^)]*\)|color\([^)]*\)/) || [])[0];
      const n = (part.replace(/rgba?\([^)]*\)|color\([^)]*\)/, '').match(/-?[\d.]+px/g) || []).map(px);
      if (!color || n.length < 3) return false;
      const c = rgba(color);
      return c[3] > .05 && Math.abs(n[0]) <= 2 && Math.abs(n[1]) <= 2 && n[2] >= 6 && (chroma(c) > 40 || c[0] + c[1] + c[2] > 384);
    });
    const thinBar = (w, h) => Math.min(w, h) >= 1 && Math.min(w, h) <= 8 && Math.max(w, h) >= 16;

    const SAFE = /^(transform|opacity|translate|scale|rotate|visibility|display|overlay|content-visibility)$/;
    const PAINT = /^(color|background-color|border(-\w+)?-color|outline-color|text-decoration-color|fill|stroke)$/;
    const small = (el) => { const r = el.getBoundingClientRect(); return r.width * r.height < innerWidth * innerHeight * .25; };
    const motionOk = (p, el) => SAFE.test(p) || (PAINT.test(p) && small(el));

    for (const el of all()) {
      const s = getComputedStyle(el), r = el.getBoundingClientRect();
      const inter = el.matches('a[href],button,input,select,textarea,summary,[role=button],[tabindex]');

      const durs = s.transitionDuration.split(',').map(parseFloat), props = s.transitionProperty.split(',').map((p) => p.trim());
      const delays = s.transitionDelay.split(',').map(parseFloat);
      props.forEach((p, i) => {
        const d = durs[i % durs.length];
        if (!d) return;
        if (!motionOk(p, el)) hit(out.perf, el, 'transition ' + p);
        const total = d + delays[i % delays.length];
        if (inter && total > .2 && p !== 'visibility') hit(out.feedback, el, `${p} ${Math.round(total * 1000)}ms`);
      });

      if (inter && el.matches('a[href],button,[role=button]') && visible(el)) {
        const label = el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.title ||
          [...el.querySelectorAll('img[alt],[aria-label]')].map((x) => x.alt || x.getAttribute('aria-label')).join('');
        if (!label && !/[\p{L}\p{N}]/u.test(el.textContent)) hit(out.names, el, 'nút chỉ có icon, thiếu aria-label');
      }

      if (!visible(el) || art(el)) continue;
      const svg = el instanceof SVGElement;

      const corners = [s.borderTopLeftRadius, s.borderTopRightRadius, s.borderBottomLeftRadius, s.borderBottomRightRadius];
      const paints = rgba(s.backgroundColor)[3] > 0 || s.backgroundImage !== 'none' || px(s.borderTopWidth) + px(s.borderLeftWidth) > 0 ||
        s.boxShadow !== 'none' || s.overflow !== 'visible' || /^(IMG|CANVAS|VIDEO)$/.test(el.tagName);
      if (paints && !svg) {
        for (const corner of corners) {
          const v = corner.split(' ')[0];
          if (v === '0px') continue;
          const square = Math.abs(el.offsetWidth - el.offsetHeight) <= 2;
          const ok = v.endsWith('%') ? square && px(v) >= 50
            : okRadius.some((a) => Math.abs(a - px(v)) < .6) || (square && px(v) >= el.offsetWidth / 2);
          radii.add(v);
          if (!ok) { hit(out.radius, el, v); break; }
        }
      }

      const used = [];
      if (ownText(el)) used.push(svg ? s.fill : s.color);
      used.push(s.backgroundColor);
      for (const side of ['Top', 'Right', 'Bottom', 'Left'])
        if (px(s['border' + side + 'Width']) && s['border' + side + 'Style'] !== 'none') used.push(s['border' + side + 'Color']);
      if (svg && el.matches('path,circle,rect,ellipse,polygon,line,polyline')) used.push(s.fill, s.stroke);
      for (const value of used) {
        const c = rgba(value);
        if (c[3] < .02 || isToken(c)) continue;
        hit(out.colors, el, hex(c));
        if (chroma(c) > 40) accents.add(hex(c));
      }

      for (const [style, where] of [[s, ''], [getComputedStyle(el, '::before'), '::before'], [getComputedStyle(el, '::after'), '::after']]) {
        if (where && (style.content === 'none' || style.content === 'normal')) continue;
        const g = gradientIssue(style);
        if (g) hit(out.gradient, el, g + (where && ' ' + where));
        if (glowIn(style.boxShadow) || glowIn(style.textShadow) || /drop-shadow/.test(style.filter) && glowIn(style.filter.replace(/drop-shadow\((.*)\)/, '$1')))
          hit(out.glow, el, 'glow' + (where && ' ' + where));
        if (where) {
          const c = rgba(style.backgroundColor);
          if (thinBar(px(style.width), px(style.height)) && c[3] > .1 && (chroma(c) > 40 || Math.min(px(style.width), px(style.height)) >= 3))
            hit(out.stripe, el, 'vạch ' + where + ' ' + hex(c));
        }
      }
      if (el.querySelector(':scope > linearGradient, :scope > radialGradient') && !cfg.gradient) hit(out.gradient, el, 'gradient SVG');

      if (svg || s.position === 'fixed' || el.closest('[role=progressbar],progress')) continue;
      const sides = ['Top', 'Right', 'Bottom', 'Left'].map((n) => ({ n, w: s['border' + n + 'Style'] === 'none' ? 0 : px(s['border' + n + 'Width']), c: rgba(s['border' + n + 'Color']) }));
      const lead = sides.filter((x) => x.w && x.c[3] > .1).sort((a, b) => b.w - a.w)[0];
      const single = lead && sides.filter((x) => x !== lead).every((x) => x.w <= lead.w / 2);
      const round = corners[0].endsWith('%');
      if (single && !round && r.width >= 24 && (lead.w >= 2 || chroma(lead.c) > 40))
        hit(out.stripe, el, `viền một cạnh ${lead.n.toLowerCase()} ${lead.w}px ${hex(lead.c)}`);
      if (/inset/.test(s.boxShadow)) {
        const n = (s.boxShadow.replace(/rgba?\([^)]*\)/, '').match(/-?[\d.]+px/g) || []).map(px);
        if (n.length >= 3 && n[2] === 0 && (Math.abs(n[0]) >= 2) !== (Math.abs(n[1]) >= 2)) hit(out.stripe, el, 'vạch bằng box-shadow inset');
      }
      const bg = rgba(s.backgroundColor);
      if (!el.children.length && !ownText(el) && !/^(CANVAS|IMG|INPUT|VIDEO|BR)$/.test(el.tagName) && thinBar(r.width, r.height) &&
          bg[3] > .1 && chroma(bg) > 40 && el.nextElementSibling && el.nextElementSibling.textContent.trim())
        hit(out.stripe, el, 'vạch màu đứng trước khối ' + hex(bg));
    }

    for (const a of document.getAnimations()) {
      const el = a.effect && a.effect.target;
      if (!el || !a.effect.getKeyframes) continue;
      const keys = new Set(a.effect.getKeyframes().flatMap((k) => Object.keys(k)));
      ['offset', 'easing', 'composite', 'computedOffset'].forEach((k) => keys.delete(k));
      if (a.transitionProperty) continue;
      for (const k of keys) {
        const prop = k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
        if (!motionOk(prop, el)) hit(out.perf, el, `animation ${a.animationName || ''} đổi ${prop}`);
      }
    }
    out.radii = [...radii];
    out.accents = [...accents];
    return out;
  };

  D.dpr = () => [...document.querySelectorAll('canvas')].filter((c) => c.clientWidth > 1 && c.width / c.clientWidth > 2.05)
    .map((c) => ({ el: name(c), why: `DPR ${(c.width / c.clientWidth).toFixed(1)}` }));

  D.paste = () => [...document.querySelectorAll('input,textarea,[contenteditable]')].filter((el) => {
    const e = new Event('paste', { bubbles: true, cancelable: true });
    el.dispatchEvent(e);
    return e.defaultPrevented || el.hasAttribute('onpaste');
  }).map((el) => ({ el: name(el), why: 'chặn dán' }));

  const focusStyle = (el) => { const s = getComputedStyle(el); return [s.outlineStyle === 'none' ? '' : s.outlineWidth + s.outlineColor, s.boxShadow, s.borderColor, s.backgroundColor, s.color, s.textDecorationLine].join('|'); };
  D.focusCheck = () => {
    const el = document.activeElement;
    if (!el || el === document.body) return null;
    const on = focusStyle(el);
    el.blur();
    const off = focusStyle(el);
    el.focus({ preventScroll: true });
    return on === off ? { el: name(el), why: 'không thấy gì khi focus bằng bàn phím' } : null;
  };

  D.overflow = () => {
    const out = [];
    scrollTo(100000, scrollY);
    const wide = scrollX > 1;
    scrollTo(0, scrollY);
    const w = document.documentElement.clientWidth;
    const clipped = (el) => { for (let e = el.parentElement; e && e !== document.body && e !== document.documentElement; e = e.parentElement) if (getComputedStyle(e).overflowX !== 'visible') return true; return false; };
    for (const el of all()) {
      const r = el.getBoundingClientRect();
      if (r.right <= w + 1 && r.left >= -1) continue;
      if (!visible(el) || clipped(el) || getComputedStyle(el).position === 'fixed') continue;
      if (wide || ownText(el)) out.push({ el: name(el), why: `${Math.round(r.width)}px, lòi ra ngoài ${Math.round(Math.max(r.right - w, -r.left))}px` });
    }
    if (wide && !out.length) out.push({ el: 'html', why: 'cuộn ngang được' });
    return out;
  };

  /* ---- chữ và nền phía sau ---- */
  D.contrastTargets = () => {
    const out = [];
    for (const el of all()) {
      if (!ownText(el) || art(el) || !visible(el) || el.closest(':disabled')) continue;
      const s = getComputedStyle(el);
      let c = rgba(el instanceof SVGElement ? s.fill : s.webkitTextFillColor || s.color);
      if (c[3] < .05 && px(s.webkitTextStrokeWidth)) c = rgba(s.webkitTextStrokeColor);
      if (c[3] < .05) continue;
      const range = document.createRange();
      for (const node of el.childNodes) {
        if (node.nodeType !== 3 || !node.textContent.trim()) continue;
        range.selectNodeContents(node);
        for (const r of range.getClientRects()) {
          const x = r.left + r.width / 2, y = r.top + r.height / 2;
          if (r.width < 4 || x < 0 || x >= innerWidth || y < 0 || y >= innerHeight) continue;
          const top = document.elementFromPoint(x, y);
          if (top && top !== el && !el.contains(top) && !top.contains(el) && getComputedStyle(top).pointerEvents !== 'none' && rgba(getComputedStyle(top).backgroundColor)[3] > .5) continue;
          out.push({ el: name(el), text: ownText(el).slice(0, 30), rect: [Math.max(0, r.left), Math.max(0, r.top), Math.min(innerWidth, r.right), Math.min(innerHeight, r.bottom)],
            color: [c[0], c[1], c[2], c[3] * opacityOf(el)], large: fontPx(el) >= 24 });
        }
      }
    }
    return out;
  };
  D.hideText = (on) => {
    let s = document.getElementById('__dml-hide');
    if (!on) { if (s) s.remove(); return; }
    s = document.createElement('style'); s.id = '__dml-hide';
    s.textContent = '*,*::before,*::after,::placeholder{color:transparent!important;-webkit-text-fill-color:transparent!important;-webkit-text-stroke-color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important;transition:none!important;caret-color:transparent!important}svg text,svg tspan{fill:transparent!important;stroke:transparent!important}';
    document.head.appendChild(s);
  };

  /* ---- section, chuyển động, bố cục ---- */
  const sections = () => {
    const list = [...document.querySelectorAll('section')].filter((s) => !s.parentElement.closest('section') && visible(s));
    return list.length ? list : [...(document.querySelector('main') || document.body).children].filter((e) => visible(e) && !/^(SCRIPT|STYLE)$/.test(e.tagName));
  };
  const keyOf = (el) => {
    const item = el.closest('[data-item]');
    if (item) return item.dataset.item;
    if (el.dataset.fx) return el.dataset.fx;
    if (el.hasAttribute('data-signature')) return 'signature';
    if (el.hasAttribute('data-ornament')) return 'ornament';
    const anim = getComputedStyle(el).animationName;
    if (anim && anim !== 'none') return '@' + anim;
    for (let e = el; e && e !== document.body; e = e.parentElement)
      if (e.id || e.classList.length) return e.classList.length ? '.' + e.classList[0] : '#' + e.id;
    return el.tagName.toLowerCase();
  };
  let ids = new Map(), nextId = 0;
  const idOf = (el) => { if (!ids.has(el)) ids.set(el, ++nextId); return ids.get(el); };

  /* Ảnh chụp style của mọi phần tử đang thấy, để so giữa hai thời điểm. */
  D.sample = () => {
    const out = {};
    for (const el of all().slice(0, 5000)) {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight || r.width < 2 || r.height <= 4 || el.closest('[role=timer],time')) continue;
      const s = getComputedStyle(el);
      if (s.display === 'none' || s.visibility !== 'visible') continue;
      const leaf = !el.children.length ? el.textContent.slice(0, 80) : '';
      out[idOf(el)] = [s.transform, (+s.opacity).toFixed(2), s.clipPath, s.strokeDashoffset, s.backgroundPosition, s.position === 'sticky' || s.position === 'fixed' ? '' : s.width, leaf];
    }
    return out;
  };

  /* moved: id các phần tử tự chạy hoặc gắn với cuộn. Trả đơn vị hiệu ứng của màn hiện tại. */
  D.units = (moved) => {
    const secs = sections(), H = innerHeight, set = new Set();
    for (const [el, id] of ids) if (moved.includes(id) && el.isConnected) set.add(el);
    for (const a of document.getAnimations()) {
      const t = a.effect && a.effect.target;
      if (t && a.playState === 'running' && a.effect.getTiming().iterations === Infinity) set.add(t);
    }
    for (const cv of document.querySelectorAll('canvas')) {
      const r = cv.getBoundingClientRect(), big = r.width * r.height >= innerWidth * H * .25;
      if ((cv.__draws || 0) > 5 || (big && !cv.hasAttribute('data-ornament'))) set.add(cv);
      else if (set.has(cv)) set.delete(cv);
    }
    const units = {};
    for (const el of set) {
      let p = el.parentElement;
      while (p && !set.has(p)) p = p.parentElement;
      if (p) continue;
      const r = el.getBoundingClientRect();
      const seen = Math.min(r.bottom, H) - Math.max(r.top, 0);
      if (!visible(el) || r.height <= 4 || (seen < r.height * .25 && seen < H * .4)) continue;
      const key = keyOf(el), sec = secs.findIndex((s) => s.contains(el));
      units[key] = { key, section: sec < 0 ? null : name(secs[sec]), el: name(el) };
    }
    const off = [...document.querySelectorAll('canvas')].filter((c) => {
      const r = c.getBoundingClientRect();
      return r.width > 1 && (r.bottom < -100 || r.top > H + 100) && (c.__draws || 0) > 5;
    }).map((c) => ({ el: name(c), why: 'vẫn vẽ khi khuất màn hình' }));
    return { units: Object.values(units), off };
  };

  D.layout = (cfg) => {
    const probeW = (v) => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;width:' + v; document.body.appendChild(d); const w = d.getBoundingClientRect().width; d.remove(); return w; };
    const vw = document.documentElement.clientWidth;
    const maxw = probeW(cfg.maxw), gutter = probeW(cfg.gutter), gap = probeW(cfg.gap);
    const width = Math.min(vw, maxw) - 2 * gutter, x0 = (vw - width) / 2, col = (width - 11 * gap) / 12;
    const near = (a, b) => Math.abs(a - b) <= 8;
    const starts = [...Array(12).keys()].map((i) => x0 + i * (col + gap));
    const flow = (el) => [...el.children].filter((c) => visible(c) && !/^(absolute|fixed)$/.test(getComputedStyle(c).position));
    const blocks = (el, depth) => {
      const out = [];
      for (const c of flow(el)) {
        const r = c.getBoundingClientRect(), s = getComputedStyle(c), kids = flow(c);
        const wrapper = depth < 4 && kids.length && !ownText(c) && s.overflowX === 'visible' && rgba(s.backgroundColor)[3] < .05 && !px(s.borderLeftWidth) &&
          (kids.length === 1 || (r.width >= width - 2 && (!/flex|grid/.test(s.display) || kids.every((k) => k.getBoundingClientRect().width >= col * 2))));
        if (wrapper) out.push(...blocks(c, depth + 1));
        else out.push(c);
      }
      return out;
    };
    const off = [], signatures = [];
    for (const sec of sections()) {
      const rows = [];
      for (const b of blocks(sec, 0)) {
        const r = b.getBoundingClientRect();
        const bleed = r.left <= 1 || r.right >= vw - 1;
        const centred = near(r.left, vw - r.right);
        const startOk = starts.some((x) => near(r.left, x)) || near(r.left, x0 - gutter);
        if (!bleed && !centred && !startOk && !near(r.right, x0 + width)) off.push({ el: name(b), why: `mép trái ${Math.round(r.left)}px không trùng cột nào` });
        const from = bleed && r.width >= vw - 2 ? 'x' : Math.max(0, Math.round((r.left - x0) / (col + gap)));
        const span = bleed && r.width >= vw - 2 ? '' : Math.max(1, Math.round((r.width + gap) / (col + gap)));
        const row = rows.find((q) => r.top < q.bottom - 8 && r.bottom > q.top + 8);
        if (row) { row.cells.push(from + ':' + span); row.bottom = Math.max(row.bottom, r.bottom); }
        else rows.push({ top: r.top, bottom: r.bottom, cells: [from + ':' + span] });
      }
      const sig = rows.map((q) => q.cells.sort().join(' ')).filter((v, i, a) => v !== a[i - 1]).join(' / ');
      signatures.push({ el: name(sec), sig });
    }
    return { off, signatures };
  };

  D.effectsDeclared = () => [...document.querySelectorAll('[data-item],[data-fx],[data-signature],[data-ornament],[data-motif]')].map((e) => ({
    item: e.dataset.item || null, fx: e.dataset.fx || null, args: e.dataset.a || null, motif: e.dataset.motif || null,
    signature: e.hasAttribute('data-signature'), ornament: e.hasAttribute('data-ornament') }));

  /* reduced motion: canvas trống và chữ bị giấu */
  D.blankCanvases = () => [...document.querySelectorAll('canvas')].filter((c) => {
    const r = c.getBoundingClientRect();
    if (r.width < 40 || r.height < 40 || r.bottom < 0 || r.top > innerHeight || getComputedStyle(c).pointerEvents === 'none' || c.hasAttribute('data-overlay') || !visible(c)) return false;
    const p = Object.assign(document.createElement('canvas'), { width: 64, height: 64 }).getContext('2d', { willReadFrequently: true });
    p.drawImage(c, 0, 0, 64, 64);
    let d;
    try { d = p.getImageData(0, 0, 64, 64).data; } catch (e) { return false; }
    for (let i = 4; i < d.length; i += 4)
      if (Math.abs(d[i] - d[0]) + Math.abs(d[i + 1] - d[1]) + Math.abs(d[i + 2] - d[2]) + Math.abs(d[i + 3] - d[3]) > 6) return false;
    return true;
  }).map((c) => ({ el: name(c), item: (c.closest('[data-item]') || { dataset: {} }).dataset.item || null }));

  /* Chữ có trong trang: đang thấy được hay bị giấu bằng opacity, visibility (không tính display:none và chữ chỉ cho trình đọc). */
  D.contentState = () => {
    const seen = [], hidden = [];
    for (const el of all()) {
      const text = ownText(el);
      if (text.length < 2 || el.closest('[aria-hidden=true],dialog,[role=dialog],[role=tooltip],[popover],details:not([open]),nav')) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      const faded = getComputedStyle(el).visibility !== 'visible' || opacityOf(el) < .1;
      (faded ? hidden : seen).push({ el: name(el), text: text.replace(/\s+/g, ' ').slice(0, 60) });
    }
    return { seen, hidden };
  };
})();
