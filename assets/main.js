// Screenshot lightbox + gentle scroll reveal. No dependencies.
(function () {
  var dialog = document.getElementById('lightbox');
  var dialogImg = dialog ? dialog.querySelector('img') : null;
  var closeBtn = dialog ? dialog.querySelector('.lightbox-close') : null;

  document.querySelectorAll('.shot').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var img = btn.querySelector('img');
      if (!dialog || !dialogImg) return;
      dialogImg.src = btn.dataset.full || img.src;
      dialogImg.alt = img.alt;
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        window.open(dialogImg.src, '_blank', 'noopener');
      }
    });
  });

  if (dialog) {
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
    if (closeBtn) closeBtn.addEventListener('click', function () { dialog.close(); });
  }

  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showAll() {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  if (!items.length) return;

  // Content stays visible unless we can reliably animate it in.
  if (reduce || !('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('js-ready');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });

  items.forEach(function (el) { observer.observe(el); });

  // Failsafe: nothing may stay hidden if the observer never reports.
  window.setTimeout(function () {
    items.forEach(function (el) {
      if (!el.classList.contains('in')) el.classList.add('in');
    });
  }, 1500);
})();
