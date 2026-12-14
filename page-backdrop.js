(() => {
  const hosts = [...document.querySelectorAll('[data-backdrop-slides]')];
  hosts.forEach(host => {
    const sources = (host.dataset.backdropSlides || '').split('|').map(source => source.trim()).filter(Boolean);
    if (!sources.length) return;
    const layer = document.createElement('div');
    layer.className = 'page-backdrop-layer';
    layer.setAttribute('aria-hidden', 'true');
    const images = sources.map((source, index) => {
      const image = document.createElement('img');
      image.src = source;
      image.alt = '';
      image.decoding = 'async';
      if (index === 0) {
        image.classList.add('is-active');
        image.fetchPriority = 'high';
      }
      layer.appendChild(image);
      return image;
    });
    host.prepend(layer);
    if (images.length < 2) return;
    let active = 0;
    window.setInterval(() => {
      if (document.hidden) return;
      images[active].classList.remove('is-active');
      active = (active + 1) % images.length;
      images[active].classList.add('is-active');
    }, 5000);
  });
})();
