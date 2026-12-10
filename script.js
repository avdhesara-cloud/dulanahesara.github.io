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
    {
        "id": "bsc",
        "group": "qual-all",
        "span": 4,
        "glyph": "BSc",
        "title": "B.Sc. (Hons) in Business Information Systems",
        "org": "University of Sri Jayewardenepura",
        "period": "2025 – Present",
        "chip": "Undergraduate degree",
        "summary": "Currently pursuing a B.Sc. (Hons) in Business Information Systems at the University of Sri Jayewardenepura.",
        "facts": [
            [
                "Degree",
                "B.Sc. (Hons) in Business Information Systems"
            ],
            [
                "Faculty",
                "Faculty of Management Studies and Commerce"
            ],
            [
                "Department",
                "Department of Information Technology"
            ],
            [
                "University",
                "University of Sri Jayewardenepura"
            ],
            [
                "Status",
                "Current undergraduate"
            ]
        ],
        "body": [
            "My studies bring together business knowledge, information systems and technology, with an interest in using digital solutions to address business needs."
        ],
        "gallery": []
    },
    {
        "id": "slim",
        "group": "qual-all",
        "span": 4,
        "glyph": "PG",
        "title": "Postgraduate Diploma in Marketing Management",
        "org": "Sri Lanka Institute of Marketing (SLIM)",
        "period": "2024 – 2026",
        "chip": "Professional qualification",
        "thumb": {
            "src": "slim-graduation.jpg",
            "pos": "50% 22%"
        },
        "summary": "Completed the Postgraduate Diploma in Marketing Management offered by the Sri Lanka Institute of Marketing.",
        "facts": [
            [
                "Qualification",
                "Postgraduate Diploma in Marketing Management"
            ],
            [
                "Institution",
                "Sri Lanka Institute of Marketing (SLIM)"
            ],
            [
                "Period",
                "2024 – 2026"
            ],
            [
                "Status",
                "Completed"
            ]
        ],
        "body": [
            "This qualification strengthened my understanding of marketing management, brand development and customer-focused business practices."
        ],
        "gallery": [
            {
                "src": "slim-graduation.jpg",
                "caption": "SLIM graduation photograph"
            }
        ]
    },
    {
        "id": "cmi",
        "group": "qual-all",
        "span": 4,
        "glyph": "CMI",
        "title": "CMI Level 7 Qualification",
        "org": "Chartered Management Institute (CMI), United Kingdom",
        "period": "2026",
        "chip": "Professional qualification",
        "thumb": {
            "src": "cmi-fcmgr-badge.png",
            "fit": "contain"
        },
        "summary": "Completed the CMI Level 7 qualification and achieved Foundation Chartered Manager recognition.",
        "facts": [
            [
                "Qualification",
                "CMI Level 7"
            ],
            [
                "Awarding body",
                "Chartered Management Institute, United Kingdom"
            ],
            [
                "Professional recognition",
                "Foundation Chartered Manager (fCMgr)"
            ]
        ],
        "body": [
            "This qualification supports my interest in strategic management, leadership and project management."
        ],
        "gallery": [
            {
                "src": "cmi-certificate.jpg",
                "caption": "CMI Level 7 certificate"
            },
            {
                "src": "cmi-fcmgr-badge.png",
                "caption": "Foundation Chartered Manager digital badge"
            }
        ]
    },
    {
        "id": "dit",
        "group": "qual-all",
        "span": 4,
        "glyph": "DIT",
        "title": "Diploma in Information Technology",
        "org": "ESOFT Metro Campus",
        "period": "2024",
        "chip": "Diploma",
        "thumb": {
            "src": "dit-certificate.webp",
            "fit": "contain"
        },
        "summary": "Completed the Level 3 Diploma in Information Technology.",
        "facts": [
            [
                "Qualification",
                "Level 3 Diploma in Information Technology"
            ],
            [
                "Institution",
                "ESOFT Metro Campus / Skills & Education Group Awards"
            ],
            [
                "Certificate date",
                "16 January 2025"
            ]
        ],
        "body": [
            "This diploma provided a foundation in information technology."
        ],
        "gallery": [
            {
                "src": "dit-certificate.webp",
                "caption": "Level 3 Diploma in Information Technology certificate"
            },
            {
                "src": "diploma-graduation.webp",
                "caption": "ESOFT annual award ceremony graduation photograph"
            }
        ]
    },
    {
        "id": "die",
        "group": "qual-all",
        "span": 4,
        "glyph": "DIE",
        "title": "Diploma in English",
        "org": "ESOFT Metro Campus",
        "period": "2025",
        "chip": "Diploma",
        "thumb": {
            "src": "die-certificate.webp",
            "fit": "contain"
        },
        "summary": "Successfully completed the Diploma in English at ESOFT Metro Campus.",
        "facts": [
            [
                "Qualification",
                "Diploma in English"
            ],
            [
                "Institution",
                "ESOFT Metro Campus"
            ],
            [
                "Award date",
                "23 February 2025"
            ]
        ],
        "body": [
            "This diploma supported the development of English language and communication skills."
        ],
        "gallery": [
            {
                "src": "die-certificate.webp",
                "caption": "Diploma in English certificate"
            },
            {
                "src": "diploma-graduation.webp",
                "caption": "ESOFT annual award ceremony graduation photograph"
            }
        ]
    },
    {
        "id": "al",
        "group": "qual-all",
        "span": 4,
        "glyph": "A/L",
        "title": "G.C.E. Advanced Level",
        "org": "Ananda College, Colombo 10",
        "period": "2023",
        "chip": "Academic qualification",
        "thumb": {
            "src": "gce-advanced-level.jpeg",
            "fit": "contain"
        },
        "summary": "Completed the G.C.E. Advanced Level examination in the Commerce stream.",
        "facts": [
            [
                "Year",
                "2023"
            ],
            [
                "Stream",
                "Commerce"
            ],
            [
                "Accounting",
                "A"
            ],
            [
                "Economics",
                "A"
            ],
            [
                "Business Studies",
                "A"
            ],
            [
                "General English",
                "A"
            ],
            [
                "School",
                "Ananda College, Colombo 10"
            ]
        ],
        "body": [
            "The official Department of Examinations statement is available to view in the certificate gallery."
        ],
        "gallery": [
            {
                "src": "gce-advanced-level.jpeg",
                "caption": "Official G.C.E. Advanced Level certificate"
            }
        ]
    },
    {
        "id": "ol",
        "group": "qual-all",
        "span": 4,
        "glyph": "O/L",
        "title": "G.C.E. Ordinary Level",
        "org": "Ashoka College, Colombo 10",
        "period": "2020",
        "chip": "Academic qualification",
        "thumb": {
            "src": "gce-ordinary-level.jpeg",
            "fit": "contain"
        },
        "summary": "Completed the G.C.E. Ordinary Level examination with nine A passes.",
        "facts": [
            [
                "Year",
                "2020"
            ],
            [
                "Result",
                "Nine A passes"
            ],
            [
                "School",
                "Ashoka College, Colombo 10"
            ]
        ],
        "body": [
            "The official Department of Examinations statement is available to view in the certificate gallery."
        ],
        "gallery": [
            {
                "src": "gce-ordinary-level.jpeg",
                "caption": "Official G.C.E. Ordinary Level certificate"
            }
        ]
    },
    {
        "id": "vp",
        "group": "lead",
        "span": 6,
        "glyph": "VP",
        "title": "Vice President",
        "org": "Student Association of Information Technology (S@IT), University of Sri Jayewardenepura",
        "period": "2026 – Present",
        "chip": "Student leadership",
        "thumb": {
            "src": "vice-president.jpg",
            "pos": "50% 38%"
        },
        "summary": "Serving as Vice President of the Student Association of Information Technology.",
        "facts": [
            [
                "Role",
                "Vice President"
            ],
            [
                "Association",
                "Student Association of Information Technology (S@IT)"
            ],
            [
                "University",
                "University of Sri Jayewardenepura"
            ]
        ],
        "body": [
            "Contribute to student representation, coordination and the activities of the Department of Information Technology student association."
        ],
        "gallery": [
            {
                "src": "vice-president.jpg",
                "caption": "S@IT Executive Board"
            }
        ]
    },
    {
        "id": "enliven",
        "group": "lead",
        "span": 6,
        "glyph": "E26",
        "title": "Event Lead, Enliven ’26",
        "org": "S@IT — welcome event for new Business Information Systems students",
        "period": "2026",
        "chip": "Event leadership",
        "thumb": {
            "src": "enliven-frame.jpg",
            "pos": "50% 30%"
        },
        "summary": "Took the lead in coordinating the Enliven ’26 welcome event for new students.",
        "facts": [
            [
                "Role",
                "Event Lead"
            ],
            [
                "Event",
                "Enliven ’26"
            ],
            [
                "Organiser",
                "S@IT, University of Sri Jayewardenepura"
            ]
        ],
        "body": [
            "Helped guide the organising team and coordinate the welcome event for incoming Business Information Systems students."
        ],
        "gallery": [
            {
                "src": "enliven-gate.jpg",
                "caption": "Enliven ’26 entrance gateway"
            },
            {
                "src": "enliven-lamp.jpg",
                "caption": "Opening ceremony"
            },
            {
                "src": "enliven-frame.jpg",
                "caption": "Enliven ’26 photo frame"
            }
        ]
    },
    {
        "id": "sparsha",
        "group": "lead",
        "span": 4,
        "glyph": "S26",
        "title": "Crew Head, Sparsha ’26",
        "org": "S@IT",
        "period": "2026",
        "chip": "Crew leadership",
        "thumb": {
            "src": "sparsha-crew.jpg",
            "pos": "50% 40%"
        },
        "summary": "Served as a crew head for Sparsha ’26.",
        "facts": [
            [
                "Role",
                "Crew Head"
            ],
            [
                "Event",
                "Sparsha ’26"
            ],
            [
                "Organiser",
                "S@IT"
            ]
        ],
        "body": [
            "Worked with the event crew to support the successful delivery of Sparsha ’26."
        ],
        "gallery": [
            {
                "src": "sparsha-crew.jpg",
                "caption": "Sparsha ’26 crew"
            }
        ]
    },
    {
        "id": "dhack-crew",
        "group": "lead",
        "span": 4,
        "glyph": "D26",
        "title": "PR & Delegates Crew, DHack ’26",
        "org": "The Ultimate Designathon Challenge",
        "period": "2026",
        "chip": "Event contribution",
        "thumb": {
            "src": "dhack-crew.jpg",
            "pos": "50% 12%"
        },
        "summary": "Contributed to the Public Relations and Delegates crew for DHack ’26.",
        "facts": [
            [
                "Role",
                "Crew member"
            ],
            [
                "Crew",
                "PR and Delegates"
            ],
            [
                "Event",
                "DHack ’26"
            ]
        ],
        "body": [
            "Supported public relations and delegate coordination for the designathon."
        ],
        "gallery": [
            {
                "src": "dhack-crew.jpg",
                "caption": "DHack ’26 PR and Delegates crew"
            }
        ]
    },
    {
        "id": "rotaract",
        "group": "lead",
        "span": 4,
        "glyph": "RC",
        "title": "Member, Rotaract Club",
        "org": "Rotaract Club of the University of Sri Jayewardenepura",
        "period": "2026 – Present",
        "chip": "Community involvement",
        "summary": "Member of the Rotaract Club of the University of Sri Jayewardenepura.",
        "facts": [
            [
                "Role",
                "Member"
            ],
            [
                "Club",
                "Rotaract Club of the University of Sri Jayewardenepura"
            ]
        ],
        "body": [],
        "gallery": []
    },
    {
        "id": "guideme",
        "group": "proj",
        "span": 12,
        "glyph": "GML",
        "title": "Guide Me Lanka",
        "org": "Smart Tourism & Travel Planning Platform",
        "period": "2026",
        "chip": "Featured team project",
        "thumb": {
            "src": "project-guide-me-lanka.jpeg",
            "pos": "50% 35%"
        },
        "summary": "A smart tourism platform designed to help visitors discover Sri Lanka and plan trips more effectively while connecting them with local tourism providers.",
        "facts": [
            [
                "Project role",
                "Team project"
            ],
            [
                "Platform",
                "Python and Streamlit"
            ],
            [
                "User groups",
                "Travellers, hotels, restaurants and vehicle providers"
            ],
            [
                "Key features",
                "Destination discovery, accommodation and restaurant search, vehicle services, maps, budget planner, wishlist and reviews"
            ],
            [
                "Additional features",
                "AI trip planning, recommendations, weather and event alerts, travel assistant chatbot"
            ],
            [
                "Social impact",
                "Supports local tourism businesses and SDG 8: Decent Work and Economic Growth"
            ]
        ],
        "body": [
            "Guide Me Lanka is the main project featured in this portfolio. It brings travel discovery and planning tools together while helping connect tourists with local service providers."
        ],
        "gallery": [
            {
                "src": "project-guide-me-lanka.jpeg",
                "caption": "Guide Me Lanka — Smart Tourism & Travel Planning Platform"
            }
        ]
    },
    {
        "id": "agribid",
        "group": "proj",
        "span": 6,
        "glyph": "CAB",
        "title": "Ceylon AgriBid",
        "org": "Smart Agricultural Bidding Platform",
        "period": "2026",
        "chip": "Team project",
        "thumb": {
            "src": "project-ceylon-agribid.jpeg",
            "pos": "50% 35%"
        },
        "summary": "An online agricultural marketplace connecting farmers and buyers through product listings and bidding.",
        "facts": [
            [
                "Project role",
                "Team project"
            ],
            [
                "Technology",
                "PHP, MySQL, HTML, CSS and JavaScript"
            ],
            [
                "User roles",
                "Farmer, Buyer, Transporter and Admin"
            ],
            [
                "Core features",
                "Crop listings, online auctions, bidding, order and delivery coordination"
            ],
            [
                "Additional features",
                "Weather information with AI-generated summaries and reviews"
            ]
        ],
        "body": [
            "Ceylon AgriBid supports the agricultural trading process by bringing farmers, buyers and transport providers into one online platform."
        ],
        "gallery": [
            {
                "src": "project-ceylon-agribid.jpeg",
                "caption": "Ceylon AgriBid — Smart Agricultural Bidding Platform"
            }
        ]
    },
    {
        "id": "sltda",
        "group": "proj",
        "span": 6,
        "glyph": "UX",
        "title": "SLTDA Website Redesign",
        "org": "Sri Lanka Tourism Development Authority — DHack ’26 Rebranding Category",
        "period": "2026",
        "chip": "Team project · 2nd Runner Up",
        "thumb": {
            "src": "project-sltda.jpeg",
            "pos": "50% 35%"
        },
        "summary": "A redesign concept for the Sri Lanka Tourism Development Authority website, focused on a clearer, more accessible tourism information experience.",
        "facts": [
            [
                "Project role",
                "Team project with Team Revo"
            ],
            [
                "Category",
                "Rebranding"
            ],
            [
                "Result",
                "2nd Runner Up, DHack ’26"
            ],
            [
                "Audience pathways",
                "Tourists, tourism businesses, investors, researchers, government and partners"
            ],
            [
                "Design direction",
                "Government-inspired green, navy and gold visual identity"
            ],
            [
                "Purpose",
                "Tourism information and resources; not a travel booking website"
            ]
        ],
        "body": [
            "The concept brings key tourism information and resources together in a modern responsive website experience."
        ],
        "gallery": [
            {
                "src": "project-sltda.jpeg",
                "caption": "SLTDA Website Redesign — DHack ’26 Rebranding project"
            },
            {
                "src": "dhack-certificate.jpg",
                "caption": "DHack ’26 Rebranding Category certificate"
            }
        ]
    },
    {
        "id": "dhack-award",
        "group": "award",
        "span": 6,
        "glyph": "2nd",
        "title": "2nd Runner Up — Rebranding Category",
        "org": "DHack ’26, The Ultimate Designathon Challenge",
        "period": "2026",
        "chip": "Team Revo",
        "thumb": {
            "src": "dhack-certificate.jpg",
            "pos": "50% 8%"
        },
        "summary": "Team Revo achieved 2nd Runner Up in the Rebranding Category for the SLTDA website redesign project.",
        "facts": [
            [
                "Result",
                "2nd Runner Up"
            ],
            [
                "Category",
                "Rebranding"
            ],
            [
                "Project",
                "SLTDA Website Redesign"
            ],
            [
                "Team",
                "Team Revo"
            ],
            [
                "Event",
                "DHack ’26"
            ]
        ],
        "body": [
            "Recognition for the team's rebranding concept and presentation."
        ],
        "gallery": [
            {
                "src": "dhack-certificate.jpg",
                "caption": "DHack ’26 Certificate of Achievement"
            },
            {
                "src": "dhack-certificate-venue.jpg",
                "caption": "Certificate at the event venue"
            }
        ]
    },
    {
        "id": "nanaharasara",
        "group": "award",
        "span": 6,
        "glyph": "A/L",
        "title": "Nanaharasara Award",
        "org": "Academic recognition for G.C.E. Advanced Level results",
        "period": "2023",
        "chip": "Academic achievement",
        "thumb": {
            "src": "nanaharasara.jpg",
            "pos": "58% 30%"
        },
        "summary": "Recognised at the Nanaharasara ceremony for strong Advanced Level results.",
        "facts": [
            [
                "Recognition",
                "Nanaharasara Award"
            ],
            [
                "School",
                "Ananda College, Colombo 10"
            ],
            [
                "Stream",
                "Commerce"
            ]
        ],
        "body": [
            "Recognition received at the Nanaharasara ceremony."
        ],
        "gallery": [
            {
                "src": "nanaharasara.jpg",
                "caption": "Nanaharasara award ceremony"
            }
        ]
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
