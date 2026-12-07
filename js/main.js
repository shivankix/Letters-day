/* ============================================================
   Happy Letter Day — interactions
   ============================================================ */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  /* ── scroll progress ─────────────────────────────────────── */
  const bar = document.getElementById('progressBar');
  const onScroll = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── reveal on scroll ────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ── drifting petals ─────────────────────────────────────── */
  const field = document.getElementById('petalField');
  if (field && !reduceMotion) {
    const COLORS = ['#ffd8e6', '#f9b9cf', '#f6d6c4', '#ffe7ef', '#ef9fbb'];
    const count = window.innerWidth < 700 ? 10 : 18;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'petal-drift';
      const w = 8 + Math.random() * 9;
      p.style.left = Math.random() * 100 + 'vw';
      p.style.setProperty('--w', w.toFixed(1) + 'px');
      p.style.setProperty('--h', (w * 1.15).toFixed(1) + 'px');
      p.style.setProperty('--c', COLORS[i % COLORS.length]);
      p.style.setProperty('--o', (0.25 + Math.random() * 0.4).toFixed(2));
      p.style.setProperty('--x', (Math.random() * 180 - 90).toFixed(0) + 'px');
      p.style.setProperty('--dur', (17 + Math.random() * 16).toFixed(1) + 's');
      p.style.setProperty('--delay', (-Math.random() * 26).toFixed(1) + 's');
      field.appendChild(p);
    }
  }

  /* ── cursor sparkles ─────────────────────────────────────── */
  if (finePointer && !reduceMotion) {
    let last = 0;
    window.addEventListener('pointermove', (ev) => {
      const now = performance.now();
      if (now - last < 55) return;
      last = now;
      const s = document.createElement('span');
      s.className = 'sparkle';
      s.style.left = ev.clientX + 'px';
      s.style.top = ev.clientY + 'px';
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 950);
    }, { passive: true });
  }

  /* ── envelope + letter ───────────────────────────────────── */
  const envelope = document.getElementById('envelope');
  const letterCard = document.getElementById('letterCard');
  if (envelope && letterCard) {
    envelope.addEventListener('click', () => {
      const opened = envelope.classList.toggle('opened');
      envelope.setAttribute('aria-expanded', String(opened));
      if (opened) {
        letterCard.classList.add('open');
        setTimeout(() => {
          letterCard.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        }, 420);
        releaseHearts(envelope, 9);
      }
    });

    // safety net: never leave the letter invisible for someone who just scrolls
    if ('IntersectionObserver' in window) {
      const letterIO = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !letterCard.classList.contains('open')) {
            letterCard.classList.add('open');
            envelope.classList.add('opened');
            envelope.setAttribute('aria-expanded', 'true');
            letterIO.disconnect();
          }
        });
      }, { threshold: 0.25 });
      letterIO.observe(letterCard);
    } else {
      letterCard.classList.add('open');
    }
  }

  /* ── the bouquet ─────────────────────────────────────────── */
  const bouquet = document.getElementById('bouquet');
  const stage = document.getElementById('stage');
  const noteEl = document.getElementById('flowerNote');

  const BLOOMS = [
    { x: -166, y: -102, z: -34, s: 0.96, kind: 'lily', tone: 'white', note: 'you are my favourite thought.' },
    { x:  -84, y: -184, z:  14, s: 1.06, kind: 'lily', tone: 'blush', note: 'my princess, my world, my everything.' },
    { x:    4, y: -214, z:  56, s: 1.14, kind: 'lily', tone: 'white', note: 'your voice, on loop, forever.' },
    { x:   94, y: -188, z:   8, s: 1.04, kind: 'lily', tone: 'gold', note: 'you make me want to win.' },
    { x:  172, y:  -98, z: -28, s: 0.94, c: 4, note: 'still my first thought every morning.' },
    { x:  -40, y: -138, z:  92, s: 0.92, kind: 'lily', tone: 'blush', note: "I'm not going anywhere." },
    { x:   76, y: -130, z: 104, s: 0.88, kind: 'lily', tone: 'white', note: 'you, in every version of my future.' },
    { x: -200, y:  -44, z:   0, s: 0.80, c: 3, note: 'so glad it turned out to be you.' },
    { x:  202, y:  -38, z:  -8, s: 0.82, c: 2, note: 'I would pick you again. every time.' },
    { x:   22, y: -148, z: 128, s: 0.84, kind: 'lily', tone: 'gold', note: 'loving you is the easiest thing I do.' },
    { x: -118, y:  -30, z:  58, s: 0.74, kind: 'lily', tone: 'white', note: 'you make ordinary days feel like something.' },
    { x:  118, y:  -22, z:  52, s: 0.72, c: 0, note: 'I still get excited when your name lights up my screen.' },
    { x: -138, y: -166, z:  30, s: 0.98, kind: 'lily', tone: 'white', note: 'you are my whole world.' },
    { x:  140, y: -156, z:  34, s: 0.98, kind: 'lily', tone: 'blush', note: 'my everything — even that word feels too small.' },
    { x:  -64, y:  -82, z:  72, s: 0.82, kind: 'lily', tone: 'gold', note: 'every lily here is for you, because you love them.' },
    { x:   62, y:  -60, z:  80, s: 0.80, kind: 'lily', tone: 'white', note: 'my princess. always.' },
    { x:  -18, y:  -40, z: 100, s: 0.76, kind: 'lily', tone: 'blush', note: 'my world. my everything. you.' },
    { x:   26, y:  -18, z: 116, s: 0.72, kind: 'lily', tone: 'white', note: 'I would grow you a garden just to see you smile.' },
  ];

  const PALETTES = [
    ['#ffe3ec', '#f39ab8'],
    ['#fff0f4', '#f7b3c9'],
    ['#ffe8d9', '#f6c2a6'],
    ['#ffd5e3', '#e9799e'],
    ['#fffaf2', '#f4d7ae'],
    ['#ffdfeb', '#ec8fac'],
  ];

  if (bouquet) {
    // wrap + ribbon first (they sit in front)
    const wrap = document.createElement('div');
    wrap.className = 'wrap';
    const ribbon = document.createElement('div');
    ribbon.className = 'ribbon';
    ribbon.innerHTML =
      '<span class="tail l"></span><span class="tail r"></span>' +
      '<span class="knot"></span>';

    // stems
    const stemAnchorY = 60;
    BLOOMS.forEach((b) => {
      const up = stemAnchorY - b.y;
      const len = Math.hypot(b.x, up);
      const angle = (Math.atan2(b.x, up) * 180) / Math.PI;
      const stem = document.createElement('div');
      stem.className = 'stem';
      stem.style.height = len.toFixed(1) + 'px';
      stem.style.top = `calc(50% + ${(stemAnchorY - len).toFixed(1)}px)`;
      stem.style.transform = `translateX(-50%) rotate(${angle.toFixed(2)}deg) translateZ(-70px)`;
      stem.style.zIndex = String(Math.round(b.z) - 200);
      bouquet.appendChild(stem);

      // a leaf or two along the stem
      if (Math.abs(b.x) < 175) {
        const leaf = document.createElement('div');
        leaf.className = 'leaf';
        const lx = b.x * 0.46;
        const ly = stemAnchorY - up * 0.38;
        const flip = b.x > 0 ? 1 : -1;
        leaf.style.left = `calc(50% + ${lx.toFixed(1)}px)`;
        leaf.style.top = `calc(50% + ${ly.toFixed(1)}px)`;
        leaf.style.transform = `rotate(${flip * (26 + Math.random() * 22)}deg) scale(${flip}, 1)`;
        leaf.style.opacity = '0.9';
        bouquet.appendChild(leaf);
      }
    });

    // blooms
    BLOOMS.forEach((b, idx) => {
      const palette = PALETTES[b.c % PALETTES.length];

      const flower = document.createElement('div');
      flower.className = 'flower';
      flower.style.setProperty('--x', b.x + 'px');
      flower.style.setProperty('--y', b.y + 'px');
      flower.style.setProperty('--z', b.z + 'px');
      flower.style.setProperty('--s', b.s);
      flower.style.zIndex = String(Math.round(b.z) + 40);
      flower.setAttribute('role', 'button');
      flower.setAttribute('tabindex', '0');
      flower.setAttribute('aria-label', 'A flower. Activate for a little note.');

      const bloom = document.createElement('div');
      bloom.className = 'bloom';
      bloom.style.setProperty('--bobDur', (5.6 + Math.random() * 3.4).toFixed(2) + 's');
      bloom.style.setProperty('--bobDelay', (-Math.random() * 4).toFixed(2) + 's');

      if (b.kind === 'lily') {
        flower.classList.add('lily');
        const TONES = {
          white: ['#fffefc', '#fff8f1', '#f9e7d8', '#eccfb9'],
          blush: ['#fffafb', '#ffeef2', '#f9d8de', '#e9b8c1'],
          gold:  ['#fffdf6', '#fdf3dc', '#f7e3b6', '#e5c88c'],
        };
        const t = TONES[b.tone] || TONES.white;

        // six long petals, splayed open
        for (let i = 0; i < 6; i++) {
          const petal = document.createElement('div');
          petal.className = 'lily-petal';
          petal.style.setProperty('--l1', t[0]);
          petal.style.setProperty('--l2', t[1]);
          petal.style.setProperty('--l3', t[2]);
          petal.style.setProperty('--l4', t[3]);
          petal.style.transform = `rotate(${i * 60}deg) rotateX(${i % 2 ? 18 : 10}deg)`;
          bloom.appendChild(petal);
        }

        // three inner petals, standing a little taller
        for (let i = 0; i < 3; i++) {
          const petal = document.createElement('div');
          petal.className = 'lily-petal inner';
          petal.style.setProperty('--l1', t[0]);
          petal.style.setProperty('--l2', t[1]);
          petal.style.setProperty('--l3', t[2]);
          petal.style.setProperty('--l4', t[3]);
          petal.style.width = '34px';
          petal.style.height = '84px';
          petal.style.left = '-17px';
          petal.style.top = '-84px';
          petal.style.transform = `translateZ(6px) rotate(${i * 120 + 30}deg) rotateX(24deg)`;
          bloom.appendChild(petal);
        }

        // gold stamens in the throat
        for (let i = 0; i < 6; i++) {
          const stamen = document.createElement('div');
          stamen.className = 'stamen';
          stamen.style.transform =
            `translateZ(8px) rotate(${i * 60 + 26}deg) rotateX(${22 + (i % 2) * 12}deg)`;
          bloom.appendChild(stamen);
        }
      } else {
        // outer ring — 8 petals
        for (let i = 0; i < 8; i++) {
          const petal = document.createElement('div');
          petal.className = 'petal';
          petal.style.setProperty('--c1', palette[0]);
          petal.style.setProperty('--c2', palette[1]);
          petal.style.transform =
            `rotate(${i * 45}deg) translateY(-2px) rotateX(16deg)`;
          bloom.appendChild(petal);
        }
        // inner ring — 6 petals, cupped forward
        for (let i = 0; i < 6; i++) {
          const petal = document.createElement('div');
          petal.className = 'petal';
          petal.style.setProperty('--c1', palette[0]);
          petal.style.setProperty('--c2', palette[1]);
          petal.style.width = '40px';
          petal.style.height = '54px';
          petal.style.left = '-20px';
          petal.style.top = '-54px';
          petal.style.opacity = '0.98';
          petal.style.transform =
            `translateZ(9px) rotate(${i * 60 + 24}deg) translateY(2px) rotateX(38deg)`;
          bloom.appendChild(petal);
        }
        // a couple of upright centre petals
        for (let i = 0; i < 3; i++) {
          const petal = document.createElement('div');
          petal.className = 'petal';
          petal.style.setProperty('--c1', '#fffdf8');
          petal.style.setProperty('--c2', palette[1]);
          petal.style.width = '30px';
          petal.style.height = '42px';
          petal.style.left = '-15px';
          petal.style.top = '-42px';
          petal.style.transform =
            `translateZ(16px) rotate(${i * 120}deg) rotateX(62deg)`;
          bloom.appendChild(petal);
        }
      }

      const core = document.createElement('div');
      core.className = 'core';
      bloom.appendChild(core);

      flower.appendChild(bloom);
      flower.dataset.note = b.note;
      bouquet.appendChild(flower);

      const pick = (ev) => {
        ev.stopPropagation();
        if (flower.classList.contains('picked')) {
          flower.classList.remove('picked');
          return;
        }
        document.querySelectorAll('.flower.picked').forEach((f) => f.classList.remove('picked'));
        flower.classList.add('picked');
        if (noteEl) {
          noteEl.querySelector('.flower-note-text').textContent = b.note;
          noteEl.classList.remove('show');
          requestAnimationFrame(() => noteEl.classList.add('show'));
        }
        const r = flower.getBoundingClientRect();
        releaseAt(r.left + r.width / 2, r.top - 12, 5);
      };

      flower.addEventListener('click', pick);
      flower.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(ev); }
      });
    });

    bouquet.appendChild(wrap);
    bouquet.appendChild(ribbon);
  }

  /* ── drag to rotate the bouquet ──────────────────────────── */
  if (stage && bouquet) {
    let dragging = false;
    let startX = 0;
    let baseSpin = 0;
    let spin = 0;

    const applySpin = () => {
      bouquet.style.setProperty('--spin', spin.toFixed(2) + 'deg');
    };

    stage.addEventListener('pointerdown', (ev) => {
      if (ev.target.closest('.flower')) return;
      dragging = true;
      startX = ev.clientX;
      baseSpin = spin;
      stage.classList.add('dragging');
      if (stage.setPointerCapture) stage.setPointerCapture(ev.pointerId);
    });

    stage.addEventListener('pointermove', (ev) => {
      if (!dragging) return;
      spin = Math.max(-78, Math.min(78, baseSpin + (ev.clientX - startX) * 0.42));
      applySpin();
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove('dragging');
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    stage.addEventListener('pointerleave', endDrag);

    // gentle mouse-follow tilt for a little extra depth
    if (finePointer && !reduceMotion) {
      stage.addEventListener('pointermove', (ev) => {
        if (dragging) return;
        const r = stage.getBoundingClientRect();
        const nx = (ev.clientX - r.left) / r.width - 0.5;
        const ny = (ev.clientY - r.top) / r.height - 0.5;
        const sway = stage.querySelector('.bouquet-sway');
        if (sway) sway.style.animationDelay = (-6 - nx * 4).toFixed(2) + 's';
        if (stage.querySelector('.glow')) {
          stage.querySelector('.glow').style.transform =
            `translate(calc(-50% + ${(nx * 26).toFixed(1)}px), calc(-50% + ${(ny * 18).toFixed(1)}px))`;
        }
      }, { passive: true });
    }
  }

  /* ── hearts ──────────────────────────────────────────────── */
  function releaseAt(clientX, clientY, n) {
    const host = document.body;
    for (let i = 0; i < n; i++) {
      const h = document.createElement('span');
      h.className = 'heart-pop';
      h.textContent = ['♥', '♡', '♥'][i % 3];
      h.style.left = clientX + 'px';
      h.style.top = clientY + 'px';
      h.style.fontSize = (12 + Math.random() * 14).toFixed(0) + 'px';
      h.style.setProperty('--r', ((Math.random() - 0.5) * 60).toFixed(0) + 'deg');
      h.style.animationDelay = (i * 70) + 'ms';
      host.appendChild(h);
      setTimeout(() => h.remove(), 2300 + i * 70);
    }
  }

  function releaseHearts(el, n) {
    const r = el.getBoundingClientRect();
    releaseAt(r.left + r.width / 2, r.top + r.height / 3, n);
  }

  /* ── promise button ──────────────────────────────────────── */
  const handBtn = document.getElementById('handBtn');
  const handNote = document.getElementById('handNote');
  if (handBtn) {
    const LINES = [
      'always. that’s the whole answer.',
      'you and me — on every good day, and every hard one.',
      'I’m already here. I’m not going anywhere.',
      'always, and always.',
    ];
    let n = 0;
    handBtn.addEventListener('click', () => {
      releaseHearts(handBtn, 10);
      if (handNote) handNote.textContent = LINES[n % LINES.length];
      n++;
    });
  }
})();
