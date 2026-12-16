/* Navigation, apparitions au scroll, portfolio (filtres + fiche projet) */
(function () {
  'use strict';

  var header = document.getElementById('siteHeader');

  /* ---- Header : ombre au scroll ---- */
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Lien actif selon la section visible ---- */
  var links = {};
  [].forEach.call(document.querySelectorAll('.nav-link'), function (a) { links[a.dataset.section] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      Object.keys(links).forEach(function (k) { links[k].classList.toggle('is-active', k === e.target.id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['apropos', 'portfolio', 'contact'].forEach(function (id) {
    var el = document.getElementById(id); if (el) spy.observe(el);
  });
  // compétences / parcours / hiver font partie de « À propos »
  ['competences', 'parcours', 'hiver'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) Object.keys(links).forEach(function (k) { links[k].classList.toggle('is-active', k === 'apropos'); });
    }, { rootMargin: '-45% 0px -50% 0px' }).observe(el);
  });

  /* ---- Retour en haut ---- */
  var top = document.getElementById('toTop');
  if (top) top.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ---- Apparition au scroll ---- */
  var revealEls = [].slice.call(document.querySelectorAll('.reveal'));
  revealEls.forEach(function (el, i) {
    var sibs = el.parentElement ? [].filter.call(el.parentElement.children, function (c) { return c.classList.contains('reveal'); }) : [];
    el.style.setProperty('--d', Math.min(sibs.indexOf(el), 6) * 0.07 + 's');
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---- Portfolio ---- */
  var projects = window.PORTFOLIO_PROJECTS || [];
  var icons = window.PORTFOLIO_ICONS || {};
  var grid = document.getElementById('projectGrid');
  var filtersEl = document.getElementById('filters');
  var modal = document.getElementById('projectModal');

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  // un projet peut avoir plusieurs catégories
  function catsOf(p) { return p.categories || (p.category ? [p.category] : []); }

  function coverHTML(p) {
    if (p.image) return '<div class="cover" style="--c:' + esc(p.color) + '"><img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy"></div>';
    return '<div class="cover is-placeholder" style="--c:' + esc(p.color) + '"><svg viewBox="0 0 32 32" aria-hidden="true">' + (icons[catsOf(p)[0]] || '') + '</svg><span class="soon">Visuel à ajouter</span></div>';
  }

  grid.innerHTML = projects.map(function (p, i) {
    return '<button type="button" class="project" data-cat="' + esc(catsOf(p).join('|')) + '" data-i="' + i + '">' + coverHTML(p) +
      '<span class="project-body"><span class="project-cat">' + esc(catsOf(p).join(' · ')) + '</span>' +
      '<span class="project-title">' + esc(p.title) + '</span>' +
      '<span class="project-sub">' + esc(p.subtitle || '') + '</span></span></button>';
  }).join('');

  var cats = ['Tous'].concat((window.PORTFOLIO_CATEGORIES || []).filter(function (c) {
    return projects.some(function (p) { return catsOf(p).indexOf(c) > -1; });
  }));
  filtersEl.innerHTML = cats.map(function (c, i) {
    return '<button type="button" class="chip" aria-pressed="' + (i === 0) + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
  }).join('');
  filtersEl.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    [].forEach.call(filtersEl.children, function (c) { c.setAttribute('aria-pressed', c === b); });
    [].forEach.call(grid.children, function (card) { card.hidden = !(b.dataset.cat === 'Tous' || card.dataset.cat.split('|').indexOf(b.dataset.cat) > -1); });
  });

  grid.addEventListener('click', function (e) {
    var card = e.target.closest('.project'); if (card) openProject(+card.dataset.i);
  });
  // vignettes « preuve » du parcours : ouvrent la fiche du projet nommé
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-project]'); if (!b) return;
    var i = projects.map(function (p) { return p.title; }).indexOf(b.dataset.project);
    if (i > -1) openProject(i);
  });

  function openProject(i) {
    var p = projects[i];
    document.getElementById('modalCover').innerHTML = coverHTML(p);
    document.getElementById('modalCat').textContent = catsOf(p).join(' · ');
    document.getElementById('modalTitle').textContent = p.title;
    document.getElementById('modalDesc').textContent = p.description || '';
    document.getElementById('modalList').innerHTML = (p.details || []).map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('');
    document.getElementById('modalCover').hidden = !!p.full;
    // `full` : une image, ou une liste d'images affichées à la suite
    var fulls = p.full ? [].concat(p.full) : [];
    var full = document.getElementById('modalFull');
    full.hidden = !fulls.length; if (fulls.length) { full.src = fulls[0]; full.alt = p.title + ' — visuel complet'; }
    [].forEach.call(document.querySelectorAll('.modal-full-extra'), function (el) { el.remove(); });
    fulls.slice(1).forEach(function (src, k) {
      var im = document.createElement('img');
      im.className = 'modal-full modal-full-extra'; im.src = src; im.alt = p.title + ' — visuel complet ' + (k + 2);
      full.parentNode.insertBefore(im, (document.querySelectorAll('.modal-full-extra').length ? document.querySelectorAll('.modal-full-extra')[document.querySelectorAll('.modal-full-extra').length-1] : full).nextSibling);
    });
    modal.classList.toggle('modal-tall', !!p.full);
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
    // à remettre en haut APRÈS l'ouverture : une fiche fermée ignore scrollTop
    modal.scrollTop = 0;
  }
  modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); }); // clic sur le fond
})();

/* Évite un mot seul en dernière ligne : lie les deux derniers mots par une espace insécable
   (complète `text-wrap: pretty` pour les navigateurs qui ne le gèrent pas) */
(function () {
  'use strict';
  var sel = 'p, li, h2, h3, h4, .proof-cap b, .project-title, .project-sub, .hero-role span, .contact-lead';
  function glue(root) {
    [].forEach.call(root.querySelectorAll(sel), function (el) {
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n, last = null;
      while ((n = w.nextNode())) if (/\S/.test(n.nodeValue)) last = n;
      if (!last) return;
      // dernier espace suivi d'un mot (≤ 20 caractères) : on le rend insécable
      last.nodeValue = last.nodeValue.replace(/ (\S{1,20}\s*)$/, '\u00a0$1');
    });
  }
  glue(document);
  // cartes du portfolio et fiche projet, générées après coup
  var grid = document.getElementById('projectGrid'); if (grid) glue(grid);
  var modal = document.getElementById('projectModal');
  if (modal) new MutationObserver(function () { glue(modal); }).observe(modal, { attributes: true, attributeFilter: ['open'] });
})();

/* Contact : copie du numéro / de l'e-mail dans le presse-papiers */
(function () {
  'use strict';
  function fallback(t) {
    var ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } finally { document.body.removeChild(ta); }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.copy-btn'); if (!b) return;
    var t = b.dataset.copy;
    var done = function () {
      b.classList.add('is-copied'); clearTimeout(b._t);
      b._t = setTimeout(function () { b.classList.remove('is-copied'); }, 1800);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(done, function () { fallback(t); done(); });
    else { fallback(t); done(); }
  });
})();
