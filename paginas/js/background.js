/* ==========================================================================
   Fondo Dinámico Enriquecido: Auroras Índigo/Morado, Estrellas Fugaces,
   Constelación de Cursor, Mariposas Luminosas & Estelas
   ========================================================================== */

(function (global) {
  function initDynamicBackground() {
    const canvas = document.getElementById('dynamic-bg');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999, lastX: -9999, lastY: -9999 };
    const stars = [], butterflies = [], trailParticles = [], shootingStars = [], clickRings = [];

    function isLavender() { return document.documentElement.getAttribute('data-theme') === 'lavender'; }

    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function populate() {
      stars.length = 0;
      const starCount = Math.min(115, Math.max(55, Math.floor((W * H) / 12000)));
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: 0.7 + Math.random() * 2.2,
          phase: Math.random() * Math.PI * 2,
          speed: 0.015 + Math.random() * 0.025,
          tint: i % 5 === 0 ? 'gold' : i % 3 === 0 ? 'rose' : 'violet'
        });
      }

      butterflies.length = 0;
      const bfCount = Math.min(14, Math.max(7, Math.floor(W / 125)));
      for (let i = 0; i < bfCount; i++) {
        butterflies.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.7,
          vy: -0.25 - Math.random() * 0.45,
          wingPhase: Math.random() * Math.PI * 2,
          size: 7 + Math.random() * 6,
          palette: i % 3 === 0 ? '#f472b6' : i % 2 === 0 ? '#a78bfa' : '#fcd34d'
        });
      }
    }

    window.addEventListener('resize', () => { resize(); populate(); });

    window.addEventListener('pointermove', (e) => {
      mouse.x = e.clientX; mouse.y = e.clientY;
      if (Math.hypot(mouse.x - mouse.lastX, mouse.y - mouse.lastY) > 9) {
        mouse.lastX = mouse.x; mouse.lastY = mouse.y;
        const colors = ['#a78bfa', '#f472b6', '#fcd34d', '#5eead4'];
        trailParticles.push({
          x: mouse.x + (Math.random() - 0.5) * 8,
          y: mouse.y + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 1.0,
          vy: -0.35 - Math.random() * 0.75,
          size: 2 + Math.random() * 2.6,
          life: 1,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    });

    window.addEventListener('pointerdown', (e) => {
      clickRings.push({ x: e.clientX, y: e.clientY, r: 6, alpha: 0.75 });
      const colors = ['#a78bfa', '#f472b6', '#fcd34d', '#5eead4'];
      for (let i = 0; i < 10; i++) {
        const ang = (Math.PI * 2 * i) / 10 + Math.random() * 0.25;
        const spd = 1.5 + Math.random() * 2.0;
        trailParticles.push({
          x: e.clientX, y: e.clientY,
          vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
          size: 2.5 + Math.random() * 2, life: 1, color: colors[i % colors.length]
        });
      }
    });

    function drawAuroraWaves(t, day) {
      const ribbons = day
        ? [
            { y: H * 0.24, amp: 46, freq: 0.0022, spd: 0.45, color: 'rgba(139, 92, 246, 0.14)' },
            { y: H * 0.64, amp: 55, freq: 0.0018, spd: -0.35, color: 'rgba(244, 114, 182, 0.12)' }
          ]
        : [
            { y: H * 0.22, amp: 54, freq: 0.0022, spd: 0.42, color: 'rgba(139, 92, 246, 0.18)' },
            { y: H * 0.48, amp: 65, freq: 0.0016, spd: -0.32, color: 'rgba(29, 53, 115, 0.34)' },
            { y: H * 0.76, amp: 50, freq: 0.0025, spd: 0.48, color: 'rgba(244, 114, 182, 0.12)' }
          ];
      for (const r of ribbons) {
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 26) {
          const y = r.y + Math.sin(x * r.freq + t * r.spd) * r.amp + Math.cos(x * r.freq * 0.5 - t * 0.25) * (r.amp * 0.45);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fillStyle = r.color;
        ctx.fill();
      }
    }

    function drawButterfly(b) {
      b.wingPhase += 0.13;
      const flap = 0.42 + 0.58 * Math.abs(Math.sin(b.wingPhase));
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(Math.atan2(b.vy, b.vx) * 0.25);
      ctx.globalAlpha = isLavender() ? 0.5 : 0.68;
      ctx.fillStyle = b.palette;
      ctx.beginPath();
      ctx.ellipse(-b.size * 0.55 * flap, -b.size * 0.2, b.size * 0.72 * flap, b.size * 0.52, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(b.size * 0.55 * flap, -b.size * 0.2, b.size * 0.72 * flap, b.size * 0.52, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff9f2';
      ctx.beginPath(); ctx.arc(0, 0, 1.9, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function frame(now) {
      const t = now * 0.001;
      const day = isLavender();
      ctx.clearRect(0, 0, W, H);
      drawAuroraWaves(t, day);

      for (const s of stars) {
        s.phase += s.speed;
        const alpha = (0.35 + 0.65 * Math.sin(s.phase)) * (day ? 0.35 : 0.88);
        ctx.fillStyle = s.tint === 'gold' ? `rgba(252, 211, 77, ${alpha})` : s.tint === 'rose' ? `rgba(244, 114, 182, ${alpha})` : `rgba(216, 180, 254, ${alpha})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();

        const dMouse = Math.hypot(s.x - mouse.x, s.y - mouse.y);
        if (dMouse < 130 && !day) {
          ctx.strokeStyle = `rgba(196, 181, 253, ${(1 - dMouse / 130) * 0.26})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }

      if (!day && Math.random() < 0.008 && shootingStars.length < 2) {
        shootingStars.push({ x: Math.random() * W * 0.8, y: Math.random() * H * 0.35, vx: 8.5 + Math.random() * 5, vy: 3.5 + Math.random() * 2.5, life: 1 });
      }
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const sh = shootingStars[i];
        sh.x += sh.vx; sh.y += sh.vy; sh.life -= 0.024;
        ctx.strokeStyle = `rgba(252, 211, 77, ${Math.max(0, sh.life)})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(sh.x, sh.y); ctx.lineTo(sh.x - sh.vx * 4.5, sh.y - sh.vy * 4.5); ctx.stroke();
        if (sh.life <= 0) shootingStars.splice(i, 1);
      }

      for (const b of butterflies) {
        b.x += b.vx + Math.sin(t + b.wingPhase * 0.1) * 0.35;
        b.y += b.vy;
        const dx = mouse.x - b.x, dy = mouse.y - b.y, d = Math.hypot(dx, dy);
        if (d < 160 && d > 20) { b.x += (dx / d) * 0.72; b.y += (dy / d) * 0.72; }
        if (b.y < -30) { b.y = H + 30; b.x = Math.random() * W; }
        if (b.x < -30) b.x = W + 30;
        if (b.x > W + 30) b.x = -30;
        drawButterfly(b);
      }

      for (let i = trailParticles.length - 1; i >= 0; i--) {
        const p = trailParticles[i];
        p.x += p.vx; p.y += p.vy; p.life -= 0.028;
        ctx.save(); ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        if (p.life <= 0) trailParticles.splice(i, 1);
      }

      for (let i = clickRings.length - 1; i >= 0; i--) {
        const cr = clickRings[i];
        cr.r += 3.4; cr.alpha *= 0.92;
        ctx.strokeStyle = `rgba(244, 114, 182, ${cr.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(cr.x, cr.y, cr.r, 0, Math.PI * 2); ctx.stroke();
        if (cr.alpha < 0.02) clickRings.splice(i, 1);
      }

      requestAnimationFrame(frame);
    }

    resize();
    populate();
    requestAnimationFrame(frame);
  }

  document.addEventListener('DOMContentLoaded', initDynamicBackground);
})(window);
