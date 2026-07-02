/* ==========================================================================
   Tournoi de l'Adour — « Dune » · interactions
   Vanilla JS, zéro dépendance.
   ========================================================================== */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- progress line + rolling ball ---- */
  const bar = document.querySelector('.progress');
  const ball = document.querySelector('.roll');
  const setProgress = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const p = max > 0 ? h.scrollTop / max : 0;
    if (bar) bar.style.width = (p * 100) + '%';
    if (ball) {
      const x = p * innerWidth;
      ball.style.transform = `translateX(${x}px) rotate(${x / 9}rad)`;
    }
  };

  /* ---- nav : cache en descendant, revient en remontant ---- */
  const nav = document.querySelector('.nav');
  let lastY = scrollY;
  const onScroll = () => {
    if (nav) {
      const y = scrollY;
      nav.classList.toggle('hide', y > 140 && y > lastY);
      lastY = y;
    }
    setProgress();
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- menu mobile ---- */
  const burger = document.querySelector('.burger');
  const menu = document.querySelector('.menu');
  if (burger && menu) {
    const toggle = () => {
      const open = menu.classList.toggle('open');
      burger.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', toggle);
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', toggle));
  }

  /* ---- révélations au scroll ---- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -60px' });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));

  /* ---- compteurs ---- */
  const nio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.n, st = performance.now();
    const step = t => {
      const p = Math.min(1, (t - st) / 1400), v = 1 - Math.pow(1 - p, 3);
      el.firstChild.nodeValue = Math.round(to * v);
      if (p < 1) requestAnimationFrame(step);
    };
    el.insertBefore(document.createTextNode('0'), el.firstChild);
    requestAnimationFrame(step);
    nio.unobserve(el);
  }), { threshold: 0.5 });
  document.querySelectorAll('[data-n]').forEach(el => nio.observe(el));

  /* ---- mot tournant du hero ---- */
  const spin = document.querySelector('.spin');
  if (spin && !reduce) {
    const words = JSON.parse(spin.dataset.words);
    const w = spin.querySelector('.w');
    let i = 0;
    setInterval(() => {
      w.classList.add('out');
      setTimeout(() => {
        i = (i + 1) % words.length;
        w.textContent = words[i];
        w.classList.remove('out');
        w.classList.add('in');
        setTimeout(() => w.classList.remove('in'), 500);
      }, 300);
    }, 2600);
  }

  /* ---- compte à rebours ---- */
  const cd = document.querySelector('[data-countdown]');
  if (cd) {
    const target = new Date(cd.dataset.countdown).getTime();
    const ns = cd.querySelectorAll('.n');
    const tick = () => {
      const d = Math.max(0, target - Date.now());
      const v = [Math.floor(d / 864e5), Math.floor(d / 36e5) % 24, Math.floor(d / 6e4) % 60, Math.floor(d / 1e3) % 60];
      ns.forEach((n, i) => n.textContent = String(v[i]).padStart(2, '0'));
    };
    tick(); setInterval(tick, 1000);
  }

  /* ---- étoiles de la nuit ---- */
  document.querySelectorAll('.stars').forEach(sky => {
    for (let i = 0; i < 70; i++) {
      const s = document.createElement('i');
      s.style.left = Math.random() * 100 + '%';
      s.style.top = Math.random() * 78 + '%';
      s.style.animationDelay = (Math.random() * 4) + 's';
      s.style.animationDuration = (2.4 + Math.random() * 3) + 's';
      if (Math.random() > .8) { s.style.width = s.style.height = '3px'; }
      sky.appendChild(s);
    }
  });

  /* ---- galerie horizontale ---- */
  document.querySelectorAll('.rail-head').forEach(head => {
    const rail = head.parentElement.querySelector('.rail');
    if (!rail) return;
    head.querySelectorAll('[data-dir]').forEach(btn => {
      btn.addEventListener('click', () => {
        rail.scrollBy({ left: +btn.dataset.dir * (rail.firstElementChild.offsetWidth + 20), behavior: 'smooth' });
      });
    });
  });

  /* ---- accordéon : un seul ouvert ---- */
  document.querySelectorAll('.acc').forEach(acc => {
    acc.querySelectorAll('details').forEach(d => {
      d.addEventListener('toggle', () => {
        if (d.open) acc.querySelectorAll('details').forEach(o => { if (o !== d) o.open = false; });
      });
    });
  });

  /* ---- palmarès : recherche + filtres par épreuve ---- */
  const pal = document.querySelector('table.pal');
  if (pal) {
    const rows = [...pal.querySelectorAll('tbody tr')];
    const note = document.querySelector('.count-note');
    const input = document.querySelector('.search input');
    const update = () => {
      const q = (input ? input.value : '').trim().toLowerCase();
      let n = 0;
      rows.forEach(r => {
        const hit = !q || r.textContent.toLowerCase().includes(q);
        r.classList.toggle('hid', !hit);
        if (hit) n++;
      });
      if (note) note.textContent = q ? `${n} édition${n > 1 ? 's' : ''} trouvée${n > 1 ? 's' : ''} pour « ${input.value.trim()} »` : `${rows.length} éditions depuis 1967 — cherchez un nom, une famille, une année.`;
    };
    if (input) input.addEventListener('input', update);
    update();

    document.querySelectorAll('.chips button').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.chips button').forEach(b => b.classList.remove('on'));
        btn.classList.add('on');
        const cat = btn.dataset.cat;
        pal.querySelectorAll('tbody td[data-cat]').forEach(td => {
          td.classList.toggle('dim', cat !== 'all' && td.dataset.cat !== cat);
        });
      });
    });
  }

  if (reduce) return; /* la suite n'est que du sucre */

  /* ---- spotlight sur les cartes ---- */
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---- soleil en parallaxe douce ---- */
  const sun = document.querySelector('.sun');
  if (sun) {
    addEventListener('scroll', () => {
      sun.style.translate = `0 ${scrollY * 0.16}px`;
    }, { passive: true });
  }
})();
