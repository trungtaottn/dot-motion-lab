/* Chữ ký "paper": nhiều bản in chấm nhỏ trôi nghiêng quanh tiêu đề, vùng giữa để trống.
   Bản in là tác phẩm trưng bày (nội dung), nên được dùng các mực --art-*. */
const ART_SIZE = 160;

/* một bản in halftone: nền mực này, chấm mực kia, hình theo biến thể */
function drawPrint(g, size, i, v) {
  const inks = [v('--art-1'), v('--art-2'), v('--art-3'), v('--art-4'), v('--surface'), v('--ink')];
  const pairs = [[4, 5], [0, 4], [1, 5], [2, 4], [5, 4], [4, 0], [3, 5], [4, 2]];
  const [bg, fg] = pairs[i % pairs.length].map((n) => inks[n]);
  g.fillStyle = bg;
  g.fillRect(0, 0, size, size);
  g.fillStyle = fg;
  const step = size / 16;
  for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) {
    const x = (c + .5) / 16 - .5, y = (r + .5) / 16 - .5, d = Math.hypot(x, y);
    const k = [
      () => d < .34 ? 1 - Math.hypot(x + .12, y + .12) * 1.6 : 0,          /* khối cầu */
      () => .5 + .5 * Math.sin(d * 34),                                   /* vòng đồng tâm */
      () => y > Math.sin(x * 7) * .12 ? .35 + y : 0,                       /* đồi */
      () => (x + y + 1) / 2,                                              /* dải đậm dần */
      () => Math.abs(x) < .22 && y > -.3 + x * x * 3 ? .85 : .08,          /* chao đèn */
      () => d < .38 && Math.hypot(x - .14, y + .06) > .28 ? .95 : 0        /* trăng khuyết */
    ][i % 6]();
    if (k <= .04) continue;
    g.beginPath();
    g.arc((c + .5) * step, (r + .5) * step, Math.min(.62, k * .6) * step, 0, 6.2832);
    g.fill();
  }
}

function signature(v) {
  let tiles = [];
  const prints = Array.from({ length: 12 }, (_, i) => {
    const c = document.createElement('canvas');
    c.width = c.height = ART_SIZE;
    drawPrint(c.getContext('2d'), ART_SIZE, i, v);
    return c;
  });
  return {
    init({ w, h }) {
      const narrow = w < 700, n = narrow ? 12 : 24;
      tiles = Array.from({ length: n }, (_, i) => {
        const size = (narrow ? 40 : 52) + hash(i * 5) * (narrow ? 22 : 44);
        let x, y;
        if (narrow) {                       /* chỉ dải trên và dải dưới, không đè chữ */
          x = ((i % 6) + .2 + hash(i) * .6) / 6 * w;
          y = (i < 6 ? .03 + hash(i * 3) * .1 : .87 + hash(i * 3) * .1) * h;
        } else {                            /* vòng elip quanh khối chữ, so le hai bán kính */
          const a = (i + hash(i) * .5) / n * 6.2832, far = i % 2 ? 1 : .86;
          x = w / 2 + Math.cos(a) * w * .47 * far;
          y = h / 2 + Math.sin(a) * h * .45 * far;
        }
        return { x, y, size, tilt: (hash(i * 9) - .5) * .7, phase: hash(i * 11) * 6.2832, art: i % prints.length };
      });
    },
    frame({ ctx, w, h, pal, t }) {
      ctx.fillStyle = pal[0];
      ctx.fillRect(0, 0, w, h);
      for (const s of tiles) {
        ctx.save();
        ctx.translate(s.x + Math.cos(t * .0003 + s.phase) * 6, s.y + Math.sin(t * .0004 + s.phase) * 9);
        ctx.rotate(s.tilt + Math.sin(t * .0002 + s.phase) * .05);
        ctx.beginPath();
        ctx.roundRect(-s.size / 2, -s.size / 2, s.size, s.size, s.size * .16);
        ctx.shadowColor = 'rgba(0,0,0,.08)';
        ctx.shadowBlur = 12;
        ctx.shadowOffsetY = 3;
        ctx.fillStyle = pal[0];
        ctx.fill();
        ctx.shadowColor = 'transparent';
        ctx.clip();
        ctx.drawImage(prints[s.art], -s.size / 2, -s.size / 2, s.size, s.size);
        ctx.restore();
      }
    }
  };
}

function ornament(g, w, h, i, v) {
  const size = Math.max(w, h);
  g.save();
  g.translate((w - size) / 2, (h - size) / 2);
  drawPrint(g, size, i, v);
  g.restore();
}
