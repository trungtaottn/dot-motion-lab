const canvas = document.getElementById('sample');
const action = document.getElementById('sample-action');
const choices = document.querySelectorAll('[data-demo]');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const themes = ['#1d2416', '#d9fb82', '#f0f1e9'];
const sample = run(canvas, fxHalftoneWave(), { pal: themes });
let mode = 'wave';

function updateAction() {
  action.textContent = mode === 'spring' ? 'Tạo nhịp' : sample.speed ? 'Tạm dừng' : 'Phát';
  action.disabled = reduced;
}

choices.forEach(button => button.addEventListener('click', () => {
  if (mode === button.dataset.demo) return;
  mode = button.dataset.demo;
  choices.forEach(choice => choice.setAttribute('aria-pressed', choice === button));
  sample.fx = mode === 'spring' ? fxSpring() : fxHalftoneWave();
  sample.speed = 1;
  sample.t = 1200;
  if (sample.w) sample.fx.init(sample);
  updateAction();
}));

action.addEventListener('click', () => {
  if (mode === 'spring') {
    sample.ptr.x = sample.w / 2;
    sample.ptr.y = sample.h / 2;
    sample.fx.click(sample);
  } else {
    sample.speed = sample.speed ? 0 : 1;
  }
  updateAction();
});
updateAction();

fetch('data/catalog.json').then(response => {
  if (!response.ok) throw new Error('Không tải được số mẫu');
  return response.json();
}).then(({ counts }) => {
  const format = new Intl.NumberFormat('vi');
  document.querySelectorAll('[data-count]').forEach(el => {
    const count = counts[el.dataset.count];
    if (Number.isInteger(count)) el.textContent = format.format(count);
  });
}).catch(() => {});
