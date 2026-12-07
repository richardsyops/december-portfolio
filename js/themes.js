(() => {
  const root = document.documentElement;
  const canvas = document.getElementById('festive-canvas');
  const ctx = canvas?.getContext('2d');
  const themeSelect = document.getElementById('theme-select');
  const modeToggle = document.getElementById('mode-toggle');
  const effectsToggle = document.getElementById('effects-toggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const validThemes = ['winter', 'detty', 'editorial'];
  const read = (key, fallback) => { try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* storage can be unavailable */ } };
  let theme = validThemes.includes(read('december-theme', 'winter')) ? read('december-theme', 'winter') : 'winter';
  let mode = read('december-mode', 'dark') === 'light' ? 'light' : 'dark';
  let effects = read('december-effects', 'on') !== 'off' && !reducedMotion.matches;
  let particles = [];
  let frame = 0;
  let width = 0;
  let height = 0;
  let lastFrame = 0;

  function apply() {
    root.dataset.theme = theme;
    root.dataset.mode = mode;
    if (themeSelect) themeSelect.value = theme;
    if (modeToggle) {
      modeToggle.setAttribute('aria-label', mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      modeToggle.title = mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    }
    if (effectsToggle) {
      effectsToggle.setAttribute('aria-pressed', String(effects));
      effectsToggle.setAttribute('aria-label', effects ? 'Turn festive effects off' : 'Turn festive effects on');
      effectsToggle.title = effects ? 'Turn festive effects off' : 'Turn festive effects on';
    }
    save('december-theme', theme);
    save('december-mode', mode);
    save('december-effects', effects ? 'on' : 'off');
    if (theme === 'editorial' || !effects) stop(); else start();
  }

  function resize() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(56, Math.floor(width / 22));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      r: Math.random() * 1.8 + .5, speed: Math.random() * .65 + .25,
      drift: (Math.random() - .5) * .35, alpha: Math.random() * .45 + .2
    }));
  }

  function draw(time) {
    if (!ctx || !effects || document.hidden) { frame = 0; return; }
    if (time - lastFrame < 32) { frame = requestAnimationFrame(draw); return; }
    lastFrame = time;
    ctx.clearRect(0, 0, width, height);
    const detty = theme === 'detty';
    particles = particles.filter(p => !p.confetti || p.life > 0);
    particles.forEach(p => {
      if (p.confetti) {
        p.x += p.vx; p.y += p.vy; p.vy += .045; p.life -= 1;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.life * .08);
        ctx.fillStyle = p.color; ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 45));
        ctx.fillRect(-p.r, -p.r * 1.8, p.r * 2, p.r * 3.6); ctx.restore();
        return;
      }
      p.y += p.speed;
      p.x += p.drift;
      if (p.y > height + 5) { p.y = -5; p.x = Math.random() * width; }
      if (p.x > width + 5) p.x = -5;
      if (p.x < -5) p.x = width + 5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, detty ? p.r * 1.25 : p.r, 0, Math.PI * 2);
      ctx.fillStyle = detty ? `rgba(234, 196, 95, ${p.alpha})` : `rgba(174, 225, 247, ${p.alpha})`;
      ctx.fill();
    });
    frame = requestAnimationFrame(draw);
  }

  function start() {
    if (!canvas || !ctx || reducedMotion.matches || document.hidden || frame) return;
    resize();
    frame = requestAnimationFrame(draw);
  }
  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    ctx?.clearRect(0, 0, width, height);
  }

  window.addEventListener('december:confetti', () => {
    if (!effects || theme === 'editorial') return;
    const colors = theme === 'detty' ? ['#e6bd52', '#56d5a0', '#c38cff'] : ['#74e2f5', '#459bd8', '#f1d18b'];
    for (let i = 0; i < 48; i += 1) {
      particles.push({ x: width * .5, y: height * .36, vx: (Math.random() - .5) * 7, vy: (Math.random() - 1.1) * 6, r: Math.random() * 3 + 2, life: 45 + Math.random() * 35, confetti: true, color: colors[i % colors.length] });
    }
  });

  themeSelect?.addEventListener('change', event => {
    theme = validThemes.includes(event.target.value) ? event.target.value : 'winter';
    apply();
  });
  modeToggle?.addEventListener('click', () => { mode = mode === 'dark' ? 'light' : 'dark'; apply(); });
  effectsToggle?.addEventListener('click', () => { effects = !effects && !reducedMotion.matches; apply(); });
  let resizeFrame = 0;
  window.addEventListener('resize', () => {
    if (resizeFrame) cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => { resizeFrame = 0; if (frame) resize(); });
  }, { passive: true });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : apply());
  const onMotionPreferenceChange = event => { if (event.matches) effects = false; apply(); };
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', onMotionPreferenceChange);
  else reducedMotion.addListener?.(onMotionPreferenceChange);
  apply();
})();