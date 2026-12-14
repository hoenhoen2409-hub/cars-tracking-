// §5 level tabs (National / Hanoi / HCMC). A #lez-<level> link opens that tab and scrolls to §5.
(function () {
  const tabs = Array.from(document.querySelectorAll('.lez-tabs button'));
  const section = document.getElementById('policy-section');

  function show(level) {
    tabs.forEach(function (tab) {
      const on = tab.dataset.level === level;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      document.getElementById('lez-' + tab.dataset.level).hidden = !on;
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () { show(tab.dataset.level); });
  });

  function open(level) {
    show(level);
    section.scrollIntoView();
  }

  document.querySelectorAll('a[href^="#lez-"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      history.replaceState(null, '', link.getAttribute('href'));
      open(link.getAttribute('href').replace('#lez-', ''));
    });
  });

  const fromHash = location.hash.replace('#lez-', '');
  if (tabs.some(function (tab) { return tab.dataset.level === fromHash; })) {
    show(fromHash);
    // The sections above are drawn after data loads, so scroll once they have their height.
    window.addEventListener('load', function () {
      setTimeout(function () { open(fromHash); }, 600);
    });
  }
})();
