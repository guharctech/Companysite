/* Guharctech JS — Phase 2
 * Zero dependencies, mobile-first, keyboard-accessible, respects prefers-reduced-motion
 */

const $ = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

const yr = $('#yr');
if (yr) yr.textContent = new Date().getFullYear();

/* Mobile navigation drawer */
const burger = $('.burger');
const nav = $('nav');
const closeMobileNav = () => {
  if (!burger || !nav) return;
  nav.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
};
if (burger && nav) {
  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  // Close drawer cleanly when tapping a link or resizing to desktop
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a[href]') && nav.classList.contains('open')) {
      closeMobileNav();
    }
  });
  addEventListener('resize', () => {
    if (innerWidth > 1024 && nav.classList.contains('open')) {
      closeMobileNav();
    }
  }, { passive: true });
}

/* Services Dropdown (tap-friendly on mobile, hover/click/Escape on desktop) */
const drop = $('.nav-drop');
const dropBtn = drop ? $('.nav-drop-btn', drop) : null;
const setDrop = (open) => {
  if (!drop || !dropBtn) return;
  drop.classList.toggle('open', open);
  dropBtn.setAttribute('aria-expanded', String(open));
};
if (drop && dropBtn) {
  dropBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setDrop(!drop.classList.contains('open'));
  });
  document.addEventListener('click', (e) => {
    if (!drop.contains(e.target)) setDrop(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (drop.classList.contains('open')) {
        setDrop(false);
        dropBtn.focus();
      }
      if (nav && nav.classList.contains('open')) {
        closeMobileNav();
        burger.focus();
      }
    }
  });
}

/* Reading progress bar, sticky header shadow, & scroll-drawn process line */
const progressBar = $('.progress');
const header = $('.top');
const stepWraps = $$('.steps-wrap');

let ticking = false;
const updateScrollUI = () => {
  ticking = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  if (progressBar) {
    progressBar.style.transform = `scaleX(${max > 0 ? Math.min(Math.max(scrollY / max, 0), 1) : 0})`;
  }
  if (header) header.classList.toggle('stuck', scrollY > 10);

  if (!calm && stepWraps.length) {
    stepWraps.forEach((wrap) => {
      const rect = wrap.getBoundingClientRect();
      const start = innerHeight * 0.85;
      const end = innerHeight * 0.25 - rect.height * 0.2;
      const p = Math.min(Math.max((start - rect.top) / (start - end), 0), 1);
      const bar = $('.steps-progress i', wrap);
      if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
      const items = $$('.steps li', wrap);
      items.forEach((li, idx) => {
        const threshold = (idx + 0.35) / items.length;
        li.classList.toggle('active', p >= threshold);
      });
    });
  } else if (calm && stepWraps.length) {
    stepWraps.forEach((wrap) => {
      const bar = $('.steps-progress i', wrap);
      if (bar) bar.style.transform = 'scaleX(1)';
      $$('.steps li', wrap).forEach((li) => li.classList.add('active'));
    });
  }
};

addEventListener('scroll', () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(updateScrollUI);
  }
}, { passive: true });
addEventListener('resize', updateScrollUI, { passive: true });
updateScrollUI();

/* Animated Counters & Scroll Reveal */
function count(el) {
  const n = +el.dataset.count;
  const s = el.dataset.suffix || '';
  const t0 = performance.now();
  (function tick(t) {
    const p = Math.min(Math.max((t - t0) / 1100, 0), 1);
    el.textContent = Math.round(n * (1 - (1 - p) ** 3)) + s;
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}

const io = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach((e, i) => {
    e.target.style.transitionDelay = calm ? '0ms' : `${Math.min(i * 70, 280)}ms`;
    e.target.classList.add('in');
    if (!calm) e.target.querySelectorAll('[data-count]').forEach(count);
    setTimeout(() => { e.target.style.transitionDelay = ''; }, 900);
    io.unobserve(e.target);
  });
}, { threshold: 0.1 });
$$('.reveal').forEach((el) => io.observe(el));

/* Subtle card pointer spotlight */
if (!calm) {
  $$('.card').forEach((c) => {
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--x', `${e.clientX - r.left}px`);
      c.style.setProperty('--y', `${e.clientY - r.top}px`);
    }, { passive: true });
  });
}

/* Service category filters */
const filterBtns = $$('.filters button[data-f]');
if (filterBtns.length) {
  filterBtns.forEach((b) => {
    b.addEventListener('click', () => {
      filterBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      $$('.card[data-cat]').forEach((c) => {
        c.hidden = b.dataset.f !== 'All' && c.dataset.cat !== b.dataset.f;
        if (!c.hidden) c.classList.add('in');
      });
    });
  });
}

/* Floating square pixel motif on page headers */
$$('.pixels').forEach((box) => {
  if (box.children.length) return;
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('i');
    const s = 8 + Math.random() * 20;
    p.style.cssText = `width:${s}px;height:${s}px;right:${Math.random() * 34}%;top:${Math.random() * 88}%;opacity:${0.1 + Math.random() * 0.28};animation-delay:-${Math.random() * 5}s`;
    box.append(p);
  }
});

/* Signature: the logo assembles from blocks, then resolves into the sharp vector mark.
   Hovering breaks it into blocks again. */
const cv = $('#assemble');
if (cv) {
  const stage = cv.parentElement;
  const sharp = new Image();
  sharp.src = cv.dataset.src;
  sharp.alt = '';
  sharp.className = 'sharp';
  const still = () => { sharp.classList.add('show'); cv.remove(); };
  stage.append(sharp);
  sharp.onload = () => {
    if (calm) return still();
    const S = 480;
    const G = 5;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const ctx = cv.getContext('2d');
    const ratio = sharp.naturalHeight / sharp.naturalWidth;
    const w = S * 0.9;
    const h = w * ratio;
    cv.width = cv.height = S;
    ctx.drawImage(sharp, (S - w) / 2, (S - h) / 2, w, h);
    let d;
    try { d = ctx.getImageData(0, 0, S, S).data; } catch { return still(); }
    cv.width = cv.height = S * dpr;
    ctx.scale(dpr, dpr);
    const pts = [];
    for (let y = 0; y < S; y += G) {
      for (let x = 0; x < S; x += G) {
        const i = ((y + 2) * S + x + 2) * 4;
        if (d[i + 3] > 128) pts.push({ tx: x, ty: y, x: Math.random() * S, y: Math.random() * S, c: `rgb(${d[i]},${d[i + 1]},${d[i + 2]})`, e: 0.05 + Math.random() * 0.06 });
      }
    }
    let mx = -999, my = -999, frame = 0, idleAt = performance.now() + 1700;
    const draw = () => {
      ctx.clearRect(0, 0, S, S);
      for (const p of pts) {
        const dx = p.x - mx, dy = p.y - my, q = Math.hypot(dx, dy);
        if (q < 60 && q > 0) { p.x += (dx / q) * 7; p.y += (dy / q) * 7; }
        p.x += (p.tx - p.x) * p.e;
        p.y += (p.ty - p.y) * p.e;
        ctx.fillStyle = p.c;
        ctx.fillRect(p.x, p.y, G + 0.5, G + 0.5);
      }
      if (mx === -999 && performance.now() > idleAt) {
        stage.classList.add('solid');
        sharp.classList.add('show');
        frame = 0;
      } else frame = requestAnimationFrame(draw);
    };
    const wake = () => { stage.classList.remove('solid'); sharp.classList.remove('show'); if (!frame) frame = requestAnimationFrame(draw); };
    stage.addEventListener('pointermove', (e) => {
      const r = cv.getBoundingClientRect();
      mx = ((e.clientX - r.left) * S) / r.width;
      my = ((e.clientY - r.top) * S) / r.height;
      wake();
    }, { passive: true });
    const leave = () => { mx = my = -999; idleAt = performance.now() + 900; };
    stage.addEventListener('pointerleave', leave);
    stage.addEventListener('pointercancel', leave);
    draw();
  };
}

/* Before / After Image Comparison Sliders (mouse, touch & keyboard) */
$$('.compare').forEach((box) => {
  const range = $('.compare-range', box);
  if (!range) return;
  const setPos = (val) => {
    const clamped = Math.min(Math.max(Number(val), 0), 100);
    box.style.setProperty('--pos', `${clamped}%`);
    range.value = String(clamped);
    range.setAttribute('aria-valuenow', String(Math.round(clamped)));
  };
  setPos(range.value || 50);
  range.addEventListener('input', (e) => setPos(e.target.value));
  range.addEventListener('change', (e) => setPos(e.target.value));
});

/* Contact enquiry form (supports ?service=... pre-selection) */
const form = $('#enquiry');
if (form) {
  const params = new URLSearchParams(location.search);
  const preService = params.get('service');
  const select = $('select[name="service"]', form);
  if (preService && select) {
    const match = [...select.options].find((o) => o.value.toLowerCase() === preService.toLowerCase() || o.text.toLowerCase() === preService.toLowerCase());
    if (match) select.value = match.value;
  }
  const text = () => {
    const f = new FormData(form);
    return `Hi Guharctech,\nName: ${f.get('name')}\nPhone: ${f.get('phone')}\nService: ${f.get('service')}\n${f.get('message')}`;
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    location.href = `https://wa.me/${form.dataset.phone}?text=${encodeURIComponent(text())}`;
  });
  const mailBtn = $('#mail');
  if (mailBtn) {
    mailBtn.addEventListener('click', () => {
      if (form.reportValidity()) {
        location.href = `mailto:guharctech@gmail.com?subject=${encodeURIComponent('Project enquiry - ' + (select ? select.value : 'Guharctech'))}&body=${encodeURIComponent(text())}`;
      }
    });
  }
}

/* Smooth fallback page exit transition when View Transitions aren't used */
if (!calm && !('startViewTransition' in document)) {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('https://wa.me/')) return;
    if (a.origin !== location.origin) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    document.body.classList.add('page-leaving');
    setTimeout(() => { location.href = a.href; }, 160);
  });
}

/* v3: industry explorer, sector filter, blueprint builder */
const tabs = $$('.tabs [role="tab"]');
const pick = (i) => tabs.forEach((t, j) => {
  t.setAttribute('aria-selected', String(i === j));
  t.tabIndex = i === j ? 0 : -1;
  document.getElementById(t.getAttribute('aria-controls')).hidden = i !== j;
});
tabs.forEach((t, i) => {
  t.addEventListener('click', () => pick(i));
  t.addEventListener('keydown', (e) => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const n = (i + d + tabs.length) % tabs.length;
    pick(n);
    tabs[n].focus();
  });
});
const secBtns = $$('.filters button[data-s]');
secBtns.forEach((b) => b.addEventListener('click', () => {
  secBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  $$('.ind').forEach((c) => { c.hidden = b.dataset.s !== 'All' && c.dataset.sec !== b.dataset.s; c.classList.add('in'); });
}));
const builder = $('#builder');
if (builder) {
  const update = () => {
    const who = $('input[name="who"]:checked', builder).nextElementSibling.textContent;
    const need = $('input[name="need"]:checked', builder);
    $$('.plan').forEach((p) => { p.hidden = p.dataset.need !== need.value; });
    const service = $(`.plan[data-need="${need.value}"] h3`).textContent;
    $('#send-plan').href = 'https://wa.me/916383378736?text=' + encodeURIComponent(`Hi Guharctech,\nI am a: ${who}\nI want to: ${need.nextElementSibling.textContent}\nSuggested: ${service}`);
  };
  builder.addEventListener('change', update);
  update();
}
