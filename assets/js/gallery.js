(() => {
  const viewer = document.querySelector('.viewer');
  if (!viewer?.showModal) return;
  const photos = Array.from(document.querySelectorAll('.photo-grid figure > a'))
    .filter(link => link.querySelector('img'));
  const image = viewer.querySelector('img');
  const caption = viewer.querySelector('.caption');
  const [prev, next, close] = viewer.querySelectorAll('button');
  let index;
  function show(i) {
    index = (i + photos.length) % photos.length;
    const link = photos[index];
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    caption.innerHTML = link.parentElement.querySelector('figcaption')?.innerHTML || '';
    caption.scrollTop = 0;
    viewer.querySelector('span').textContent = (index + 1) + ' / ' + photos.length;
  }
  photos.forEach((link, i) => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(i);
    viewer.showModal();
  }));
  prev.disabled = next.disabled = photos.length < 2;
  prev.onclick = () => show(index - 1);
  next.onclick = () => show(index + 1);
  close.onclick = () => viewer.close();
  viewer.onkeydown = event => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  };
  let start;
  image.ontouchstart = event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  };
  image.ontouchend = event => {
    if (!start || window.visualViewport?.scale > 1) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > Math.max(50, Math.abs(end.clientY - start.clientY))) {
      show(index + (dx < 0 ? 1 : -1));
    }
  };
})();
