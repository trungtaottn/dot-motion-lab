const canvas = document.getElementById('sample');
const action = document.getElementById('sample-action');
const choices = document.querySelectorAll('[data-demo]');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const palette = ['#a82218', '#ffcb56', '#fff1c9'];
const effects = {
  bloom: () => ({
    init() {},
    frame({ ctx, w, h, t }) {
      const size = Math.min(w, h);
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.translate((w - size) / 2, (h - size) / 2);
      drawBloom(ctx, size, t / 2400);
      ctx.restore();
    },
  }),
  wave: fxHalftoneWave,
  spring: fxSpring,
};
let effect = effects.bloom();
let paused = false;
let needsFrame = true;

// Spring integrates on every frame, even at speed zero. Freeze the drawing as well as the clock.
const sample = run(canvas, {
  init(st) {
    effect.init(st);
    needsFrame = true;
  },
  frame(st) {
    if (st.speed || needsFrame) effect.frame(st);
    needsFrame = false;
  },
  click(st) {
    if (st.speed) effect.click?.(st);
  },
}, { pal: palette });

function updateAction() {
  sample.speed = paused || reduced.matches ? 0 : 1;
  action.hidden = reduced.matches;
  action.setAttribute('aria-label', paused ? 'Phát' : 'Tạm dừng');
  action.innerHTML = DMI.svg(paused ? 'play' : 'pause', { size: 20, title: false });
}
choices.forEach(button => button.addEventListener('click', () => {
  if (button.getAttribute('aria-pressed') === 'true') return;
  choices.forEach(choice => choice.setAttribute('aria-pressed', choice === button));
  effect = effects[button.dataset.demo]();
  sample.t = 1200;
  sample.ptr.in = false;
  if (sample.w) sample.fx.init(sample);
}));
action.addEventListener('click', () => {
  paused = !paused;
  updateAction();
});
reduced.addEventListener('change', updateAction);
updateAction();

document.querySelectorAll('[data-icon]').forEach(node => {
  node.innerHTML = DMI.svg(node.dataset.icon, { size: 20, title: false });
});
const prints = {
  dots: [fxHalftoneWave(), ['#a82218', '#ffcb56']],
  motion: [fxDottedWaves(), ['#29201e', '#fff1c9', '#ffb800']],
};
document.querySelectorAll('[data-art]').forEach(cv => {
  const [fx, pal] = prints[cv.dataset.art];
  const state = { ctx: cv.getContext('2d'), w: cv.width, h: cv.height, t: 1500, pal };
  fx.init(state);
  fx.frame(state);
});

if (location.protocol === 'file:') {
  document.querySelectorAll('a[href^="/gallery"]').forEach(a => a.href = 'index.html' + a.hash);
} else {
  fetch('data/catalog.json').then(response => response.json()).then(({ counts }) => {
    const format = new Intl.NumberFormat('vi');
    document.querySelectorAll('[data-count]').forEach(el => {
      const count = counts[el.dataset.count];
      if (Number.isInteger(count)) el.textContent = format.format(count);
    });
  }).catch(() => {}); // Counts are optional when the catalog isn't available.
}
