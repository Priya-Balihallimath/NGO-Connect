(function () {
  var toggle = document.getElementById('mobile-menu-toggle');
  var menu = document.getElementById('mobile-menu');

  if (!toggle || !menu) {
    return;
  }

  toggle.addEventListener('click', function () {
    var isHidden = menu.hasAttribute('hidden');

    if (isHidden) {
      menu.removeAttribute('hidden');
    } else {
      menu.setAttribute('hidden', '');
    }

    toggle.setAttribute('aria-expanded', String(isHidden));

    toggle.setAttribute(
      'aria-label',
      isHidden ? 'Close navigation menu' : 'Open navigation menu'
    );
  });
})();