import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initScrollAnimations() {
  gsap.from('.hero-eyebrow', {
    y: 16,
    opacity: 0,
    duration: 0.8,
    delay: 0.25,
    ease: 'power3.out'
  });

  gsap.from('.title-line', {
    yPercent: 115,
    opacity: 0,
    stagger: 0.13,
    duration: 1.15,
    delay: 0.28,
    ease: 'power4.out'
  });

  gsap.from('.hero-bottom > *', {
    y: 22,
    opacity: 0,
    stagger: 0.12,
    duration: 0.9,
    delay: 0.75,
    ease: 'power3.out'
  });

  gsap.to('.hero-content', {
    y: 100,
    opacity: 0.12,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 0.7
    }
  });

  gsap.to('#particle-scene', {
    scale: 0.78,
    opacity: 0.22,
    yPercent: 12,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 0.8
    }
  });

  gsap.utils.toArray('.reveal-up').forEach((element) => {
    gsap.fromTo(element,
      { y: 36, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 88%',
          once: true
        }
      }
    );
  });

  gsap.utils.toArray('.reveal-scale').forEach((element) => {
    gsap.fromTo(element,
      { scale: 0.91, opacity: 0, y: 24 },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 1.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 88%',
          once: true
        }
      }
    );
  });

  gsap.utils.toArray('.project-card').forEach((card, index) => {
    gsap.from(card, {
      y: 42,
      opacity: 0,
      duration: 0.85,
      delay: (index % 2) * 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 91%',
        once: true
      }
    });
  });

  gsap.to('.liquid-blob', {
    rotate: 20,
    scale: 1.09,
    ease: 'none',
    scrollTrigger: {
      trigger: '.intro-section',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1
    }
  });

  gsap.to('.stack-visual', {
    y: -36,
    ease: 'none',
    scrollTrigger: {
      trigger: '.stack-section',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1.1
    }
  });

  gsap.utils.toArray('.focus-card').forEach((card, index) => {
    gsap.from(card, {
      y: 36,
      opacity: 0,
      duration: 0.8,
      delay: index * 0.07,
      ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 90%', once: true }
    });
  });

  ScrollTrigger.refresh();
}
