/* ===================================
   MEMORIAL SITE - Main JavaScript
   =================================== */

// ---- Page Transition ----
const overlay = document.getElementById('page-transition');

function navigateTo(url) {
  if (!overlay) { window.location.href = url; return; }
  overlay.classList.add('fade-in');
  setTimeout(() => { window.location.href = url; }, 500);
}

window.addEventListener('load', () => {
  if (overlay) {
    overlay.classList.remove('fade-in');
    overlay.classList.add('fade-out');
    setTimeout(() => overlay.classList.remove('fade-out'), 600);
  }
  initParticles();
  initScrollReveal();
  initTimelineReveal();
});

// Intercept all local links for smooth transition
document.addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (!link) return;
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;
  if (link.target === '_blank') return;
  e.preventDefault();
  navigateTo(href);
});

// ---- Floating Particles Background ----
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = window.innerWidth < 768 ? 15 : 30;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      animation-duration: ${Math.random() * 20 + 15}s;
      animation-delay: ${Math.random() * 20}s;
      opacity: ${Math.random() * 0.4};
    `;
    container.appendChild(p);
  }
}

// ---- Scroll Reveal ----
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  elements.forEach(el => observer.observe(el));
}

// ---- Timeline Reveal ----
function initTimelineReveal() {
  const items = document.querySelectorAll('.timeline-item');
  if (!items.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 120);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  items.forEach(el => observer.observe(el));
}

// ---- QR Code Generator ----
function generateQR(elementId, url, size = 160) {
  const el = document.getElementById(elementId);
  if (!el || typeof QRCode === 'undefined') return;
  el.innerHTML = '';
  new QRCode(el, {
    text: url,
    width: size,
    height: size,
    colorDark: '#1a1a1a',
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.M
  });
  const urlLabel = document.querySelector('.qr-url');
  if (urlLabel) urlLabel.textContent = url;
}

// ---- Lightbox ----
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  if (!lightbox || !lightboxImg) return;

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

// ---- Candle / Tribute ----
function initCandle() {
  const btn = document.getElementById('candle-btn');
  const display = document.getElementById('candles-display');
  const countEl = document.getElementById('candle-count');
  if (!btn || !display) return;

  const key = 'candles_' + window.location.pathname;
  let candles = parseInt(localStorage.getItem(key) || '0');
  let lit = localStorage.getItem(key + '_lit') === '1';

  function updateDisplay() {
    display.textContent = '🕯'.repeat(Math.min(candles, 20));
    if (countEl) countEl.textContent = candles + (candles === 1 ? ' lumanare aprinsa' : ' lumanari aprinse');
    btn.innerHTML = lit ? '🕯 Lumanare aprinsa' : '🕯 Aprinde o lumanare';
    btn.style.opacity = lit ? '0.6' : '1';
  }

  updateDisplay();

  btn.addEventListener('click', () => {
    if (!lit) {
      candles++;
      lit = true;
      localStorage.setItem(key, candles);
      localStorage.setItem(key + '_lit', '1');
      updateDisplay();
      // Flicker animation on button
      btn.style.animation = 'flicker 0.5s ease 3';
      setTimeout(() => btn.style.animation = '', 1500);
    }
  });
}

// Auto-init features if elements exist
document.addEventListener('DOMContentLoaded', () => {
  initLightbox();
  initCandle();
});
