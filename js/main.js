/* Ellis Home Improvement LLC — site behavior (no dependencies) */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js'); // enables reveal-on-scroll styles only when JS runs

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Header state, back-to-top, mobile call bar ---------- */
  var hdr = $('#hdr');
  var totop = $('#totop');
  var mbar = $('#mbar');
  function onScroll() {
    var y = window.scrollY || root.scrollTop || 0;
    hdr.classList.toggle('scrolled', y > 24);
    mbar.classList.toggle('show', y > 24);
    totop.classList.toggle('show', y > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var burger = $('#burger');
  var mnav = $('#mobile-nav');
  function setMenu(open) {
    hdr.classList.toggle('menu-open', open);
    burger.classList.toggle('open', open);
    mnav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  burger.addEventListener('click', function () { setMenu(!mnav.classList.contains('open')); });
  $$('[data-close-menu]').forEach(function (el) { el.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mnav.classList.contains('open')) { setMenu(false); burger.focus(); }
  });

  /* ---------- Reveal on scroll ---------- */
  var rvEls = $$('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -6% 0px' });
    rvEls.forEach(function (el) { io.observe(el); });
  } else {
    rvEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Project filter tabs ---------- */
  var tabs = $$('.tab[data-filter]');
  var cards = $$('.pcard[data-cat]');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var f = tab.getAttribute('data-filter');
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('active', on);
        t.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      cards.forEach(function (c) {
        c.classList.toggle('hide', !(f === 'all' || c.getAttribute('data-cat') === f));
      });
    });
  });

  /* ---------- Testimonials carousel ---------- */
  var track = $('#track');
  var carousel = $('#carousel');
  var dots = $$('.dots .dot');
  var slides = $$('.slide', track);
  var count = slides.length;
  var current = 0;
  var hold = false;
  function go(n) {
    current = (n + count) % count;
    track.style.transform = 'translateX(-' + current * 100 + '%)';
    dots.forEach(function (d, i) { d.classList.toggle('active', i === current); });
    slides.forEach(function (s, i) { s.setAttribute('aria-hidden', i === current ? 'false' : 'true'); });
  }
  $$('[data-slide]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var v = btn.getAttribute('data-slide');
      hold = true;
      if (v === 'prev') go(current - 1);
      else if (v === 'next') go(current + 1);
      else go(parseInt(v, 10));
    });
  });
  carousel.addEventListener('mouseenter', function () { hold = true; });
  carousel.addEventListener('mouseleave', function () { hold = false; });
  setInterval(function () { if (!hold) go(current + 1); }, 6500);
  go(0);

  /* ---------- Video placeholder ---------- */
  var play = $('#play');
  var videoLabel = $('#video-label');
  var playing = false;
  play.addEventListener('click', function () {
    playing = !playing;
    videoLabel.textContent = playing ? 'Your video will play here' : 'Featured project video';
  });

  /* ---------- Estimate form ----------
     GitHub Pages is static, so there is no server to receive the form.
     To deliver submissions, set data-endpoint on the <form> to a form
     service URL (e.g. Formspree). Without one, the form just shows the
     success message. */
  var form = $('#estimate-form');
  var formBody = $('#form-body');
  var success = $('#form-success');
  function showSuccess(on) {
    formBody.hidden = on;
    success.hidden = !on;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var endpoint = form.getAttribute('data-endpoint');
    if (!endpoint) { showSuccess(true); form.reset(); return; }
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error('Request failed');
        showSuccess(true); form.reset();
      })
      .catch(function () { alert('Sorry, something went wrong. Please call us instead.'); })
      .then(function () { btn.disabled = false; });
  });
  $('#reset-form').addEventListener('click', function () { showSuccess(false); });
})();
