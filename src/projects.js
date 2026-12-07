import { projects } from './data/projects.js';

export function renderProjects() {
  const grid = document.getElementById('project-grid');
  if (!grid) return;

  grid.innerHTML = projects.map((project) => `
    <article class="project-card" data-category="${project.category}" data-project-id="${project.id}">
      <button class="project-open" type="button" data-open-project="${project.id}" aria-label="View details for ${project.title}">
        <div class="project-visual ${project.visual}">
          <span class="visual-grid" aria-hidden="true"></span>
          <span class="visual-orbit visual-orbit-a" aria-hidden="true"></span>
          <span class="visual-orbit visual-orbit-b" aria-hidden="true"></span>
          <span class="visual-label">${project.visualLabel}</span>
          <span class="visual-index">${project.number}</span>
          <span class="visual-mark" aria-hidden="true">${project.id === 'cinescope' ? 'C' : project.id === 'weather-app' ? '°' : project.id === 'graphics-project' ? '✳' : project.id === 'dao-governance' ? '◇' : '↗'}</span>
        </div>
        <div class="project-card-content">
          <div class="project-card-meta"><span>${project.categoryLabel}</span><span>${project.type}</span></div>
          <div class="project-card-title-row"><h3>${project.title}</h3><span class="project-arrow" aria-hidden="true">↗</span></div>
          <p>${project.description}</p>
          <div class="project-tags">${project.stack.map((tag) => `<span>${tag}</span>`).join('')}</div>
        </div>
      </button>
    </article>
  `).join('');

  updateProjectCount(projects.length);
}

export function initProjectFilters() {
  const filters = [...document.querySelectorAll('.filter-button')];
  const cards = [...document.querySelectorAll('.project-card')];
  filters.forEach((button) => {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      filters.forEach((filter) => {
        const active = filter === button;
        filter.classList.toggle('is-active', active);
        filter.setAttribute('aria-pressed', String(active));
      });

      let visible = 0;
      cards.forEach((card) => {
        const show = category === 'all' || card.dataset.category === category;
        card.hidden = !show;
        if (show) visible += 1;
      });
      updateProjectCount(visible);
    });
  });
}

export function initProjectDialog() {
  const dialog = document.getElementById('project-dialog');
  const content = document.getElementById('dialog-content');
  const closeButton = dialog?.querySelector('.dialog-close');
  if (!dialog || !content) return;

  document.getElementById('project-grid')?.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-project]');
    if (!trigger) return;
    const project = projects.find((item) => item.id === trigger.dataset.openProject);
    if (!project) return;

    content.innerHTML = `
      <p class="dialog-kicker">${project.number} / ${project.categoryLabel}</p>
      <h2 id="dialog-title">${project.title}</h2>
      <p class="dialog-summary">${project.description}</p>
      <div class="dialog-section"><span>OVERVIEW</span><p>${project.details}</p></div>
      <div class="dialog-section"><span>MY CONTRIBUTION</span><p>${project.contribution}</p></div>
      <div class="dialog-section"><span>KEY FEATURES</span><ul>${project.features.map((feature) => `<li>${feature}</li>`).join('')}</ul></div>
      <div class="dialog-section"><span>TECHNOLOGIES</span><div class="project-tags">${project.stack.map((tag) => `<span>${tag}</span>`).join('')}</div></div>
      <a class="button button-dark dialog-repo" href="${project.repository}" target="_blank" rel="noreferrer">VIEW REPOSITORY <span aria-hidden="true">↗</span></a>
    `;
    dialog.showModal();
    document.body.classList.add('dialog-open');
  });

  const closeDialog = () => {
    dialog.close();
    document.body.classList.remove('dialog-open');
  };
  closeButton?.addEventListener('click', closeDialog);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });
  dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));
}

function updateProjectCount(count) {
  const target = document.getElementById('project-count');
  if (target) target.textContent = `${String(count).padStart(2, '0')} PROJECT${count === 1 ? '' : 'S'}`;
}
