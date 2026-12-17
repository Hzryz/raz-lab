/* Abdullah-Zawawi Lab — site script (no external dependencies) */
(function () {
  'use strict';

  /* ---------- Mobile navigation toggle ---------- */
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');

  if (header && toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    /* Close the menu with the Escape key */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) {
        header.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });

    /* Close the menu when clicking anywhere outside the header */
    document.addEventListener('click', function (e) {
      if (header.classList.contains('is-open') && !header.contains(e.target)) {
        header.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    /* Close the menu after a navigation link is chosen */
    header.querySelectorAll('.site-nav a').forEach(function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    /* Close the menu when the viewport grows back to desktop width */
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900 && header.classList.contains('is-open')) {
        header.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Toast notifications ---------- */
  var toast = null;
  var toastTimer = null;

  function showToast(message) {
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) { clearTimeout(toastTimer); }
    toastTimer = setTimeout(function () { toast.hidden = true; }, 4200);
  }

  /* ---------- Placeholder links (no invented destinations) ----------
     Delegated on the document so links added later from data/*.json
     are covered without re-binding. */
  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[data-pending-link]') : null;
    if (link) {
      e.preventDefault();
      showToast('This link is a placeholder — the destination is not available yet.');
    }
  });

  /* ---------- Contact form (static site — opens the visitor's email app) ---------- */
  var form = document.getElementById('contact-form');
  var RECIPIENT = 'mraz@ukm.edu.my';
  if (form) {
    var status = document.getElementById('form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      /* Native browser validation normally blocks invalid submits; this is a fallback. */
      if (!form.checkValidity()) {
        if (status) {
          status.hidden = false;
          status.textContent = 'Please complete all required fields with a valid email address.';
        }
        return;
      }
      var name = form.elements['name'].value.trim();
      var from = form.elements['email'].value.trim();
      var subject = form.elements['subject'].value.trim();
      var message = form.elements['message'].value.trim();
      /* Standard letter style: message first, then the sender's name and email. */
      var body = message + '\n\n' + name + '\n' + from;
      var link = 'mailto:' + RECIPIENT
        + '?subject=' + encodeURIComponent('From website: ' + subject)
        + '&body=' + encodeURIComponent(body);
      if (status) {
        status.hidden = false;
        status.textContent = 'Your email app should open with the message ready to send. If nothing opens, email us directly at ' + RECIPIENT + '.';
      }
      window.location.href = link;
    });
  }

  /* ---------- JSON data helpers (data/*.json "databases") ----------
     fetch() requires the site to be served over HTTP. Double-clicking a
     page (file://) blocks it, so preview locally with a tiny static
     server (for example: python -m http.server). GitHub Pages is fine. */
  function loadJSON(url) {
    return fetch(url).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    });
  }

  function clearEl(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
  }

  function showDataError(el, url) {
    clearEl(el);
    var note = document.createElement('p');
    note.className = 'data-note';
    note.textContent = 'Couldn\'t load ' + url + ' — check that the file exists and that the site is served over HTTP (double-clicking files does not work).';
    el.appendChild(note);
  }

  /* Avatar: a photo when the JSON entry has an "image", otherwise the
     initials block. If the photo fails to load, it swaps back to the
     initials block so a bad path can never leave a broken image. */
  function makeAvatar(image, fullName, initials) {
    var av = document.createElement('div');
    av.className = 'avatar';
    av.textContent = initials || '';
    if (!image) return av;
    var im = document.createElement('img');
    im.className = 'avatar';
    im.src = image;
    im.alt = fullName || '';
    im.loading = 'lazy';
    im.onerror = function () {
      if (im.parentNode) im.parentNode.replaceChild(av, im);
    };
    return im;
  }

  /* ---------- Hero carousel (home page) — slides from data/carousel.json ---------- */
  var carousel = document.querySelector('.hero-carousel');
  if (carousel) {
    var slidesBox = carousel.querySelector('.carousel-slides');
    loadJSON('data/carousel.json').then(function (data) {
      var entries = (data && data.slides) ? data.slides : [];
      clearEl(slidesBox);
      var slides = [];
      entries.forEach(function (entry, i) {
        var slide = document.createElement('div');
        slide.className = 'carousel-slide' + (i === 0 ? ' is-active' : '');
        slide.setAttribute('role', 'group');
        slide.setAttribute('aria-roledescription', 'slide');
        slide.setAttribute('aria-label', (i + 1) + ' of ' + entries.length);
        slide.setAttribute('aria-hidden', i === 0 ? 'false' : 'true');
        if (entry && entry.image) {
          var img = document.createElement('img');
          img.src = entry.image;
          img.alt = entry.alt || '';
          if (entry.width) img.setAttribute('width', String(entry.width));
          if (entry.height) img.setAttribute('height', String(entry.height));
          slide.appendChild(img);
        } else {
          var banner = document.createElement('div');
          banner.className = 'placeholder-banner';
          var label = document.createElement('p');
          label.className = 'placeholder-label';
          label.textContent = 'Placeholder banner';
          var hint = document.createElement('p');
          hint.className = 'placeholder-hint';
          hint.textContent = (entry && entry.placeholder) || 'Replace this slide with an event image.';
          banner.appendChild(label);
          banner.appendChild(hint);
          slide.appendChild(banner);
        }
        slidesBox.appendChild(slide);
        slides.push(slide);
      });
      if (slides.length < 2) {
        carousel.classList.add('is-static');
      } else {
        var dotsWrap = carousel.querySelector('.carousel-dots');
        var dots = [];
        if (dotsWrap) {
          slides.forEach(function (_, i) {
            var dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'carousel-dot';
            dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
            dot.addEventListener('click', function () { goTo(i); });
            dotsWrap.appendChild(dot);
            dots.push(dot);
          });
        }
        var current = 0;
        var timer = null;
        var reducedMotion = window.matchMedia &&
          window.matchMedia('(prefers-reduced-motion:reduce)').matches;

        function render() {
          slides.forEach(function (slide, i) {
            slide.classList.toggle('is-active', i === current);
            slide.setAttribute('aria-hidden', i === current ? 'false' : 'true');
          });
          dots.forEach(function (dot, i) {
            dot.classList.toggle('is-active', i === current);
            dot.setAttribute('aria-current', i === current ? 'true' : 'false');
          });
        }

        function stopTimer() {
          if (timer) { clearInterval(timer); timer = null; }
        }

        function startTimer() {
          stopTimer();
          /* No auto-advance when the user prefers reduced motion. */
          if (reducedMotion) return;
          timer = setInterval(function () { goTo(current + 1); }, 5000);
        }

        function goTo(index) {
          current = (index + slides.length) % slides.length;
          render();
          startTimer(); /* restart the 5-second countdown after any change */
        }

        /* Pause while the visitor is reading the banner or a control. */
        carousel.addEventListener('mouseenter', stopTimer);
        carousel.addEventListener('mouseleave', startTimer);
        carousel.addEventListener('focusin', stopTimer);
        carousel.addEventListener('focusout', function () {
          if (!carousel.contains(document.activeElement)) startTimer();
        });

        render();
        startTimer();
      }
    }).catch(function () {
      showDataError(slidesBox, 'data/carousel.json');
      carousel.classList.add('is-static');
    });
  }

  /* ---------- Team (members page) — from data/members.json ---------- */
  var piSlot = document.getElementById('pi-slot');
  var teamGrid = document.getElementById('team-grid');
  if (piSlot || teamGrid) {
    loadJSON('data/members.json').then(function (data) {
      if (piSlot) clearEl(piSlot);
      if (teamGrid) clearEl(teamGrid);
      if (piSlot && data && data.principal) {
        var p = data.principal;
        var card = document.createElement('div');
        card.className = 'card pi-card';
        var avatar = makeAvatar(p.image, p.name, p.initials);
        var body = document.createElement('div');
        body.className = 'pi-body';
        var name = document.createElement('h3');
        name.textContent = p.name || '';
        var role = document.createElement('p');
        role.className = 'muted';
        role.textContent = p.role || '';
        var bio = document.createElement('p');
        bio.textContent = p.bio || '';
        body.appendChild(name);
        body.appendChild(role);
        body.appendChild(bio);
        if (p.contactUrl) {
          var linkP = document.createElement('p');
          var a = document.createElement('a');
          a.className = 'learn';
          a.href = p.contactUrl;
          a.textContent = 'Contact →';
          linkP.appendChild(a);
          body.appendChild(linkP);
        }
        card.appendChild(avatar);
        card.appendChild(body);
        piSlot.appendChild(card);
      }
      if (teamGrid) {
        var team = (data && data.team) ? data.team : [];
        team.forEach(function (m) {
          var mCard = document.createElement('div');
          mCard.className = 'card member';
          var mAvatar = makeAvatar(m.image, m.name, m.initials);
          var mName = document.createElement('h4');
          mName.textContent = m.name || '';
          var mRole = document.createElement('p');
          mRole.textContent = m.role || '';
          mCard.appendChild(mAvatar);
          mCard.appendChild(mName);
          mCard.appendChild(mRole);
          teamGrid.appendChild(mCard);
        });
      }
    }).catch(function () {
      if (piSlot) showDataError(piSlot, 'data/members.json');
      if (teamGrid) showDataError(teamGrid, 'data/members.json');
    });
  }

  /* ---------- Publications (publications page) — from data/publications.json ---------- */
  var pubList = document.getElementById('pub-list');
  if (pubList) {
    loadJSON('data/publications.json').then(function (data) {
      clearEl(pubList);
      var pubs = (data && data.publications) ? data.publications : [];
      pubs.forEach(function (pub) {
        var article = document.createElement('article');
        article.className = 'card pub';
        var icon = document.createElement('div');
        icon.className = 'pub-icon';
        icon.textContent = '▤';
        var body = document.createElement('div');
        var h3 = document.createElement('h3');
        h3.textContent = pub.title || '';
        var authors = document.createElement('p');
        authors.textContent = pub.authors || '';
        var venueP = document.createElement('p');
        var em = document.createElement('em');
        em.textContent = pub.venue || '';
        venueP.appendChild(em);
        venueP.appendChild(document.createTextNode(', ' + (pub.year || '') + '.'));
        body.appendChild(h3);
        body.appendChild(authors);
        body.appendChild(venueP);
        article.appendChild(icon);
        article.appendChild(body);
        var link = document.createElement('a');
        link.className = 'outline-btn';
        link.textContent = 'View Paper';
        if (pub.link) {
          link.href = pub.link;
        } else {
          /* No destination yet: keep the honest placeholder behaviour. */
          link.href = '#';
          link.setAttribute('data-pending-link', '');
        }
        article.appendChild(link);
        pubList.appendChild(article);
      });
    }).catch(function () {
      showDataError(pubList, 'data/publications.json');
    });
  }
})();
