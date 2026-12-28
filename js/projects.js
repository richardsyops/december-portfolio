(() => {
  const USER = 'richardsyops';
  const grid = document.getElementById('project-grid');
  const source = document.getElementById('project-source');
  const count = document.getElementById('all-count');
  const modalBody = document.getElementById('project-modal-body');
  const modalElement = document.getElementById('project-modal');
  const curated = [
    {
      name: 'MyYear Recap',
      repo: 'myyear-recap',
      category: 'frontend',
      icon: 'MY',
      description: 'A private offline-first yearbook for memories, milestones and people, with browser-owned storage and portable backups.',
      stack: ['React','TypeScript','IndexedDB','PWA'],
      architecture: 'A Vite application stores memory records and compressed photos in IndexedDB, falls back to localStorage when IndexedDB is blocked, and supports validated JSON backup/restore, print layouts and share-card exports.',
      focus: 'Personal data ownership, resilient browser storage and careful backup recovery.'
    },
    {
      name: 'SkillForge Learning',
      repo: 'skillforge-learning',
      category: 'frontend',
      icon: 'SF',
      description: 'A browser-first JavaScript learning workbench with guided lessons, coding challenges and isolated assessment execution.',
      stack: ['Vanilla JS','HTML5','CSS3','Playwright'],
      architecture: 'A local-first learning app tracks lesson progress and challenge attempts. Submitted code runs in an opaque-origin iframe and a dedicated worker with restrictive network access and a bounded execution time.',
      focus: 'Learning experience design, sandbox boundaries and deterministic feedback.'
    },
    {
      name: 'Family Location Tracker',
      owner: 'Team-Daredevil',
      repo: 'Family-location-tracker-',
      category: 'fullstack',
      icon: 'FL',
      description: 'A consent-first family safety application for approved membership, live location visibility and SOS status.',
      stack: ['JavaScript','Firebase Auth','Realtime Database','Vercel'],
      architecture: 'Firebase Authentication and trusted admin custom claims gate membership. Realtime Database rules restrict location writes to each approved member. The project requires Firebase rules/functions deployment and first-admin setup before family use.',
      focus: 'Permission boundaries, real-time state and safety-first UX.'
    },
    {
      name: 'Multi-LLM Workspace',
      repo: 'Multi-LLM-Unified-Workspace',
      category: 'fullstack',
      icon: 'AI',
      description: 'An experimental local workspace for model requests, conversation sessions and optional web-search context.',
      stack: ['Python','FastAPI','SQLite','OpenRouter'],
      architecture: 'A FastAPI application routes model requests through OpenRouter, supports configured fallback models, stores sessions in SQLite and can add Tavily search context. It is a single-user learning project, not a hardened public service.',
      focus: 'API orchestration, local persistence and safe handling of untrusted context.'
    },
    {
      name: 'JAMB CBT Simulator',
      repo: 'jamb-cbt-practice',
      category: 'frontend',
      icon: 'CBT',
      description: 'A browser-based JAMB practice simulator with 60 sample questions, timed attempts, question review and session recovery. Not an official JAMB product.',
      stack: ['HTML5','CSS3','Vanilla JS'],
      architecture: 'The static app stores practice candidate and attempt state in browser storage, includes question navigation and a 60-question sample bank, and validates question-bank integrity. Its scoring model is illustrative, not an official JAMB result calculation.',
      focus: 'Exam-style interaction, state restoration and clear demo boundaries.'
    },
    {
      name: 'December Product Lab',
      repo: 'december-projects-hub',
      category: 'fullstack',
      icon: 'LAB',
      description: 'A suite of eight distinct local-first product experiments across money, community, queues, creator workflows, events, memories and learning.',
      stack: ['HTML5','CSS3','JavaScript','React','TypeScript'],
      architecture: 'The suite deliberately avoids a shared dashboard template. Each product has a separate user workflow and visual direction, with browser-owned data and export/import where it fits the experience.',
      focus: 'Product discovery, distinct interaction models and honest prototype boundaries.'
    }
  ];
  let projects = curated.map(item => ({ ...item, url: `https://github.com/${item.owner || USER}/${item.repo}`, stars: null, language: null, updated: null }));
  let activeFilter = 'all';
  const CACHE_KEY = 'december-github-cache-v1';
  const CACHE_TTL = 15 * 60 * 1000;
  function readCache() {
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      return cached && Date.now() - cached.savedAt < CACHE_TTL ? cached.data : null;
    } catch { return null; }
  }
  function writeCache(data) {
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data })); } catch { /* storage can be unavailable or full */ }
  }
  async function githubFetch(url) {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 6500);
    try {
      const response = await fetch(url, { headers: { Accept: 'application/vnd.github+json' }, signal: controller.signal });
      if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
      return response.json();
    } finally { window.clearTimeout(timeout); }
  }

  function safeText(value) { return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
  function projectCard(project, index) {
    const tags = (project.stack || []).slice(0, 3).map(tag => `<span class="project-tag">${safeText(tag)}</span>`).join('');
    const stats = [project.language, Number.isFinite(project.stars) ? `★ ${project.stars}` : null].filter(Boolean).join(' · ') || 'CURATED PROJECT';
    return `<div class="col-md-6 col-xl-4"><article class="project-card">
      <div class="project-card-top"><span class="project-index">0${index + 1} / SELECTED</span><span class="project-icon">${safeText(project.icon || 'R.')}</span></div>
      <span class="project-category">${project.category === 'frontend' ? 'FRONTEND' : 'FULL-STACK / TOOLS'}</span>
      <h3>${safeText(project.name)}</h3><p>${safeText(project.description)}</p>
      <div class="project-tags">${tags}</div>
      <div class="project-card-footer"><button type="button" data-project="${safeText(project.repo)}">Architecture notes ↗</button><a href="${safeText(project.url)}" target="_blank" rel="noopener noreferrer">Repository ↗</a></div>
      <span class="project-stats mt-2">${safeText(stats)}</span>
    </article></div>`;
  }
  function render() {
    const filtered = projects.filter(project => activeFilter === 'all' || project.category === activeFilter);
    if (count) count.textContent = String(projects.length).padStart(2, '0');
    if (!filtered.length) { grid.innerHTML = '<div class="col-12"><div class="no-projects">No projects in this category yet.</div></div>'; return; }
    grid.innerHTML = filtered.map((project, index) => projectCard(project, index)).join('');
  }
  function showModal(repo) {
    const project = projects.find(item => item.repo === repo);
    if (!project || !modalBody || !window.bootstrap) return;
    modalBody.innerHTML = `<p class="eyebrow">${project.category === 'frontend' ? 'FRONTEND ENGINEERING' : 'PRODUCT & SYSTEMS'}</p>
      <h2 class="modal-project-title" id="project-modal-title">${safeText(project.name)}</h2>
      <p class="modal-project-description">${safeText(project.description)}</p>
      <div class="modal-detail-grid">
        <div class="modal-detail"><span>ARCHITECTURE</span><p>${safeText(project.architecture || 'See the repository README and source for implementation details.')}</p></div>
        <div class="modal-detail"><span>ENGINEERING FOCUS</span><p>${safeText(project.focus || 'Product thinking, interface quality and maintainable implementation.')}</p></div>
      </div>
      <div class="project-tags mb-4">${(project.stack || []).map(tag => `<span class="project-tag">${safeText(tag)}</span>`).join('')}</div>
      <div class="modal-links"><a href="${safeText(project.url)}" target="_blank" rel="noopener noreferrer">Open GitHub repository ↗</a>${project.homepage ? `<a href="${safeText(project.homepage)}" target="_blank" rel="noopener noreferrer">Live project ↗</a>` : ''}</div>`;
    bootstrap.Modal.getOrCreateInstance(modalElement).show();
  }
  grid?.addEventListener('click', event => {
    const button = event.target.closest('[data-project]');
    if (button) showModal(button.dataset.project);
  });
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
    render();
  }));

  async function loadCommitCount() {
    const value = document.getElementById('commit-count');
    const note = document.getElementById('commit-count-note');
    try {
      const data = await githubFetch('https://api.github.com/search/commits?q=author:richardsyops+committer-date:2026-01-01..2026-12-31&per_page=1');
      if (value) value.textContent = String(data.total_count ?? '—');
      if (note) note.textContent = 'Public commits matched to 2026';
    } catch {
      if (value) value.textContent = '—';
      if (note) note.textContent = 'GitHub activity count unavailable';
    }
  }

  async function loadGitHub() {
    try {
      const cached = readCache();
      const [data, profile] = cached ? [cached.repos, cached.profile] : await Promise.all([
        githubFetch(`https://api.github.com/users/${USER}/repos?type=owner&sort=updated&per_page=100`),
        githubFetch(`https://api.github.com/users/${USER}`)
      ]);
      if (!cached) writeCache({ repos: data, profile });
      {
        const bio = document.getElementById('github-bio');
        if (bio && profile.bio) { bio.textContent = profile.bio; bio.hidden = false; }
        const websiteLink = document.getElementById('profile-website');
        if (websiteLink && profile.blog) {
          const website = /^https?:\/\//i.test(profile.blog) ? profile.blog : `https://${profile.blog}`;
          try {
            const parsed = new URL(website);
            if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
              websiteLink.href = parsed.href;
              websiteLink.textContent = 'Website ↗';
              websiteLink.hidden = false;
            }
          } catch { /* ignore invalid profile URL */ }
        }
        const xLink = document.getElementById('profile-x');
        if (xLink && profile.twitter_username) {
          xLink.href = `https://x.com/${encodeURIComponent(profile.twitter_username)}`;
          xLink.hidden = false;
        }
      }
      const byName = new Map(data.map(repo => [repo.name.toLowerCase(), repo]));
      projects = curated.map(item => {
        const live = byName.get(item.repo.toLowerCase());
        return live ? { ...item, url: live.html_url, stars: live.stargazers_count, language: live.language, homepage: live.homepage || null, description: live.description || item.description } : { ...item, url: `https://github.com/${item.owner || USER}/${item.repo}` };
      });
      if (source) source.textContent = 'GITHUB API + CURATED CONTEXT';
      const repoCount = document.getElementById('repo-count');
      const repoNote = document.getElementById('repo-count-note');
      if (repoCount) repoCount.textContent = Number.isFinite(profile.public_repos) ? String(profile.public_repos) : String(data.length);
      if (repoNote) repoNote.textContent = 'Public repositories on the GitHub profile';
    } catch (error) {
      if (source) source.textContent = 'CURATED FALLBACK / API UNAVAILABLE';
      const repoCount = document.getElementById('repo-count');
      const repoNote = document.getElementById('repo-count-note');
      if (repoCount) repoCount.textContent = '—';
      if (repoNote) repoNote.textContent = 'Live count unavailable; project cards remain available';
    }
    render();
    if (grid) grid.setAttribute('aria-busy', 'false');
  }
  render();
  loadGitHub();
  loadCommitCount();
})();