/* Brush-to-reveal: each canvas is a coat of paint that the pointer wipes away. */
document.querySelectorAll('.peek canvas').forEach(cv => {
  const g = cv.getContext('2d'); let last = null, open = false, width = 0;
  const coat = () => {
    if (!cv.clientWidth || cv.clientWidth === width) return;
    width = cv.width = cv.clientWidth; cv.height = cv.clientHeight; if (open) return;
    g.globalCompositeOperation = 'source-over'; g.fillStyle = cv.dataset.c; g.fillRect(0, 0, cv.width, cv.height);
    g.lineCap = 'round';
    for (let i = 0; i < 70; i++) {            // bristle texture
      const y = Math.random() * cv.height;
      g.strokeStyle = i % 2 ? '#ffffff30' : '#00000022'; g.lineWidth = 2 + Math.random() * 5;
      g.beginPath(); g.moveTo(Math.random() * cv.width * .4, y); g.lineTo(cv.width * (.6 + Math.random() * .4), y + Math.random() * 12 - 6); g.stroke();
    }
  };
  new ResizeObserver(coat).observe(cv);
  cv.addEventListener('pointermove', e => {
    const b = cv.getBoundingClientRect(), p = [e.clientX - b.left, e.clientY - b.top];
    if (last) {
      g.globalCompositeOperation = 'destination-out'; g.strokeStyle = '#000';
      for (let i = -6; i <= 6; i++) {
        g.lineWidth = 4 + Math.random() * 5;
        g.beginPath(); g.moveTo(last[0] + i * 2, last[1] + i * 4); g.lineTo(p[0] + i * 2, p[1] + i * 4); g.stroke();
      }
    }
    last = p;
  });
  ['pointerleave', 'pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, () => last = null));
  cv.reveal = () => { open = true; g.clearRect(0, 0, cv.width, cv.height); };
});
document.getElementById('showall').onclick = () => document.querySelectorAll('.peek canvas').forEach(c => c.reveal());
