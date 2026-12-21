// Rice dust and fireflies drifting through the mill's last light.
// Pure decoration: it never blocks a click and needs no image files.
export function startAmbient(canvas) {
  const ctx = canvas.getContext('2d');
  let motes = [];
  function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    motes = Array.from({ length: 70 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1 + Math.random() * 2.6,
      drift: 0.12 + Math.random() * 0.35,
      phase: i * 1.7,
      firefly: i % 9 === 0,
    }));
  }
  resize();
  addEventListener('resize', resize);
  let frame = 0;
  (function draw() {
    frame += 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const mote of motes) {
      mote.y -= mote.drift;
      mote.x += Math.sin(frame / 60 + mote.phase) * 0.25;
      if (mote.y < -6) { mote.y = canvas.height + 6; mote.x = Math.random() * canvas.width; }
      const glow = mote.firefly ? 0.55 + 0.45 * Math.sin(frame / 18 + mote.phase) : 0.35;
      ctx.beginPath();
      ctx.arc(mote.x, mote.y, mote.firefly ? mote.r + 1.4 : mote.r, 0, Math.PI * 2);
      ctx.fillStyle = mote.firefly ? `rgba(190,255,140,${glow})` : `rgba(255,220,150,${glow})`;
      ctx.shadowBlur = mote.firefly ? 14 : 6;
      ctx.shadowColor = mote.firefly ? '#b6ff7a' : '#ffd98a';
      ctx.fill();
    }
    requestAnimationFrame(draw);
  })();
}
