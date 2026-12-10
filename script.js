(function () {
  'use strict';

  var IMG = 'assets/img/';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =====================================================================
     CONTENT  (edit the text, photos and order here)
     group: qual-pro | qual-acad | lead | award | proj
     span:  card width out of 12 (6 = half, 4 = third, 3 = quarter)
     thumb: { src, fit: 'cover' | 'contain', pos: 'x% y%' }  (omit for a monogram tile)
     ===================================================================== */
  var ITEMS = [
    /* ---------- Professional qualifications ---------- */
    {
      id: 'slim', group: 'qual-pro', span: 6, glyph: 'PG',
      title: 'Postgraduate Diploma in Marketing Management',
      org: 'Sri Lanka Institute of Marketing (SLIM)',
      period: '2026', chip: 'Professional qualification',
      thumb: { src: 'slim-graduation.jpg', pos: '50% 22%' },
      summary: 'A postgraduate qualification in marketing management, completed alongside my undergraduate degree.',
      facts: [['Awarded by', 'Sri Lanka Institute of Marketing'], ['Completed', '2026'], ['Level', 'Postgraduate Diploma']],
      body: ['Marketing is the second pillar of my career direction. This diploma builds the strategic and practical foundation for brand, audience and communication work, including the Dhack rebranding project.'],
      gallery: [{ src: 'slim-graduation.jpg', caption: 'Graduation photograph, Sri Lanka Institute of Marketing (SLIM)' }]
    },
    {
      id: 'cmi', group: 'qual-pro', span: 6, glyph: 'CMI',
      title: 'CMI Level 7 Diploma in Strategic Management and Leadership Practice',
      org: 'Chartered Management Institute (CMI), United Kingdom',
      period: '2026', chip: 'Professional qualification',
      thumb: { src: 'cmi-fcmgr-badge.png', fit: 'contain' },
      summary: 'A Level 7 leadership diploma from the UK’s Chartered Management Institute, together with the Foundation Chartered Manager (fCMgr) badge.',
      facts: [['Qualification', 'CMI Level 7 Diploma in Strategic Management and Leadership Practice'], ['Credential', 'Foundation Chartered Manager (fCMgr)'], ['Awarded', '16 November 2026'], ['Awarding body', 'Chartered Management Institute (Royal Charter 2002)']],
      body: ['This qualification is the backbone of my project and people-management direction, covering strategic thinking and leadership practice at postgraduate level.'],
      gallery: [
        { src: 'cmi-certificate.jpg', caption: 'CMI Level 7 Diploma certificate' },
        { src: 'cmi-fcmgr-badge.png', caption: 'Foundation Chartered Manager (fCMgr) digital badge', badge: true }
      ]
    },

    /* ---------- Academic ---------- */
    {
      id: 'bsc', group: 'qual-acad', span: 3, glyph: 'BSc',
      title: 'B.Sc. (Hons) in Business Information Systems',
      org: 'University of Sri Jayewardenepura',
      period: '2025 – Present', chip: 'Undergraduate',
      summary: 'Currently in my third year, studying how information systems and technology support better business decisions.',
      facts: [['Degree', 'B.Sc. (Hons) in Business Information Systems'], ['Faculty', 'Management Studies and Commerce'], ['Department', 'Information Technology'], ['University', 'University of Sri Jayewardenepura'], ['Status', 'Third year, 2025 – Present']],
      body: ['Alongside the degree I serve as Vice President of the Student Association of Information Technology (S@IT) and a member of the Rotaract Club of the University of Sri Jayewardenepura.'],
      gallery: []
    },
    {
      id: 'al', group: 'qual-acad', span: 3, glyph: 'A/L',
      title: 'G.C.E. Advanced Level, Commerce Stream',
      org: 'Ananda College, Colombo 10',
      period: '2023', chip: 'Academic',
      thumb: { src: 'nanaharasara.jpg', pos: '58% 30%' },
      summary: 'Three A’s in the Commerce stream, recognised at the Nanaharasara award ceremony.',
      facts: [['Accounting', 'A'], ['Economics', 'A'], ['Business Studies', 'A'], ['General English', 'A'], ['General Test', '62'], ['Z-Score', '1.8910'], ['District rank', '320'], ['Island rank', '1124']],
      body: ['These results were recognised with the Nanaharasara award.'],
      gallery: [{ src: 'nanaharasara.jpg', caption: 'Receiving the Nanaharasara award for three A’s at the Advanced Level' }]
    },
    {
      id: 'esoft', group: 'qual-acad', span: 3, glyph: 'IT',
      title: 'Diplomas in Information Technology and English',
      org: 'ESOFT Metro Campus',
      period: '2024', chip: 'Diplomas',
      summary: 'Two diplomas completed in 2024, building technical fundamentals and professional English communication.',
      facts: [['Diploma 1', 'Diploma in Information Technology'], ['Diploma 2', 'Diploma in English'], ['Institution', 'ESOFT Metro Campus'], ['Year', '2024']],
      body: [],
      gallery: []
    },
    {
      id: 'ol', group: 'qual-acad', span: 3, glyph: 'O/L',
      title: 'G.C.E. Ordinary Level',
      org: 'Asoka College, Colombo 10',
      period: '2020', chip: 'Academic',
      summary: 'Nine A’s across all subjects.',
      facts: [['Result', '9 A’s'], ['School', 'Asoka College, Colombo 10'], ['Year', '2020']],
      body: [],
      gallery: []
    },

    /* ---------- Leadership & events ---------- */
    {
      id: 'vp', group: 'lead', span: 6, glyph: 'VP',
      title: 'Vice President',
      org: 'Student Association of Information Technology (S@IT)',
      period: '2026 – Present', chip: 'Executive board 2026/27',
      thumb: { src: 'vice-president.jpg', pos: '50% 38%' },
      summary: 'Elected Vice President of S@IT on the 2026/27 Executive Board.',
      facts: [['Role', 'Vice President'], ['Association', 'Students’ Association, Department of Information Technology'], ['Faculty', 'Management Studies and Commerce, USJ'], ['Term', '2026/27'], ['Earlier', 'Member of S@IT, 2025 – 2026']],
      body: ['S@IT brings students of the Department of Information Technology together through flagship events including Enliven, Sparsha and Dhack. As Vice President I sit on the executive board that steers that programme.'],
      gallery: [{ src: 'vice-president.jpg', caption: 'S@IT Executive Board 2026/27 announcement' }]
    },
    {
      id: 'enliven', group: 'lead', span: 6, glyph: 'E26',
      title: 'Event Lead, Enliven ’26',
      org: 'S@IT, welcome event for Business Information Systems students',
      period: '2026', chip: 'Event leadership',
      thumb: { src: 'enliven-frame.jpg', pos: '50% 30%' },
      summary: 'Led Enliven ’26, the Business Information Systems welcome event organised by S@IT.',
      facts: [['Role', 'Event Lead'], ['Event', 'Enliven ’26, BIS welcome'], ['Organiser', 'S@IT, University of Sri Jayewardenepura'], ['Year', '2026']],
      body: ['Enliven welcomes new Business Information Systems students to the department. The 2026 edition used a playful ninja-turtle theme, carried through the entrance gateway, decorations and photo frame.'],
      gallery: [
        { src: 'enliven-gate.jpg', caption: 'The Enliven ’26 entrance gateway' },
        { src: 'enliven-lamp.jpg', caption: 'Lighting the lamp at the opening of Enliven ’26' },
        { src: 'enliven-frame.jpg', caption: 'At the Enliven ’26 photo frame' }
      ]
    },
    {
      id: 'sparsha', group: 'lead', span: 4, glyph: 'S26',
      title: 'Crew Head, Sparsha ’26',
      org: 'Event and Logistics crew, S@IT',
      period: '2026', chip: 'Crew leadership',
      thumb: { src: 'sparsha-crew.jpg', pos: '50% 40%' },
      summary: 'Crew Head of the Event and Logistics team for Sparsha ’26.',
      facts: [['Role', 'Crew Head'], ['Crew', 'Event and Logistics'], ['Event', 'Sparsha ’26'], ['Organiser', 'S@IT']],
      body: ['I led the Event and Logistics crew as one of two crew heads, working with three team members.'],
      gallery: [{ src: 'sparsha-crew.jpg', caption: 'Sparsha ’26 Event and Logistics crew' }]
    },
    {
      id: 'dhack-crew', group: 'lead', span: 4, glyph: 'D26',
      title: 'PR and Delegates Crew, Dhack ’26',
      org: 'Dhack, The Ultimate Designathon Challenge',
      period: '2026', chip: 'Crew member',
      thumb: { src: 'dhack-crew.jpg', pos: '50% 12%' },
      summary: 'Crew member in the Public Relations and Delegates team for Dhack ’26.',
      facts: [['Role', 'Crew Member'], ['Crew', 'PR and Delegates'], ['Event', 'Dhack ’26 Designathon Challenge'], ['Date', '8 September 2026']],
      body: ['A crew of twelve members and two crew heads supported the designathon’s public relations and delegate coordination. The event was hosted at the University of Sri Jayewardenepura.'],
      gallery: [{ src: 'dhack-crew.jpg', caption: 'Dhack ’26 PR and Delegates crew' }]
    },
    {
      id: 'rotaract', group: 'lead', span: 4, glyph: 'RC',
      title: 'Member, Rotaract Club',
      org: 'Rotaract Club of the University of Sri Jayewardenepura',
      period: '2026 – Present', chip: 'Community service',
      summary: 'Member of the university’s Rotaract Club, part of the global community-service network.',
      facts: [['Role', 'Member'], ['Club', 'Rotaract Club of USJ'], ['Since', '2026']],
      body: [],
      gallery: []
    },

    /* ---------- Achievements ---------- */
    {
      id: 'dhack-award', group: 'award', span: 6, glyph: '2nd',
      title: '2nd Runner Up, Rebranding Category',
      org: 'Dhack ’26, The Ultimate Designathon Challenge',
      period: '8 September 2026', chip: 'Team Revo',
      thumb: { src: 'dhack-certificate.jpg', pos: '50% 8%' },
      summary: 'Team Revo placed second runner up in the Rebranding category with a redesign of the SLTDA website.',
      facts: [['Result', '2nd Runner Up, Rebranding category'], ['Team', 'Revo'], ['Project', 'SLTDA website redesign and rebranding'], ['Event', 'Dhack ’26 Designathon Challenge'], ['Date', '8 September 2026'], ['Venue', 'University of Sri Jayewardenepura']],
      body: ['The certificate recognises excellence and outstanding performance in presenting an improved and refined version of an existing concept. It is signed by Dr. C. R. Peiris, Head of the Department of Information Technology, and Gayathri Banneheka, Chief Technology Officer of Kapruka Holdings PLC.'],
      gallery: [
        { src: 'dhack-certificate.jpg', caption: 'Certificate of Achievement, Dhack ’26 (straightened and colour-corrected scan of my photograph)' },
        { src: 'dhack-certificate-venue.jpg', caption: 'The certificate in the hall at the University of Sri Jayewardenepura' }
      ]
    },
    {
      id: 'nanaharasara', group: 'award', span: 6, glyph: 'A/L',
      title: 'Nanaharasara Award',
      org: 'Recognition for three A’s at the G.C.E. Advanced Level',
      period: 'Academic award', chip: 'Academic achievement',
      thumb: { src: 'nanaharasara.jpg', pos: '58% 30%' },
      summary: 'Honoured at the Nanaharasara ceremony for achieving three A’s in the Commerce stream.',
      facts: [['Award', 'Nanaharasara'], ['For', 'Three A’s, G.C.E. Advanced Level'], ['Stream', 'Commerce'], ['School', 'Ananda College, Colombo 10']],
      body: ['Accounting, Economics and Business Studies were each graded A, with a further A in General English.'],
      gallery: [{ src: 'nanaharasara.jpg', caption: 'Receiving the award at the Nanaharasara ceremony' }]
    },

    /* ---------- Projects ---------- */
    {
      id: 'sltda', group: 'proj', span: 4, glyph: 'UX',
      title: 'SLTDA Website Redesign',
      org: 'Rebranding project with Team Revo',
      period: '2026', chip: 'Branding & digital',
      summary: 'A team redesign of the Sri Lanka Tourism Development Authority website, focused on user experience, navigation and visual identity.',
      facts: [['Team', 'Revo'], ['Focus', 'User experience, navigation, visual identity'], ['Tool', 'Figma'], ['Result', '2nd Runner Up, Rebranding, Dhack ’26']],
      body: ['The brief was to present an improved and refined version of an existing concept. The project earned second runner up in the Rebranding category at Dhack ’26.'],
      gallery: [{ src: 'dhack-certificate.jpg', caption: 'Certificate of Achievement for the rebranding project' }]
    },
    {
      id: 'agribid', group: 'proj', span: 4, glyph: 'CAB',
      title: 'CeylonAgriBid',
      org: 'Smart agricultural bidding platform',
      period: '2026', chip: 'Team project',
      summary: 'A platform that connects farmers and buyers through auctions and bidding.',
      facts: [['Type', 'Team project'], ['Scope', 'Farmer and buyer management, product listings, auctions, bids, orders, deliveries, reviews'], ['Built with', 'PHP, Java, HTML, CSS, SQL']],
      body: ['CeylonAgriBid covers the full journey from listing a product to delivery and review, bringing farmers and buyers into one marketplace.'],
      gallery: []
    },
    {
      id: 'guideme', group: 'proj', span: 4, glyph: 'GML',
      title: 'Guide Me Lanka',
      org: 'Smart tourism platform',
      period: '2026', chip: 'Team project',
      summary: 'A smart tourism platform offering AI-powered trip planning and personalised recommendations across Sri Lanka.',
      facts: [['Type', 'Team project'], ['Scope', 'AI-powered trip planning, personalised recommendations, travel services'], ['Built with', 'Python, Streamlit']],
      body: ['Guide Me Lanka helps travellers plan a trip around their own interests, bringing recommendations and convenient travel services into one place.'],
      gallery: []
    }
  ];

  var byId = {};
  ITEMS.forEach(function (it) { byId[it.id] = it; });

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- year ---------- */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- render cards ---------- */
  function renderCards() {
    document.querySelectorAll('[data-group]').forEach(function (grid) {
      var g = grid.getAttribute('data-group');
      ITEMS.filter(function (i) { return i.group === g; }).forEach(function (it) {
        var card = el('article', 'card reveal');
        card.style.setProperty('--span', it.span || 4);
        if (it.span === 3) card.classList.add('card--s3');
        var thumb;
        if (it.thumb) {
          var contain = it.thumb.fit === 'contain';
          thumb = el('div', 'thumb' + (contain ? ' thumb--contain' : ''));
          var img = el('img');
          img.src = IMG + it.thumb.src;
          img.alt = '';
          img.loading = 'lazy';
          img.decoding = 'async';
          if (!contain && it.thumb.pos) img.style.objectPosition = it.thumb.pos;
          thumb.appendChild(img);
        } else {
          thumb = el('div', 'thumb thumb--ph', '<span aria-hidden="true">' + esc(it.glyph || '') + '</span>');
        }
        if (it.gallery && it.gallery.length > 1) {
          thumb.appendChild(el('span', 'card__count', it.gallery.length + ' photos'));
        }
        card.appendChild(thumb);
        var body = el('div', 'card__body');
        body.appendChild(el('p', 'card__chip', esc(it.period)));
        var h = el('h3');
        var a = el('a', '', esc(it.title));
        a.href = '#/' + it.id;
        a.setAttribute('data-open', it.id);
        h.appendChild(a);
        body.appendChild(h);
        body.appendChild(el('p', 'card__org', esc(it.org)));
        body.appendChild(el('span', 'card__more', 'View details'));
        card.appendChild(body);
        grid.appendChild(card);
      });
    });
  }

  /* ---------- reveal ---------- */
  var io = null;
  function setupReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('is-in'); });
      return;
    }
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (e) {
      var idx = e.parentElement ? Array.prototype.indexOf.call(e.parentElement.children, e) : 0;
      e.style.transitionDelay = Math.min(idx % 4, 3) * 80 + 'ms';
      io.observe(e);
    });
  }

  /* ---------- nav ---------- */
  var nav = $('#nav'), toggle = $('#navToggle'), links = $('#navLinks');
  function onScroll() { nav.classList.toggle('is-scrolled', window.scrollY > 40); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  function closeMenu() { links.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', function (e) { if (e.target.tagName === 'A') closeMenu(); });

  var navAnchors = Array.prototype.slice.call(links.querySelectorAll('a[href^="#"]'));
  var secs = navAnchors.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          navAnchors.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(function (s) { spy.observe(s); });
  }

  /* =====================================================================
     DETAIL VIEW
     ===================================================================== */
  var modal = $('#modal'), panel = $('#panel');
  var stage = $('#stage'), stageImg = $('#stageImg'), stagePh = $('#stagePh');
  var caption = $('#caption'), thumbs = $('#thumbs');
  var gPrev = $('#gPrev'), gNext = $('#gNext'), zoomBtn = $('#zoomBtn');
  var lb = $('#lightbox'), lbImg = $('#lbImg'), lbClose = $('#lbClose');
  var mPrev = $('#mPrev'), mNext = $('#mNext');
  var current = null, photoIdx = 0, lastFocus = null, openedByPush = false;

  function setPhoto(i) {
    var it = current;
    var g = it.gallery || [];
    if (!g.length) {
      stage.classList.add('is-ph');
      stage.style.setProperty('--bgo', 0);
      stagePh.innerHTML = '<span>' + esc(it.glyph || '') + '</span>';
      caption.textContent = '';
      gPrev.hidden = gNext.hidden = true;
      return;
    }
    stage.classList.remove('is-ph');
    stage.style.setProperty('--bgo', 1);
    photoIdx = (i + g.length) % g.length;
    var p = g[photoIdx];
    var url = IMG + p.src;
    stage.style.setProperty('--bg', 'url("' + url + '")');
    stageImg.src = url;
    stageImg.alt = p.caption || it.title;
    caption.textContent = p.caption || '';
    gPrev.hidden = gNext.hidden = g.length < 2;
    Array.prototype.forEach.call(thumbs.children, function (b, n) { b.classList.toggle('is-on', n === photoIdx); });
  }

  function fill(it) {
    current = it;
    $('#mChip').textContent = it.chip || '';
    $('#mTitle').textContent = it.title;
    $('#mOrg').textContent = it.org || '';
    $('#mSummary').textContent = it.summary || '';
    var facts = $('#mFacts');
    facts.innerHTML = '';
    (it.facts || []).forEach(function (f) {
      facts.appendChild(el('div', '', '<dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd>'));
    });
    facts.hidden = !(it.facts && it.facts.length);
    var body = $('#mBody');
    body.innerHTML = '';
    (it.body || []).forEach(function (t) { body.appendChild(el('p', '', esc(t))); });

    thumbs.innerHTML = '';
    var g = it.gallery || [];
    if (g.length > 1) {
      g.forEach(function (p, n) {
        var b = el('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Show photo ' + (n + 1));
        var im = el('img');
        im.src = IMG + p.src; im.alt = ''; im.loading = 'lazy';
        b.appendChild(im);
        b.addEventListener('click', function () { setPhoto(n); });
        thumbs.appendChild(b);
      });
    }
    setPhoto(0);

    var idx = ITEMS.indexOf(it);
    var prev = ITEMS[idx - 1], next = ITEMS[idx + 1];
    mPrev.hidden = !prev; mNext.hidden = !next;
    if (prev) { mPrev.dataset.id = prev.id; mPrev.querySelector('span').textContent = prev.title; }
    if (next) { mNext.dataset.id = next.id; mNext.querySelector('span').textContent = next.title; }
    $('.modal__info').scrollTop = 0;
    $('.modal__media').scrollTop = 0;
    panel.scrollTop = 0;
  }

  function openItem(id, push) {
    var it = byId[id];
    if (!it) return;
    var wasOpen = !modal.hidden;
    if (!wasOpen) lastFocus = document.activeElement;
    fill(it);
    modal.hidden = false;
    document.body.classList.add('is-locked');
    if (push) {
      try {
        if (wasOpen) history.replaceState({ m: id }, '', '#/' + id);
        else { history.pushState({ m: id }, '', '#/' + id); openedByPush = true; }
      } catch (e) { /* file:// restrictions */ }
    }
    if (!wasOpen) setTimeout(function () { $('.modal__close').focus(); }, 30);
  }

  function hideModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('is-locked');
    lb.hidden = true;
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* noop */ } }
  }

  function closeItem() {
    if (modal.hidden) return;
    if (openedByPush && history.state && history.state.m) {
      openedByPush = false;
      history.back(); // popstate hides the modal
    } else {
      hideModal();
      try { if (location.hash.indexOf('#/') === 0) history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* noop */ }
    }
  }

  window.addEventListener('popstate', function (e) {
    var hid = (e.state && e.state.m) || (location.hash.indexOf('#/') === 0 ? location.hash.slice(2) : '');
    if (hid && byId[hid]) { openItem(hid, false); }
    else { hideModal(); }
  });

  // delegate clicks on anything that opens an item
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-open]') : null;
    if (t) {
      e.preventDefault();
      openItem(t.getAttribute('data-open'), true);
      return;
    }
    if (e.target.closest && e.target.closest('[data-close]')) { closeItem(); }
  });

  mPrev.addEventListener('click', function () { openItem(mPrev.dataset.id, true); });
  mNext.addEventListener('click', function () { openItem(mNext.dataset.id, true); });
  gPrev.addEventListener('click', function () { setPhoto(photoIdx - 1); });
  gNext.addEventListener('click', function () { setPhoto(photoIdx + 1); });

  function openLightbox() {
    if (!current || !(current.gallery || []).length) return;
    var p = current.gallery[photoIdx];
    lbImg.src = IMG + p.src;
    lbImg.alt = p.caption || '';
    lb.hidden = false;
    lbClose.focus();
  }
  function closeLightbox() { lb.hidden = true; zoomBtn.focus(); }
  stageImg.addEventListener('click', openLightbox);
  zoomBtn.addEventListener('click', openLightbox);
  lbClose.addEventListener('click', closeLightbox);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });

  document.addEventListener('keydown', function (e) {
    if (!lb.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
      return;
    }
    if (modal.hidden) { if (e.key === 'Escape') closeMenu(); return; }
    if (e.key === 'Escape') { e.preventDefault(); closeItem(); }
    else if (e.key === 'ArrowLeft' && !gPrev.hidden) { setPhoto(photoIdx - 1); }
    else if (e.key === 'ArrowRight' && !gNext.hidden) { setPhoto(photoIdx + 1); }
    else if (e.key === 'Tab') {
      var f = Array.prototype.filter.call(modal.querySelectorAll('button, a[href], [tabindex="0"]'), function (n) { return !n.hidden && n.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- contact form ---------- */
  var form = $('#contactForm'), note = $('#formNote');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fields = ['fName', 'fEmail', 'fMsg'].map(function (id) { return document.getElementById(id); });
      var ok = true;
      fields.forEach(function (f) {
        var valid = f.value.trim() !== '' && (f.type !== 'email' || /^\S+@\S+\.\S+$/.test(f.value.trim()));
        f.parentElement.classList.toggle('has-error', !valid);
        if (!valid) ok = false;
      });
      if (!ok) { note.textContent = 'Please fill in all fields with a valid email address.'; note.classList.add('is-error'); return; }
      note.classList.remove('is-error');
      var subject = encodeURIComponent('Portfolio enquiry from ' + fields[0].value.trim());
      var body = encodeURIComponent(fields[2].value.trim() + '\n\n' + fields[0].value.trim() + '\n' + fields[1].value.trim());
      window.location.href = 'mailto:avdhesara@gmail.com?subject=' + subject + '&body=' + body;
      note.textContent = 'Thank you! Your email app should open with the message ready to send.';
    });
  }

  /* ---------- init ---------- */
  renderCards();
  setupReveal();
  if (location.hash.indexOf('#/') === 0) {
    var id = location.hash.slice(2);
    if (byId[id]) openItem(id, false);
  }
})();
