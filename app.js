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
