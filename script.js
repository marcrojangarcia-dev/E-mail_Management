document.addEventListener('DOMContentLoaded', function () {

  var sections = document.querySelectorAll('.module');
  var navLinks = document.querySelectorAll('.module-nav a');
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  /* Timestamp until which the scroll spy should NOT override the active link.
     Set on nav click so the clicked tab stays underlined while smooth-scroll
     animation runs (and doesn't get hijacked by a mid-scroll calculation). */
  var ignoreScrollUntil = 0;

  var lastScrollY = window.scrollY;

  /* ---------- Toast ---------- */
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2200);
  }

  /* ---------- Active nav setter ---------- */
  function setActive(id) {
    for (var i = 0; i < navLinks.length; i++) {
      if (navLinks[i].getAttribute('href') === '#' + id) {
        navLinks[i].classList.add('active');
      } else {
        navLinks[i].classList.remove('active');
      }
    }
  }

  /* ---------- Nav click: activate clicked tab immediately ---------- */
  for (var i = 0; i < navLinks.length; i++) {
    (function (link) {
      link.addEventListener('click', function () {
        var href = link.getAttribute('href');
        if (href && href.charAt(0) === '#') {
          setActive(href.substring(1));
          ignoreScrollUntil = Date.now() + 800;
        }
      });
    })(navLinks[i]);
  }

  /* ---------- Scroll spy ---------- */
  function updateActiveNav() {
    if (Date.now() < ignoreScrollUntil) return;
    if (!sections.length) return;

    /* A section becomes "current" once its top passes this line.
       Must be > scroll-margin-top (76px) so a freshly-scrolled-to section
       counts as passed. 150px gives a comfortable margin. */
    var trigger = 150;
    var currentId = sections[0].id;

    for (var j = 0; j < sections.length; j++) {
      if (sections[j].getBoundingClientRect().top <= trigger) {
        currentId = sections[j].id;
      }
    }

    setActive(currentId);
  }

  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    /* If the user scrolls UP, cancel any lingering click-ignore so the spy
       takes over immediately as they navigate back through the page. */
    if (y < lastScrollY - 10) ignoreScrollUntil = 0;
    lastScrollY = y;
    updateActiveNav();
  }, { passive: true });

  window.addEventListener('resize', updateActiveNav);
  updateActiveNav();

  /* ---------- Day link click handling ---------- */
  var dayLinks = document.querySelectorAll('.day-link');
  for (var k = 0; k < dayLinks.length; k++) {
    (function (link) {
      link.addEventListener('click', function (e) {
        var href = link.getAttribute('href');
        if (!href || href === '#') {
          e.preventDefault();
          var day = link.getAttribute('data-day');
          var title = link.getAttribute('data-title') || '';
          showToast('Day ' + day + ': ' + title + ' — lesson page not yet created.');
        }
        /* If href is a real page (e.g. "day-01.html"), browser navigates normally. */
      });
    })(dayLinks[k]);
  }

});