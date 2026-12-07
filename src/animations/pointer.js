export function initPointerEffects() {
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (!finePointer) return;

  const glow = document.querySelector('.pointer-glow');
  const liquidArt = document.querySelector('.liquid-art');

  let pointerX = window.innerWidth / 2;
  let pointerY = window.innerHeight / 2;
  let glowX = pointerX;
  let glowY = pointerY;

  window.addEventListener('pointermove', (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (glow) {
      glow.style.setProperty('--pointer-x', `${pointerX}px`);
      glow.style.setProperty('--pointer-y', `${pointerY}px`);
      glow.classList.add('is-visible');
    }
  }, { passive: true });

  const animateGlow = () => {
    glowX += (pointerX - glowX) * 0.16;
    glowY += (pointerY - glowY) * 0.16;
    if (glow) {
      glow.style.left = `${glowX}px`;
      glow.style.top = `${glowY}px`;
    }
    requestAnimationFrame(animateGlow);
  };
  animateGlow();

  liquidArt?.addEventListener('pointermove', (event) => {
    const rect = liquidArt.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    liquidArt.style.setProperty('--liquid-x', `${x * 28}px`);
    liquidArt.style.setProperty('--liquid-y', `${y * 28}px`);
    liquidArt.style.setProperty('--liquid-rotate', `${x * 8}deg`);
  });

  liquidArt?.addEventListener('pointerleave', () => {
    liquidArt.style.setProperty('--liquid-x', '0px');
    liquidArt.style.setProperty('--liquid-y', '0px');
    liquidArt.style.setProperty('--liquid-rotate', '0deg');
  });

  document.querySelectorAll('.project-card').forEach((card) => {
    let rect;
    card.addEventListener('pointerenter', () => { rect = card.getBoundingClientRect(); });
    card.addEventListener('pointermove', (event) => {
      if (!rect) rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--tilt-x', `${-y * 4}deg`);
      card.style.setProperty('--tilt-y', `${x * 4}deg`);
      card.style.setProperty('--shine-x', `${(x + 0.5) * 100}%`);
      card.style.setProperty('--shine-y', `${(y + 0.5) * 100}%`);
    });
    card.addEventListener('pointerleave', () => {
      rect = null;
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });

  document.querySelectorAll('.magnetic').forEach((element) => {
    element.addEventListener('pointermove', (event) => {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      element.style.transform = `translate(${x * 0.08}px, ${y * 0.12}px)`;
    });
    element.addEventListener('pointerleave', () => {
      element.style.transform = '';
    });
  });
}
