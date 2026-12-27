window.CRITTERS = {"butterfly": [85.5, 59, 230, 78, 30, 38], "bee": [17, 15, 110, 22, 19, 20], "ladybug": [84, 14, 90, 86, 19, 16], "dragonfly": [11, 56, 140, 16, 95, 28], "petal": [73.5, 51, 60, 28, 118, 13]};
/* Hand-drawn doodles on the front page: they sketch themselves in, then wiggle and fly. */
(() => {
  const P = (d, f = 'none', x = '') => `<path pathLength="1" d="${d}" fill="${f}" ${x}/>`, O = (x, y, r, f = 'none') => `<circle pathLength="1" cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const dash = d => `<path class="trail" d="${d}"/>`, both = s => `<g class="w">${s}</g><g transform="scale(-1 1)"><g class="w">${s}</g></g>`;
  const ART = {
    butterfly: dash('M-6 34C-20 58-58 56-52 36s28-4 8 14') + both(P('M3-9C12-42 50-54 55-32S36 0 4-3Z', '#FF8FB8') + P('M4 1C32-4 52 14 43 33S9 40 3 10Z', '#FFC94D')
      + P('M35-26c-6-4-13 2-9 7s14 3 13-6-12-15-21-7') + O(27, 20, 7, '#8FD3FF') + O(45, -34, 2.5, '#fff')) + P('M-4-12Q-7 10 0 30 7 10 4-12Z', '#7A5CFF') + O(0, -18, 9, '#FFE489')
      + P('M-3-26C-6-44-22-46-21-37s10 4 7-1M3-26C6-44 22-46 21-37s-10 4-7-1') + P('M-3-20h.1M3-20h.1M-3-15q3 3 6 0'),
    dragonfly: dash('M-30 38c-14 8-30 2-24-8') + `<g transform="rotate(35)">` + both(P('M4-12C20-34 56-32 54-18S24-4 4-10Z', '#BDEBFF') + P('M4-4C22-10 52 0 48 12S18 14 4 0Z', '#D9F6FF') + P('M10-12q18-8 34-7M10-2q16 2 28 9'))
      + O(0, -8, 8, '#35C9A5') + O(0, 7, 6.5, '#8BE0B0') + O(0, 19, 5.5, '#35C9A5') + O(0, 30, 4.5, '#8BE0B0') + O(0, 39, 3.5, '#35C9A5') + O(-7, -22, 7, '#fff') + O(7, -22, 7, '#fff') + P('M-6-22h.1M6-22h.1') + '</g>',
    bee: dash('M-30 8c-12 16-30 4-18-6s18 22-8 30') + `<g class="w">` + P('M-6-16C-30-48 6-58 4-18Z', '#D9F6FF') + P('M8-18C12-52 44-42 18-14Z', '#D9F6FF') + '</g>' + P('M-30 6C-28-24 30-24 32 4S-26 36-30 6Z', '#FFD43B')
      + P('M-14-14q-7 20 0 38M2-17q-6 22 0 43', 'none', 'style="stroke-width:7"') + P('M19-3h.1M28-2h.1M19 8q5 5 10 0M-30 6l-10 3'),
    ladybug: P('M-34 14C-34-36 34-36 34 14Q0 30-34 14Z', '#FF6B57') + P('M0-23V22') + O(-17, -2, 6, '#1d1b3a') + O(17, -2, 6, '#1d1b3a') + O(-12, 12, 3.5, '#1d1b3a') + O(13, 12, 3.5, '#1d1b3a')
      + P('M-13-22C-12-42 12-42 13-22', '#3a355f') + P('M-6-38q-4-10-13-8M6-38q4-10 13-8M-24 20l-6 9M0 23v10M24 20l6 9'),
    petal: P('M-34 14C-18-30 22-32 36-14 22 20-12 30-34 14Z', '#FFD43B') + P('M-34 14Q0 6 28-10') + dash('M-44 30c10 12 28 8 34-4'),
    plane: dash('M-20 24c-10 22-42 18-36 0s28-6 14 10') + P('M-38-4 40-32 14 30-2 8Z', '#fff') + P('M-2 8 40-32-14 2-10 26-2 8', '#BDEBFF'),
    palette: P('M0-34C44-36 52 6 26 18 12 22 24 36 0 36-52 34-48-32 0-34Z', '#F4C58A') + O(-22, -8, 7, '#FF6B57') + O(-4, -20, 7, '#FFD43B') + O(18, -14, 7, '#4C7DFF') + O(-18, 14, 7, '#35C9A5') + O(8, 16, 5, '#fff'),
    heart: P('M0 30C-50-2-30-40 0-16 30-40 50-2 0 30Z', '#FF8FB8') + P('M-22-12q4-10 13-7') + dash('M-34 38q30 14 62-6'),
    star: P('M0-36Q5-6 36 0 5 6 0 36-5 6-36 0-5-6 0-36Z', '#FFD43B') + P('M24-30v12M18-24h12M-26 22v10M-31 27h10')
  };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, home = document.querySelector('#home');
  document.head.insertAdjacentHTML('beforeend', `<style>
  .crit{position:absolute;z-index:2;left:var(--x);top:var(--y);width:var(--s);aspect-ratio:1;translate:-50% -50%;overflow:visible;pointer-events:none;animation:drift 7s ease-in-out infinite}
  .crit path,.crit circle{stroke:#1d1b3a;stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;animation:draw 2.2s ease-out both}
  .crit .trail{fill:none;stroke-dasharray:3 8;animation:march 1.4s linear infinite}
  .crit .w{animation:flap .9s ease-in-out infinite}.butterfly{z-index:3}
  @keyframes draw{from{stroke-dashoffset:1;fill-opacity:0}60%{fill-opacity:0}to{stroke-dashoffset:0;fill-opacity:1}}
  @keyframes march{to{stroke-dashoffset:-22}} @keyframes flap{50%{transform:scaleX(.6)}}
  @keyframes drift{25%{translate:-42% -62%;rotate:7deg}50%{translate:-55% -54%;rotate:-4deg}75%{translate:-47% -40%;rotate:5deg}}
  @media(max-width:820px){.crit{left:var(--mx);top:var(--my);width:var(--ms)}}
  @media(prefers-reduced-motion:reduce){.crit,.crit *{animation:none!important}}</style>`);
  Object.entries(window.CRITTERS).forEach(([name, [x, y, s, mx, my, ms]], i) => {
    const boil = calm ? '' : '<animate attributeName="seed" values="1;5;9" dur=".5s" calcMode="discrete" repeatCount="indefinite"/>';
    home.insertAdjacentHTML('beforeend', `<svg class="crit ${name}" viewBox="-60 -60 120 120" aria-hidden="true" style="--x:${x}%;--y:${y}%;--s:${s}px;--mx:${mx}%;--my:${my}vw;--ms:${ms}vw;animation-delay:-${i}s"><filter id="boil${i}" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence baseFrequency=".06" numOctaves="1">${boil}</feTurbulence><feDisplacementMap in="SourceGraphic" scale="3"/></filter><g filter="url(#boil${i})">${ART[name]}</g></svg>`);
  });
})();
