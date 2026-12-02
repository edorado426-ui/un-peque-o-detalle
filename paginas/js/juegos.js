/* ==========================================================================
   5 Dinámicas de Juego: Salto con Mascota, Burbujas, Memorama, Sopa, Dilemas
   (Cero emojis Unicode — todo con Canvas o SVG)
   ========================================================================== */

(function () {
  function initTabs() {
    const btns = document.querySelectorAll('[data-game-tab]');
    const panels = document.querySelectorAll('.game-panel');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-game-tab');
        btns.forEach((b) => b.classList.toggle('active', b === btn));
        panels.forEach((p) => p.classList.toggle('active', p.id === `panel-${target}`));
        window.RinconSound && window.RinconSound.softClick();
      });
    });
  }

  /* ========================================================================
     1. SALTO CON MASCOTA (Estela brillante & popups +pts)
     ======================================================================== */
  function initPetRunner() {
    const canvas = document.getElementById('runner-canvas');
    const ctx = canvas.getContext('2d');
    const scoreEl = document.getElementById('run-score');
    const bestEl = document.getElementById('run-best');
    const startBtn = document.getElementById('run-start-btn');
    const phraseBox = document.getElementById('run-phrase-toast');
    const phraseText = document.getElementById('run-phrase-text');

    const W = canvas.width, H = canvas.height, GROUND_Y = H - 56;
    const data = window.RinconData.load();
    document.getElementById('runner-pet-name').textContent = data.pet.name || 'Nube';

    let best = data.progress.runnerBest || 0;
    bestEl.textContent = String(best);
    let raf = null, running = false, score = 0, speed = 5.2, frameCount = 0;

    const pet = { x: 110, y: GROUND_Y, vy: 0, jumpsLeft: 2, radius: 22 };
    const obstacles = [], collectibles = [], puffs = [], popups = [];

    function drawBackgroundHills(offset) {
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, '#09102a');
      grad.addColorStop(1, '#2d1a5a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = 'rgba(252, 211, 77, 0.2)';
      ctx.beginPath(); ctx.arc(W - 110, 76, 42, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath(); ctx.arc(W - 110, 76, 26, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#18245c';
      ctx.beginPath(); ctx.moveTo(0, GROUND_Y);
      for (let x = 0; x <= W; x += 40) ctx.lineTo(x, GROUND_Y - 34 - Math.sin((x + offset * 0.4) * 0.012) * 24);
      ctx.lineTo(W, GROUND_Y); ctx.fill();

      ctx.fillStyle = '#3b1d6e'; ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
      ctx.fillStyle = '#a78bfa'; ctx.fillRect(0, GROUND_Y, W, 3);
    }

    function drawPetCharacter(species) {
      const x = pet.x, y = pet.y - pet.radius;
      ctx.save(); ctx.translate(x, y);

      const shadowScale = Math.max(0.35, 1 - (GROUND_Y - pet.y) / 180);
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath(); ctx.ellipse(0, GROUND_Y - y + 4, 22 * shadowScale, 6 * shadowScale, 0, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = species === 'dog' ? '#c08457' : '#f3e8ff';
      if (species === 'bunny') {
        ctx.beginPath(); ctx.ellipse(-8, -26, 6, 16, -0.1, 0, Math.PI * 2); ctx.ellipse(8, -26, 6, 16, 0.1, 0, Math.PI * 2); ctx.fill();
      } else if (species === 'dog') {
        ctx.beginPath(); ctx.ellipse(-18, -2, 7, 13, 0.25, 0, Math.PI * 2); ctx.ellipse(18, -2, 7, 13, -0.25, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(-16, -8); ctx.lineTo(-12, -26); ctx.lineTo(-2, -16);
        ctx.moveTo(16, -8); ctx.lineTo(12, -26); ctx.lineTo(2, -16);
        ctx.fill();
      }

      ctx.fillStyle = species === 'dog' ? '#f5d0a9' : '#f5ebff';
      ctx.beginPath(); ctx.arc(0, 0, 21, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#8b5cf6'; ctx.fillRect(-14, 11, 28, 6);
      ctx.fillStyle = '#1e1b4b';
      ctx.beginPath(); ctx.arc(7, -4, 3.2, 0, Math.PI * 2); ctx.arc(-5, -4, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f472b6';
      ctx.beginPath(); ctx.arc(12, 2, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function jump() {
      if (!running || pet.jumpsLeft <= 0) return;
      pet.vy = -12.8;
      pet.jumpsLeft--;
      window.RinconSound && window.RinconSound.jump();
      for (let i = 0; i < 7; i++) {
        puffs.push({ x: pet.x, y: pet.y, vx: -2 - Math.random() * 2.2, vy: (Math.random() - 0.5) * 2.2, life: 1, color: i % 2 ? '#fcd34d' : '#f472b6' });
      }
    }

    function startRunner() {
      cancelAnimationFrame(raf);
      running = true; score = 0; speed = 5.2; frameCount = 0;
      pet.y = GROUND_Y; pet.vy = 0; pet.jumpsLeft = 2;
      obstacles.length = 0; collectibles.length = 0; puffs.length = 0; popups.length = 0;
      scoreEl.textContent = '0'; startBtn.textContent = 'Reiniciar carrera';
      loop();
    }

    function loop() {
      if (!running) return;
      frameCount++;
      speed = Math.min(9.8, 5.2 + score * 0.08);
      const species = window.RinconData.load().pet.species || 'cat';

      drawBackgroundHills(frameCount * 2);

      pet.vy += 0.62; pet.y += pet.vy;
      if (pet.y >= GROUND_Y) { pet.y = GROUND_Y; pet.vy = 0; pet.jumpsLeft = 2; }

      if (frameCount % 80 === 0) obstacles.push({ x: W + 30, w: 28, h: 32 + Math.random() * 22 });
      if (frameCount % 50 === 0) {
        collectibles.push({ x: W + 25, y: GROUND_Y - 56 - Math.random() * 96, type: Math.random() > 0.76 ? 'letter' : 'star' });
      }

      for (let i = obstacles.length - 1; i >= 0; i--) {
        const ob = obstacles[i]; ob.x -= speed;
        ctx.fillStyle = '#1e1b4b'; ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(ob.x, GROUND_Y - ob.h, ob.w, ob.h, 8); ctx.fill(); ctx.stroke();

        if (pet.x + 14 > ob.x && pet.x - 14 < ob.x + ob.w && pet.y > GROUND_Y - ob.h + 4) {
          running = false;
          window.RinconSound && window.RinconSound.bump();
          drawPetCharacter(species);
          ctx.fillStyle = 'rgba(9, 15, 36, 0.75)'; ctx.fillRect(0, 0, W, H);
          ctx.fillStyle = '#fff9f2'; ctx.font = 'bold 28px Georgia, serif'; ctx.textAlign = 'center';
          ctx.fillText(`Buen intento · Hiciste ${score} puntos`, W / 2, H / 2 - 10);
          ctx.fillStyle = '#fcd34d'; ctx.font = '16px "Plus Jakarta Sans", sans-serif';
          ctx.fillText('Pulsa "Reiniciar carrera" para volver a saltar', W / 2, H / 2 + 24);
          return;
        }
        if (ob.x + ob.w < -20) obstacles.splice(i, 1);
      }

      for (let i = collectibles.length - 1; i >= 0; i--) {
        const col = collectibles[i]; col.x -= speed;
        if (col.type === 'letter') {
          ctx.fillStyle = '#f472b6'; ctx.fillRect(col.x - 13, col.y - 9, 26, 18);
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6; ctx.strokeRect(col.x - 13, col.y - 9, 26, 18);
          ctx.beginPath(); ctx.moveTo(col.x - 13, col.y - 9); ctx.lineTo(col.x, col.y + 1); ctx.lineTo(col.x + 13, col.y - 9); ctx.stroke();
        } else {
          ctx.fillStyle = '#fcd34d'; ctx.beginPath(); ctx.arc(col.x, col.y, 9, 0, Math.PI * 2); ctx.fill();
        }

        if (Math.hypot(pet.x - col.x, pet.y - pet.radius - col.y) < 35) {
          const gain = col.type === 'letter' ? 3 : 1;
          score += gain; scoreEl.textContent = String(score);
          popups.push({ x: col.x, y: col.y, text: `+${gain}`, life: 1, color: col.type === 'letter' ? '#f472b6' : '#fcd34d' });

          if (col.type === 'letter') {
            const notes = window.RinconData.load().jarNotes;
            if (notes.length) {
              phraseBox.style.display = 'block';
              phraseText.textContent = `"${notes[Math.floor(Math.random() * notes.length)].text}"`;
            }
            window.RinconSound && window.RinconSound.chime();
          } else {
            window.RinconSound && window.RinconSound.pop();
          }

          if (score > best) {
            best = score; bestEl.textContent = String(best);
            window.RinconData.update((d) => { d.progress.runnerBest = best; });
            window.RinconUI && window.RinconUI.updateJourneyBar();
          }
          collectibles.splice(i, 1);
          continue;
        }
        if (col.x < -30) collectibles.splice(i, 1);
      }

      for (let i = puffs.length - 1; i >= 0; i--) {
        const pf = puffs[i]; pf.x += pf.vx; pf.y += pf.vy; pf.life -= 0.05;
        ctx.globalAlpha = Math.max(0, pf.life);
        ctx.fillStyle = pf.color; ctx.beginPath(); ctx.arc(pf.x, pf.y, 4, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
        if (pf.life <= 0) puffs.splice(i, 1);
      }

      for (let i = popups.length - 1; i >= 0; i--) {
        const pp = popups[i]; pp.y -= 1.5; pp.life -= 0.03;
        ctx.globalAlpha = Math.max(0, pp.life);
        ctx.fillStyle = pp.color; ctx.font = 'bold 18px monospace'; ctx.textAlign = 'center';
        ctx.fillText(pp.text, pp.x, pp.y);
        ctx.globalAlpha = 1;
        if (pp.life <= 0) popups.splice(i, 1);
      }

      drawPetCharacter(species);
      raf = requestAnimationFrame(loop);
    }

    canvas.addEventListener('pointerdown', jump);
    window.addEventListener('keydown', (e) => {
      if ((e.code === 'Space' || e.code === 'ArrowUp') && document.getElementById('panel-runner').classList.contains('active') && running) {
        e.preventDefault(); jump();
      }
    });

    startBtn.addEventListener('click', startRunner);
    drawBackgroundHills(0);
    drawPetCharacter(data.pet.species || 'cat');
    ctx.fillStyle = '#fff9f2'; ctx.font = 'bold 24px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('Pulsa "Iniciar carrera" para correr con tu mascota', W / 2, H / 2 - 20);
  }

  /* ========================================================================
     2. BURBUJAS & DESTELLOS (Con textos flotantes de combo)
     ======================================================================== */
  function initBubblePopper() {
    const canvas = document.getElementById('bubbles-canvas');
    const ctx = canvas.getContext('2d');
    const scoreEl = document.getElementById('bub-score');
    const comboEl = document.getElementById('bub-combo');
    const timeEl = document.getElementById('bub-time');
    const bestEl = document.getElementById('bub-best');
    const startBtn = document.getElementById('bub-start-btn');
    const rewardEl = document.getElementById('bub-reward');

    const W = canvas.width, H = canvas.height;
    let raf = null, timerInt = null, running = false, score = 0, combo = 1, lastPopTime = 0, timeLeft = 30;
    let best = window.RinconData.load().progress.bubbleBest || 0;
    bestEl.textContent = String(best);
    if (best >= 15) rewardEl.style.display = 'block';

    const bubbles = [], bursts = [], labels = [];

    function spawnBubble() {
      const colors = ['#a78bfa', '#f472b6', '#60a5fa', '#fcd34d', '#5eead4'];
      const isGold = Math.random() > 0.85;
      bubbles.push({
        x: 45 + Math.random() * (W - 90), y: H + 30,
        r: isGold ? 20 : 22 + Math.random() * 16, vy: 1.5 + Math.random() * 2.1, wobble: Math.random() * Math.PI * 2,
        color: isGold ? '#fcd34d' : colors[Math.floor(Math.random() * colors.length)], pts: isGold ? 3 : 1
      });
    }

    function drawIdle(msg) {
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, '#0f1742'); grad.addColorStop(1, '#3b1c69');
      ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#fff9f2'; ctx.font = 'bold 26px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText(msg, W / 2, H / 2);
    }

    function startRound() {
      cancelAnimationFrame(raf); clearInterval(timerInt);
      running = true; score = 0; combo = 1; timeLeft = 30;
      bubbles.length = 0; bursts.length = 0; labels.length = 0;
      scoreEl.textContent = '0'; comboEl.textContent = 'x1'; timeEl.textContent = '30s';

      timerInt = setInterval(() => {
        timeLeft--; timeEl.textContent = timeLeft + 's';
        if (timeLeft <= 0) {
          running = false; clearInterval(timerInt);
          drawIdle(`Fin de ronda · Hiciste ${score} puntos`);
          window.RinconSound && window.RinconSound.success();
        }
      }, 1000);
      loop();
    }

    function loop() {
      if (!running) return;
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, '#0f1742'); grad.addColorStop(1, '#3b1c69');
      ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

      if (Math.random() < 0.08 && bubbles.length < 15) spawnBubble();

      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i]; b.wobble += 0.05; b.y -= b.vy; b.x += Math.sin(b.wobble) * 0.9;
        ctx.save(); ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = b.color + '44'; ctx.fill();
        ctx.lineWidth = 2.5; ctx.strokeStyle = b.color; ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.arc(b.x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        if (b.y < -40) bubbles.splice(i, 1);
      }

      for (let i = bursts.length - 1; i >= 0; i--) {
        const p = bursts[i]; p.x += p.vx; p.y += p.vy; p.life -= 0.045;
        ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
        if (p.life <= 0) bursts.splice(i, 1);
      }

      for (let i = labels.length - 1; i >= 0; i--) {
        const lb = labels[i]; lb.y -= 1.4; lb.life -= 0.03;
        ctx.globalAlpha = Math.max(0, lb.life); ctx.fillStyle = lb.color;
        ctx.font = 'bold 17px monospace'; ctx.textAlign = 'center';
        ctx.fillText(lb.text, lb.x, lb.y);
        ctx.globalAlpha = 1;
        if (lb.life <= 0) labels.splice(i, 1);
      }

      raf = requestAnimationFrame(loop);
    }

    canvas.addEventListener('pointerdown', (e) => {
      if (!running) return;
      const rect = canvas.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * W;
      const py = ((e.clientY - rect.top) / rect.height) * H;

      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        if (Math.hypot(px - b.x, py - b.y) <= b.r + 10) {
          const now = performance.now();
          combo = now - lastPopTime < 900 ? Math.min(4, combo + 1) : 1;
          lastPopTime = now;
          const total = b.pts * combo;
          score += total; scoreEl.textContent = String(score); comboEl.textContent = 'x' + combo;
          labels.push({ x: b.x, y: b.y, text: combo > 1 ? `+${total} x${combo}` : `+${total}`, life: 1, color: b.color });

          for (let k = 0; k < 10; k++) {
            const ang = (Math.PI * 2 * k) / 10;
            bursts.push({ x: b.x, y: b.y, vx: Math.cos(ang) * 3.2, vy: Math.sin(ang) * 3.2, life: 1, color: b.color });
          }

          window.RinconSound && window.RinconSound.pop();
          bubbles.splice(i, 1);
          if (score > best) {
            best = score; bestEl.textContent = String(best);
            window.RinconData.update((d) => { d.progress.bubbleBest = best; });
            window.RinconUI && window.RinconUI.updateJourneyBar();
          }
          if (score >= 15 && rewardEl.style.display === 'none') {
            rewardEl.style.display = 'block'; window.RinconSound && window.RinconSound.chime();
          }
          break;
        }
      }
    });

    startBtn.addEventListener('click', startRound);
    drawIdle('Pulsa "Jugar ronda" para reventar burbujas');
  }

  /* ========================================================================
     3. MEMORAMA (Sin emojis — SVG puros)
     ======================================================================== */
  const MEMORY_ITEMS = [
    { id: 'butterfly', label: 'Mariposa', svg: '<svg width="32" height="32" viewBox="0 0 24 24" fill="#f472b6"><path d="M12 12c-2-4-7-7-9-4s0 8 4 9c-2 2-1 6 2 5s3-4 3-4 0 3 3 4 4-3 2-5c4-1 6-6 4-9s-7 0-9 4z"/></svg>' },
    { id: 'cat', label: 'Michi', svg: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" stroke-width="1.8"><path d="M4 10V4l4 3h8l4-3v6a8 8 0 0 1-16 0Z"/><circle cx="9" cy="11" r="1"/><circle cx="15" cy="11" r="1"/></svg>' },
    { id: 'vinyl', label: 'Vinilo', svg: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1e3a8a" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/></svg>' },
    { id: 'moon', label: 'Luna', svg: '<svg width="32" height="32" viewBox="0 0 24 24" fill="#fcd34d"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>' },
    { id: 'flower', label: 'Flor', svg: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#db2777" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="5" r="2.5"/><circle cx="19" cy="12" r="2.5"/><circle cx="12" cy="19" r="2.5"/><circle cx="5" cy="12" r="2.5"/></svg>' },
    { id: 'plane', label: 'Vuelo', svg: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#6d28d9" stroke-width="1.8"><path d="m22 2-7 20-4-9-9-4Z"/></svg>' },
    { id: 'star', label: 'Estrella', svg: '<svg width="32" height="32" viewBox="0 0 24 24" fill="#a78bfa"><polygon points="12 2 15 9 22 9.5 17 14.5 18.5 22 12 18 5.5 22 7 14.5 2 9.5 9 9"/></svg>' },
    { id: 'heart', label: 'Carta', svg: '<svg width="32" height="32" viewBox="0 0 24 24" fill="#fb7185"><path d="M12 21s-7-4.4-9.3-8.3C.9 9.6 2.5 5.5 6.3 4.7c2.2-.5 4.2.5 5.7 2.1 1.5-1.6 3.5-2.6 5.7-2.1 3.8.8 5.4 4.9 3.6 8C19 16.6 12 21 12 21z"/></svg>' }
  ];

  function initMemoryGame() {
    const board = document.getElementById('memory-board');
    const movesEl = document.getElementById('mem-moves');
    const pairsEl = document.getElementById('mem-pairs');
    const timeEl = document.getElementById('mem-time');
    const rewardEl = document.getElementById('mem-reward');
    let first = null, second = null, lock = false, moves = 0, matched = 0, sec = 0, timer = null;

    function fmt(s) { return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }

    function reset() {
      clearInterval(timer); timer = null; first = null; second = null; lock = false; moves = 0; matched = 0; sec = 0;
      movesEl.textContent = '0'; pairsEl.textContent = '0/8'; timeEl.textContent = '00:00';
      rewardEl.style.display = window.RinconData.load().progress.memoryWon ? 'block' : 'none';

      const deck = [...MEMORY_ITEMS, ...MEMORY_ITEMS].sort(() => Math.random() - 0.5);
      board.innerHTML = '';
      deck.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'mem-card'; card.dataset.id = item.id;
        card.innerHTML = `
          <div class="mem-inner">
            <div class="mem-face mem-back">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="#fcd34d"><polygon points="12 2 15 9 22 9.5 17 14.5 18.5 22 12 18 5.5 22 7 14.5 2 9.5 9 9"/></svg>
            </div>
            <div class="mem-face mem-front">${item.svg}<span style="font-size:0.74rem; font-weight:700;">${item.label}</span></div>
          </div>`;
        card.addEventListener('click', () => {
          if (lock || card.classList.contains('flipped') || card.classList.contains('matched')) return;
          if (!timer) timer = setInterval(() => { sec++; timeEl.textContent = fmt(sec); }, 1000);
          card.classList.add('flipped');
          window.RinconSound && window.RinconSound.flip();

          if (!first) { first = card; return; }
          second = card; moves++; movesEl.textContent = String(moves); lock = true;

          if (first.dataset.id === second.dataset.id) {
            first.classList.add('matched'); second.classList.add('matched');
            matched++; pairsEl.textContent = `${matched}/8`;
            window.RinconSound && window.RinconSound.chime();
            first = null; second = null; lock = false;
            if (matched === 8) {
              clearInterval(timer); rewardEl.style.display = 'block';
              window.RinconSound && window.RinconSound.success();
              const r = board.getBoundingClientRect();
              window.RinconUI && window.RinconUI.spawnButterflyBurst(r.left + r.width / 2, r.top + 120);
              window.RinconData.update((d) => { d.progress.memoryWon = true; });
              window.RinconUI && window.RinconUI.updateJourneyBar();
            }
          } else {
            setTimeout(() => {
              first.classList.remove('flipped'); second.classList.remove('flipped');
              first = null; second = null; lock = false;
            }, 680);
          }
        });
        board.appendChild(card);
      });
    }
    document.getElementById('mem-reset').addEventListener('click', reset);
    reset();
  }

  /* ========================================================================
     4. SOPA DE PALABRAS
     ======================================================================== */
  function initWordSearch() {
    const gridEl = document.getElementById('ws-grid');
    const wordListEl = document.getElementById('ws-word-list');
    const notesEl = document.getElementById('ws-notes-unlocked');
    const countEl = document.getElementById('ws-found-count');
    const SIZE = 10;
    const DIRS = [[0, 1], [1, 0], [1, 1], [0, -1], [-1, 0]];
    let wordsData = [], matrix = [], foundWords = new Set(), foundCells = new Set(), startCell = null, activeLine = [], dragging = false;

    function build() {
      wordsData = window.RinconData.load().wordSearchWords.slice(0, 6);
      foundWords.clear(); foundCells.clear(); notesEl.innerHTML = '';
      matrix = Array.from({ length: SIZE }, () => Array(SIZE).fill(''));

      for (const item of wordsData) {
        const w = item.word.toUpperCase();
        let placed = false;
        for (let t = 0; t < 180 && !placed; t++) {
          const [dr, dc] = DIRS[Math.floor(Math.random() * DIRS.length)];
          const r0 = Math.floor(Math.random() * SIZE), c0 = Math.floor(Math.random() * SIZE);
          const rE = r0 + dr * (w.length - 1), cE = c0 + dc * (w.length - 1);
          if (rE < 0 || rE >= SIZE || cE < 0 || cE >= SIZE) continue;
          let ok = true;
          for (let k = 0; k < w.length; k++) {
            const cell = matrix[r0 + dr * k][c0 + dc * k];
            if (cell !== '' && cell !== w[k]) { ok = false; break; }
          }
          if (ok) {
            for (let k = 0; k < w.length; k++) matrix[r0 + dr * k][c0 + dc * k] = w[k];
            placed = true;
          }
        }
      }
      const alpha = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
      for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) if (!matrix[r][c]) matrix[r][c] = alpha[Math.floor(Math.random() * alpha.length)];
      renderGrid(); renderPills();
    }

    function renderGrid() {
      gridEl.innerHTML = '';
      for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
          const el = document.createElement('div');
          el.className = 'ws-cell' + (foundCells.has(`${r},${c}`) ? ' found' : '');
          el.dataset.r = r; el.dataset.c = c; el.textContent = matrix[r][c];
          gridEl.appendChild(el);
        }
      }
    }

    function renderPills() {
      countEl.textContent = `${foundWords.size}/${wordsData.length}`;
      wordListEl.innerHTML = wordsData.map((w) => `<span class="ws-word-pill ${foundWords.has(w.word.toUpperCase()) ? 'found' : ''}">${w.word.toUpperCase()}</span>`).join('');
    }

    function lineBetween(a, b) {
      const dr = b.r - a.r, dc = b.c - a.c, steps = Math.max(Math.abs(dr), Math.abs(dc));
      if (steps === 0) return [a];
      if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return [a];
      const out = [];
      for (let i = 0; i <= steps; i++) out.push({ r: a.r + Math.sign(dr) * i, c: a.c + Math.sign(dc) * i });
      return out;
    }

    function markSelecting(line) {
      gridEl.querySelectorAll('.ws-cell').forEach((el) => el.classList.remove('selecting'));
      line.forEach((p) => {
        const el = gridEl.querySelector(`.ws-cell[data-r="${p.r}"][data-c="${p.c}"]`);
        if (el) el.classList.add('selecting');
      });
    }

    function cellAt(e) {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (!el || !el.classList.contains('ws-cell')) return null;
      return { r: Number(el.dataset.r), c: Number(el.dataset.c) };
    }

    gridEl.addEventListener('pointerdown', (e) => {
      const pos = cellAt(e); if (!pos) return;
      dragging = true; startCell = pos; activeLine = [pos]; markSelecting(activeLine);
    });
    window.addEventListener('pointermove', (e) => {
      if (!dragging || !startCell) return;
      const pos = cellAt(e); if (!pos) return;
      activeLine = lineBetween(startCell, pos); markSelecting(activeLine);
    });
    window.addEventListener('pointerup', () => {
      if (!dragging) return; dragging = false;
      const word = activeLine.map((p) => matrix[p.r][p.c]).join('');
      const rev = word.split('').reverse().join('');
      const hit = wordsData.find((w) => {
        const t = w.word.toUpperCase();
        return (t === word || t === rev) && !foundWords.has(t);
      });
      if (hit) {
        const u = hit.word.toUpperCase(); foundWords.add(u);
        activeLine.forEach((p) => foundCells.add(`${p.r},${p.c}`));
        renderGrid(); renderPills();
        const card = document.createElement('div');
        card.className = 'pastel-note cream'; card.style.padding = '0.8rem 1rem';
        card.innerHTML = `<strong style="font-family:var(--font-mono); font-size:0.78rem; color:#6d28d9;">${u}</strong><p style="font-size:0.9rem; margin-top:0.2rem;">${hit.note}</p>`;
        notesEl.prepend(card);
        window.RinconSound && window.RinconSound.chime();
        if (foundWords.size === wordsData.length) {
          window.RinconSound && window.RinconSound.success();
          window.RinconData.update((d) => { d.progress.wordSearchWon = true; });
          window.RinconUI && window.RinconUI.updateJourneyBar();
        }
      } else {
        gridEl.querySelectorAll('.ws-cell').forEach((el) => el.classList.remove('selecting'));
      }
      startCell = null; activeLine = [];
    });

    document.getElementById('ws-reset').addEventListener('click', build);
    build();
  }

  /* ========================================================================
     5. ¿QUÉ PREFIERES? (COQUETO A DISTANCIA)
     ======================================================================== */
  function initWouldYouRather() {
    const items = window.RinconData.load().wouldYouRather || [];
    let idx = 0;

    const indexEl = document.getElementById('wyr-index');
    const qEl = document.getElementById('wyr-question');
    const optWrap = document.getElementById('wyr-options');
    const replyBox = document.getElementById('wyr-reply-box');
    const replyText = document.getElementById('wyr-reply-text');

    function render() {
      if (!items.length) return;
      const cur = items[idx % items.length];
      indexEl.textContent = `${(idx % items.length) + 1}/${items.length}`;
      qEl.textContent = cur.q;
      replyBox.style.display = 'none';

      optWrap.innerHTML = `
        <button type="button" class="scrap-card holo-tilt" data-choice="a" style="cursor:pointer; text-align:left; border-color:var(--purple-bright);">
          <span class="sticker-tag">Opción A</span>
          <p style="font-size:1.08rem; font-weight:700; margin-top:0.7rem; color:var(--ink-primary);">${cur.a}</p>
        </button>
        <button type="button" class="scrap-card holo-tilt" data-choice="b" style="cursor:pointer; text-align:left; border-color:var(--rose-pop);">
          <span class="sticker-tag" style="color:var(--rose-pop);">Opción B</span>
          <p style="font-size:1.08rem; font-weight:700; margin-top:0.7rem; color:var(--ink-primary);">${cur.b}</p>
        </button>`;

      optWrap.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          const ch = btn.getAttribute('data-choice');
          replyBox.style.display = 'block';
          replyText.textContent = ch === 'a' ? cur.replyA : cur.replyB;
          window.RinconSound && window.RinconSound.chime();
          window.RinconUI && window.RinconUI.spawnButterflyBurst(e.clientX, e.clientY);
        });
      });
      window.RinconUI && window.RinconUI.initHoloTilt();
    }

    document.getElementById('wyr-next-btn').addEventListener('click', () => {
      idx = (idx + 1) % items.length;
      render();
      window.RinconSound && window.RinconSound.softClick();
    });

    render();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    initPetRunner();
    initBubblePopper();
    initMemoryGame();
    initWordSearch();
    initWouldYouRather();
  });
})();
