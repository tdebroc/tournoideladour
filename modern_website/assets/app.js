/* =========================================================================
   Tournoi de l'Adour — front-end enhancements
   ========================================================================= */

// --- Navigation blur on scroll ------------------------------------------------
const nav = document.querySelector('.nav');
if (nav) {
  const toggle = () => nav.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
}

// --- Reveal on scroll --------------------------------------------------------
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -80px 0px' });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// --- Countdown to next tournament (2026-08-03T09:00 local) -------------------
const cd = document.querySelector('[data-countdown]');
if (cd) {
  const target = new Date(cd.dataset.countdown).getTime();
  const cells = cd.querySelectorAll('.countdown-num');
  const update = () => {
    const diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff / 3600000) % 24);
    const m = Math.floor((diff / 60000) % 60);
    const s = Math.floor((diff / 1000) % 60);
    const values = [d, h, m, s];
    cells.forEach((c, i) => (c.textContent = String(values[i]).padStart(2, '0')));
  };
  update();
  setInterval(update, 1000);
}

// --- Animated number counters ------------------------------------------------
const numberObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1600;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.firstChild.nodeValue = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    // Ensure text node exists as first child (numeric text before the .plus span)
    if (!el.firstChild || el.firstChild.nodeType !== Node.TEXT_NODE) {
      el.insertBefore(document.createTextNode('0'), el.firstChild);
    }
    requestAnimationFrame(step);
    numberObserver.unobserve(el);
  });
}, { threshold: 0.4 });

document.querySelectorAll('[data-count]').forEach((el) => numberObserver.observe(el));

// --- Palmarès filters --------------------------------------------------------
document.querySelectorAll('.pal-filters').forEach((group) => {
  group.addEventListener('click', (e) => {
    const btn = e.target.closest('.pal-chip');
    if (!btn) return;
    group.querySelectorAll('.pal-chip').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    document.querySelectorAll('.pal-table td.filterable').forEach((td) => {
      td.style.opacity = cat === 'all' || td.dataset.cat === cat ? 1 : 0.15;
    });
  });
});

// --- Bracket / tableaux tab switch ------------------------------------------
document.querySelectorAll('.tab-switch').forEach((sw) => {
  sw.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    sw.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const target = btn.dataset.tab;
    document.querySelectorAll('[data-panel]').forEach((p) => {
      p.hidden = p.dataset.panel !== target;
    });
  });
});
