import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/animations.css';

import { initParticleScene } from './animations/particle-scene.js';
import { initScrollAnimations } from './animations/scroll.js';
import { initPointerEffects } from './animations/pointer.js';
import { renderProjects, initProjectFilters, initProjectDialog } from './projects.js';
import { stack } from './data/stack.js';
import { initNavigation } from './navigation.js';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

renderProjects();
initProjectFilters();
initProjectDialog();
initNavigation();
initStackTabs();
initRotatingWord();
initYear();

if (!reduceMotion) {
  initParticleScene();
  initScrollAnimations();
  initPointerEffects();
}

function initStackTabs() {
  const buttons = [...document.querySelectorAll('.stack-tab')];
  const label = document.querySelector('.stack-panel-label');
  const tags = document.getElementById('stack-tags');
  const context = document.getElementById('stack-context');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const item = stack[button.dataset.stack];
      if (!item) return;

      buttons.forEach((candidate) => {
        const active = candidate === button;
        candidate.classList.toggle('is-active', active);
        candidate.setAttribute('aria-selected', String(active));
      });

      label.textContent = item.label;
      tags.replaceChildren(...item.tags.map((tag) => {
        const span = document.createElement('span');
        span.textContent = tag;
        return span;
      }));
      context.textContent = item.context;
    });
  });
}

function initRotatingWord() {
  const target = document.getElementById('rotating-word');
  const words = ['mobile', 'web', 'graphics', 'backend'];
  let index = 0;
  if (!target || reduceMotion) return;

  window.setInterval(() => {
    target.classList.add('is-changing');
    window.setTimeout(() => {
      index = (index + 1) % words.length;
      target.textContent = words[index];
      target.classList.remove('is-changing');
    }, 220);
  }, 2400);
}

function initYear() {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
}
