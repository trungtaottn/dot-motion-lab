// One printed frame on the cover; the same drawing runs on the library's canvas clock inside.
function drawBloom(ctx, size, phase) {
  ctx.save();
  ctx.translate(size / 2, size / 2);
  ctx.scale(size / 600, size / 600);
  const turn = Math.PI * 2;
  const gold = '#ffbf39', cream = '#fff1c9';
  function dot(x, y, r, color) {
    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.arc(x, y, r, 0, turn);
    ctx.fill();
  }
  function ring(r, opacity) {
    ctx.strokeStyle = 'rgba(255,225,157,' + opacity + ')';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, turn);
    ctx.stroke();
  }
  ring(272, .5);
  ring(222, .3);
  for (let i = 0; i < 144; i++) {
    const a = i * turn / 144;
    dot(260 * Math.cos(a), 260 * Math.sin(a), i % 12 ? 1 : 3, gold);
  }
  ctx.rotate(phase * .14);
  bloomDots(phase, 144, 26, (x, y, r, shade) => dot(x, y, r, shade > .84 ? cream : gold));
  ring(20, .9);
  dot(0, 0, 9, gold);
  for (let i = 0; i < 3; i++) {
    ctx.rotate(turn / 3);
    dot(272, 0, 6, cream);
  }
  ctx.restore();
}

function bloomDots(phase, spokes, steps, dot) {
  const turn = Math.PI * 2;
  // Vary both dot size and radius along each spoke to fold the paper into petals.
  for (let j = 0; j < spokes; j++) {
    const a = turn * j / spokes;
    const petal = .5 + .5 * Math.cos(a * 12);
    for (let i = 1; i <= steps; i++) {
      const u = i / steps;
      const twist = u * (.58 + .2 * Math.sin(phase)) + a;
      const r = 22 + u * 222 - 74 * u ** 3 * (1 - petal);
      const shade = .5 + .5 * Math.cos(a * 12 + u * 4 + phase * .8);
      const scale = (.6 + 4.1 * Math.sin(u * 2.4)) * (.32 + .68 * shade);
      dot(Math.cos(twist) * r, Math.sin(twist) * r, scale, shade);
    }
  }
}
