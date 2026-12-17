// Scene three (Page 03 — #tools): Interactive 3D Creative Universe.
// 15 beveled dark-glass tool cubes with original app brand colors, golden
// energy ribbon, embers, and central silhouette.

import { program, unitQuad, texture, upload, bind, loadImage } from '../gl/renderer.js';
import {
  V2_FULL, F2_ENV, F2_RING, V2_CARD, F2_CARD, V2_RIBBON, F2_RIBBON,
  V2_SPARK, F2_SPARK, V2_QUAD3D, F2_FIGURE, F2_CUBE, F2_POST,
} from '../gl/shaders2.js';
import { perspective, multiply, compose, projectPoint } from '../lib/mat4.js';
import { buildCards, layoutCards, layoutFigure, poseCard, SKILLS } from './cards.js';
import { Ribbon } from './ribbon.js';
import { Sparks, buildDebris } from './particles.js';
import { sample2 } from './timeline2.js';
import { damp } from '../lib/ease.js';

const CORNERS = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
const NEAR_CARD_Z = 0.55;
const FIGURE_Z = 1.6;
const CAM_Z = 8.2;
const FOV = 0.85;

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawToolIcon(ctx, sk, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);

  switch (sk.name) {
    case 'fcpx': {
      // Multicolor rainbow clapperboard
      const colors = ['#FF3B30', '#FF9500', '#FFCC00', '#34C759', '#007AFF', '#AF52DE'];
      const w = 132;
      const h = 104;
      roundRectPath(ctx, -w / 2, -h / 2 + 12, w, h - 12, 14);
      ctx.fillStyle = '#18181b';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 5;
      ctx.stroke();

      // Rainbow stripes across clapper top
      ctx.save();
      roundRectPath(ctx, -w / 2, -h / 2 - 6, w, 34, 10);
      ctx.clip();
      const sw = w / colors.length;
      colors.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect(-w / 2 + i * sw, -h / 2 - 6, sw + 1, 34);
      });
      ctx.restore();

      // Diagonal slate bars
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 26 - 10, -h / 2 - 6);
        ctx.lineTo(i * 26 + 4, -h / 2 - 6);
        ctx.lineTo(i * 26 - 6, -h / 2 + 28);
        ctx.lineTo(i * 26 - 20, -h / 2 + 28);
        ctx.closePath();
        ctx.fill();
      }
      break;
    }

    case 'photoshop':
    case 'premiere':
    case 'aftereffects': {
      const palette = {
        photoshop: { bg: '#001E36', fg: '#31A8FF', txt: 'Ps' },
        premiere: { bg: '#00005B', fg: '#9999FF', txt: 'Pr' },
        aftereffects: { bg: '#00005B', fg: '#D291FF', txt: 'Ae' },
      }[sk.name];
      const s = 116;
      roundRectPath(ctx, -s / 2, -s / 2, s, s, 22);
      ctx.fillStyle = palette.bg;
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = palette.fg;
      ctx.stroke();
      ctx.fillStyle = palette.fg;
      ctx.font = '700 62px Oswald, "Arial Narrow", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(palette.txt, 0, 4);
      break;
    }

    case 'resolve': {
      // Tri-color RGB color wheel
      const r = 56;
      const dots = [
        { ang: -Math.PI / 2, col: '#FF3B30' },
        { ang: Math.PI / 6, col: '#34C759' },
        { ang: (5 * Math.PI) / 6, col: '#007AFF' },
      ];
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
      for (const d of dots) {
        const dx = Math.cos(d.ang) * 26;
        const dy = Math.sin(d.ang) * 26;
        const g = ctx.createRadialGradient(dx, dy, 4, dx, dy, 30);
        g.addColorStop(0, d.col);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = d.col;
        ctx.beginPath();
        ctx.arc(dx, dy, 21, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#09090b';
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'express': {
      // Vibrant multicolor 'A' gradient emblem
      const s = 116;
      const g = ctx.createLinearGradient(-58, -58, 58, 58);
      g.addColorStop(0, '#FF3366');
      g.addColorStop(0.5, '#FF9900');
      g.addColorStop(1, '#7C3AED');
      roundRectPath(ctx, -s / 2, -s / 2, s, s, 26);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 72px Anton, Impact, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('A', 0, 5);
      break;
    }

    case 'midjourney': {
      // Crisp white sailboat emblem
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      // Main sail
      ctx.beginPath();
      ctx.moveTo(-6, -54);
      ctx.quadraticCurveTo(32, -16, 22, 22);
      ctx.lineTo(-10, 22);
      ctx.closePath();
      ctx.stroke();
      // Jib sail
      ctx.beginPath();
      ctx.moveTo(-14, -40);
      ctx.quadraticCurveTo(-38, -8, -32, 22);
      ctx.lineTo(-14, 22);
      ctx.closePath();
      ctx.stroke();
      // Hull + waves
      ctx.beginPath();
      ctx.moveTo(-46, 30);
      ctx.lineTo(46, 30);
      ctx.lineTo(32, 46);
      ctx.lineTo(-34, 46);
      ctx.closePath();
      ctx.stroke();
      break;
    }

    case 'runway': {
      // Bold white R with underline bar
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 84px Anton, Impact, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('R', 0, -6);
      ctx.fillRect(-38, 42, 76, 9);
      break;
    }

    case 'kling': {
      // Overlapping infinity / loop emblem
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.ellipse(-22, 0, 30, 22, -0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#38BDF8';
      ctx.beginPath();
      ctx.ellipse(22, 0, 30, 22, 0.35, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    case 'gemini': {
      // Multicolor 4-point AI star
      const g = ctx.createLinearGradient(-52, -52, 52, 52);
      g.addColorStop(0, '#4285F4');
      g.addColorStop(0.5, '#9B72CB');
      g.addColorStop(1, '#D96570');
      ctx.fillStyle = g;
      ctx.beginPath();
      const r = 56;
      const c = 14;
      ctx.moveTo(0, -r);
      ctx.quadraticCurveTo(c, -c, r, 0);
      ctx.quadraticCurveTo(c, c, 0, r);
      ctx.quadraticCurveTo(-c, c, -r, 0);
      ctx.quadraticCurveTo(-c, -c, 0, -r);
      ctx.closePath();
      ctx.fill();
      break;
    }

    case 'claude': {
      // Terracotta-orange #D97757 starburst
      ctx.strokeStyle = '#D97757';
      ctx.lineCap = 'round';
      ctx.lineWidth = 8;
      const rays = 12;
      for (let i = 0; i < rays; i++) {
        const a = (i / rays) * Math.PI * 2;
        const len = i % 2 === 0 ? 52 : 38;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 10, Math.sin(a) * 10);
        ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
        ctx.stroke();
      }
      break;
    }

    case 'elevenlabs': {
      // Crisp white || bars
      ctx.fillStyle = '#FFFFFF';
      roundRectPath(ctx, -28, -46, 20, 92, 5);
      ctx.fill();
      roundRectPath(ctx, 8, -46, 20, 92, 5);
      ctx.fill();
      break;
    }

    case 'mirelo': {
      // Crisp M SFX emblem
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-44, 34);
      ctx.lineTo(-44, -34);
      ctx.lineTo(0, 10);
      ctx.lineTo(44, -34);
      ctx.lineTo(44, 34);
      ctx.stroke();
      break;
    }

    case 'suno': {
      // Lime-green #A3E635 waveform bars
      const heights = [26, 56, 86, 44, 96, 64, 32];
      const bw = 11;
      const gap = 8;
      const total = heights.length * bw + (heights.length - 1) * gap;
      ctx.fillStyle = '#A3E635';
      heights.forEach((bh, i) => {
        const x = -total / 2 + i * (bw + gap);
        roundRectPath(ctx, x, -bh / 2, bw, bh, 5);
        ctx.fill();
      });
      break;
    }

    case 'chatgpt': {
      // Emerald-teal #10A37F OpenAI-style interlocking geometric knot
      ctx.strokeStyle = '#10A37F';
      ctx.lineWidth = 7;
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        roundRectPath(ctx, -16, -46, 32, 54, 15);
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = '#09090b';
      ctx.beginPath();
      ctx.arc(0, 0, 13, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'higgsfield': {
      // Electric Violet-Gold #A855F7 dynamic H cinema lens emblem
      const g = ctx.createLinearGradient(-48, -48, 48, 48);
      g.addColorStop(0, '#A855F7');
      g.addColorStop(0.55, '#EC4899');
      g.addColorStop(1, '#F5C518');
      ctx.strokeStyle = g;
      ctx.lineWidth = 8;
      roundRectPath(ctx, -52, -52, 104, 104, 24);
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 64px Anton, Impact, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('H', 0, 4);
      break;
    }

    case 'script':
    default: {
      // Metallic Gold editorial frame & nib
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 5;
      roundRectPath(ctx, -50, -40, 100, 80, 12);
      ctx.stroke();
      ctx.fillStyle = '#F5C518';
      ctx.fillRect(-30, -16, 60, 6);
      ctx.fillRect(-30, 0, 44, 6);
      ctx.fillRect(-30, 16, 52, 6);
      break;
    }
  }
  ctx.restore();
}

function renderSkillTexture(sk) {
  const w = 512;
  const h = 416;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  ctx.clearRect(0, 0, w, h);

  // Subtle brand-colored inner hairline
  ctx.strokeStyle = sk.hex;
  ctx.globalAlpha = 0.85;
  ctx.lineWidth = 5;
  roundRectPath(ctx, 18, 18, w - 36, h - 36, 24);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Authentic brand emblem
  drawToolIcon(ctx, sk, w / 2, 152);

  // Thin divider rule
  ctx.fillStyle = sk.hex;
  ctx.globalAlpha = 0.90;
  ctx.fillRect(w / 2 - 42, 242, 84, 2);
  ctx.globalAlpha = 1;

  // Crisp tool name in pure white
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '600 31px Oswald, "Arial Narrow", system-ui, sans-serif';
  ctx.fillStyle = '#FFFFFF';
  const words = sk.label.split(' ');
  if (sk.label.length > 20 && words.length >= 3) {
    const mid = Math.ceil(words.length / 2);
    ctx.fillText(words.slice(0, mid).join(' ').toUpperCase(), w / 2, 294);
    ctx.fillText(words.slice(mid).join(' ').toUpperCase(), w / 2, 336);
  } else {
    ctx.fillText(sk.label.toUpperCase(), w / 2, 308);
  }

  return c;
}

export class Universe {
  constructor(canvas, gl) {
    this.canvas = canvas;
    this.gl = gl;
    this.cards = buildCards();
    this.debris = buildDebris(16);
    this.pointer = { x: 0, y: 0, tx: 0, ty: 0, inside: false };
    this.hovered = -1;
    this.selected = -1;
    this.quality = 1;
    this.time = 0;
    this.dolly = 0;

    this.progs = {
      env: program(gl, V2_FULL, F2_ENV, 'env'),
      ring: program(gl, V2_FULL, F2_RING, 'ring'),
      card: program(gl, V2_CARD, F2_CARD, 'card'),
      cube: program(gl, V2_QUAD3D, F2_CUBE, 'cube'),
      figure: program(gl, V2_QUAD3D, F2_FIGURE, 'figure'),
      ribbon: program(gl, V2_RIBBON, F2_RIBBON, 'ribbon'),
      spark: program(gl, V2_SPARK, F2_SPARK, 'spark'),
      post: program(gl, V2_FULL, F2_POST, 'post'),
    };
    this.quad = unitQuad(gl);
    this.ribbon = new Ribbon(gl, FIGURE_Z);
    this.sparks = new Sparks(gl, 900);

    this.tex = { grain: texture(gl, { wrap: 'repeat' }), figure: texture(gl) };
    this.logos = {};
    this.proj = new Float32Array(16);
    this.mvp = new Float32Array(16);
    this.model = new Float32Array(16);
    this.mvpTmp = new Float32Array(16);
    this.figMvp = new Float32Array(16);
    this.res = [1, 1];
    this.core = [0.5, 0.47];
  }

  async load() {
    const gl = this.gl;
    const [grain, fig] = await Promise.all([
      loadImage('public/tex/grain.png'),
      loadImage('public/tools/figure.png'),
    ]);
    upload(gl, this.tex.grain, grain);
    upload(gl, this.tex.figure, fig);
    this.figureAspect = fig.width / fig.height;

    if (document.fonts) {
      await document.fonts.ready.catch(() => {});
    }
    for (const sk of SKILLS) {
      const canvas = renderSkillTexture(sk);
      const t = texture(gl);
      upload(gl, t, canvas);
      this.logos[sk.name] = { tex: t, aspect: canvas.width / canvas.height };
    }
  }

  resize(w, h, dpr) {
    const W = Math.round(w * dpr);
    const H = Math.round(h * dpr);
    if (this.canvas.width !== W || this.canvas.height !== H) {
      this.canvas.width = W;
      this.canvas.height = H;
    }
    this.res = [W, H];
    this.cssW = w;
    this.cssH = h;
    this.dpr = dpr;
    this.portrait = h / w > 1.05;
    const aspect = W / H;
    perspective(FOV, aspect, 0.1, 100, this.proj);

    const narrow = w < 760;
    const tall = aspect < 1.0;
    layoutCards(this.cards, aspect, FOV, CAM_Z, {
      spread: tall ? 0.90 : (aspect < 1.5 ? 0.92 : 1),
      lift: tall ? 0.96 : 1,
      sizeMul: tall ? 1.15 : (narrow ? 0.96 : 1.05),
    });
    this.fig = layoutFigure(aspect, FOV, CAM_Z,
      tall ? 0.36 : 0.60, tall ? 0.56 : 0.58, tall ? 0.50 : 0.62);
    this.ringScale = tall ? 0.60 : 1.0;
  }

  pick(cx, cy) {
    const nx = (cx / this.cssW) * 2 - 1;
    const ny = 1 - (cy / this.cssH) * 2;
    let best = -1;
    let bestW = 1e9;
    for (const c of this.cards) {
      const s = c.screen;
      if (!s) continue;
      if (nx >= s.x0 && nx <= s.x1 && ny >= s.y0 && ny <= s.y1 && s.w < bestW) {
        best = c.i;
        bestW = s.w;
      }
    }
    return best;
  }

  render(t, dt, scroll) {
    const gl = this.gl;
    const [W, H] = this.res;
    const s = sample2(t);
    this.time = t;
    const aspect = W / H;

    const p = this.pointer;
    p.x = damp(p.x, p.inside ? p.tx : 0, 3.0, dt);
    p.y = damp(p.y, p.inside ? p.ty : 0, 3.0, dt);
    const gate = s.float;
    const ptr = { x: p.x * gate, y: p.y * gate };

    this.dolly = damp(this.dolly, scroll * 1.4, 4.0, dt);

    const view = new Float32Array([
      1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0,
      -ptr.x * 0.25, -ptr.y * 0.15, -(CAM_Z + this.dolly), 1,
    ]);
    multiply(this.proj, view, this.mvp);

    gl.viewport(0, 0, W, H);
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindVertexArray(this.quad);

    this.ribbon.update(t, 0.105 + 0.028 * Math.sin(t * 0.9),
      Math.max(s.ribbonDraw, 0.001),
      Math.min(1, s.ribbonDraw * 2.2));
    const hp3 = this.ribbon.headPos;
    const hndc = projectPoint(this.mvp, hp3[0], hp3[1], hp3[2]);
    const headScr = [(hndc[0] + 1) * 0.5, (1 - hndc[1]) * 0.5,
      s.ribbonLife * 0.9];

    // 1 environment
    {
      const pr = this.progs.env;
      gl.useProgram(pr.p);
      gl.uniform1i(pr.u.uGrain, bind(gl, this.tex.grain, 0));
      gl.uniform2f(pr.u.uRes, W, H);
      gl.uniform1f(pr.u.uTime, t);
      gl.uniform1f(pr.u.uAspect, aspect);
      gl.uniform1f(pr.u.uWake, s.wake);
      gl.uniform1f(pr.u.uBurst, s.burst);
      gl.uniform2f(pr.u.uCore, this.core[0], this.core[1]);
      gl.uniform3f(pr.u.uStroke, headScr[0], headScr[1], headScr[2]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    // 2 core ring
    gl.blendFunc(gl.ONE, gl.ONE);
    {
      const pr = this.progs.ring;
      gl.useProgram(pr.p);
      gl.uniform2f(pr.u.uRes, W, H);
      gl.uniform1f(pr.u.uTime, t);
      gl.uniform1f(pr.u.uAspect, aspect);
      gl.uniform1f(pr.u.uLife, s.ring);
      gl.uniform1f(pr.u.uBurst, s.burst);
      gl.uniform1f(pr.u.uScale, this.ringScale);
      gl.uniform2f(pr.u.uCore, this.core[0], this.core[1]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    gl.bindVertexArray(null);

    const drawRibbon = (zMin, zMax) => {
      const pr = this.progs.ribbon;
      gl.useProgram(pr.p);
      gl.uniformMatrix4fv(pr.u.uMVP, false, this.mvp);
      gl.uniform1f(pr.u.uIntensity, 0.5 + 0.7 * s.ribbonLife);
      gl.uniform1f(pr.u.uTime, t);
      gl.uniform2f(pr.u.uZBand, zMin, zMax);
      this.ribbon.draw();
    };
    drawRibbon(-99, this.fig.z);

    // 4 figure
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    {
      const pr = this.progs.figure;
      gl.useProgram(pr.p);
      const halfH = this.fig.halfH;
      const halfW = halfH * this.figureAspect;
      const breathe = 1 + Math.sin(t * 0.55) * 0.004;
      compose([0, this.fig.y, this.fig.z], [0, 0, 0],
        [halfW, halfH * breathe], this.model);
      multiply(this.mvp, this.model, this.figMvp);
      gl.uniformMatrix4fv(pr.u.uMVP, false, this.figMvp);
      gl.uniform2f(pr.u.uHalf, 1, 1);
      gl.uniform1i(pr.u.uFig, bind(gl, this.tex.figure, 0));
      gl.uniform1i(pr.u.uGrain, bind(gl, this.tex.grain, 1));
      gl.uniform1f(pr.u.uOpacity, s.wake);
      gl.uniform1f(pr.u.uRim, 0.55 + 0.75 * s.ring);
      gl.uniform2f(pr.u.uLightDir, 0.35, 0.55);
      gl.uniform1f(pr.u.uTime, t);
      gl.bindVertexArray(this.quad);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.bindVertexArray(null);
    }

    gl.blendFunc(gl.ONE, gl.ONE);
    drawRibbon(this.fig.z, NEAR_CARD_Z);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    // 6 debris + cards
    gl.bindVertexArray(this.quad);
    const items = [];
    for (const d of this.debris) {
      const ph = t * d.speed + d.phase;
      const pos = [
        d.home[0] + Math.sin(ph) * 0.16 * s.float,
        d.home[1] + Math.cos(ph * 0.8) * 0.20 * s.float,
        d.home[2],
      ];
      items.push({ kind: 'cube', d, pos, w: CAM_Z + this.dolly - pos[2] });
    }
    for (const c of this.cards) {
      const hot = this.hovered === c.i || this.selected === c.i ? 1 : 0;
      c.hover = damp(c.hover, hot, 8, dt);
      const pose = poseCard(c, t, s, ptr);
      items.push({
        kind: 'card', c, pose, w: CAM_Z + this.dolly - pose.pos[2],
      });
    }
    items.sort((a, b) => b.w - a.w);

    for (const it of items) {
      if (it.kind === 'cube') {
        const pr = this.progs.cube;
        gl.useProgram(pr.p);
        compose(it.pos, it.d.rot, [it.d.size, it.d.size], this.model);
        multiply(this.mvp, this.model, this.mvpTmp);
        gl.uniformMatrix4fv(pr.u.uMVP, false, this.mvpTmp);
        gl.uniform2f(pr.u.uHalf, 1, 1);
        gl.uniform1f(pr.u.uOpacity, s.mat * 0.9);
        gl.uniform2f(pr.u.uLight, -it.pos[0], -it.pos[1]);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        continue;
      }

      const { c, pose } = it;
      const lg = this.logos[c.name];
      const pr = this.progs.card;
      gl.useProgram(pr.p);
      compose(pose.pos, pose.rot, [pose.scale[0] * 0.5, pose.scale[1] * 0.5],
        this.model);
      multiply(this.mvp, this.model, this.mvpTmp);
      gl.uniformMatrix4fv(pr.u.uMVP, false, this.mvpTmp);
      gl.uniform2f(pr.u.uHalf, 1, 1);
      gl.uniform1i(pr.u.uLogo, bind(gl, lg ? lg.tex : this.tex.grain, 0));
      gl.uniform1i(pr.u.uGrain, bind(gl, this.tex.grain, 1));

      const cardAspect = pose.scale[0] / pose.scale[1];
      const pad = 0.88;
      const la = lg ? lg.aspect : 1;
      let lw = pad;
      let lh = (pad * cardAspect) / la;
      if (lh > pad) { lh = pad; lw = (pad * la) / cardAspect; }
      gl.uniform2f(pr.u.uLogoScale, lw, lh);
      gl.uniform1f(pr.u.uRadius, 0.22);
      gl.uniform1f(pr.u.uAspect, cardAspect);
      gl.uniform1f(pr.u.uOpacity, s.mat);
      gl.uniform1f(pr.u.uMat, s.mat);
      gl.uniform1f(pr.u.uHover, c.hover);
      gl.uniform1f(pr.u.uTime, t);
      gl.uniform2f(pr.u.uLight, -pose.pos[0] * 0.5, -pose.pos[1] * 0.5 + 0.4);
      gl.uniform3f(pr.u.uBrandColor, c.brandColor[0], c.brandColor[1], c.brandColor[2]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      for (const [sx, sy] of CORNERS) {
        const [px, py] = projectPoint(this.mvpTmp, sx, sy, 0);
        x0 = Math.min(x0, px); x1 = Math.max(x1, px);
        y0 = Math.min(y0, py); y1 = Math.max(y1, py);
      }
      c.screen = { x0, x1, y0, y1, w: it.w };
    }
    gl.bindVertexArray(null);

    gl.blendFunc(gl.ONE, gl.ONE);
    drawRibbon(NEAR_CARD_Z, 99);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    // 7 embers
    gl.blendFunc(gl.ONE, gl.ONE);
    {
      const pr = this.progs.spark;
      gl.useProgram(pr.p);
      gl.uniformMatrix4fv(pr.u.uMVP, false, this.mvp);
      gl.uniform1f(pr.u.uTime, t);
      gl.uniform1f(pr.u.uConverge, s.converge * 0.55);
      gl.uniform1f(pr.u.uLife, 0.25 + 0.75 * s.wake);
      gl.uniform2f(pr.u.uPointer, ptr.x, ptr.y);
      gl.uniform1f(pr.u.uRes, H);
      const hp = this.ribbon.headPos;
      gl.uniform3f(pr.u.uHead, hp[0], hp[1], hp[2]);
      this.sparks.draw(Math.round(this.sparks.count * this.quality));
    }

    // 8 post
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.bindVertexArray(this.quad);
    {
      const pr = this.progs.post;
      gl.useProgram(pr.p);
      gl.uniform1i(pr.u.uGrain, bind(gl, this.tex.grain, 0));
      gl.uniform2f(pr.u.uRes, W, H);
      gl.uniform1f(pr.u.uTime, t);
      gl.uniform1f(pr.u.uAmount, s.grain);
      gl.uniform1f(pr.u.uAspect, aspect);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    gl.bindVertexArray(null);

    return s;
  }
}
