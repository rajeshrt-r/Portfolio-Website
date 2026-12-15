(() => {
  const menuButton = document.getElementById('menu-toggle-btn');
  const mobileNav = document.getElementById('mobile-nav');

  if (menuButton && mobileNav) {
    const syncMenuState = () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      mobileNav.setAttribute('aria-hidden', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    };

    syncMenuState();
    new MutationObserver(syncMenuState).observe(menuButton, {
      attributes: true,
      attributeFilter: ['aria-expanded']
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        menuButton.click();
        menuButton.focus();
      }
    });
  }

  const dialogs = [...document.querySelectorAll('[role="dialog"][aria-modal="true"]')]
    .filter((dialog) => dialog.id !== 'project-modal-backdrop');

  dialogs.forEach((dialog) => {
    let opener = null;
    const closeButton = dialog.querySelector('button[aria-label*="Close"]');

    if (!dialog.hasAttribute('tabindex')) {
      dialog.setAttribute('tabindex', '-1');
    }

    const isOpen = () => dialog.getAttribute('aria-hidden') === 'false';
    const getFocusableElements = () => [...dialog.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )].filter((element) => element.getClientRects().length > 0);

    const stateObserver = new MutationObserver(() => {
      if (isOpen()) {
        opener = document.activeElement;
        (closeButton || dialog).focus();
      } else if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus();
        opener = null;
      }
    });

    stateObserver.observe(dialog, {
      attributes: true,
      attributeFilter: ['aria-hidden']
    });

    document.addEventListener('keydown', (event) => {
      if (!isOpen()) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeButton?.click();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = getFocusableElements();
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!first || !last) {
        event.preventDefault();
        dialog.focus();
      } else if (!dialog.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  });
})();
