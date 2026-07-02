/* ==========================================================================
   Tournoi de l'Adour — Landes edition · interactions
   Vanilla JS, no dependencies.
   ========================================================================== */
(function(){
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- preloader curtain ---- */
  const curtain = document.querySelector('.curtain');
  window.addEventListener('load', () => {
    if (curtain) setTimeout(() => curtain.classList.add('up'), 500);
  });

  /* ---- scroll progress ---- */
  const bar = document.querySelector('.progress');
  const setProgress = () => {
    if (!bar) return;
    const h = document.documentElement;
    const p = h.scrollTop / (h.scrollHeight - h.clientHeight);
    bar.style.width = (p * 100) + '%';
  };

  /* ---- nav shrink ---- */
  const nav = document.querySelector('.nav');
  const onScroll = () => {
    if (nav) nav.classList.toggle('small', scrollY > 24);
    setProgress();
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- mobile menu ---- */
  const burger = document.querySelector('.burger');
  const overlay = document.querySelector('.menu-overlay');
  if (burger && overlay) {
    const toggle = () => {
      const open = overlay.classList.toggle('open');
      burger.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', toggle);
    overlay.querySelectorAll('a').forEach(a => a.addEventListener('click', toggle));
  }

  /* ---- reveal on scroll ---- */
  const io = new IntersectionObserver((es) => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.14, rootMargin: '0px 0px -60px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ---- count up ---- */
  const nio = new IntersectionObserver((es) => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.n, dur = 1500, st = performance.now();
    el.insertBefore(document.createTextNode('0'), el.firstChild);
    const step = (t) => {
      const p = Math.min(1, (t - st) / dur), v = 1 - Math.pow(1 - p, 3);
      el.firstChild.nodeValue = Math.round(to * v);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    nio.unobserve(el);
  }), { threshold: 0.5 });
  document.querySelectorAll('.n[data-n]').forEach(el => nio.observe(el));

  /* ---- countdown ---- */
  const cd = document.querySelector('[data-countdown]');
  if (cd) {
    const target = new Date(cd.dataset.countdown).getTime();
    const ns = cd.querySelectorAll('.cd-n');
    const tick = () => {
      const d = Math.max(0, target - Date.now());
      const v = [Math.floor(d/864e5), Math.floor(d/36e5)%24, Math.floor(d/6e4)%60, Math.floor(d/1e3)%60];
      ns.forEach((n,i) => n.textContent = String(v[i]).padStart(2,'0'));
    };
    tick(); setInterval(tick, 1000);
  }

  if (reduce) return; /* everything below is motion candy */

  /* ---- custom cursor ball ---- */
  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  document.body.appendChild(cursor);
  let cx = innerWidth/2, cy = innerHeight/2, tx = cx, ty = cy;
  addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; cursor.style.opacity = 1; });
  const lerp = () => {
    cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18;
    cursor.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
    requestAnimationFrame(lerp);
  };
  lerp();
  document.querySelectorAll('a,button,.card,.fam,.pod,.pin').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('grow'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('grow'));
  });

  /* ---- magnetic buttons ---- */
  document.querySelectorAll('.btn, .nav-book').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const mx = e.clientX - (r.left + r.width/2);
      const my = e.clientY - (r.top + r.height/2);
      btn.style.transform = `translate(${mx*0.25}px,${my*0.35}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });

  /* ---- tilt cards ---- */
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${px*6}deg) rotateX(${-py*6}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  /* ---- hero parallax on mouse ---- */
  const pxEls = document.querySelectorAll('.parallax');
  if (pxEls.length) {
    addEventListener('mousemove', e => {
      const dx = (e.clientX / innerWidth - 0.5);
      const dy = (e.clientY / innerHeight - 0.5);
      pxEls.forEach(el => {
        const s = +el.dataset.speed || 12;
        el.style.transform = `translate(${dx*s}px,${dy*s}px)`;
      });
    });
  }

  /* ---- palmares filter ---- */
  document.querySelectorAll('.filters').forEach(group => {
    group.addEventListener('click', e => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      group.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      document.querySelectorAll('.ptable td.f').forEach(td => {
        td.style.opacity = (cat === 'all' || td.dataset.cat === cat) ? '1' : '.16';
      });
    });
  });
})();
