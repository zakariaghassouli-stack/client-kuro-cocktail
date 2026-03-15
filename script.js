/* ============================================================
   KURO Cocktails — script.js
   ============================================================ */

const TOTAL_FRAMES = 150;
const FRAME_DIR = 'frames/';

// ── Canvas scroll-driven animation ───────────────────────────
const canvas = document.getElementById('cocktail-canvas');
const ctx = canvas.getContext('2d');
const frames = [];
let currentFrame = 0;

function setCanvasSize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
setCanvasSize();
window.addEventListener('resize', () => {
  setCanvasSize();
  drawFrame(currentFrame);
});

function drawFrame(index) {
  const img = frames[index];
  if (!img || !img.complete) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  const x = (canvas.width - w) / 2;
  const y = (canvas.height - h) / 2;

  ctx.drawImage(img, x, y, w, h);
}

// Préchargement des frames
function preloadFrames() {
  let loaded = 0;
  for (let i = 1; i <= TOTAL_FRAMES; i++) {
    const img = new Image();
    img.src = `${FRAME_DIR}frame_${String(i).padStart(4, '0')}.jpg`;
    img.onload = () => {
      loaded++;
      if (loaded === 1) drawFrame(0); // Affiche la 1ère frame dès qu'elle est prête
    };
    frames[i - 1] = img;
  }
}
preloadFrames();

// Scroll → frame
window.addEventListener('scroll', () => {
  const hero = document.getElementById('hero');
  const heroHeight = hero.offsetHeight - window.innerHeight;
  const scrolled = Math.max(0, Math.min(window.scrollY, heroHeight));
  const progress = scrolled / heroHeight;
  const frameIndex = Math.min(Math.floor(progress * TOTAL_FRAMES), TOTAL_FRAMES - 1);

  if (frameIndex !== currentFrame) {
    currentFrame = frameIndex;
    drawFrame(currentFrame);
  }
});

// ── Nav scrolled state ────────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ── Scroll reveal features ────────────────────────────────────
const revealEls = document.querySelectorAll('[data-reveal]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => observer.observe(el));

// ── Custom cursor ─────────────────────────────────────────────
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', (e) => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});

function animateFollower() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  follower.style.left = fx + 'px';
  follower.style.top  = fy + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(2)';
    follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    follower.style.transform = 'translate(-50%, -50%) scale(1)';
  });
});
