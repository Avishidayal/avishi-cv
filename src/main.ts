import { buildUI } from './ui';
import { profile } from './data';
import './style.css';

buildUI(document.getElementById('app') as HTMLElement);

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------- drifting petals */
const canvas = document.getElementById('petals') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
const COLORS = ['179,18,46', '214,58,88', '243,170,184'];

type Particle = {
  x: number; y: number; s: number; vy: number; rot: number; vr: number;
  sway: number; phase: number; vp: number; kind: number; c: string; a: number;
};
let parts: Particle[] = [];
let W = 0;
let H = 0;

function spawn(anywhere: boolean): Particle {
  const kind = Math.random() < 0.7 ? 1 : 2; // petal, dot
  return {
    x: Math.random() * W,
    y: anywhere ? Math.random() * H : -30,
    s: kind === 2 ? 2 + Math.random() * 3 : 8 + Math.random() * 12,
    vy: 0.25 + Math.random() * 0.55,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.02,
    sway: 10 + Math.random() * 30,
    phase: Math.random() * Math.PI * 2,
    vp: 0.004 + Math.random() * 0.01,
    kind,
    c: COLORS[(Math.random() * COLORS.length) | 0],
    a: 0.12 + Math.random() * 0.2,
  };
}

function sizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = `${W}px`;
  canvas.style.height = `${H}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const n = Math.round(Math.min(22, Math.max(8, W / 64)));
  parts = Array.from({ length: n }, () => spawn(true));
}

function drawParticle(p: Particle) {
  ctx.save();
  ctx.translate(p.x + Math.sin(p.phase) * p.sway, p.y);
  ctx.rotate(p.rot);
  ctx.globalAlpha = p.a;
  ctx.fillStyle = `rgb(${p.c})`;
  ctx.beginPath();
  if (p.kind === 1) ctx.ellipse(0, 0, p.s * 0.32, p.s * 0.6, 0, 0, Math.PI * 2);
  else ctx.arc(0, 0, p.s, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function frame() {
  ctx.clearRect(0, 0, W, H);
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    p.y += p.vy;
    p.phase += p.vp;
    p.rot += p.vr;
    if (p.y > H + 30) parts[i] = spawn(false);
    drawParticle(p);
  }
  requestAnimationFrame(frame);
}

sizeCanvas();
window.addEventListener('resize', () => {
  sizeCanvas();
  if (reduce) parts.forEach(drawParticle);
});
if (reduce) parts.forEach(drawParticle);
else frame();

/* --------------------------------------------- rotating "known for" */
const typed = document.getElementById('typed') as HTMLElement;
if (reduce) {
  typed.textContent = profile.focus[0];
} else {
  let word = 0;
  let i = 0;
  let deleting = false;
  const tick = () => {
    const text = profile.focus[word];
    i += deleting ? -1 : 1;
    typed.textContent = text.slice(0, i);
    let wait = deleting ? 35 : 70 + Math.random() * 40;
    if (!deleting && i === text.length) {
      deleting = true;
      wait = 1700;
    } else if (deleting && i === 0) {
      deleting = false;
      word = (word + 1) % profile.focus.length;
      wait = 350;
    }
    setTimeout(tick, wait);
  };
  setTimeout(tick, 900);
}

/* ------------------------------------------------- scroll reveal */
const reveals = document.querySelectorAll<HTMLElement>('.reveal');
if (reduce || !('IntersectionObserver' in window)) {
  reveals.forEach((el) => el.classList.add('in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target as HTMLElement;
        el.classList.add('in');
        io.unobserve(el);
        // once revealed, drop the classes so hover transitions work normally
        const delay = parseInt(el.style.getPropertyValue('--d') || '0', 10);
        setTimeout(() => el.classList.remove('reveal', 'in'), 900 + delay);
        en.target.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
        if ((en.target as HTMLElement).dataset.count) countUp(en.target as HTMLElement);
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
  );
  reveals.forEach((el) => io.observe(el));
}

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  if (!target || el.dataset.done) return;
  el.dataset.done = '1';
  const start = performance.now();
  const step = (t: number) => {
    const k = Math.min(1, (t - start) / 900);
    el.textContent = String(Math.round(target * (1 - Math.pow(1 - k, 3))));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ------------------------------------------- active nav link */
const navLinks = new Map<string, HTMLElement>();
document.querySelectorAll<HTMLAnchorElement>('.nav-links a').forEach((a) => navLinks.set(a.hash.slice(1), a));
const navIo = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => a.classList.remove('active'));
      navLinks.get(en.target.id)?.classList.add('active');
    });
  },
  { rootMargin: '-45% 0px -50% 0px' },
);
document.querySelectorAll('main section[id]').forEach((s) => navIo.observe(s));

const nav = document.querySelector('.nav') as HTMLElement;
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* --------------------------------------- show everything when printing */
window.addEventListener('beforeprint', () => {
  reveals.forEach((el) => el.classList.add('in'));
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => (el.textContent = el.dataset.count || ''));
});
