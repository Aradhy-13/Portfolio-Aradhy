/* Brush doodles scattered in the empty parts of the page. */
window.doodles = function (pg, needs, inks) {
  const el = pg.el, W = pg.w, H = pg.h, small = innerWidth < 760, cell = small ? 100 : 138;
  let n = el.id.length * 97 + 13; const rnd = () => (n = (n * 16807) % 2147483647) / 2147483647;
  const keep = [...el.querySelectorAll('.paint,.wash,.piece,.easel,.tubes,.play-acts,.portrait,.sun,.crit,.year,.tale,h2,h3,p,figure,details,.button')].map(e => {
    let r = e.getBoundingClientRect();
    if (e.matches('h2:not([aria-label]),h3,p:not(.acts)')) { const g = document.createRange(); g.selectNodeContents(e); r = g.getBoundingClientRect(); }
    const m = e.matches('.sun') ? r.width * .25 : 8;
    let x = r.left + scrollX - pg.x, y = r.top + scrollY - pg.y, w = r.width, h = r.height;
    if (e.matches('.year')) { x = 0; w = W; }
    return [x - m, y - m, x + w + m, y + h + m];
  }).concat(pg.keep || []);
  const ring = (x, y, r, k = 14) => Array.from({ length: k + 2 }, (_, i) => [x + Math.cos(i / k * 6.283) * r, y + Math.sin(i / k * 6.283) * r]);
  const spiral = (x, y, r) => Array.from({ length: 30 }, (_, i) => [x + Math.cos(i * .5) * r * i / 30, y + Math.sin(i * .5) * r * i / 30]);
  /* every shape is a list of [points, colour number, width as a share of r] */
  const shapes = [
    (x, y, r) => [...Array.from({ length: 10 }, (_, i) => { const a = i * .628, c = Math.cos(a), s = Math.sin(a); return [[[x + c * r * .45, y + s * r * .45], [x + c * r, y + s * r]], 0, .24]; }), [spiral(x, y, r * .32), 1, .2]],
    (x, y, r) => [[[0, 2, 4, 1, 3, 0].map(i => [x + Math.sin(i * 1.2566) * r, y - Math.cos(i * 1.2566) * r]), 0, .12, false]],
    (x, y, r) => [[spiral(x, y, r), 2, .14]],
    (x, y, r) => [[Array.from({ length: 25 }, (_, i) => { const t = i / 24 * 6.283; return [x + Math.pow(Math.sin(t), 3) * r, y - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * r / 16]; }), 1, .13]],
    (x, y, r) => [[[[x - r, y + r], [x, y], [x + r, y - r]], 2, .09], ...[-.5, 0, .5].flatMap(k => [-1, 1].map(d => [[[x + k * r, y - k * r], [x + k * r + (d < 0 ? -.45 : .1) * r, y - k * r + (d < 0 ? -.1 : .45) * r]], 2, .22]))],
    (x, y, r) => [[Array.from({ length: 24 }, (_, i) => [x - r + i / 23 * 2 * r, y + Math.sin(i * .8) * r * .35]), 1, .15]],
    (x, y, r) => [0, 1, 2, 3].map(i => { const c = Math.cos(i * .785) * r * .8, s = Math.sin(i * .785) * r * .8; return [[[x - c, y - s], [x + c, y + s]], 0, .13]; }),
    (x, y, r) => [[ring(x, y, r * .5), 1, .14], ...Array.from({ length: 8 }, (_, i) => { const c = Math.cos(i * .785), s = Math.sin(i * .785); return [[[x + c * r * .72, y + s * r * .72], [x + c * r, y + s * r]], 0, .16]; })]
    ,
    (x, y, r) => [[[...Array.from({ length: 12 }, (_, i) => { const a = 1 + i / 11 * 4.3; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; }), ...Array.from({ length: 8 }, (_, i) => { const a = 4.55 - i / 7 * 2.8; return [x + r * .5 + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8]; })], 0, .13]],
    (x, y, r) => [[[[-1, .1], [1, -.7], [.25, .8], [-.05, .2], [-1, .1]].map(([a, b]) => [x + a * r, y + b * r]), 1, .1, false], [[[x - r * .05, y + r * .2], [x + r, y - r * .7]], 2, .08]],
    (x, y, r) => [[[[-.9, .4], [-1, 0], [-.55, -.2], [-.35, -.65], [.2, -.6], [.45, -.2], [.95, -.15], [1, .35], [.5, .45], [-.9, .4]].map(([a, b]) => [x + a * r, y + b * r]), 2, .12]]
  ];
  let count = 0;
  for (let row = 0; row * cell < H; row++) for (let col = 0; col * cell < W; col++) {
    const r = (small ? 22 : 30) + rnd() * (small ? 12 : 22), x = col * cell + cell * (.3 + rnd() * .4), y = row * cell + cell * (.3 + rnd() * .4);
    if (x < r || x > W - r || y < r + 10 || y > H - r - 10 || keep.some(([a, b, c, d]) => x + r > a && x - r < c && y + r > b && y - r < d)) continue;
    const parts = shapes[count % 3 ? Math.floor(rnd() * shapes.length) : 0](x, y, r), shift = Math.floor(rnd() * inks.length);
    Crew.add({ key: `${el.id}-d${count++}`, kind: 'brush', order: 4, x: pg.x + x, top: pg.y + y - r, bottom: pg.y + y + r, needs: needs(y),
      steps: parts.map(([pts, c, w, smooth]) => { const ink = inks[(c + shift) % inks.length]; return Crew.step.stroke(pg, pts, { width: Math.max(4, r * w), c: [ink, ink, ink], body: 1.2, dry: .18, rag: .2, smooth: smooth !== false }, 900); }) });
  }
};
