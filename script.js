/* Bryce Gooden portfolio — behavior. No dependencies. */
(function () {
  'use strict';
  var doc = document;
  doc.documentElement.classList.remove('no-js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function $(sel, root) { return (root || doc).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }

  /* ---------- Data-driven rendering (home page only) ---------- */
  var D = window.SITE_DATA;
  function logoHtml(item) {
    return item.logo ? '<img src="' + esc(item.logo) + '" alt="' + esc(item.logoAlt || '') + '" width="44" height="44" loading="lazy">' : '';
  }
  function cardHtml(c, extra) {
    return '<article class="card reveal">' +
      '<div class="top">' + logoHtml(c) + '<div>' + (c.when ? '<span class="when">' + esc(c.when) + '</span>' : '') + '</div></div>' +
      '<h3>' + esc(c.title) + '</h3>' +
      '<div class="org">' + esc(c.issuer || c.org) + '</div>' +
      '<p>' + esc(c.text) + '</p>' + (extra || '') + '</article>';
  }
  function fill(id, html) { var el = doc.getElementById(id); if (el) el.innerHTML = html; }

  if (D) {
    fill('stat-groups', D.statGroups.map(function (g) {
      var stats = g.stats.map(function (s) {
        return '<div class="stat' + (s.highlight ? ' hl' : '') + '"><div class="num" data-to="' + s.to + '" data-dec="' + s.dec + '" data-suffix="' + esc(s.suffix || '') + '" data-prefix="' + esc(s.prefix || '') + '">' + esc(s.value) + '</div><div class="lab">' + esc(s.label) + '</div></div>';
      }).join('');
      var shots = (g.shots || []).map(function (sh) {
        return '<button class="zoom" type="button" data-zoom="' + esc(sh.src) + '" data-alt="' + esc(sh.alt) + '"><img src="' + esc(sh.src) + '" alt="' + esc(sh.alt) + '" loading="lazy" width="280" height="608"></button>';
      }).join('');
      return '<div class="stat-block reveal"><h3>' + esc(g.title) + '</h3><p class="ctx">' + esc(g.context) + '</p>' +
        '<div class="stats ' + esc(g.layout || 'six') + '">' + stats + '</div>' +
        (shots ? '<div class="impact-shots">' + shots + '</div>' : '') + '</div>';
    }).join(''));

    fill('secondary-exp', D.secondaryExperience.map(function (e) {
      return '<li><span><strong>' + esc(e.role) + '</strong>, ' + esc(e.org) + ' — ' + esc(e.note) + '</span><span>' + esc(e.when) + '</span></li>';
    }).join(''));

    fill('leadership-cards', D.leadership.map(function (c) { return cardHtml(c); }).join(''));
    fill('cert-cards', D.certifications.map(function (c) {
      var extra = '<p class="note">Credential ID: ' + esc(c.credentialId) + '</p>' +
        (c.verifyUrl ? '<a class="link" href="' + esc(c.verifyUrl) + '" target="_blank" rel="noopener">Verify credential</a>' :
          '<p class="note">Verification link available on request; confirm on his LinkedIn profile.</p>');
      return cardHtml(c, extra);
    }).join(''));
    fill('education-cards', D.education.map(function (c) { return cardHtml(c); }).join(''));
    fill('award-cards', D.awards.map(function (c) { return cardHtml(c); }).join(''));
    fill('coursework-cards', D.coursework.map(function (c) { return cardHtml(c); }).join(''));

    fill('skill-grid', D.skills.map(function (s) {
      return '<div class="skill-cat reveal"><h3>' + esc(s.category) + '</h3><ul>' +
        s.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></div>';
    }).join(''));

    var lab = D.creativeLab, labRoot = doc.getElementById('lab-root');
    if (labRoot) {
      if (lab.projects && lab.projects.length) {
        var cats = ['All'];
        lab.projects.forEach(function (p) { if (cats.indexOf(p.category) < 0) cats.push(p.category); });
        labRoot.innerHTML = '<div class="lab-filters" role="group" aria-label="Filter concept projects">' +
          cats.map(function (c, i) { return '<button type="button" class="btn small' + (i === 0 ? ' primary' : '') + '" data-cat="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' + esc(c) + '</button>'; }).join('') +
          '</div><div class="lab-grid">' + lab.projects.map(function (p) {
            return '<a class="lab-card" data-cat="' + esc(p.category) + '" href="' + esc(p.url) + '">' +
              (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.alt || '') + '" loading="lazy">' : '') +
              '<div><span class="pill">Unofficial independent concept · ' + esc(p.category) + '</span><h3>' + esc(p.title) + '</h3><p>' + esc(p.summary) + '</p></div></a>';
          }).join('') + '</div>';
        $$('.lab-filters button', labRoot).forEach(function (b) {
          b.addEventListener('click', function () {
            $$('.lab-filters button', labRoot).forEach(function (x) { x.classList.remove('primary'); x.setAttribute('aria-pressed', 'false'); });
            b.classList.add('primary'); b.setAttribute('aria-pressed', 'true');
            $$('.lab-card', labRoot).forEach(function (card) {
              card.hidden = !(b.dataset.cat === 'All' || card.dataset.cat === b.dataset.cat);
            });
          });
        });
      } else {
        labRoot.innerHTML = '<div class="lab-grid"><div class="lab-card soon"><div><span class="pill">Coming soon</span><h3>First concept campaign in development</h3>' +
          '<p>Independent, unofficial concept projects will appear here as they are completed. None have been published yet.</p></div></div>' +
          '<div class="lab-card soon"><div><span class="pill">Planned categories</span><h3>Where the Lab is headed</h3><ul class="chips" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">' +
          lab.plannedCategories.map(function (c) { return '<li style="font-size:12.5px;padding:5px 10px;border:1px solid var(--line)">' + esc(c) + '</li>'; }).join('') +
          '</ul></div></div>';
      }
    }
  }

  /* ---------- Mobile menu ---------- */
  var btn = $('.menu-btn'), menu = $('#mobile-menu');
  if (btn && menu) {
    var setMenu = function (open) {
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.classList.toggle('open', open);
    };
    btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  /* ---------- Header hide on scroll down ---------- */
  var header = $('.site-header'), lastY = 0;
  window.addEventListener('scroll', function () {
    var y = window.pageYOffset;
    if (header && !(btn && btn.getAttribute('aria-expanded') === 'true')) header.classList.toggle('hide', y > lastY && y > 240);
    lastY = y;
  }, { passive: true });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = $$('.reveal, .bar');
  function showAll() { revealEls.forEach(function (el) { el.classList.add('in'); }); }
  if (!('IntersectionObserver' in window) || reduce) { showAll(); }
  else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
    // Elements injected later by JS are observed here
    $$('.reveal').forEach(function (el) { if (!el.classList.contains('in')) io.observe(el); });
  }

  /* ---------- Counters (final value is already in the HTML; animation is optional) ---------- */
  var nums = $$('.num[data-to]');
  if (nums.length && 'IntersectionObserver' in window && !reduce) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        cio.unobserve(en.target);
        var el = en.target, to = parseFloat(el.dataset.to), dec = parseInt(el.dataset.dec || '0', 10);
        var pre = el.dataset.prefix || '', suf = el.dataset.suffix || '', final = el.textContent;
        var start = null, dur = 1100;
        el.setAttribute('aria-label', final);
        function tick(ts) {
          if (start === null) start = ts;
          var p = Math.min((ts - start) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
          el.textContent = p < 1 ? pre + (to * eased).toFixed(dec) + suf : final;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { cio.observe(n); });
  }

  /* ---------- Active nav link ---------- */
  var links = $$('.nav-links a[href^="#"]');
  if (links.length && 'IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (l) { l.removeAttribute('aria-current'); });
          map[en.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = doc.getElementById(id); if (s) sio.observe(s); });
  }

  /* ---------- Lightbox for screenshots ---------- */
  var lb = $('#lightbox');
  if (lb) {
    var lbImg = $('img', lb), lbClose = $('button', lb), opener = null;
    var closeLb = function () { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); if (opener) opener.focus(); };
    doc.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-zoom]') : null;
      if (t) {
        opener = t; lbImg.src = t.dataset.zoom; lbImg.alt = t.dataset.alt || '';
        lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); lbClose.focus();
      } else if (e.target === lb) closeLb();
    });
    lbClose.addEventListener('click', closeLb);
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb.classList.contains('open')) closeLb(); });
  }

  /* ---------- Footer year ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
