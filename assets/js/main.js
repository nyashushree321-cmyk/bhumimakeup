// Load images into [data-img] containers
document.querySelectorAll('[data-img]').forEach(function (el) {
  var src = el.dataset.img;
  if (!src) return;
  var img = new Image();
  img.onload = function () {
    el.style.backgroundImage = 'url("' + src + '")';
  };
  img.src = src;
});

// Close mobile menu when clicking a link
var menu = document.getElementById('m');
document.querySelectorAll('.menu a').forEach(function (a) {
  a.addEventListener('click', function () {
    if (menu) menu.classList.remove('open');
  });
});

// Portfolio category filters
var filterButtons = document.querySelectorAll('.filters button');
filterButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    filterButtons.forEach(function (b) { b.classList.remove('on'); });
    btn.classList.add('on');
    var target = btn.dataset.f;
    document.querySelectorAll('.gal .ph').forEach(function (item) {
      item.classList.toggle('hide', target !== 'all' && item.dataset.c !== target);
    });
  });
});

// Booking form -> WhatsApp redirect
var bf = document.getElementById('bookform');
if (bf) {
  bf.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = new FormData(bf);
    var t = 'Hi Bhumi! I would like to book.%0AName: ' + (f.get('name') || '') +
      '%0AService: ' + (f.get('service') || '') +
      '%0ADate: ' + (f.get('date') || '') +
      '%0ALocation: ' + (f.get('place') || '') +
      '%0AMessage: ' + (f.get('msg') || '');
    window.open('https://wa.me/910000000000?text=' + t, '_blank', 'noopener');
  });
}

// Lightbox for portfolio & Instagram gallery photos
(function () {
  var items = document.querySelectorAll('.gal .ph, .insta .ph');
  if (!items.length) return;
  var box = document.createElement('div');
  box.className = 'lbx';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<button class="lbx-close" aria-label="Close preview">&times;</button><img alt="Bhumi Makeover Artistry look">';
  document.body.appendChild(box);
  var img = box.querySelector('img');
  var closeBtn = box.querySelector('.lbx-close');

  function close() {
    box.classList.remove('open');
  }

  items.forEach(function (el) {
    el.addEventListener('click', function () {
      var src = el.dataset.img;
      if (!src) return;
      img.src = src;
      box.classList.add('open');
    });
  });

  closeBtn.addEventListener('click', close);
  box.addEventListener('click', function (e) {
    if (e.target === box) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && box.classList.contains('open')) close();
  });
})();

// Scroll reveal + number count-up
(function () {
  var els = document.querySelectorAll(
    '.head,.card,.look,.t,.step,.post,.stat>div,.pkg,.feat .card,.gal .ph,.faq details,.grid2>*,.about-grid>*,.insta .ph,.info,.quote blockquote,.tl-item,.chips span,.cats a'
  );
  els.forEach(function (e, i) {
    e.classList.add('rv');
    var m = i % 4;
    if (m) e.classList.add('d' + Math.min(m, 3));
  });

  if (!('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('in'); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  els.forEach(function (e) { io.observe(e); });

  setTimeout(function () {
    els.forEach(function (e) {
      var r = e.getBoundingClientRect();
      if (r.top < window.innerHeight) e.classList.add('in');
    });
  }, 900);

  document.querySelectorAll('.stat b, .hero-metrics b').forEach(function (b) {
    var m = b.textContent.match(/^(\d+)(.*)$/);
    if (!m) return;
    var n = +m[1], suf = m[2], done = false;
    new IntersectionObserver(function (entries, observer) {
      if (entries[0].isIntersecting && !done) {
        done = true;
        var t0 = performance.now();
        (function step(t) {
          var p = Math.min((t - t0) / 1200, 1);
          b.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + suf;
          if (p < 1) requestAnimationFrame(step);
        })(t0);
        observer.disconnect();
      }
    }, { threshold: 0.4 }).observe(b);
  });
})();
