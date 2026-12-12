(function () {
  const button = document.getElementById('scroll-top-btn');

  if (!button) {
    return;
  }

  const updateVisibility = () => {
    button.classList.toggle('visible', window.scrollY > 500);
  };

  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', updateVisibility, { passive: true });
  updateVisibility();
})();
