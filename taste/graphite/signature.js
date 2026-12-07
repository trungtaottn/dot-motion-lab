/* Chữ ký "graphite": sóng xám dựng bằng dither Bayer, trôi chậm. */
const CELL = 3;

/* tô một ảnh dither: field(x, y) trả 0..1, mỗi ô CELL px là sáng hoặc nền */
function dither(g, cols, rows, field, light, dark) {
  const img = g.createImageData(cols, rows), px = img.data;
  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const on = rgb(light), off = rgb(dark);
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const c = field(x, y) > (BAYER[(y & 3) * 4 + (x & 3)] + .5) / 16 ? on : off;
    const i = (y * cols + x) * 4;
    px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]; px[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
}

function signature(v) {
  const off = document.createElement('canvas'), g = off.getContext('2d');
  return {
    init({ w, h }) {
      off.width = Math.ceil(w / CELL);
      off.height = Math.ceil(h / CELL);
    },
    frame({ ctx, w, h, pal, t }) {
      const cols = off.width, rows = off.height, s = t * .00025;
      dither(g, cols, rows, (x, y) => {
        const u = x / cols, q = y / rows;
        const fold = Math.sin(u * 4.2 + q * 2.6 - s) + .6 * Math.sin(u * 2 - q * 5 + s * .7);
        const rib = .5 + .5 * Math.sin((u * 1.4 + q + fold * .12) * 36);
        const light = Math.max(0, Math.min(1, .46 + fold * .34));
        return light * (.8 + .2 * rib);
      }, '#6c6c6c', '#141414');
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(off, 0, 0, cols * CELL, rows * CELL);
    }
  };
}

/* ba trường dither tĩnh: khối cầu, các cột, vòng sóng */
function ornament(g, w, h, i, v) {
  const cols = Math.ceil(w / CELL), rows = Math.ceil(h / CELL), r = Math.min(cols, rows) * .34;
  const off = document.createElement('canvas');
  off.width = cols;
  off.height = rows;
  dither(off.getContext('2d'), cols, rows, (x, y) => {
    const dx = x - cols / 2, dy = y - rows / 2, d = Math.hypot(dx, dy);
    if (i === 0) return d < r ? 1 - Math.hypot(dx + r * .4, dy + r * .4) / (r * 1.7) : 0;
    if (i === 1) {
      const bar = Math.floor((dx + r * 1.5) / (r * .5)), inBar = (dx + r * 1.5) % (r * .5) < r * .34;
      const top = r - (bar + 1) * r * .32;
      return bar >= 0 && bar < 6 && inBar && dy < r && dy > top ? .25 + (r - dy) / (r * 2) : 0;
    }
    return d < r * 1.25 ? (.5 + .5 * Math.sin(d / r * 16)) * (1 - d / (r * 1.3)) : 0;
  }, '#d8d8d8', v('--surface'));
  g.imageSmoothingEnabled = false;
  g.drawImage(off, 0, 0, cols * CELL, rows * CELL);
}
