// MANIAZHAGU Portfolio — Main Orchestrator
// Pure Black (#000000), Metallic Gold (#D4AF37 / #F5C518), Crisp White (#FFFFFF)

import { initUniverse } from './scene2/boot2.js';
import { initChrono } from './scene3/boot3.js';

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

const root = document.documentElement;
const hdr = document.getElementById('hdr');
const hdrRule = document.getElementById('hdrRule');
const hdrRulePath = document.getElementById('hdrRulePath');
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

// --------------------------------------------------------------------------
// 1. Header Chamfered Bracket Rule & Mobile Burger Menu
// --------------------------------------------------------------------------

function drawHeaderRule() {
  if (!hdr || !hdrRule || !hdrRulePath) return;
  const w = window.innerWidth;
  const h = hdr.getBoundingClientRect().height || 68;
  const y = Math.round(h) - 0.5;
  const c = Math.min(26, Math.max(12, w * 0.016));
  const rise = Math.min(14, c * 0.55);
  const pts = [
    [0, y - rise],
    [c, y],
    [w - c, y],
    [w, y - rise],
  ];
  hdrRule.setAttribute('viewBox', `0 0 ${w} ${Math.ceil(h) + 2}`);
  hdrRulePath.setAttribute('points', pts.map((p) => p.join(',')).join(' '));
}

drawHeaderRule();
window.addEventListener('resize', drawHeaderRule, { passive: true });

menu?.querySelectorAll('a').forEach((a, i) => a.style.setProperty('--i', String(i)));

function setMenu(open) {
  if (!burger || !menu) return;
  burger.setAttribute('aria-expanded', String(open));
  root.classList.toggle('is-menu', open);
  if (open) menu.hidden = false;
  else setTimeout(() => { if (!root.classList.contains('is-menu')) menu.hidden = true; }, 420);
}

burger?.addEventListener('click', () =>
  setMenu(burger.getAttribute('aria-expanded') !== 'true'));
menu?.addEventListener('click', (e) => {
  if (e.target.closest('a')) setMenu(false);
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && root.classList.contains('is-menu')) setMenu(false);
});

// --------------------------------------------------------------------------
// 2. Smooth Section Navigation & Scroll-Spy Active Gold Highlight
// --------------------------------------------------------------------------

const SECTION_IDS = ['home', 'about', 'tools', 'showreels', 'contact'];
const sections = SECTION_IDS
  .map((id) => ({ id, el: document.getElementById(id) }))
  .filter((s) => s.el);

document.querySelectorAll('[data-target]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('data-target');
    if (!id) return;
    e.preventDefault();
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (root.classList.contains('is-menu')) setMenu(false);
  });
});

function setActiveNav(id) {
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('is-active', a.getAttribute('data-target') === id);
  });
}

function updateScrollSpy() {
  if (hdr) hdr.classList.toggle('is-scrolled', window.scrollY > 36);
  const mid = window.scrollY + window.innerHeight * 0.38;
  let current = 'home';
  for (const sec of sections) {
    const top = sec.el.offsetTop;
    const height = sec.el.offsetHeight;
    if (mid >= top && mid < top + height) {
      current = sec.id;
    }
  }
  if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 60) {
    current = 'contact';
  }
  setActiveNav(current);
}

window.addEventListener('scroll', updateScrollSpy, { passive: true });
window.addEventListener('resize', updateScrollSpy, { passive: true });
updateScrollSpy();

// --------------------------------------------------------------------------
// 3. Page 01 — HOME: Real <video> + <canvas> Frame-by-Frame Scroll Scrubber
// --------------------------------------------------------------------------

function initHeroScrubber() {
  const homeSection = document.getElementById('home');
  const stage = document.getElementById('heroStage');
  const video = document.getElementById('heroVideo');
  const canvas = document.getElementById('heroCanvas');
  const cabinPill = document.getElementById('cabinPill');
  const sideLeft = document.getElementById('heroSideLeft');
  const sideRight = document.getElementById('heroSideRight');
  const brandWrap = document.getElementById('heroBrandWrap');
  const band = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));
  if (!homeSection || !stage || !canvas) return;

  if (video) video.style.display = 'none';
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const TOTAL_FRAMES = 259;
  const frames = new Array(TOTAL_FRAMES);
  let smoothP = 0;
  let targetP = 0;
  let lastDrawnIdx = -1;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(stage.clientWidth * dpr));
    const h = Math.max(1, Math.round(stage.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      lastDrawnIdx = -1;
    }
    drawFrame(lastDrawnIdx >= 0 ? lastDrawnIdx : 0);
  }

  function drawFrame(idx) {
    const clampedIdx = Math.min(TOTAL_FRAMES - 1, Math.max(0, idx));
    let img = frames[clampedIdx];
    // Fallback to nearest already-loaded frame while streaming
    if (!img || !img.complete || !img.naturalWidth) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = frames[clampedIdx - offset];
        if (prev && prev.complete && prev.naturalWidth) { img = prev; break; }
        const next = frames[clampedIdx + offset];
        if (next && next.complete && next.naturalWidth) { img = next; break; }
      }
    }
    if (!img || !img.complete || !img.naturalWidth) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) * 0.5;
    const dy = (ch - dh) * 0.5;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
    lastDrawnIdx = clampedIdx;
  }

  function updateScroll() {
    const travel = Math.max(homeSection.offsetHeight - window.innerHeight, 1);
    targetP = Math.min(1, Math.max(0, (window.scrollY - homeSection.offsetTop) / travel));
  }

  // Preload all 259 frames across 8 parallel workers for instant playback
  for (let s = 0; s < 8; s++) {
    (function loadWorker(idx) {
      if (idx >= TOTAL_FRAMES) return;
      const num = String(idx + 1).padStart(4, '0');
      const img = new Image();
      img.src = `public/media/hero_frames/frame_${num}.jpg`;
      img.onload = () => {
        frames[idx] = img;
        if (idx === 0 && lastDrawnIdx < 0) drawFrame(0);
        loadWorker(idx + 8);
      };
      img.onerror = () => loadWorker(idx + 8);
    })(s);
  }

  window.addEventListener('scroll', updateScroll, { passive: true });
  window.addEventListener('resize', () => {
    resizeCanvas();
    updateScroll();
  }, { passive: true });

  resizeCanvas();
  updateScroll();

  function tick() {
    smoothP += (targetP - smoothP) * 0.14;

    const frameIdx = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.round(smoothP * (TOTAL_FRAMES - 1)))
    );
    if (frameIdx !== lastDrawnIdx) {
      drawFrame(frameIdx);
    }
// 1. Left Side: SENIOR VISUAL EDITOR (15% -> 38%)
    if (sideLeft) {
      const l = band(smoothP, 0.15, 0.38);
      sideLeft.style.opacity = l.toFixed(3);
      sideLeft.style.transform = `translate3d(${((l - 1) * 36).toFixed(1)}px, -50%, 0)`;
    }

    // 2. Right Side: 7+ YEARS EXPERIENCE (35% -> 58%)
    if (sideRight) {
      const r = band(smoothP, 0.35, 0.58);
      sideRight.style.opacity = r.toFixed(3);
      sideRight.style.transform = `translate3d(${((1 - r) * 36).toFixed(1)}px, -50%, 0)`;
    }

    // 3. Bottom Center: Uploaded MANIAZHAGU Logo (58% -> 80%)
    if (brandWrap) {
      const b = band(smoothP, 0.58, 0.80);
      brandWrap.style.opacity = b.toFixed(3);
      brandWrap.style.transform = `translate3d(0, ${((1 - b) * 24).toFixed(1)}px, 0) scale(${(0.94 + b * 0.06).toFixed(3)})`;
    }

    // 4. Last Bottom: ••• WELCOME TO MY CABIN ••• (80% -> 98%)
    if (cabinPill) {
      const c = band(smoothP, 0.80, 0.98);
      cabinPill.style.opacity = c.toFixed(3);
      cabinPill.style.transform = `translate3d(0, ${((1 - c) * 16).toFixed(1)}px, 0)`;
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

initHeroScrubber();

// --------------------------------------------------------------------------
// 4. Dynamic Asset Auto-Detection (public/experience/ & public/brands/)
// --------------------------------------------------------------------------

async function listAssets(folder) {
  try {
    const r = await fetch(`/__assets?dir=${encodeURIComponent(folder)}`);
    if (r.ok) {
      const data = await r.json();
      if (Array.isArray(data.files)) return data.files;
    }
  } catch { /* fall back to static manifest */ }
  try {
    const r = await fetch(`public/${folder}/index.json`);
    if (r.ok) {
      const data = await r.json();
      if (Array.isArray(data.files)) return data.files;
    }
  } catch { /* no static manifest */ }
  return [];
}

async function initExperience() {
  const files = await listAssets('experience');
  document.querySelectorAll('[data-logo-dir="experience"][data-logo-key]').forEach((box) => {
    const key = (box.getAttribute('data-logo-key') || '').toLowerCase();
    const match = files.find((f) => f.toLowerCase().startsWith(`${key}.`));
    if (!match) return;
    const img = document.createElement('img');
    img.src = `public/experience/${encodeURIComponent(match)}`;
    img.alt = `${key} logo`;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.onerror = () => img.remove();
    box.innerHTML = '';
    box.appendChild(img);
  });

  // Tap-to-expand support for mobile/touch & keyboard
  const cards = [...document.querySelectorAll('.exp-card')];
  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const wasOpen = card.classList.contains('is-open');
      cards.forEach((c) => c.classList.remove('is-open'));
      if (!wasOpen) card.classList.add('is-open');
    });
  });
}

// --------------------------------------------------------------------------
// 5. Page 05 — CONTACT: Dual-Row Infinite Brand Marquee (public/brands/)
// --------------------------------------------------------------------------

function createBrandSlot(item) {
  const slot = document.createElement('div');
  slot.className = 'brand-slot';

  const makeFallback = () => {
    slot.innerHTML = `<span class="brand-slot__label">${item.label}`
      + `${item.sub ? `<span class="brand-slot__sub">${item.sub}</span>` : ''}</span>`;
  };

  if (item.file) {
    const img = document.createElement('img');
    img.src = `public/brands/${encodeURIComponent(item.file)}`;
    img.alt = item.label;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.onerror = makeFallback;
    slot.appendChild(img);
  } else {
    makeFallback();
  }
  return slot;
}

async function initBrandMarquee() {
  const row1 = document.getElementById('brandRow1');
  const row2 = document.getElementById('brandRow2');
  if (!row1 || !row2) return;

  const files = await listAssets('brands');
  const realSlots = files.map((file) => ({
    file,
    label: file.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').toUpperCase(),
    sub: 'Brand Partner',
  }));

  const placeholders = [
    { label: 'THE EDIT CULTURE', sub: 'Visual Editing Studio' },
    { label: 'PARAMPARAA', sub: 'Commercial Partner' },
    { label: 'CLIENT 01', sub: 'Digital Campaign' },
    { label: 'CLIENT 02', sub: 'Brand Film' },
    { label: 'CLIENT 03', sub: 'Broadcast Cut' },
    { label: 'CLIENT 04', sub: 'AI Production' },
    { label: 'CLIENT 05', sub: 'Social Reels' },
    { label: 'CLIENT 06', sub: 'Post Production' },
  ];

  // Use real uploaded brand logos when available; fallback to placeholders only if empty
  const combined = realSlots.length > 0 ? [...realSlots] : [...placeholders];

  const half = Math.ceil(combined.length / 2);
  const items1 = combined.slice(0, half);
  const items2 = combined.slice(half).length ? combined.slice(half) : [...combined].reverse();

  // Duplicate twice per track for seamless -50% infinite CSS marquee loop
  const fillTrack = (track, list) => {
    track.innerHTML = '';
    const full = [...list, ...list, ...list, ...list];
    full.forEach((item) => track.appendChild(createBrandSlot(item)));
  };

  fillTrack(row1, items1);
  fillTrack(row2, items2);
}

// --------------------------------------------------------------------------
// 6. Page 04 — SHOWREELS: Hybrid YouTube (16:9) + Instagram Reel (9:16) Modal
// --------------------------------------------------------------------------

function initShowreelsModal() {
  const modal = document.getElementById('ytModal');
  const modalBox = modal?.querySelector('.yt-modal__box');
  const player = document.getElementById('ytPlayer');
  const label = document.getElementById('ytModalLabel');
  const extLink = document.getElementById('ytModalExt');
  const closeBtn = document.getElementById('ytModalClose');
  if (!modal || !player) return;

  document.querySelectorAll('#showreels .j-card').forEach((card) => {
    card.addEventListener('click', () => {
      const platform = card.getAttribute('data-platform') || 'youtube';
      const vidId = card.getAttribute('data-id')?.trim();
      const title = card.getAttribute('data-title') || 'Showreel Video';
      if (!vidId) return;

      if (label) label.textContent = title;
      if (platform === 'instagram') {
        modalBox?.classList.add('is-portrait');
        player.src = `https://www.instagram.com/reel/${vidId}/embed/`;
        if (extLink) {
          extLink.href = `https://www.instagram.com/reel/${vidId}/`;
          extLink.textContent = 'Open in IG \u2197';
        }
      } else {
        modalBox?.classList.remove('is-portrait');
        player.src = `https://www.youtube.com/embed/${vidId}?autoplay=1&rel=0`;
        if (extLink) {
          extLink.href = `https://www.youtube.com/watch?v=${vidId}`;
          extLink.textContent = 'YouTube \u2197';
        }
      }
      modal.classList.add('is-open');
    });
  });

  const closeModal = () => {
    modal.classList.remove('is-open');
    modalBox?.classList.remove('is-portrait');
    player.src = '';
  };

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });
}

// --------------------------------------------------------------------------
// Boot Modules
// --------------------------------------------------------------------------

initChrono().catch((e) => console.warn('[maniazhagu] chrono unavailable:', e.message));
initBrandMarquee();
initShowreelsModal();
initUniverse().catch((e) => console.warn('[maniazhagu] tools universe unavailable:', e.message));

// Line-by-line scroll reveal + frame-by-frame Canvas scrubber for Contact Brands Banner
(function initBrandsBannerScrollScrubber() {
  const scrubber = document.getElementById('brandsScrubber');
  const box = document.getElementById('brandsBannerCopy');
  const canvas = document.getElementById('brandsBannerCanvas');
  if (!scrubber || !box || !canvas) return;

  const ctx = canvas.getContext('2d');
  const lines = Array.from(box.querySelectorAll('.brands-line'));
  const TOTAL = 123;
  const imgs = new Array(TOTAL);
  let targetP = 0;
  let smoothP = 0;
  let lastIdx = -1;

  function drawFrame(idx) {
    const img = imgs[idx];
    if (!img || !img.complete || !img.naturalWidth) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const cw = Math.max(1, Math.round(rect.width * dpr));
    const ch = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, cw, ch);

    // Uncropped contain-fit aligned to the right side so full character & chair stay 100% visible
    const scale = Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    const dx = cw - dw;
    const dy = (ch - dh) * 0.5;
    ctx.drawImage(img, dx, dy, dw, dh);
    lastIdx = idx;
  }

  for (let i = 0; i < TOTAL; i++) {
    const im = new Image();
    im.src = `public/media/contact_frames/frame_${String(i + 1).padStart(4, '0')}.jpg`;
    if (i === 0) im.onload = () => drawFrame(0);
    imgs[i] = im;
  }

  const updateTarget = () => {
    const rect = scrubber.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const stickyTop = Math.min(108, Math.max(78, vh * 0.11));
    const scrollable = Math.max(1, rect.height - (vh - stickyTop));
    const raw = (stickyTop - rect.top) / scrollable;
    targetP = Math.min(1, Math.max(0, raw));
  };

  const thresholds = [0.06, 0.34, 0.62];

  function tick() {
    smoothP += (targetP - smoothP) * 0.16;

    // 1. Line-by-line one-by-one reveal as user scrolls through Contact banner
    lines.forEach((line, idx) => {
      const th = thresholds[idx] ?? idx * 0.3;
      const local = Math.min(1, Math.max(0, (smoothP - th) / 0.22));
      line.style.opacity = local.toFixed(3);
      line.style.transform = `translate3d(0, ${(1 - local) * 34}px, 0)`;
    });

    // 2. Instant frame-by-frame canvas scrub synced to scroll
    if (TOTAL > 0) {
      const idx = Math.min(TOTAL - 1, Math.max(0, Math.round(smoothP * (TOTAL - 1))));
      if (idx !== lastIdx) {
        drawFrame(idx);
      }
    }

    requestAnimationFrame(tick);
  }

  window.addEventListener('scroll', updateTarget, { passive: true });
  window.addEventListener('resize', () => {
    lastIdx = -1;
    updateTarget();
  }, { passive: true });
  updateTarget();
  requestAnimationFrame(tick);
})();

// Continuous Background Oom Ambient Audio
(() => {
  const audio = document.getElementById('bgOomAudio');
  const btn = document.getElementById('oomToggle');
  const modal = document.getElementById('ytModal');
  if (!audio) return;

  audio.volume = 0.55;
  let userMuted = false;

  const updateBtn = () => {
    if (!btn) return;
    btn.textContent = userMuted ? 'ॐ OFF' : 'ॐ ON';
    btn.classList.toggle('is-muted', userMuted);
  };

  const gestures = ['pointerdown', 'mousedown', 'click', 'touchstart', 'keydown', 'wheel', 'scroll', 'mousemove'];

  const cleanup = () => {
    gestures.forEach((e) => window.removeEventListener(e, forceUnmute));
  };

  function forceUnmute() {
    if (userMuted) return;
    if (modal && modal.classList.contains('is-open')) return;
    audio.muted = false;
    audio.volume = 0.55;
    audio.play().then(() => {
      updateBtn();
      cleanup();
    }).catch(() => {});
  }

  const startImmediate = () => {
    if (userMuted) return;
    if (modal && modal.classList.contains('is-open')) return;
    // Start muted playback immediately (allowed by all browsers), then try instant unmute
    audio.play().then(() => {
      audio.muted = false;
      audio.volume = 0.55;
      updateBtn();
      // Verify if browser re-muted or paused on unmute
      setTimeout(() => {
        if (audio.paused || audio.muted) {
          gestures.forEach((e) => window.addEventListener(e, forceUnmute, { passive: true }));
        } else {
          cleanup();
        }
      }, 80);
    }).catch(() => {
      gestures.forEach((e) => window.addEventListener(e, forceUnmute, { passive: true }));
    });
  };

  updateBtn();
  startImmediate();
  window.addEventListener('DOMContentLoaded', startImmediate);
  window.addEventListener('load', startImmediate);

  if (btn) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      userMuted = !userMuted;
      if (userMuted) {
        audio.muted = true;
        audio.pause();
      } else {
        audio.muted = false;
        audio.volume = 0.55;
        audio.play().catch(() => {});
      }
      updateBtn();
    });
  }

  if (modal) {
    const obs = new MutationObserver(() => {
      if (modal.classList.contains('is-open')) {
        if (!audio.paused) audio.pause();
      } else if (!userMuted) {
        audio.muted = false;
        audio.volume = 0.55;
        audio.play().catch(() => {});
      }
    });
    obs.observe(modal, { attributes: true, attributeFilter: ['class'] });
  }
})();
