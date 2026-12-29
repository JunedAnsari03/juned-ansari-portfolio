/* ==========================================================================
   JUNED ANSARI — LUXURY DARK MODE 3D ANIMATIONS & INTERACTIONS
   ========================================================================== */

(() => {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePtr = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     1. Footer Year
     ------------------------------------------------------------------------ */
  const yr = document.getElementById('yearNow');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------------
     2. Interactive HTML5 Canvas Particle Constellation in Hero
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('heroCanvas');
  if (canvas && !reduced) {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, particles = [];
    const mouse = { x: -9999, y: -9999 };
    const count = window.innerWidth < 768 ? 38 : 72;

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }
    function initParticles() {
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.48,
        vy: (Math.random() - 0.5) * 0.48,
        r: Math.random() * 1.9 + 0.8
      }));
    }
    resize();
    initParticles();
    let lastW = w;
    window.addEventListener('resize', () => {
      const nextW = canvas.offsetWidth;
      resize();
      if (Math.abs(nextW - lastW) > 60) {
        lastW = nextW;
        initParticles();
      }
    }, { passive: true });
    window.addEventListener('mousemove', e => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    }, { passive: true });

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        // Subtle attraction toward cursor
        const dxm = mouse.x - p.x;
        const dym = mouse.y - p.y;
        const dm = Math.hypot(dxm, dym);
        if (dm < 150 && dm > 1) {
          p.x += dxm * 0.008;
          p.y += dym * 0.008;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(96, 165, 250, 0.72)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 125) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - d / 125) * 0.22})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------------
     3. Custom Ambient Cursor Aura + Precision Dot (Desktop)
     ------------------------------------------------------------------------ */
  const aura = document.getElementById('cursorAura');
  const dot = document.getElementById('cursorDot');
  if (finePtr && !reduced && aura && dot) {
    let mx = -200, my = -200, ax = -200, ay = -200;
    document.addEventListener('mousemove', e => {
      document.body.classList.add('has-ptr');
      mx = e.clientX; my = e.clientY;
      dot.style.left = `${mx}px`; dot.style.top = `${my}px`;
    }, { passive: true });
    const follow = () => {
      ax += (mx - ax) * 0.1;
      ay += (my - ay) * 0.1;
      aura.style.left = `${ax}px`; aura.style.top = `${ay}px`;
      requestAnimationFrame(follow);
    };
    requestAnimationFrame(follow);

    document.querySelectorAll('a, button, .proj-card').forEach(el => {
      el.addEventListener('mouseenter', () => dot.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => dot.classList.remove('is-hover'));
    });
  }

  /* ------------------------------------------------------------------------
     4. True 3D Perspective Tilt + Spotlight Glow on Cards & Portrait
     ------------------------------------------------------------------------ */
  if (finePtr && !reduced) {
    const portrait3D = document.getElementById('portrait3D');
    if (portrait3D) {
      portrait3D.addEventListener('mousemove', e => {
        const r = portrait3D.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        portrait3D.style.transform = `rotateY(${px * 14}deg) rotateX(${py * -12}deg)`;
      });
      portrait3D.addEventListener('mouseleave', () => {
        portrait3D.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    }

    document.querySelectorAll('.tilt-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        card.style.setProperty('--sx', `${x}px`);
        card.style.setProperty('--sy', `${y}px`);
        const rx = ((y / r.height) - 0.5) * -5.5;
        const ry = ((x / r.width) - 0.5) * 5.5;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    // Magnetic buttons
    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.18}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* ------------------------------------------------------------------------
     5. Navbar State + Scroll Glow Beam + Active Link + Timeline Beam
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const scrollBeam = document.getElementById('scrollBeam');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const navSecs = navLinks.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
  const gt = document.getElementById('glowTimeline');
  const gtBeam = document.getElementById('gtBeam');

  function onScroll() {
    const y = window.scrollY;
    navbar?.classList.toggle('is-scrolled', y > 30);

    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollBeam) scrollBeam.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;

    const pos = y + window.innerHeight * 0.35;
    let cur = 'hero';
    navSecs.forEach(s => { if (pos >= s.offsetTop) cur = s.id; });
    navLinks.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === `#${cur}`));

    if (gt && gtBeam) {
      const r = gt.getBoundingClientRect();
      const pct = Math.max(0, Math.min(100, ((window.innerHeight * 0.65 - r.top) / r.height) * 100));
      gtBeam.style.height = `${pct}%`;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     6. Role Ticker inside Portrait Card
     ------------------------------------------------------------------------ */
  const roles = ['UI/UX DESIGN', 'WEB & APP DEV', 'SEO OPTIMIZATION', 'DIGITAL MARKETING', 'GRAPHICS DESIGN'];
  const roleTicker = document.getElementById('roleTicker');
  if (roleTicker && !reduced) {
    let i = 0;
    setInterval(() => {
      roleTicker.style.opacity = '0';
      setTimeout(() => {
        i = (i + 1) % roles.length;
        roleTicker.textContent = roles[i];
        roleTicker.style.opacity = '1';
      }, 220);
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     7. Mobile Drawer Menu
     ------------------------------------------------------------------------ */
  const mobileMenu = document.getElementById('mobileMenu');
  const menuBtn = document.getElementById('menuBtn');
  function setMenu(open) {
    mobileMenu?.classList.toggle('is-open', open);
    mobileMenu?.setAttribute('aria-hidden', String(!open));
    menuBtn?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  menuBtn?.addEventListener('click', () => setMenu(true));
  mobileMenu?.querySelectorAll('[data-close-menu]').forEach(el => el.addEventListener('click', () => setMenu(false)));

  /* ------------------------------------------------------------------------
     8. Scroll Reveals & Animated Counters (mobile-safe fallback)
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    const revObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          revObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.02, rootMargin: '0px 0px -10px 0px' });
    revealEls.forEach(el => revObs.observe(el));

    // Safety net: ensure no element stays invisible on short/fast mobile scroll
    setTimeout(() => {
      revealEls.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight + 120) el.classList.add('is-in');
      });
    }, 600);
    window.addEventListener('scroll', () => {
      revealEls.forEach(el => {
        if (!el.classList.contains('is-in')) {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight + 80) el.classList.add('is-in');
        }
      });
    }, { passive: true });
  } else {
    revealEls.forEach(el => el.classList.add('is-in'));
  }

  // Smooth scroll-triggered number count-up (re-triggers cleanly every time you slide back!)
  const activeCounts = new WeakMap();
  function runCounter(el) {
    const target = Number(el.getAttribute('data-count'));
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    if (!Number.isFinite(target)) return;

    const prevRaf = activeCounts.get(el);
    if (prevRaf) cancelAnimationFrame(prevRaf);

    if (reduced) {
      el.textContent = `${prefix}${target}${suffix}`;
      return;
    }

    const duration = 1450;
    const t0 = performance.now();
    el.textContent = `${prefix}0${suffix}`;

    const step = now => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 4); // silky easeOutQuart
      el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
      if (p < 1) {
        activeCounts.set(el, requestAnimationFrame(step));
      } else {
        el.textContent = `${prefix}${target}${suffix}`;
        activeCounts.delete(el);
      }
    };
    activeCounts.set(el, requestAnimationFrame(step));
  }

  const counterEls = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    const cntObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        const el = e.target;
        if (e.isIntersecting) {
          runCounter(el);
        } else if (!reduced) {
          const prevRaf = activeCounts.get(el);
          if (prevRaf) cancelAnimationFrame(prevRaf);
          const prefix = el.getAttribute('data-prefix') || '';
          const suffix = el.getAttribute('data-suffix') || '';
          el.textContent = `${prefix}0${suffix}`;
        }
      });
    }, { threshold: 0.15 });
    counterEls.forEach(el => cntObs.observe(el));
  } else {
    counterEls.forEach(el => runCounter(el));
  }

  /* ------------------------------------------------------------------------
     9. Project Filters & Case Study Modal with Live Bar Animation
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.f-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-filter');
      document.querySelectorAll('.f-pill').forEach(b => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      document.querySelectorAll('.proj-card').forEach(card => {
        const cats = (card.getAttribute('data-cat') || '').split(' ');
        card.classList.toggle('is-hidden', f !== 'all' && !cats.includes(f));
      });
    });
  });

  const cases = {
    'food-delivery': {
      meta: '01 · 2025 · Figma, User Research, Usability Testing',
      title: 'Food Delivery App UI',
      lead: 'Complete end-to-end mobile ordering experience backed by 5 usability testing rounds.',
      img: 'assets/food-delivery-ui.jpg',
      metrics: [
        { v: '65% → 92%', l: 'Task Completion' },
        { v: '20+ Users', l: '5 Test Rounds' },
        { v: '30+ Screens', l: 'Design System' }
      ],
      showLift: true,
      bullets: [
        'Designed complete end-to-end mobile app experience including onboarding, browsing, ordering, and tracking.',
        'Developed low-fidelity to high-fidelity wireframes and interactive prototypes with micro-interactions.',
        'Conducted 5 rounds of usability testing with 20+ users, improving task completion rate from 65% to 92%.',
        'Created a modular design system with reusable components across 30+ screens.'
      ],
      next: 'ecommerce'
    },
    ecommerce: {
      meta: '02 · 2025 · Figma, Adobe XD',
      title: 'Ecommerce Website Redesign',
      lead: 'Homepage and checkout flow overhaul built for product discoverability & conversion optimization.',
      img: 'assets/ecommerce-redesign.jpg',
      metrics: [
        { v: '50+ Elements', l: 'Component Library' },
        { v: 'Mobile-First', l: '3 Breakpoints' },
        { v: 'GA Audited', l: 'Heuristics' }
      ],
      showLift: false,
      bullets: [
        'Redesigned homepage and checkout flow, focusing on product discoverability and conversion optimization.',
        'Analyzed Google Analytics data and conducted heuristic evaluation to identify user journey issues.',
        'Built responsive layouts for desktop, tablet, and mobile devices using a mobile-first approach.',
        'Developed a component library with 50+ reusable UI elements.'
      ],
      next: 'portfolio'
    },
    portfolio: {
      meta: '03 · 2025 · Figma, Responsive Design',
      title: 'Portfolio Website UI/UX',
      lead: 'Minimal, responsive personal showcase engineered around typography, spacing tokens, and fast load.',
      img: 'assets/portfolio-ui.jpg',
      metrics: [
        { v: 'Minimal', l: 'Design System' },
        { v: 'SEO-Ready', l: 'Architecture' },
        { v: 'Fast Load', l: 'Performance' }
      ],
      showLift: false,
      bullets: [
        'Designed and built a clean, responsive portfolio website to showcase design projects and professional skills.',
        'Implemented a minimal design system with consistent typography, color palette, and spacing.',
        'Optimized site architecture with SEO-friendly structure, clear navigation, and fast loading times.'
      ],
      next: 'webapp-build'
    },
    'webapp-build': {
      meta: '04 · Service Showcase · HTML, CSS, JS, Responsive',
      title: 'Business Web & App Build',
      lead: 'End-to-end responsive website paired with a clean mobile booking interface.',
      img: 'assets/web-app-dev.svg',
      metrics: [
        { v: 'Desktop + App', l: 'Cross-Device Ready' },
        { v: 'Mobile-First', l: 'Clean Architecture' },
        { v: 'Fast Load', l: 'Optimized UI' }
      ],
      showLift: false,
      bullets: [
        'Designed and structured a clean business website with clear CTAs focused on lead inquiries.',
        'Created matching mobile booking app screens ensuring consistent visual identity across devices.',
        'Engineered responsive layouts tested smoothly across desktop, tablet, and mobile viewports.',
        'Delivered source files and easy-to-maintain code ready for deployment.'
      ],
      next: 'seo-growth'
    },
    'seo-growth': {
      meta: '05 · Service Showcase · SEO, Google Analytics, CRO',
      title: 'SEO & Digital Growth Funnel',
      lead: 'Search-friendly site architecture, analytics setup, and content funnel built for client growth.',
      img: 'assets/seo-marketing.svg',
      metrics: [
        { v: 'On-Page SEO', l: 'Meta & Structure' },
        { v: 'GA4 Ready', l: 'Event Tracking' },
        { v: 'CRO Focus', l: 'Lead Strategy' }
      ],
      showLift: false,
      bullets: [
        'Structured clean heading hierarchy, metadata, and SEO-friendly URLs for better search crawlability.',
        'Improved mobile responsiveness and loading performance to reduce bounce rates.',
        'Integrated Google Analytics & Search Console tracking to measure organic traffic and user journeys.',
        'Outlined social campaign & content funnel strategy focused on turning visitors into inquiries.'
      ],
      next: 'graphics-kit'
    },
    'graphics-kit': {
      meta: '06 · Service Showcase · Illustrator, Photoshop, Canva',
      title: 'Brand Visuals & Social Graphics Kit',
      lead: 'Cohesive marketing visuals, brand identity system, and high-converting social creatives.',
      img: 'assets/graphics-branding.svg',
      metrics: [
        { v: 'Social Kit', l: 'Posts & Stories' },
        { v: 'Brand Mark', l: 'Vector Identity' },
        { v: 'Print + Web', l: 'Ad Ready Assets' }
      ],
      showLift: false,
      bullets: [
        'Created custom vector brand marks, curated color palettes, and typography pairing systems.',
        'Designed scroll-stopping social media creatives, promotional posters, and campaign ad banners.',
        'Built editable templates in Canva & Figma so teams can launch new campaigns fast.',
        'Maintained crisp visual consistency across web banners, product mockups, and pitch decks.'
      ],
      next: 'food-delivery'
    }
  };

  const modal = document.getElementById('caseModal');
  let activeKey = null;

  function openModal(key) {
    const c = cases[key];
    if (!c || !modal) return;
    activeKey = key;
    document.getElementById('mMeta').textContent = c.meta;
    document.getElementById('mTitle').textContent = c.title;
    document.getElementById('mLead').textContent = c.lead;
    document.getElementById('mImg').src = c.img;
    document.getElementById('mImg').alt = c.title;
    document.getElementById('mMetrics').innerHTML = c.metrics.map(m => `<div><strong>${m.v}</strong><span>${m.l}</span></div>`).join('');
    document.getElementById('mList').innerHTML = c.bullets.map(b => `<li>${b}</li>`).join('');

    const lift = document.getElementById('mLift');
    if (lift) {
      lift.hidden = !c.showLift;
      lift.querySelectorAll('.ml-fill').forEach(bar => {
        bar.style.width = '0%';
        if (c.showLift) requestAnimationFrame(() => setTimeout(() => { bar.style.width = bar.getAttribute('data-w'); }, 120));
      });
    }
    document.getElementById('mBody').scrollTop = 0;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal?.classList.remove('is-open');
    modal?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-case]').forEach(card => {
    card.addEventListener('click', () => openModal(card.getAttribute('data-open-case')));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(card.getAttribute('data-open-case')); }
    });
  });
  modal?.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
  document.getElementById('mNextBtn')?.addEventListener('click', () => {
    if (activeKey && cases[activeKey]?.next) openModal(cases[activeKey].next);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal(); setMenu(false); }
  });

  /* ------------------------------------------------------------------------
     10. Toast, Copy & Contact Form
     ------------------------------------------------------------------------ */
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  let tTimer;
  function showToast(msg) {
    if (!toast || !toastText) return;
    toastText.textContent = msg;
    toast.classList.add('is-show');
    clearTimeout(tTimer);
    tTimer = setTimeout(() => toast.classList.remove('is-show'), 2200);
  }
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy');
      const msg = btn.getAttribute('data-msg') || 'Copied!';
      try { await navigator.clipboard.writeText(val); }
      catch {
        const ta = document.createElement('textarea');
        ta.value = val; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
      }
      showToast(msg);
    });
  });

  let topic = 'UI/UX Design';
  const topicButtons = document.querySelectorAll('.tp');
  function setTopic(nextTopic) {
    topic = nextTopic || 'Inquiry';
    topicButtons.forEach(b => b.classList.toggle('is-active', b.getAttribute('data-topic') === topic));
  }
  topicButtons.forEach(btn => {
    btn.addEventListener('click', () => setTopic(btn.getAttribute('data-topic')));
  });

  // Service card quick-inquire shortcut
  document.querySelectorAll('[data-request-service]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTopic = btn.getAttribute('data-request-service');
      const svcName = btn.getAttribute('data-service-name') || targetTopic;
      setTopic(targetTopic);
      const msgField = document.getElementById('cMsg');
      if (msgField) {
        msgField.value = `Hi Juned, I'd like to discuss a freelance project for "${svcName}".`;
      }
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`Selected: ${svcName}`);
      setTimeout(() => document.getElementById('cName')?.focus({ preventScroll: true }), 600);
    });
  });

  // Live Mohali IST clock in footer
  const liveIst = document.getElementById('liveIst');
  function updateIst() {
    if (!liveIst) return;
    try {
      liveIst.textContent = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false
      }).format(new Date());
    } catch {
      liveIst.textContent = 'LIVE';
    }
  }
  updateIst();
  setInterval(updateIst, 30000);

  // Interactive FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const q = item.querySelector('.faq-q');
    q?.addEventListener('click', () => {
      const opening = !item.classList.contains('is-open');
      faqItems.forEach(other => {
        other.classList.remove('is-open');
        other.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
      });
      if (opening) {
        item.classList.add('is-open');
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Toast, Copy & Contact Form
  document.getElementById('sendWaBtn')?.addEventListener('click', () => {
    const name = document.getElementById('cName').value.trim() || 'Client';
    const email = document.getElementById('cEmail').value.trim();
    const msg = document.getElementById('cMsg').value.trim() || `I want to discuss a freelance project for ${topic}.`;
    const status = document.getElementById('formMsg');
    const lines = [
      `Hi Juned! I'm ${name}.`,
      `Service / Topic: ${topic}`,
      email ? `Email: ${email}` : '',
      '',
      msg
    ].filter(Boolean).join('\n');
    const waUrl = `https://wa.me/916209898026?text=${encodeURIComponent(lines)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    status.style.color = '';
    status.textContent = 'Opening WhatsApp chat with your message ready!';
    showToast('Opening WhatsApp...');
  });

  document.getElementById('contactForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const msg = document.getElementById('cMsg').value.trim();
    const status = document.getElementById('formMsg');
    if (!name || !email || !msg || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.style.color = '#F87171';
      status.textContent = 'Please fill all fields with a valid email address.';
      return;
    }
    const sub = encodeURIComponent(`[Portfolio] ${topic} — ${name}`);
    const body = encodeURIComponent(`Hi Juned,\n\n${msg}\n\n—\n${name}\n${email}\nTopic: ${topic}`);
    window.location.href = `mailto:ja651961@gmail.com?subject=${sub}&body=${body}`;
    status.style.color = '';
    status.textContent = 'Opening email draft ready to send!';
    showToast('Email draft ready!');
    e.target.reset();
  });
})();
