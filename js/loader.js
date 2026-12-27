/* The OBSIDIAN loading screen from the older portfolio. window.INTRO starts the painting. */
window.INTRO = new Promise(done => {
      const $ = s => document.querySelector(s), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => 1 - Math.pow(1 - t, 3);
      const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
      const ld = $('#ld'), ring = $('#ring'), lt = $('#lt');
      function wob(t) { let d = ''; for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 2, r = 118 + 7 * Math.sin(a * 9 + t * 4) + 4 * Math.sin(a * 5 - t * 3); d += (i ? 'L' : 'M') + (150 + r * Math.cos(a)).toFixed(1) + ' ' + (150 + r * Math.sin(a)).toFixed(1) } return d + 'Z' }
      if (calm) { document.body.classList.add('go'); done() } else {
        document.body.style.overflow = 'hidden'; const t0 = performance.now();
        (function f(n) { const t = (n - t0) / 1000; ring.setAttribute('d', wob(t)); ring.style.strokeDashoffset = 1 - ease(clamp(t / 1.8)); if (t < 3) requestAnimationFrame(f) })(t0);
        setTimeout(() => { lt.textContent = 'OBSIDIAN.'; ld.classList.add('glow') }, 2000);
        setTimeout(() => { ld.classList.add('out'); document.body.classList.add('go'); document.body.style.overflow = ''; done() }, 2900);
      }
});
