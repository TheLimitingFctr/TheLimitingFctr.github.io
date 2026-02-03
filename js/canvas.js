/**
 * Constellation / Network Canvas Animation
 * Particle system with connecting lines — ship's sensor grid aesthetic
 */
(function () {
  'use strict';

  const canvas = document.getElementById('constellation-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  // Respect reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    canvas.style.display = 'none';
    return;
  }

  // --- Configuration ---
  const CONFIG = {
    particleColor: 'rgba(0, 212, 170, 0.6)',
    lineColor: 'rgba(0, 212, 170,',
    particleCount: getParticleCount(),
    maxDistance: 150,
    particleMinSize: 1,
    particleMaxSize: 2.5,
    speed: 0.3,
    parallaxFactor: 0.3,
  };

  function getParticleCount() {
    const w = window.innerWidth;
    if (w < 480) return 30;
    if (w < 768) return 50;
    if (w < 1200) return 80;
    return 110;
  }

  // --- State ---
  let particles = [];
  let width, height;
  let scrollY = 0;
  let animationId;
  let mouse = { x: -1000, y: -1000 };

  // --- Resize ---
  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const targetCount = getParticleCount();
    if (Math.abs(particles.length - targetCount) > 10) {
      initParticles(targetCount);
    }
  }

  // --- Particles ---
  function createParticle() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * CONFIG.speed,
      vy: (Math.random() - 0.5) * CONFIG.speed,
      size: CONFIG.particleMinSize + Math.random() * (CONFIG.particleMaxSize - CONFIG.particleMinSize),
      opacity: 0.3 + Math.random() * 0.5,
      pulseOffset: Math.random() * Math.PI * 2,
    };
  }

  function initParticles(count) {
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(createParticle());
    }
  }

  // --- Update ---
  function update(time) {
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      p.x += p.vx;
      p.y += p.vy;

      // Wrap around edges
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;

      // Gentle pulse
      p.currentOpacity = p.opacity * (0.7 + 0.3 * Math.sin(time * 0.001 + p.pulseOffset));
    }
  }

  // --- Draw ---
  function draw(time) {
    ctx.clearRect(0, 0, width, height);

    // Apply parallax offset
    const offsetY = scrollY * CONFIG.parallaxFactor;
    ctx.save();
    ctx.translate(0, -offsetY % height);

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONFIG.maxDistance) {
          const opacity = (1 - dist / CONFIG.maxDistance) * 0.15;
          ctx.strokeStyle = CONFIG.lineColor + opacity + ')';
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    // Mouse interaction lines
    for (let i = 0; i < particles.length; i++) {
      const dx = particles[i].x - mouse.x;
      const dy = particles[i].y - (mouse.y + offsetY);
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 200) {
        const opacity = (1 - dist / 200) * 0.25;
        ctx.strokeStyle = CONFIG.lineColor + opacity + ')';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y + offsetY);
        ctx.stroke();
      }
    }

    // Draw particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = CONFIG.lineColor + p.currentOpacity + ')';
      ctx.fill();

      // Glow effect on brighter particles
      if (p.size > 2) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = CONFIG.lineColor + (p.currentOpacity * 0.08) + ')';
        ctx.fill();
      }
    }

    ctx.restore();
  }

  // --- Animation Loop ---
  function loop(time) {
    update(time);
    draw(time);
    animationId = requestAnimationFrame(loop);
  }

  // --- Events ---
  let resizeTimeout;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(resize, 200);
  });

  window.addEventListener('scroll', function () {
    scrollY = window.pageYOffset || document.documentElement.scrollTop;
  }, { passive: true });

  window.addEventListener('mousemove', function (e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  // --- Init ---
  resize();
  initParticles(CONFIG.particleCount);
  loop(0);
})();
