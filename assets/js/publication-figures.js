// The figure links still open the original files without dialog support.
(() => {
  const viewer = document.querySelector('#paper-viewer');
  if (!viewer || !viewer.showModal) return;
  const pane = viewer.querySelector('.viewer-scroll');
  const zoom = viewer.querySelector('.viewer-zoom');
  const credit = viewer.querySelector('.viewer-credit');

  function setZoom(enlarged) {
    const image = pane.querySelector('img');
    // Small originals can already be at their natural size in the fitted view.
    image.style.width = enlarged
      ? Math.max(image.naturalWidth, Math.round(image.clientWidth * 1.5)) + 'px'
      : '';
    pane.classList.toggle('is-zoomed', enlarged);
    zoom.textContent = enlarged ? 'Fit to screen' : 'Zoom in';
    pane.scrollTop = pane.scrollLeft = 0;
  }

  for (const link of document.querySelectorAll('.paper-figure')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const paper = link.closest('article');
      viewer.querySelector('#figure-title').textContent = paper.querySelector('h3').textContent;
      const image = link.querySelector('img').cloneNode();
      image.removeAttribute('loading');
      pane.replaceChildren(image);
      const source = paper.querySelector('.figure-credit');
      credit.replaceChildren(...(source ? [source.cloneNode(true)] : []));
      setZoom(false);
      viewer.showModal();
    });
  }

  function toggleZoom() {
    setZoom(!pane.classList.contains('is-zoomed'));
  }
  zoom.addEventListener('click', toggleZoom);
  pane.addEventListener('click', event => {
    if (event.target.tagName === 'IMG') toggleZoom();
  });
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
})();
