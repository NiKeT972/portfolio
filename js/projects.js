/* ============================================================
   PROJECTS.JS — Render project cards, filter, featured section
   Depends on: projects-data.js being loaded first
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Render featured projects (index + projects page) ── */
  const featuredGrid = document.getElementById('featuredProjectsGrid');
  if (featuredGrid) {
    const featured = projectsData.filter(p => p.featured);
    featuredGrid.innerHTML = featured.map(p => buildCard(p, true)).join('');
  }

  /* ── Render all projects grid ── */
  const allGrid = document.getElementById('allProjectsGrid');
  if (allGrid) {
    allGrid.innerHTML = projectsData.map(p => buildCard(p, false)).join('');
  }

  /* ── Filter functionality ── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (filterBtns.length && allGrid) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const cat = btn.dataset.filter;
        const cards = allGrid.querySelectorAll('.project-card');

        cards.forEach(card => {
          const match = (cat === 'all') || (card.dataset.category === cat);
          if (match) {
            card.style.display = '';
            card.classList.remove('filtering-out');
            void card.offsetWidth; // force reflow
            card.classList.add('filtering-in');
            setTimeout(() => card.classList.remove('filtering-in'), 400);
          } else {
            card.classList.add('filtering-out');
            setTimeout(() => { card.style.display = 'none'; }, 250);
          }
        });
      });
    });
  }

  /* ── Mini featured cards on homepage (max 3) ── */
  const homeFeatured = document.getElementById('homeFeaturedGrid');
  if (homeFeatured) {
    const top3 = projectsData.filter(p => p.featured).slice(0, 3);
    homeFeatured.innerHTML = top3.map(p => buildCard(p, false)).join('');
  }
});

/* ── Build a project card HTML string ── */
function buildCard(project, isFeaturedLayout) {
  const cat    = categoryMeta[project.category] || { label: project.category, color: 'cyan' };
  const tagCls = `tag-${cat.color === 'cyan' ? '' : cat.color}`.replace('tag-', 'tag tag-').trim() || 'tag';

  const toolTags = project.tools
    .map(t => `<span class="tag">${t}</span>`)
    .join('');

  const githubBtn = project.github
    ? `<a href="${project.github}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">
         ${iconGithub()} GitHub
       </a>`
    : '';

  const demoBtn = project.demo
    ? `<a href="${project.demo}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">
         ${iconExternalLink()} Live Demo
       </a>`
    : '';

  const detailBtn = project.detailPage
    ? `<a href="${project.detailPage}" class="btn btn-primary btn-sm">View Details</a>`
    : '';

  return `
    <div class="project-card" data-category="${project.category}">
      <div class="project-card-image">
        <span class="project-icon">${project.icon}</span>
      </div>
      <div class="project-card-body">
        <span class="${tagCls}" style="font-size:0.72rem;">${cat.label}</span>
        <h3 class="project-card-title">${project.title}</h3>
        <p class="project-card-desc">${project.description}</p>
        <div class="tags-wrap">${toolTags}</div>
        <div class="project-card-result">
          ${iconTrend()} ${project.result}
        </div>
      </div>
      <div class="project-card-footer">
        ${detailBtn}${githubBtn}${demoBtn}
      </div>
    </div>
  `.trim();
}

/* ── Inline SVG helpers ── */
function iconGithub() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" style="width:14px;height:14px;"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/></svg>`;
}
function iconExternalLink() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:13px;height:13px;"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/></svg>`;
}
function iconTrend() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:14px;height:14px;"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`;
}
