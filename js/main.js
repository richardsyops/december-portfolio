(() => {
  const typingTarget = document.getElementById('typing-text');
  const phrases = ['turning ideas into interfaces', 'building useful digital products', 'making complex flows feel simple', 'learning by shipping'];
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;
  function type() {
    if (!typingTarget || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const phrase = phrases[phraseIndex];
    charIndex += deleting ? -1 : 1;
    typingTarget.textContent = phrase.slice(0, charIndex);
    let delay = deleting ? 34 : 62;
    if (!deleting && charIndex === phrase.length) { deleting = true; delay = 1450; }
    else if (deleting && charIndex === 0) { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; delay = 300; }
    window.setTimeout(type, delay);
  }
  if (typingTarget) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) typingTarget.textContent = phrases[0];
    else window.setTimeout(type, 500);
  }

  const targetDate = new Date('2027-01-01T00:00:00+01:00').getTime();
  const countdownIds = { days: 'count-days', hours: 'count-hours', minutes: 'count-minutes', seconds: 'count-seconds' };
  function updateCountdown() {
    let remaining = Math.max(0, targetDate - Date.now());
    const values = { days: Math.floor(remaining / 86400000) };
    remaining %= 86400000;
    values.hours = Math.floor(remaining / 3600000);
    remaining %= 3600000;
    values.minutes = Math.floor(remaining / 60000);
    values.seconds = Math.floor((remaining % 60000) / 1000);
    Object.entries(countdownIds).forEach(([key, id]) => {
      const node = document.getElementById(id);
      if (node) node.textContent = String(values[key]).padStart(2, '0');
    });
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  const counters = document.querySelectorAll('.counter[data-count]');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const node = entry.target;
      const end = Number(node.dataset.count) || 0;
      const start = performance.now();
      const duration = 900;
      function tick(now) {
        const progress = Math.min(1, (now - start) / duration);
        node.textContent = String(Math.round(end * (1 - Math.pow(1 - progress, 3)))).padStart(2, '0');
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      observer.unobserve(node);
    }), { threshold: .5 });
    counters.forEach(counter => observer.observe(counter));
  } else counters.forEach(counter => { counter.textContent = String(counter.dataset.count).padStart(2, '0'); });

  const summary = 'Richard — 2026 Dev Wrapped: 6 featured builds, 8 core skills, 3 visual themes. Frontend & Software Engineer. Explore the work: https://github.com/richardsyops';
  const feedback = document.getElementById('share-feedback');
  async function copyText(text) {
    if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return true; }
    const field = document.createElement('textarea');
    field.value = text; field.style.position = 'fixed'; field.style.opacity = '0';
    document.body.appendChild(field); field.select();
    const success = document.execCommand('copy'); field.remove();
    if (!success) throw new Error('Clipboard copy was rejected');
    return true;
  }
  document.getElementById('copy-wrapped')?.addEventListener('click', async () => {
    try { await copyText(summary); if (feedback) feedback.textContent = 'Wrapped summary copied.'; }
    catch { if (feedback) feedback.textContent = 'Copy was blocked by the browser. Select and copy the summary manually.'; }
  });
  document.getElementById('share-wrapped')?.addEventListener('click', async () => {
    window.dispatchEvent(new Event('december:confetti'));
    try {
      if (navigator.share) { await navigator.share({ title: 'Richard — 2026 Dev Wrapped', text: summary }); if (feedback) feedback.textContent = 'Share sheet opened.'; }
      else { await copyText(summary); if (feedback) feedback.textContent = 'Share is unavailable here; summary copied instead.'; }
    } catch (error) {
      if (error.name !== 'AbortError' && feedback) feedback.textContent = 'Sharing was unavailable. Use Copy summary instead.';
    }
  });

  document.querySelectorAll('#siteNav .nav-link').forEach(link => link.addEventListener('click', () => {
    const nav = document.getElementById('siteNav');
    if (nav?.classList.contains('show') && window.bootstrap?.Collapse) {
      window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
    }
  }));

  const form = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');
  form?.addEventListener('submit', async event => {
    event.preventDefault();
    const fields = ['contact-name', 'contact-email', 'contact-message'].map(id => document.getElementById(id));
    fields.forEach(field => field.classList.toggle('is-invalid', !field.checkValidity()));
    const invalid = fields.find(field => !field.checkValidity());
    if (invalid) {
      if (formFeedback) formFeedback.textContent = invalid.validationMessage || 'Please complete this field correctly.';
      invalid.focus();
      return;
    }
    const [name, email, message] = fields.map(field => field.value.trim());
    const formatted = `Hello Richard,\n\nI'm ${name} (${email}).\n\n${message}\n\nSent from your December Edition portfolio.`;
    try {
      await copyText(formatted);
      if (formFeedback) formFeedback.textContent = 'Message copied. Open your GitHub profile and send it through a contact channel you prefer.';
      form.reset();
      fields.forEach(field => field.classList.remove('is-invalid'));
    } catch {
      if (formFeedback) formFeedback.textContent = 'Your message is valid, but clipboard access was blocked. Copy the text manually and contact me through GitHub.';
    }
  });
  form?.querySelectorAll('input,textarea').forEach(field => field.addEventListener('input', () => field.classList.remove('is-invalid')));
})();