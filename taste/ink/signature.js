/* Chữ ký "ink": lưới điểm mờ, vành quỹ đạo nét mảnh, vài điểm cam đang chạy kèm toạ độ. */
function signature(v) {
  const NODES = 7, RINGS = 22;
  return {
    init() {},
    frame(st) {
      const { ctx, w, h, pal, t } = st;
      const cx = w / 2, cy = h * .52, rx = Math.min(w * .46, 600);
      ctx.fillStyle = pal[0];
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = pal[1];
      ctx.globalAlpha = .14;
      for (let y = 14; y < h; y += 28) for (let x = 14; x < w; x += 28) ctx.fillRect(x, y, 2, 2);

      /* vành quỹ đạo được ép theo chiều dọc để luôn nằm trong sân khấu */
      const turn = t * .00004, squash = Math.min(1, h * .47 / rx);
      ctx.strokeStyle = pal[1];
      ctx.lineWidth = 1;
      ctx.globalAlpha = .13;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, squash);
      for (let i = 0; i < RINGS; i++) {
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, rx * .38, turn + i * Math.PI / RINGS, 0, 6.2832);
        ctx.stroke();
      }
      ctx.restore();

      ctx.globalAlpha = 1;
      ctx.font = '14px ' + v('--mono');
      for (let i = 0; i < NODES; i++) {
        const a = turn + i * 3 * Math.PI / RINGS - .5;
        const p = (i % 2 ? 0 : Math.PI) + Math.sin(t * .0002 + i * 2) * .55;
        const ex = Math.cos(p) * rx, ey = Math.sin(p) * rx * .38;
        const x = cx + ex * Math.cos(a) - ey * Math.sin(a);
        const y = cy + (ex * Math.sin(a) + ey * Math.cos(a)) * squash;
        circ(ctx, x, y, 4, pal[2]);
        if (w > 700) {
          ctx.fillStyle = v('--ink-soft');
          const label = '{' + ((x - cx) / rx).toFixed(1) + ', ' + ((cy - y) / rx).toFixed(1) + '}';
          const room = x + 12 + ctx.measureText(label).width < w;
          ctx.fillText(label, room ? x + 12 : x - 12 - ctx.measureText(label).width, y + 5);
        }
      }
    }
  };
}

/* Bản đồ chấm tĩnh cho ô số liệu: chấm mờ, một vùng cam theo biến thể. */
function ornament(g, w, h, i, v) {
  const step = 14;
  for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) {
    const nx = x / w, ny = y / h;
    const field = i === 0 ? Math.abs(ny - (.75 - .5 * nx * nx))        /* đường tăng */
      : i === 1 ? Math.abs(Math.hypot(nx - .5, (ny - .5) * h / w) - .18) /* vòng */
      : Math.abs(((nx * 3) % 1) - .5) + Math.abs(ny - .5) * .4 - .12;    /* ba cột */
    const on = field < (i === 2 ? .06 : .09) && hash(x * 7 + y) > .25;
    g.globalAlpha = on ? 1 : .18;
    g.fillStyle = on ? v('--accent') : v('--ink');
    g.beginPath();
    g.arc(x, y, on ? 3.6 : 1.6, 0, 6.2832);
    g.fill();
  }
}
