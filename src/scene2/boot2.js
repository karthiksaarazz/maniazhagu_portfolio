// Scene three (Page 03 — #tools) lifecycle:
// Runs the 3D WebGL Creative Universe, builds the quick-select dock, and opens
// the glassmorphic workflow drawer whenever any 3D card or dock pill is clicked.

import { createGL } from '../gl/renderer.js';
import { Universe } from './universe.js';
import { SKILLS } from './cards.js';
import { T2 } from './timeline2.js';

export async function initUniverse() {
  const section = document.getElementById('tools');
  const canvas = document.getElementById('universeStage');
  const veil = document.getElementById('uniVeil');
  const dock = document.getElementById('toolDock');
  const drawer = document.getElementById('toolDrawer');
  const drawerClose = document.getElementById('toolDrawerClose');
  const drawerCat = document.getElementById('toolDrawerCat');
  const drawerBadge = document.getElementById('toolDrawerBadge');
  const drawerTitle = document.getElementById('toolDrawerTitle');
  const drawerDesc = document.getElementById('toolDrawerDesc');
  const drawerUses = document.getElementById('toolDrawerUses');

  if (!section || !canvas) return null;

  const gl = createGL(canvas);
  if (!gl) {
    section.classList.add('is-on');
    return null;
  }

  const universe = new Universe(canvas, gl);
  await universe.load();

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarseMQ = matchMedia('(pointer: coarse)');

  // Build quick-select dock pills
  const dockBtns = [];
  if (dock) {
    dock.innerHTML = '';
    SKILLS.forEach((sk, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tool-dock__btn';
      btn.style.setProperty('--tool-color', sk.hex);
      btn.innerHTML = `<i aria-hidden="true"></i><span>${sk.label}</span>`;
      btn.addEventListener('click', () => openTool(idx));
      dock.appendChild(btn);
      dockBtns.push(btn);
    });
  }

  function openTool(idx) {
    const sk = SKILLS[idx];
    if (!sk || !drawer) return;
    universe.selected = idx;
    drawer.style.setProperty('--drawer-color', sk.hex);
    if (drawerCat) drawerCat.textContent = sk.category;
    if (drawerBadge) drawerBadge.textContent = sk.badge;
    if (drawerTitle) drawerTitle.textContent = sk.label;
    if (drawerDesc) drawerDesc.textContent = sk.desc;
    if (drawerUses) {
      drawerUses.innerHTML = sk.uses.map((u) => `<li>${u}</li>`).join('');
    }
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    dockBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
  }

  function closeTool() {
    if (!drawer) return;
    universe.selected = -1;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    dockBtns.forEach((b) => b.classList.remove('is-active'));
  }

  drawerClose?.addEventListener('click', closeTool);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer?.classList.contains('is-open')) closeTool();
  });

  function place() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    universe.resize(window.innerWidth, window.innerHeight, dpr);
  }
  place();

  let resizeId;
  window.addEventListener('resize', () => {
    clearTimeout(resizeId);
    resizeId = setTimeout(place, 140);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (coarseMQ.matches) return;
    const r = canvas.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    universe.pointer.tx = (px / r.width) * 2 - 1;
    universe.pointer.ty = (py / r.height) * 2 - 1;
    universe.pointer.inside = true;
    const hit = universe.pick(px, py);
    universe.hovered = hit;
    canvas.style.cursor = hit >= 0 ? 'pointer' : '';
  }, { passive: true });

  canvas.addEventListener('pointerleave', () => {
    universe.pointer.inside = false;
    universe.hovered = -1;
    canvas.style.cursor = '';
  });

  canvas.addEventListener('click', (e) => {
    const r = canvas.getBoundingClientRect();
    const hit = universe.pick(e.clientX - r.left, e.clientY - r.top);
    if (hit >= 0) openTool(hit);
    else if (drawer?.classList.contains('is-open')) closeTool();
  });

  const state = { started: 0, running: false, visible: false, raf: 0, last: 0 };

  const frame = (now) => {
    if (!state.running) return;
    const dt = Math.min(0.05, (now - state.last) / 1000 || 0.016);
    state.last = now;
    const t = reduced ? T2.alive + 2 : (now - state.started) / 1000;
    const r = section.getBoundingClientRect();
    const scroll = Math.max(-1, Math.min(1, -r.top / Math.max(window.innerHeight, 1)));
    universe.render(t, dt, scroll);
    state.raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (state.running) return;
    state.running = true;
    state.last = performance.now();
    if (!state.started) state.started = performance.now();
    section.classList.add('is-on');
    if (veil) veil.style.opacity = '0';
    state.raf = requestAnimationFrame(frame);
  };
  const stop = () => { state.running = false; cancelAnimationFrame(state.raf); };

  new IntersectionObserver((entries) => {
    for (const e of entries) {
      state.visible = e.isIntersecting;
      if (e.isIntersecting) start(); else stop();
    }
  }, { threshold: 0.15 }).observe(section);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') stop();
    else if (state.visible) start();
  });

  window.__universe = universe;
  window.__openTool = openTool;
  return { universe, section, openTool, closeTool };
}
