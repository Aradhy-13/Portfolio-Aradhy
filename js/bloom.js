/* The butterfly and the painted garden doodles around the sunflower. Coordinates are local to the hero. */
window.bloom = function (pg, sun) {
  const el = pg.el, C = PAINT, W = pg.w, H = pg.h, small = innerWidth <= 820;
  const box = s => { const r = el.querySelector(s).getBoundingClientRect(); return { x: r.left + scrollX - pg.x, y: r.top + scrollY - pg.y, w: r.width, h: r.height }; };
  const word = box('h1 .paint'), left = box('.hero-left'), top = word.y + word.h, mid = (top + left.y) / 2;
  /* big sunflower */
  const r = small ? W * .14 : Math.max(80, Math.min(115, W * .085)), fx = small ? W * .15 : W * .29, fy = small ? W * .62 : mid;
  const P = (a, d, k = 0) => [fx + Math.cos(a) * d - Math.sin(a) * k, fy + Math.sin(a) * d + Math.cos(a) * k];
  let prev = [sun];
  const part = (key, list) => { const t = Crew.add({ key: 'home-f' + key, kind: 'brush', order: 1, needs: prev, x: pg.x + fx, top: pg.y + fy - r, bottom: pg.y + fy + r * 3,
    steps: list.map(([p, w, c]) => Crew.step.stroke(pg, p, { width: w * r, c, body: 1.4, dry: .1, rag: .18 }, r * 9)) }); prev = [t]; };
  const green = [C.green, '#2FB98A', '#064A37'];
  const ring = (n, turn, to, c) => Array.from({ length: n }, (_, i) => i / n * 6.283 + turn).flatMap(a => [-1, 1, 0].map(k => [[P(a, r * .4, k * r * .05), P(a, r * (.4 + to) / 2, k * r * .13), P(a, r * to)], k ? .13 : .16, c]));
  const leaf = d => [-.07, .07, 0].map(k => [[[fx, fy + r * 1.8], [fx + d * r * .55, fy + r * (1.42 + k)], [fx + d * r * 1.05, fy + r * 1.45]], .18, green]);
  part('stem', [[[[fx, fy + r * .5], [fx - r * .12, fy + r * 1.6], [fx, fy + r * 2.7]], .15, green], ...leaf(1)]);
  part('back', ring(15, .21, 1.18, [C.orange, '#FFA800', '#E87500']));
  part('front', ring(15, 0, 1, [C.yellow, C.yellowLight, '#FFD000']));
  part('heart', [[Array.from({ length: 80 }, (_, i) => P(i * .33, r * .4 * i / 80)), .18, ['#6B3A14', '#8A4B17', '#4A2408']],
    ...Array.from({ length: 24 }, (_, i) => { const a = i * 2.4, d = r * .4 * Math.sqrt((i + 1) / 24); return [[P(a, d), P(a, d + 2)], .06, ['#2A1606', '#4A2408', '#190C02']]; })]);
  pg.keep = [[0, 0, W, 80], [fx - r * 1.3, fy - r * 1.3, fx + r * 1.3, fy + r * 2.7]];
};
