(() => {
  'use strict';
  const videoDialog = document.getElementById('video-dialog');
  const sourcesDialog = document.getElementById('sources-dialog');
  const container = document.getElementById('video-container');
  let trigger = null;
  const openDialog = (dialog, source) => {
    trigger = source;
    dialog.showModal();
    document.body.classList.add('no-scroll');
  };
  document.querySelectorAll('[data-reel]').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.reel;
      if (!/^[A-Za-z0-9_-]+$/.test(id)) return;
      document.getElementById('video-title').textContent = button.dataset.title;
      const iframe = document.createElement('iframe');
      iframe.title = button.dataset.title + ' no Instagram';
      iframe.src = 'https://www.instagram.com/p/' + id + '/embed/';
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      iframe.setAttribute('scrolling', 'no');
      container.replaceChildren(iframe);
      document.getElementById('video-original').href = 'https://www.instagram.com/reel/' + id + '/';
      openDialog(videoDialog, button);
    });
  });
  document.querySelectorAll('[data-open-sources]').forEach(button => {
    button.addEventListener('click', () => openDialog(sourcesDialog, button));
  });
  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => {
      if (e.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('no-scroll');
      if (dialog === videoDialog) container.replaceChildren();
      trigger?.focus();
    });
  });
})();

(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('IntersectionObserver' in window)) return;
  const targets = [...document.querySelectorAll('.hero-inner > *, .section-heading > div, .section-heading > p, .metric-card, .metrics-bottom, .audience-copy > *, .audience-chart, .reel-card, .authorial-copy > *, .partnership-list article, .partnership-end, .contact-copy > *')];
  const reveal = element => {
    element.classList.remove('reveal-pending');
    element.classList.add('is-visible');
  };
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      reveal(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
  targets.forEach(element => {
    const siblings = [...element.parentElement.children];
    const delay = Math.min(siblings.indexOf(element) * 65, 195);
    element.style.setProperty('--reveal-delay', delay + 'ms');
    element.classList.add('reveal', 'reveal-pending');
    observer.observe(element);
  });
  document.addEventListener('focusin', event => {
    const pending = event.target.closest('.reveal-pending');
    if (pending) reveal(pending);
  });
  motion.addEventListener('change', event => {
    if (!event.matches) return;
    observer.disconnect();
    targets.forEach(reveal);
  });
  window.addEventListener('beforeprint', () => targets.forEach(reveal));
})();
