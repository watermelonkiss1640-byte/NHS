/* New Horizon Supply — tiny progressive-enhancement script */
(function () {
  'use strict';

  var targets = [
    '.eyebrow',
    '.hero h1',
    '.lead',
    '.pill',
    '.features .feature'
  ];

  var reduce = window.matchMedia &&
               window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduce) {
    targets.forEach(function (selector, index) {
      document.querySelectorAll(selector).forEach(function (el, i) {
        el.classList.add('reveal', 'reveal-' + Math.min(index + i + 1, 5));
      });
    });
  }

  // Smooth-scroll to the contact block when the "coming soon" pill is clicked.
  var pill = document.querySelector('.pill');
  var footer = document.querySelector('.site-footer');
  if (pill && footer) {
    pill.setAttribute('role', 'button');
    pill.setAttribute('tabindex', '0');
    var go = function () {
      footer.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    };
    pill.addEventListener('click', go);
    pill.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
    });
  }
})();
