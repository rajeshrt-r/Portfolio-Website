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

  const footer = document.querySelector('.site-footer');
  if (footer) {
    if ('IntersectionObserver' in window) {
      const footerBackgroundObserver = new IntersectionObserver(([entry], observer) => {
        if (entry.isIntersecting) {
          footer.classList.add('footer-bg-ready');
          observer.disconnect();
        }
      }, { rootMargin: '600px 0px' });
      footerBackgroundObserver.observe(footer);
    } else {
      footer.classList.add('footer-bg-ready');
    }
  }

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
