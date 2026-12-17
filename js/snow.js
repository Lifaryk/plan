(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: '0',
  });
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  const chars = ['*', '.', '+', '·'];
  let width = 0;
  let height = 0;
  let flakes = [];

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.min(60, Math.max(20, Math.floor((width * height) / 28000)));
    while (flakes.length < targetCount) {
      flakes.push(makeFlake(true));
    }
    if (flakes.length > targetCount) {
      flakes.length = targetCount;
    }
  };

  const makeFlake = (randomY = false) => ({
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -16,
    speed: 0.35 + Math.random() * 0.65,
    drift: (Math.random() - 0.5) * 0.3,
    size: 11 + Math.floor(Math.random() * 5),
    alpha: 0.12 + Math.random() * 0.22,
    char: chars[Math.floor(Math.random() * chars.length)],
  });

  const tick = () => {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.y += f.speed;
      f.x += f.drift;

      if (f.y > height + 16) {
        flakes[i] = makeFlake(false);
        continue;
      }
      if (f.x < -16) f.x = width + 16;
      if (f.x > width + 16) f.x = -16;

      ctx.font = `${f.size}px "Adwaita Mono", monospace`;
      ctx.fillStyle = `rgba(216, 219, 214, ${f.alpha})`;
      ctx.fillText(f.char, f.x, f.y);
    }
    requestAnimationFrame(tick);
  };

  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(tick);
})();
