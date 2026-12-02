/* ==========================================================================
   Tocadiscos con Aguja & Melodía Real, Oráculo Holográfico, Ruleta,
   Constelación y Buzón con Avión de Papel
   ========================================================================== */

(function () {
  function esc(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* ---- 1. Tocadiscos con Aguja y Melodía ---- */
  function initTurntable() {
    const list = document.getElementById('songs-list');
    const deck = document.getElementById('vinyl-deck');
    const labelEl = document.getElementById('vinyl-label');
    const eqBars = document.getElementById('eq-bars');
    const titleEl = document.getElementById('now-playing-title');
    const artistEl = document.getElementById('now-playing-artist');
    const noteEl = document.getElementById('now-playing-note');

    function renderSongs() {
      const songs = window.RinconData.load().songs || [];
      list.innerHTML = songs
        .map(
          (s) => `
          <button type="button" class="btn btn-secondary btn-sm song-pill" data-song-id="${s.id}">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
            <span>${esc(s.title)}</span>
          </button>`
        )
        .join('');

      list.querySelectorAll('.song-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-song-id');
          const song = window.RinconData.load().songs.find((x) => x.id === id);
          if (!song) return;

          list.querySelectorAll('.song-pill').forEach((b) => b.classList.remove('btn-primary'));
          btn.classList.add('btn-primary');

          deck.classList.add('is-playing');
          eqBars.classList.add('active');
          labelEl.textContent = song.title.slice(0, 6).toUpperCase();
          artistEl.textContent = song.artist;
          titleEl.textContent = song.title;
          noteEl.textContent = `"${song.note}"`;

          window.RinconSound && window.RinconSound.startMelody(song.chords || [261.63, 329.63, 392, 493.88]);
        });
      });
    }

    document.getElementById('stop-vinyl-btn').addEventListener('click', () => {
      deck.classList.remove('is-playing');
      eqBars.classList.remove('active');
      window.RinconSound && window.RinconSound.stopMelody();
    });

    const form = document.getElementById('add-song-form');
    document.getElementById('toggle-add-song').addEventListener('click', () => {
      form.style.display = form.style.display === 'none' ? 'block' : 'none';
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      window.RinconData.update((d) => {
        d.songs.push({
          id: 'sg' + Date.now(),
          title: document.getElementById('sg-title').value.trim(),
          artist: document.getElementById('sg-artist').value.trim(),
          note: document.getElementById('sg-note').value.trim(),
          chords: [293.66, 369.99, 440, 554.37, 440, 369.99]
        });
      });
      e.target.reset(); form.style.display = 'none';
      renderSongs();
      window.RinconSound && window.RinconSound.success();
      window.RinconUI && window.RinconUI.showToast('Disco agregado al tocadiscos.');
    });

    renderSongs();
  }

  /* ---- 2. Oráculo Holográfico (SVG sin emojis) ---- */
  const ORACLE_ICONS = {
    moon: '<svg width="46" height="46" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    butterfly: '<svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c-2-4-7-7-9-4s0 8 4 9c-2 2-1 6 2 5s3-4 3-4 0 3 3 4 4-3 2-5c4-1 6-6 4-9s-7 0-9 4z"/></svg>',
    sparkle: '<svg width="46" height="46" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 14.5 9.5 22 12 14.5 14.5 12 22 9.5 14.5 2 12 9.5 9.5"/></svg>',
    plane: '<svg width="46" height="46" viewBox="0 0 24 24" fill="currentColor"><path d="m22 2-7 20-4-9-9-4Z"/></svg>'
  };

  function initOracle() {
    const grid = document.getElementById('oracle-grid');
    const cards = window.RinconData.load().oracleCards || [];
    grid.innerHTML = cards
      .map(
        (c, i) => `
        <div class="oracle-card holo-tilt" tabindex="0" role="button">
          <div class="oracle-inner">
            <div class="oracle-face oracle-back">
              <span class="font-mono" style="font-size:0.72rem;">CARTA 0${i + 1}</span>
              <span>${ORACLE_ICONS[c.key] || ORACLE_ICONS.sparkle}</span>
              <span style="font-size:0.82rem; color:#e9d5ff;">Toca para revelar</span>
            </div>
            <div class="oracle-face oracle-front">
              <span class="sticker-tag" style="color:#6d28d9; border-color:#c4b5fd;">${esc(c.name)}</span>
              <p class="font-hand" style="font-size:1.38rem; line-height:1.3;">${esc(c.advice)}</p>
              <span style="color:#db2777;">${ORACLE_ICONS[c.key] || ORACLE_ICONS.sparkle}</span>
            </div>
          </div>
        </div>`
      )
      .join('');

    grid.querySelectorAll('.oracle-card').forEach((card) => {
      card.addEventListener('click', () => {
        card.classList.toggle('revealed');
        window.RinconSound && window.RinconSound.flip();
      });
    });
    window.RinconUI && window.RinconUI.initHoloTilt();
  }

  /* ---- 3. Ruleta Colorida ---- */
  function initWheel() {
    const canvas = document.getElementById('wheel-canvas');
    const ctx = canvas.getContext('2d');
    const resultEl = document.getElementById('wheel-result');
    const spinBtn = document.getElementById('spin-wheel-btn');

    const COLORS = ['#1e3a8a', '#7c3aed', '#db2777', '#4338ca', '#9333ea', '#e11d48', '#2563eb', '#6d28d9'];
    let angle = 0, spinning = false;

    function drawWheel() {
      const plans = window.RinconData.load().wheelPlans;
      const n = plans.length, arc = (Math.PI * 2) / n, cx = canvas.width / 2, cy = canvas.height / 2, r = cx - 8;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < n; i++) {
        const start = angle + i * arc, end = start + arc;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, start, end); ctx.closePath();
        ctx.fillStyle = COLORS[i % COLORS.length]; ctx.fill();
        ctx.strokeStyle = '#f8f5ff'; ctx.lineWidth = 2.2; ctx.stroke();

        ctx.save(); ctx.translate(cx, cy); ctx.rotate(start + arc / 2);
        ctx.textAlign = 'right'; ctx.fillStyle = '#fff'; ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
        const label = plans[i].length > 22 ? plans[i].slice(0, 20) + '…' : plans[i];
        ctx.fillText(label, r - 16, 4); ctx.restore();
      }
      ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2);
      ctx.fillStyle = '#fcd34d'; ctx.fill();
      ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 2.5; ctx.stroke();
    }

    spinBtn.addEventListener('click', () => {
      if (spinning) return;
      const plans = window.RinconData.load().wheelPlans;
      if (!plans.length) return;
      spinning = true; spinBtn.disabled = true;
      const startAngle = angle, extraTurns = (4 + Math.random() * 3) * Math.PI * 2, duration = 3400, startTime = performance.now();

      function tick(now) {
        const t = Math.min(1, (now - startTime) / duration);
        const ease = 1 - Math.pow(1 - t, 3);
        angle = startAngle + extraTurns * ease;
        drawWheel();
        if (t < 1) requestAnimationFrame(tick);
        else {
          spinning = false; spinBtn.disabled = false;
          const n = plans.length, arc = (Math.PI * 2) / n;
          const pointerAngle = ((-Math.PI / 2 - angle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
          resultEl.textContent = plans[Math.floor(pointerAngle / arc) % n];
          window.RinconSound && window.RinconSound.success();
          const rect = canvas.getBoundingClientRect();
          window.RinconUI && window.RinconUI.spawnButterflyBurst(rect.left + rect.width / 2, rect.top + 40);
        }
      }
      window.RinconSound && window.RinconSound.softClick();
      requestAnimationFrame(tick);
    });

    document.getElementById('add-plan-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('new-plan-input');
      const val = input.value.trim(); if (!val) return;
      window.RinconData.update((d) => d.wheelPlans.push(val));
      input.value = ''; drawWheel();
      window.RinconSound && window.RinconSound.chime();
      window.RinconUI && window.RinconUI.showToast('Plan a distancia añadido.');
    });

    drawWheel();
  }

  /* ---- 4. Constelación ---- */
  function initConstellation() {
    const canvas = document.getElementById('constellation-canvas');
    const ctx = canvas.getContext('2d');
    const statusEl = document.getElementById('constellation-status');
    const secretEl = document.getElementById('constellation-secret');

    const STAR_COORDS = [
      { x: 0.50, y: 0.34 }, { x: 0.38, y: 0.20 }, { x: 0.25, y: 0.30 },
      { x: 0.28, y: 0.50 }, { x: 0.50, y: 0.78 }, { x: 0.72, y: 0.50 },
      { x: 0.75, y: 0.30 }, { x: 0.62, y: 0.20 }, { x: 0.50, y: 0.34 }
    ];
    const bgStars = Array.from({ length: 65 }, () => ({ x: Math.random(), y: Math.random(), r: 0.8 + Math.random() * 1.6, a: 0.25 + Math.random() * 0.6 }));

    let nextIdx = window.RinconData.load().progress.constellationDone ? STAR_COORDS.length : 0;
    if (nextIdx >= STAR_COORDS.length) { statusEl.textContent = 'Constelación completada'; secretEl.style.display = 'block'; }

    function draw() {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      bgStars.forEach((s) => { ctx.fillStyle = `rgba(216, 180, 254, ${s.a})`; ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2); ctx.fill(); });

      if (nextIdx > 1) {
        ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 3; ctx.shadowColor = 'rgba(244, 114, 182, 0.75)'; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.moveTo(STAR_COORDS[0].x * W, STAR_COORDS[0].y * H);
        for (let i = 1; i < nextIdx; i++) ctx.lineTo(STAR_COORDS[i].x * W, STAR_COORDS[i].y * H);
        ctx.stroke(); ctx.shadowBlur = 0;
      }

      for (let i = 0; i < STAR_COORDS.length - 1; i++) {
        const pt = STAR_COORDS[i], px = pt.x * W, py = pt.y * H, isDone = i < nextIdx, isNext = i === nextIdx;
        if (isNext) {
          const halo = ctx.createRadialGradient(px, py, 2, px, py, 26);
          halo.addColorStop(0, 'rgba(244, 114, 182, 0.85)'); halo.addColorStop(1, 'rgba(244, 114, 182, 0)');
          ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(px, py, 26, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = isDone ? '#fcd34d' : isNext ? '#f472b6' : 'rgba(248, 245, 255, 0.65)';
        ctx.beginPath(); ctx.arc(px, py, isNext ? 8.5 : 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff9f2'; ctx.font = 'bold 12px monospace'; ctx.textAlign = 'center';
        ctx.fillText(String(i + 1), px, py - 13);
      }
      if (nextIdx === STAR_COORDS.length - 1) {
        const pt = STAR_COORDS[0]; ctx.fillStyle = '#f472b6'; ctx.font = 'bold 12px monospace'; ctx.textAlign = 'center';
        ctx.fillText('9 (cerrar)', pt.x * W, pt.y * H + 24);
      }
    }

    canvas.addEventListener('click', (e) => {
      if (nextIdx >= STAR_COORDS.length) return;
      const rect = canvas.getBoundingClientRect();
      const cx = ((e.clientX - rect.left) / rect.width) * canvas.width;
      const cy = ((e.clientY - rect.top) / rect.height) * canvas.height;
      const t = STAR_COORDS[nextIdx];
      if (Math.hypot(cx - t.x * canvas.width, cy - t.y * canvas.height) < 34) {
        nextIdx++; window.RinconSound && window.RinconSound.chime();
        if (nextIdx >= STAR_COORDS.length) {
          statusEl.textContent = 'Constelación completada'; secretEl.style.display = 'block';
          window.RinconSound && window.RinconSound.success();
          window.RinconUI && window.RinconUI.spawnButterflyBurst(e.clientX, e.clientY);
          window.RinconData.update((d) => { d.progress.constellationDone = true; });
          window.RinconUI && window.RinconUI.updateJourneyBar();
        } else statusEl.textContent = `Siguiente estrella: #${nextIdx + 1}`;
        draw();
      }
    });

    document.getElementById('constellation-reset').addEventListener('click', () => {
      nextIdx = 0; statusEl.textContent = 'Siguiente estrella: #1'; secretEl.style.display = 'none'; draw();
    });
    draw();
  }

  /* ---- 5. Buzón con Avión de Papel Volando ---- */
  function launchPaperPlane(fromEl, toEl) {
    const start = fromEl.getBoundingClientRect();
    const end = toEl.getBoundingClientRect();
    const plane = document.createElement('div');
    plane.style.cssText = `
      position: fixed; left: ${start.left + 60}px; top: ${start.top + 20}px;
      z-index: 200; pointer-events: none; color: #fcd34d;
      transition: transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.85s ease;
    `;
    plane.innerHTML = '<svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor"><path d="m22 2-7 20-4-9-9-4Z"/></svg>';
    document.body.appendChild(plane);

    requestAnimationFrame(() => {
      const dx = end.left + 80 - (start.left + 60);
      const dy = end.top + 40 - (start.top + 20);
      plane.style.transform = `translate(${dx}px, ${dy}px) rotate(12deg) scale(1.25)`;
      plane.style.opacity = '0';
    });
    setTimeout(() => plane.remove(), 900);
  }

  function renderStickyBoard() {
    const data = window.RinconData.load();
    const board = document.getElementById('sticky-board');
    if (!board) return;
    board.innerHTML = data.replyNotes
      .slice().reverse()
      .map(
        (note) => `
        <div class="sticky-note">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.4rem;">
            <strong class="font-hand" style="font-size:1.38rem; color:#6d28d9;">${esc(note.author)}</strong>
            <span class="font-mono" style="font-size:0.7rem; color:#6b5b95;">${esc(note.date)}</span>
          </div>
          <p style="font-size:0.92rem;">${esc(note.text)}</p>
        </div>`
      )
      .join('');
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTurntable();
    initOracle();
    initWheel();
    initConstellation();
    renderStickyBoard();

    const form = document.getElementById('reply-form');
    const board = document.getElementById('sticky-board');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const author = document.getElementById('reply-author').value.trim();
      const text = document.getElementById('reply-text').value.trim();
      if (!author || !text) return;

      launchPaperPlane(form, board);
      window.RinconData.update((d) => {
        d.replyNotes.push({
          id: 'r' + Date.now(),
          author, text,
          date: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })
        });
      });
      e.target.reset();
      setTimeout(renderStickyBoard, 320);
      window.RinconSound && window.RinconSound.success();
      window.RinconUI && window.RinconUI.showToast('Avión de papel enviado al muro.');
    });
  });
})();
