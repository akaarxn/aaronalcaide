{
  // Al pulsar una foto pequeña, se ve en grande.
  const grande = document.getElementById('foto');
  const minis = document.getElementById('minis');
  minis.addEventListener('click', (e) => {
    const mini = e.target.closest('a');
    if (!mini || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    grande.removeAttribute('srcset');
    grande.src = mini.getAttribute('href');
    grande.alt = mini.firstElementChild.alt;
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches) grande.animate({ opacity: [0.2, 1] }, 350);
    minis.querySelector('[aria-current]')?.removeAttribute('aria-current');
    mini.setAttribute('aria-current', 'true');
  });
}
