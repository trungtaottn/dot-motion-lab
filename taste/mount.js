/* Gắn cảnh chữ ký và hoạ tiết phụ của hồ sơ vào trang. Nạp sau lib/core.js và <name>/signature.js.
     <canvas data-signature>       cảnh chuyển động (core.run lo DPR, dừng khi khuất, reduced-motion)
     <canvas data-ornament="0">    hoạ tiết tĩnh cùng họ, số là biến thể
   signature.js khai báo signature(v) và ornament(ctx, w, h, i, v); v('--tên') đọc token. */
(() => {
  const css = getComputedStyle(document.documentElement);
  const v = (name) => css.getPropertyValue(name).trim();
  const pal = [v('--ground'), v('--ink'), v('--accent')];

  document.querySelectorAll('canvas[data-signature]').forEach((cv) => run(cv, signature(v), { pal }));

  document.querySelectorAll('canvas[data-ornament]').forEach((cv) => {
    new ResizeObserver(() => {
      const r = cv.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      const d = Math.min(2, devicePixelRatio || 1);
      cv.width = r.width * d;
      cv.height = r.height * d;
      const g = cv.getContext('2d');
      g.setTransform(d, 0, 0, d, 0, 0);
      ornament(g, r.width, r.height, +cv.dataset.ornament, v);
    }).observe(cv);
  });
})();
