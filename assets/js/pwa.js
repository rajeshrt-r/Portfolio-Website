if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('../service-worker.js')
      .catch((error) => {
        console.error('Service worker registration failed:', error);
      });
  });
}

const protectImages = () => {
  document.querySelectorAll('img').forEach((image) => {
    image.draggable = false;
    image.style.userSelect = 'none';
    image.style.webkitUserSelect = 'none';
    image.style.webkitTouchCallout = 'none';
    image.style.setProperty('-webkit-user-drag', 'none');
  });
};

document.addEventListener('contextmenu', (event) => {
  event.preventDefault();
}, true);

document.addEventListener('dragstart', (event) => {
  if (event.target instanceof Element && event.target.closest('img')) {
    event.preventDefault();
  }
}, true);

document.addEventListener('DOMContentLoaded', () => {
  protectImages();

  const imageObserver = new MutationObserver((mutations) => {
    if (mutations.some((mutation) => mutation.addedNodes.length > 0)) {
      protectImages();
    }
  });

  imageObserver.observe(document.body, {
    childList: true,
    subtree: true
  });
});
