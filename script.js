// ── CUSTOM CURSOR ──────────────────────────────────────────
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

function animateCursor() {
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a,button,.tech-chip,.project-card,.service-card,.social-icon').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width        = '20px';
    cursor.style.height       = '20px';
    cursor.style.background   = 'var(--cyan)';
    ring.style.width          = '60px';
    ring.style.height         = '60px';
    ring.style.borderColor    = 'rgba(6,182,212,.5)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width        = '12px';
    cursor.style.height       = '12px';
    cursor.style.background   = 'var(--accent)';
    ring.style.width          = '40px';
    ring.style.height         = '40px';
    ring.style.borderColor    = 'rgba(139,92,246,.5)';
  });
});

// ── LOADER ────────────────────────────────────────────────
const prog = document.getElementById('loaderProgress');
const num  = document.getElementById('loaderNum');
let val = 0;

const interval = setInterval(() => {
  val += Math.random() * 4 + 1;
  if (val >= 100) { val = 100; clearInterval(interval); }
  prog.style.width  = val + '%';
  num.textContent   = String(Math.floor(val)).padStart(3, '0');
  if (val >= 100) setTimeout(startSite, 400);
}, 30);

function startSite() {
  gsap.to('#loader', {
    opacity: 0,
    duration: 0.8,
    ease: 'power2.inOut',
    onComplete: () => {
      document.getElementById('loader').style.display = 'none';
      initAnimations();
    }
  });
}

// ── MOBILE NAV ────────────────────────────────────────────
function toggleMobileNav() {
  document.getElementById('mobileNav').classList.toggle('open');
}
function closeMobileNav() {
  document.getElementById('mobileNav').classList.remove('open');
}

// expose to inline onclick attributes in HTML
window.toggleMobileNav = toggleMobileNav;
window.closeMobileNav  = closeMobileNav;

// ── PARTICLES ─────────────────────────────────────────────
function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx    = canvas.getContext('2d');

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = Array.from({ length: 80 }, () => ({
    x:     Math.random() * canvas.width,
    y:     Math.random() * canvas.height,
    r:     Math.random() * 1.5 + 0.3,
    vx:    (Math.random() - 0.5) * 0.3,
    vy:    (Math.random() - 0.5) * 0.3,
    alpha: Math.random() * 0.5 + 0.1,
    color: Math.random() > 0.5 ? '139,92,246' : '6,182,212'
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw particles
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0)            p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0)            p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
      ctx.fill();
    });

    // Connect nearby particles
    particles.forEach((a, i) => {
      particles.slice(i + 1).forEach(b => {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 100) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(139,92,246,${0.08 * (1 - d / 100)})`;
          ctx.lineWidth   = 0.5;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      });
    });

    requestAnimationFrame(draw);
  }
  draw();
}

// ── MAGNETIC BUTTONS ──────────────────────────────────────
function initMagnetic() {
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r  = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width  / 2);
      const dy = e.clientY - (r.top  + r.height / 2);
      gsap.to(btn, { x: dx * 0.3, y: dy * 0.3, duration: 0.3, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,.5)' });
    });
  });
}

// ── HERO PARALLAX ─────────────────────────────────────────
function initParallax() {
  document.addEventListener('mousemove', e => {
    const dx = e.clientX / window.innerWidth  - 0.5;
    const dy = e.clientY / window.innerHeight - 0.5;
    gsap.to('#heroParallax',  { x: dx *  20, y: dy *  10, duration: 1.0, ease: 'power2.out' });
    gsap.to('.hero-blob1',    { x: dx * -40, y: dy * -20, duration: 1.5, ease: 'power2.out' });
    gsap.to('.hero-blob2',    { x: dx *  30, y: dy *  15, duration: 1.5, ease: 'power2.out' });
  });
}

// ── COUNTER ANIMATION ─────────────────────────────────────
function animateCounters() {
  document.querySelectorAll('[data-target]').forEach(el => {
    const target = +el.dataset.target;
    gsap.fromTo(
      { val: 0 },
      { val: target },
      {
        duration: 2,
        ease: 'power2.out',
        onUpdate: function () {
          el.textContent = Math.floor(this.targets()[0].val) + '+';
        },
        scrollTrigger: { trigger: el, start: 'top 80%', once: true }
      }
    );
  });
}

// ── MAIN ANIMATIONS ───────────────────────────────────────
function initAnimations() {
  gsap.registerPlugin(ScrollTrigger, TextPlugin);

  initParticles();
  initParallax();
  initMagnetic();
  animateCounters();

  // Hero — badge + split-text chars
  gsap.fromTo('#heroBadge',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: 'power3.out' }
  );
  gsap.to('.char',       { y: 0, duration: 0.8, stagger: 0.03, delay: 0.5,  ease: 'power4.out' });
  gsap.to('#heroSub',    { opacity: 1, y: 0, duration: 0.8, delay: 1.2, ease: 'power3.out' });
  gsap.to('#heroActions',{ opacity: 1, y: 0, duration: 0.8, delay: 1.5, ease: 'power3.out' });
  gsap.to('#heroSocials',{ opacity: 1, y: 0, duration: 0.8, delay: 1.7, ease: 'power3.out' });
  gsap.to('#heroScroll', { opacity: 1,        duration: 1.0, delay: 2.2, ease: 'power3.out' });

  // Generic scroll reveals
  gsap.utils.toArray('.reveal').forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        delay: (i % 3) * 0.1,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      }
    );
  });

  // Service cards — staggered scale-up
  gsap.utils.toArray('.service-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 60, scale: 0.95 },
      {
        opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power3.out',
        delay: (i % 3) * 0.12,
        scrollTrigger: { trigger: card, start: 'top 88%', once: true }
      }
    );
  });

  // Blob scroll parallax
  gsap.to('.hero-blob1', {
    yPercent: -30, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 }
  });
  gsap.to('.hero-blob2', {
    yPercent: 20, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 }
  });

  // Floating blob loops
  gsap.to('.hero-blob1', { y: '-=20', repeat: -1, yoyo: true, duration: 4, ease: 'sine.inOut' });
  gsap.to('.hero-blob2', { y: '+=20', repeat: -1, yoyo: true, duration: 5, ease: 'sine.inOut' });

  // Navbar shrink on scroll
  ScrollTrigger.create({
    trigger: 'body',
    start: 'top -80px',
    onEnter:     () => { document.getElementById('navbar').style.padding = '14px 5%'; },
    onLeaveBack: () => { document.getElementById('navbar').style.padding = '20px 5%'; }
  });

  // Project card 3-D tilt
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width  - 0.5) *  10;
      const dy = ((e.clientY - r.top)  / r.height - 0.5) * -10;
      gsap.to(card, { rotateX: dy, rotateY: dx, transformPerspective: 800, duration: 0.4, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'elastic.out(1,.5)' });
    });
  });
}

// ── SMOOTH ANCHOR SCROLLING ───────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});
