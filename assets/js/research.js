// Keep the theme preference shared with the existing article pages.
const theme = document.getElementById('theme-switch');
const root = document.documentElement;
theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
theme.addEventListener('click', () => {
  const mode = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = mode;
  theme.setAttribute('aria-pressed', mode === 'dark');
  try { localStorage.setItem('theme', mode); } catch {}
});

document.addEventListener('click', event => {
  const contact = document.querySelector('.wechat[open]');
  if (contact && !contact.contains(event.target)) contact.open = false;
});
document.addEventListener('keydown', event => {
  const contact = document.querySelector('.wechat[open]');
  if (event.key === 'Escape' && contact) contact.open = false;
});

const publications = document.querySelector('.pub-list, .paper-detail');
const viewer = document.querySelector('.media-viewer');
if (viewer) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const slot = viewer.querySelector('.media-slot');
  const visible = new Set();
  function syncVideo(video) {
    if (!visible.has(video) || reducedMotion.matches || document.hidden || viewer.open) {
      video.pause();
    } else {
      video.play().catch(() => {}); // Browsers that disable autoplay keep the poster.
    }
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
      syncVideo(entry.target);
    }
  });
  publications.querySelectorAll('video').forEach(video => observer.observe(video));
  reducedMotion.addEventListener('change', () => visible.forEach(syncVideo));
  document.addEventListener('visibilitychange', () => visible.forEach(syncVideo));

  publications.addEventListener('click', event => {
    const trigger = event.target.closest('.expand-media');
    if (!trigger) return;
    const article = trigger.closest('article');
    const preview = article.querySelector('img,video').cloneNode();
    document.getElementById('media-caption').textContent = article.querySelector('h1, h3').textContent;
    slot.replaceChildren(preview);
    viewer.showModal();
    visible.forEach(syncVideo);
    if (preview.tagName === 'VIDEO') {
      preview.muted = true;
      preview.controls = true;
      preview.play().catch(() => {});
    }
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    slot.replaceChildren();
    visible.forEach(syncVideo);
  });
}
