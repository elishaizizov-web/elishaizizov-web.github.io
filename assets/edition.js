(() => {
  // Retain the food when the reader switches from shopping to blessings.
  const input = document.querySelector('#suche, #food');
  const otherGuide = document.querySelector('.switch-guide');
  if (input && otherGuide) {
    const target = new URL(otherGuide.href);
    function transfer() {
      const term = input.value.trim();
      if (term) target.searchParams.set('suche', term);
      else target.searchParams.delete('suche');
      otherGuide.href = target.href;
    }
    input.addEventListener('input', transfer);
    input.closest('main').addEventListener('click', transfer);
    window.addEventListener('hashchange', transfer);
    input.form?.addEventListener('reset', () => queueMicrotask(transfer));
    if (input.id === 'food') {
      const term = new URLSearchParams(location.search).get('suche');
      if (term) {
        input.value = term.slice(0,100);
        input.dispatchEvent(new Event('input'));
      }
    }
    transfer();
  }
  for (const clip of document.querySelectorAll('.clip')) {
    const video = clip.querySelector('video');
    const watch = clip.querySelector('button');
    let viewer;
    if (typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
      viewer = document.createElement('dialog');
      viewer.setAttribute('aria-label',video.getAttribute('aria-label'));
      viewer.className = 'viewer';
      const close = document.createElement('button');
      close.type = 'button';
      close.textContent = 'Schließen';
      viewer.append(close);
      document.body.append(viewer);
      close.addEventListener('click', () => viewer.close());
      viewer.addEventListener('click', e => {
        if (e.target === viewer) viewer.close();
      });
      viewer.addEventListener('close', () => {
        video.pause();
        clip.prepend(video);
        video.controls = false;
        watch.hidden = false;
        watch.focus({preventScroll:true});
      });
    }
    video.controls = false;
    watch.hidden = false;
    watch.addEventListener('click', async () => {
      video.controls = true;
      watch.hidden = true;
      if (viewer) {
        viewer.append(video);
        viewer.showModal();
      } else video.focus({preventScroll:true});
      try { await video.play(); }
      catch { /* Leave the native controls and the Instagram link available. */ }
    });
    video.addEventListener('play', () => {
      watch.hidden = true;
      document.querySelectorAll('.clip video').forEach(v => {if (v !== video) v.pause();});
    });
    video.addEventListener('ended', () => {
      if (viewer?.open) viewer.close();
      video.currentTime = 0;
      video.controls = false;
      watch.hidden = false;
    });
  }
  if (location.hash === '#social-media') document.getElementById('videos')?.scrollIntoView();
})();
