(function () {
  'use strict';

  var root = document.documentElement;
  var hasIO = 'IntersectionObserver' in window;

  // Header hairline once the page has scrolled.
  var hero = document.querySelector('.hero__eyebrow');
  if (hero && hasIO) {
    new IntersectionObserver(function (entries) {
      root.classList.toggle('is-scrolled', !entries[0].isIntersecting);
    }).observe(hero);
  }

  // Highlight the nav link of the section in view.
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  if (hasIO) {
    var byId = {};
    links.forEach(function (a) {
      byId[a.getAttribute('href').slice(1)] = a;
    });
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (a) {
            a.classList.remove('is-active');
          });
          var link = byId[entry.target.id];
          if (link) link.classList.add('is-active');
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    Object.keys(byId).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) spy.observe(section);
    });
  }

  // Project filter.
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
  var filters = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.dataset.filter;
      filters.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      cards.forEach(function (card) {
        card.hidden = cat !== 'all' && card.dataset.category.split(' ').indexOf(cat) === -1;
      });
    });
  });
})();
