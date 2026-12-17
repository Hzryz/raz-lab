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
          a.textContent = 'Contact';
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

  /* ---------- Publications (publications page) — from data/publications.json ----------
     Fully client-side: title search, year filter, year sort and pagination are
     all derived from the loaded list, so the page keeps working as it grows. */
  var pubList = document.getElementById('pub-list');
  if (pubList) {
    var pubSearch = document.getElementById('pub-search');
    var pubYearSel = document.getElementById('pub-year');
    var pubSortBtn = document.getElementById('pub-sort');
    var pubPager = document.getElementById('pub-pager');
    var pubCount = document.getElementById('pub-count');
    var pubState = { all: [], page: 1, newestFirst: true, perPage: 5 };

    function pubYearOf(pub) {
      var y = (pub.year || '').trim();
      var n = Number(y);
      return y && !isNaN(n) ? n : 0;
    }

    function makePubCard(pub) {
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
      return article;
    }

    function pubFiltered() {
      var q = pubSearch ? pubSearch.value.toLowerCase() : '';
      var year = pubYearSel ? pubYearSel.value : '';
      var list = pubState.all.filter(function (pub) {
        var okYear = !year || String(pubYearOf(pub)) === year;
        var okTitle = !q || (pub.title || '').toLowerCase().indexOf(q) !== -1;
        return okYear && okTitle;
      });
      var dir = pubState.newestFirst ? -1 : 1;
      list.sort(function (a, b) {
        var d = (pubYearOf(a) - pubYearOf(b)) * dir;
        if (d !== 0) { return d; }
        return (a.title || '').localeCompare(b.title || '');
      });
      return list;
    }

    /* Page numbers to show: all of them when there are few, otherwise a
       1 … n-1 n n+1 … last window around the current page. */
    function pubPageLabels(current, total) {
      if (total <= 7) {
        var all = [];
        for (var i = 1; i <= total; i++) { all.push(i); }
        return all;
      }
      var labels = [1];
      var lo = Math.max(2, current - 1);
      var hi = Math.min(total - 1, current + 1);
      if (lo > 2) { labels.push('…'); }
      for (var i = lo; i <= hi; i++) { labels.push(i); }
      if (hi < total - 1) { labels.push('…'); }
      labels.push(total);
      return labels;
    }

    function pubRender() {
      var list = pubFiltered();
      var total = list.length;
      var totalPages = Math.max(1, Math.ceil(total / pubState.perPage));
      if (pubState.page > totalPages) { pubState.page = totalPages; }
      var start = (pubState.page - 1) * pubState.perPage;
      clearEl(pubList);
      var slice = list.slice(start, start + pubState.perPage);
      if (total === 0) {
        var empty = document.createElement('p');
        empty.className = 'pub-empty';
        empty.textContent = 'No publications match the current search and filters.';
        pubList.appendChild(empty);
      } else {
        slice.forEach(function (pub) {
          pubList.appendChild(makePubCard(pub));
        });
      }
      if (pubCount) {
        pubCount.textContent = total === 0
          ? 'No publications found'
          : 'Showing ' + (start + 1) + '–' + (start + slice.length) + ' of ' + total + ' publications';
      }
      if (pubPager) {
        clearEl(pubPager);
        if (totalPages <= 1) {
          pubPager.hidden = true;
        } else {
          pubPager.hidden = false;
          var prev = document.createElement('button');
          prev.type = 'button';
          prev.textContent = '‹ Prev';
          prev.disabled = pubState.page === 1;
          prev.setAttribute('data-page', String(pubState.page - 1));
          pubPager.appendChild(prev);
          pubPageLabels(pubState.page, totalPages).forEach(function (label) {
            if (label === '…') {
              var gap = document.createElement('span');
              gap.className = 'pub-gap';
              gap.textContent = '…';
              gap.setAttribute('aria-hidden', 'true');
              pubPager.appendChild(gap);
              return;
            }
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = String(label);
            btn.setAttribute('data-page', String(label));
            if (label === pubState.page) {
              btn.classList.add('is-current');
              btn.setAttribute('aria-current', 'page');
            }
            pubPager.appendChild(btn);
          });
          var next = document.createElement('button');
          next.type = 'button';
          next.textContent = 'Next ›';
          next.disabled = pubState.page === totalPages;
          next.setAttribute('data-page', String(pubState.page + 1));
          pubPager.appendChild(next);
        }
      }
    }

    /* Year options come straight from the data (newest first). */
    function pubPopulateYears() {
      if (!pubYearSel) { return; }
      var seen = {};
      pubState.all.forEach(function (pub) {
        var y = pubYearOf(pub);
        if (y) { seen[y] = true; }
      });
      Object.keys(seen).map(Number).sort(function (a, b) { return b - a; }).forEach(function (y) {
        var opt = document.createElement('option');
        opt.value = String(y);
        opt.textContent = String(y);
        pubYearSel.appendChild(opt);
      });
    }

    /* Any control change resets back to the first page. */
    if (pubSearch) {
      pubSearch.addEventListener('input', function () {
        pubState.page = 1;
        pubRender();
      });
    }
    if (pubYearSel) {
      pubYearSel.addEventListener('change', function () {
        pubState.page = 1;
        pubRender();
      });
    }
    if (pubSortBtn) {
      pubSortBtn.addEventListener('click', function () {
        pubState.newestFirst = !pubState.newestFirst;
        pubSortBtn.setAttribute('aria-pressed', pubState.newestFirst ? 'true' : 'false');
        pubSortBtn.textContent = pubState.newestFirst ? '▾' : '▴';
        pubSortBtn.setAttribute('aria-label', pubState.newestFirst ? 'Sort: newest first' : 'Sort: oldest first');
        pubSortBtn.title = pubState.newestFirst ? 'Newest first' : 'Oldest first';
        pubState.page = 1;
        pubRender();
      });
    }
    if (pubPager) {
      pubPager.addEventListener('click', function (e) {
        var btn = e.target && e.target.closest ? e.target.closest('button[data-page]') : null;
        if (!btn || btn.disabled) { return; }
        var page = Number(btn.getAttribute('data-page'));
        if (!page || page === pubState.page) { return; }
        pubState.page = page;
        pubRender();
      });
    }

    loadJSON('data/publications.json').then(function (data) {
      var pubs = (data && data.publications) ? data.publications : [];
      pubState.all = pubs;
      pubPopulateYears();
      pubRender();
    }).catch(function () {
      showDataError(pubList, 'data/publications.json');
    });
  }
})();
