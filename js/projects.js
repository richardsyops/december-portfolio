(() => {
  const USER = 'richardsyops';
  const grid = document.getElementById('project-grid');
  const source = document.getElementById('project-source');
  const count = document.getElementById('all-count');
  const modalBody = document.getElementById('project-modal-body');
  const modalElement = document.getElementById('project-modal');
  const curated = [
    { name: 'Nkiru’s Kitchen', repo: 'Nkiru-s-Kitchen', category: 'frontend', icon: 'NK', description: 'A Nigerian restaurant portfolio demo with menu discovery, category filters and a persistent basket experience.', stack: ['HTML5','CSS3','Vanilla JS'], architecture: 'A browser-native multi-section experience. Menu state is filtered on the client, basket variants and quantities are persisted locally, and checkout feedback stays within the demo boundary.', focus: 'Commerce interaction, responsive layout and clear demo-state communication.' },
    { name: 'JAMB CBT Simulator', repo: 'jamb-cbt-practice', category: 'frontend', icon: 'CBT', description: 'A computer-based practice experience designed around focused exam preparation and a clear learner flow.', stack: ['JavaScript','HTML5','CSS3'], architecture: 'A client-side learning interface with question presentation and practice-oriented navigation. See the repository for the current implementation details.', focus: 'Usable learning flows and exam-style interaction.' },
    { name: 'Multi-LLM Workspace', repo: 'Multi-LLM-Unified-Workspace', category: 'fullstack', icon: 'AI', description: 'A unified workspace concept for working across multiple language-model providers from one interface.', stack: ['JavaScript','APIs','UI/UX'], architecture: 'A provider-oriented interface concept. Provider credentials and production integrations should be configured outside the static portfolio; the repository documents the implementation boundary.', focus: 'API orchestration, product workflow and interface clarity.' },
    { name: 'Voidwalker', repo: 'voidwalker', category: 'frontend', icon: 'VW', description: 'A personal web experience and creative digital identity project.', stack: ['HTML5','CSS3','JavaScript'], architecture: 'A focused web experience built around its own visual identity and content. Open the repository for implementation and deployment details.', focus: 'Visual direction, responsive presentation and brand expression.' },
    { name: 'OYSCATECH ResourcesHub', repo: 'oyscatech-resourceshub', category: 'fullstack', icon: 'RH', description: 'A student-led academic resources and campus information platform for structured course discovery and submissions.', stack: ['JavaScript','Firebase','HTML/CSS'], architecture: 'Academic data is organized by faculty, department, programme and level, with General Studies treated as a cross-department category. Authentication and secure submissions are designed around Firebase.', focus: 'Information architecture, data modelling and secure user workflows.' },
    { name: 'Family Location Tracker', repo: 'Family-location-tracker-', category: 'fullstack', icon: 'FL', description: 'A family safety application concept centred on member approval, location visibility and SOS workflows.', stack: ['JavaScript','Firebase','Maps'], architecture: 'The lightweight core combines authentication, approval status, member location and SOS signalling. Sensitive location access belongs behind explicit authorization and database rules.', focus: 'Real-time state, permission boundaries and safety-first UX.' }
  ];
  let projects = curated.map(item => ({ ...item, url: `https://github.com/${USER}/${item.repo}`, stars: null, language: null, updated: null }));
  let activeFilter = 'all';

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

  async function loadGitHub() {
    try {
      const response = await fetch(`https://api.github.com/users/${USER}/repos?type=owner&sort=updated&per_page=100`, { headers: { Accept: 'application/vnd.github+json' } });
      if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
      const data = await response.json();
      const byName = new Map(data.map(repo => [repo.name.toLowerCase(), repo]));
      projects = curated.map(item => {
        const live = byName.get(item.repo.toLowerCase());
        return live ? { ...item, url: live.html_url, stars: live.stargazers_count, language: live.language, homepage: live.homepage || null, description: live.description || item.description } : { ...item, url: `https://github.com/${USER}/${item.repo}` };
      });
      if (source) source.textContent = 'GITHUB API + CURATED CONTEXT';
      const repoCount = document.getElementById('repo-count');
      const repoNote = document.getElementById('repo-count-note');
      if (repoCount) repoCount.textContent = String(data.length);
      if (repoNote) repoNote.textContent = 'Public repositories returned by GitHub';
    } catch (error) {
      if (source) source.textContent = 'CURATED FALLBACK / API UNAVAILABLE';
      const repoCount = document.getElementById('repo-count');
      const repoNote = document.getElementById('repo-count-note');
      if (repoCount) repoCount.textContent = '—';
      if (repoNote) repoNote.textContent = 'Live count unavailable; project cards remain available';
    }
    render();
  }
  render();
  loadGitHub();
})();