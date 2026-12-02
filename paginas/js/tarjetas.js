/* ==========================================================================
   Margarita Pétalo a Pétalo, Vales a Distancia, Tarro, Raspa y Polaroids PNG
   (Cero emojis Unicode — Stickers vectoriales dibujados)
   ========================================================================== */

(function () {
  let lastDrawnId = null;
  let activeStickers = new Set(['butterfly', 'star']);
  let pluckedIndices = new Set();

  function esc(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* ---- 1. Margarita "Arranca un Pétalo" ---- */
  function renderDaisy() {
    const data = window.RinconData.load();
    const phrases = data.daisyPetals || [];
    const wrap = document.getElementById('daisy-wrap');
    const counter = document.getElementById('daisy-counter');
    if (!wrap) return;

    const total = phrases.length;
    const remaining = total - pluckedIndices.size;
    counter.textContent = `${remaining} pétalo${remaining === 1 ? '' : 's'} restante${remaining === 1 ? '' : 's'}`;

    const palette = ['#a78bfa', '#60a5fa', '#f472b6', '#c084fc'];
    let petalsSvg = '';
    for (let i = 0; i < total; i++) {
      const ang = (360 / total) * i;
      const plucked = pluckedIndices.has(i) ? 'plucked' : '';
      petalsSvg += `
        <g transform="rotate(${ang} 145 145)">
          <ellipse class="daisy-petal ${plucked}" data-petal-idx="${i}" cx="145" cy="70" rx="22" ry="52"
            fill="${palette[i % palette.length]}" stroke="#ffffff" stroke-width="2" />
        </g>`;
    }

    wrap.innerHTML = `
      <svg width="290" height="290" viewBox="0 0 290 290">
        ${petalsSvg}
        <circle cx="145" cy="145" r="34" fill="#fcd34d" stroke="#b45309" stroke-width="3"/>
        <circle cx="135" cy="138" r="3.5" fill="#1e1b4b"/>
        <circle cx="155" cy="138" r="3.5" fill="#1e1b4b"/>
        <path d="M136 151 Q145 159 154 151" stroke="#1e1b4b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      </svg>`;

    wrap.querySelectorAll('.daisy-petal').forEach((el) => {
      el.addEventListener('click', (e) => {
        const idx = Number(el.getAttribute('data-petal-idx'));
        if (pluckedIndices.has(idx)) return;
        pluckedIndices.add(idx);
        el.classList.add('plucked');

        document.getElementById('daisy-phrase').textContent = `"${phrases[idx]}"`;
        const rem = total - pluckedIndices.size;
        counter.textContent = rem === 0 ? 'Todos los pétalos arrancados' : `${rem} pétalo${rem === 1 ? '' : 's'} restante${rem === 1 ? '' : 's'}`;

        window.RinconSound && window.RinconSound.bloom();
        window.RinconUI && window.RinconUI.spawnButterflyBurst(e.clientX, e.clientY);
        window.RinconData.update((d) => { d.progress.petalsPlucked += 1; });
        window.RinconUI && window.RinconUI.updateJourneyBar();
      });
    });
  }

  /* ---- 2. Cuponera de Vales ---- */
  function renderVouchers() {
    const data = window.RinconData.load();
    const grid = document.getElementById('vouchers-grid');
    if (!grid) return;

    grid.innerHTML = data.vouchers
      .map(
        (v) => `
        <div class="voucher-ticket ${v.redeemed ? 'redeemed' : ''}" data-voucher-id="${v.id}">
          <div class="voucher-stamp">CANJEADO</div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
            <span class="sticker-tag" style="color:#6d28d9; border-color:#c4b5fd;">${esc(v.tag)}</span>
            <span class="font-mono" style="font-size:0.72rem; color:#6b5b95;">VALE #${esc(v.id.slice(-3))}</span>
          </div>
          <h3 style="font-size:1.38rem; margin-bottom:0.35rem;">${esc(v.title)}</h3>
          <p style="font-size:0.9rem; color:#3f3668; margin-bottom:1rem;">${esc(v.desc)}</p>
          <button type="button" class="btn ${v.redeemed ? 'btn-secondary' : 'btn-rose'} btn-sm redeem-btn">
            ${v.redeemed ? 'Canjeado (reiniciar)' : 'Cobrar este vale'}
          </button>
        </div>`
      )
      .join('');

    grid.querySelectorAll('.redeem-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const card = btn.closest('.voucher-ticket');
        const id = card.getAttribute('data-voucher-id');
        let becameRedeemed = false;

        window.RinconData.update((d) => {
          const item = d.vouchers.find((x) => x.id === id);
          if (item) {
            item.redeemed = !item.redeemed;
            becameRedeemed = item.redeemed;
            if (becameRedeemed) d.progress.vouchersRedeemed += 1;
          }
        });

        renderVouchers();
        if (becameRedeemed) {
          window.RinconSound && window.RinconSound.stamp();
          const rect = e.target.getBoundingClientRect();
          window.RinconUI && window.RinconUI.spawnConfettiBurst(rect.left + 40, rect.top);
          window.RinconUI && window.RinconUI.showToast('Vale sellado. Me avisas en el chat para cobrarlo.');
        } else {
          window.RinconSound && window.RinconSound.softClick();
        }
        window.RinconUI && window.RinconUI.updateJourneyBar();
      });
    });
  }

  /* ---- 3. Tarro de Notas ---- */
  function renderJarSlips() {
    const data = window.RinconData.load();
    const slipsEl = document.getElementById('jar-slips');
    const countLabel = document.getElementById('jar-count-label');
    if (!slipsEl) return;

    countLabel.textContent = `${data.jarNotes.length} notas guardadas`;
    const colors = ['#a78bfa', '#f472b6', '#fcd34d', '#60a5fa', '#5eead4'];
    slipsEl.innerHTML = '';
    const n = Math.min(data.jarNotes.length, 16);
    for (let i = 0; i < n; i++) {
      const slip = document.createElement('span');
      slip.className = 'paper-slip-mini';
      slip.style.background = colors[i % colors.length];
      const rot = (i % 2 === 0 ? 1 : -1) * (5 + (i * 9) % 16);
      slip.style.transform = `rotate(${rot}deg)`;
      slipsEl.appendChild(slip);
    }
  }

  function drawRandomNote() {
    const data = window.RinconData.load();
    if (!data.jarNotes.length) return;
    let pool = data.jarNotes.filter((n) => n.id !== lastDrawnId);
    if (!pool.length) pool = data.jarNotes;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    lastDrawnId = pick.id;

    document.getElementById('drawn-tag').textContent = pick.tag;
    document.getElementById('drawn-title').textContent = pick.title;
    document.getElementById('drawn-text').textContent = pick.text;
    document.getElementById('drawn-author').textContent = `— ${pick.author || data.meta.senderName}`;

    window.RinconSound && window.RinconSound.flip();
    window.RinconData.update((d) => { d.progress.notesDrawn += 1; });
    window.RinconUI && window.RinconUI.updateJourneyBar();
  }

  /* ---- 4. Raspa y Descubre ---- */
  function renderScratchCards() {
    const data = window.RinconData.load();
    const grid = document.getElementById('scratch-grid');
    if (!grid) return;
    grid.innerHTML = '';

    data.scratchCards.forEach((card) => {
      const wrap = document.createElement('div');
      wrap.className = 'scratch-wrapper';
      const alreadyDone = data.progress.scratchedIds.includes(card.id);

      wrap.innerHTML = `
        <div class="scratch-secret">
          <span class="sticker-tag" style="color:#6d28d9; border-color:#c4b5fd;">${esc(card.title)}</span>
          <p style="font-size:0.95rem; margin-top:0.45rem;">${esc(card.message)}</p>
        </div>`;

      if (!alreadyDone) {
        const canvas = document.createElement('canvas');
        canvas.className = 'scratch-canvas';
        wrap.appendChild(canvas);
        setupScratchCanvas(canvas, card.coverLabel, card.id);
      }
      grid.appendChild(wrap);
    });
  }

  function setupScratchCanvas(canvas, label, cardId) {
    const ctx = canvas.getContext('2d');
    let drawing = false;
    let revealed = false;

    requestAnimationFrame(() => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width || 280;
      const h = rect.height || 185;
      canvas.width = w; canvas.height = h;

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#1e3a8a');
      grad.addColorStop(0.5, '#7c3aed');
      grad.addColorStop(1, '#db2777');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      for (let i = 0; i < 24; i++) {
        ctx.beginPath(); ctx.arc((i * 47) % w, (i * 31) % h, 2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#fff9f2';
      ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, w / 2, h / 2);
    });

    function scratchAt(cx, cy) {
      if (revealed) return;
      const rect = canvas.getBoundingClientRect();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath(); ctx.arc(cx - rect.left, cy - rect.top, 23, 0, Math.PI * 2); ctx.fill();

      const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0, sampled = 0;
      for (let i = 3; i < img.length; i += 64) {
        sampled++;
        if (img[i] < 128) cleared++;
      }
      if (sampled > 0 && cleared / sampled > 0.44) {
        revealed = true;
        canvas.style.transition = 'opacity 0.45s ease';
        canvas.style.opacity = '0';
        setTimeout(() => canvas.remove(), 460);
        window.RinconSound && window.RinconSound.bloom();
        window.RinconUI && window.RinconUI.spawnButterflyBurst(rect.left + rect.width / 2, rect.top + 60);
        window.RinconData.update((d) => {
          if (!d.progress.scratchedIds.includes(cardId)) d.progress.scratchedIds.push(cardId);
        });
        window.RinconUI && window.RinconUI.updateJourneyBar();
      }
    }

    canvas.addEventListener('pointerdown', (e) => { drawing = true; canvas.setPointerCapture(e.pointerId); scratchAt(e.clientX, e.clientY); });
    canvas.addEventListener('pointermove', (e) => { if (drawing) scratchAt(e.clientX, e.clientY); });
    canvas.addEventListener('pointerup', () => { drawing = false; });
  }

  /* ---- 5. Polaroids con Stickers Vectoriales (sin emojis) ---- */
  const POLAROID_PALETTES = {
    navy:   { bg: 'linear-gradient(145deg, #0f1b4c, #2e1d64)', flat: '#131d4d', ink: '#f8f5ff', accent: '#fcd34d' },
    purple: { bg: 'linear-gradient(145deg, #4c1d95, #7e22ce)', flat: '#581c87', ink: '#fdf8ff', accent: '#f9a8d4' },
    blush:  { bg: '#fff0f6', flat: '#fff0f6', ink: '#2c1b47', accent: '#db2777' },
    cream:  { bg: '#fff9f2', flat: '#fff9f2', ink: '#1e1b4b', accent: '#7c3aed' }
  };

  const STICKER_SVGS = {
    butterfly: '<svg width="26" height="26" viewBox="0 0 24 24" fill="#f472b6"><path d="M12 12c-2-4-7-7-9-4s0 8 4 9c-2 2-1 6 2 5s3-4 3-4 0 3 3 4 4-3 2-5c4-1 6-6 4-9s-7 0-9 4z"/></svg>',
    star:      '<svg width="24" height="24" viewBox="0 0 24 24" fill="#fcd34d"><polygon points="12 2 15 9 22 9.5 17 14.5 18.5 22 12 18 5.5 22 7 14.5 2 9.5 9 9"/></svg>',
    paw:       '<svg width="24" height="24" viewBox="0 0 24 24" fill="#a78bfa"><circle cx="11" cy="5" r="2.2"/><circle cx="17" cy="8" r="2"/><circle cx="6" cy="8" r="2"/><circle cx="19" cy="14" r="2"/><path d="M8 13a4.5 4.5 0 0 1 8 0c1 2-1 5-4 5s-5-3-4-5z"/></svg>',
    moon:      '<svg width="23" height="23" viewBox="0 0 24 24" fill="#93c5fd"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    heart:     '<svg width="23" height="23" viewBox="0 0 24 24" fill="#fb7185"><path d="M12 21s-7-4.4-9.3-8.3C.9 9.6 2.5 5.5 6.3 4.7c2.2-.5 4.2.5 5.7 2.1 1.5-1.6 3.5-2.6 5.7-2.1 3.8.8 5.4 4.9 3.6 8C19 16.6 12 21 12 21z"/></svg>'
  };

  function drawVectorSticker(ctx, type, x, y, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    if (type === 'star') {
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a1 = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        const a2 = a1 + Math.PI / 5;
        ctx.lineTo(Math.cos(a1) * 14, Math.sin(a1) * 14);
        ctx.lineTo(Math.cos(a2) * 6, Math.sin(a2) * 6);
      }
      ctx.closePath(); ctx.fill();
    } else if (type === 'heart') {
      ctx.beginPath();
      ctx.moveTo(0, 10);
      ctx.bezierCurveTo(-14, 0, -12, -12, 0, -4);
      ctx.bezierCurveTo(12, -12, 14, 0, 0, 10);
      ctx.fill();
    } else if (type === 'moon') {
      ctx.beginPath(); ctx.arc(0, 0, 12, 0.3, Math.PI * 1.7); ctx.arc(5, -2, 9, Math.PI * 1.7, 0.3, true); ctx.fill();
    } else if (type === 'paw') {
      ctx.beginPath(); ctx.arc(0, 4, 7, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-9, -5, 3, 0, Math.PI * 2); ctx.arc(-3, -9, 3, 0, Math.PI * 2);
      ctx.arc(3, -9, 3, 0, Math.PI * 2); ctx.arc(9, -5, 3, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.beginPath();
      ctx.ellipse(-7, -3, 7, 5, -0.4, 0, Math.PI * 2);
      ctx.ellipse(7, -3, 7, 5, 0.4, 0, Math.PI * 2);
      ctx.ellipse(-5, 5, 5, 4, 0.3, 0, Math.PI * 2);
      ctx.ellipse(5, 5, 5, 4, -0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function updatePostcardPreview() {
    const title = document.getElementById('pc-title').value || 'Polaroid';
    const to = document.getElementById('pc-to').value || 'Ti';
    const from = document.getElementById('pc-from').value || 'Yo';
    const body = document.getElementById('pc-body').value || '';
    const styleKey = document.getElementById('pc-style').value;
    const pal = POLAROID_PALETTES[styleKey] || POLAROID_PALETTES.navy;

    const preview = document.getElementById('postcard-preview');
    preview.style.background = pal.bg;
    preview.style.color = pal.ink;
    preview.style.borderColor = pal.accent;

    document.getElementById('pv-title').textContent = title;
    document.getElementById('pv-to').textContent = to;
    document.getElementById('pv-from').textContent = from;
    document.getElementById('pv-body').textContent = body;
    document.getElementById('pv-stickers').innerHTML = Array.from(activeStickers).map((s) => STICKER_SVGS[s] || '').join('');
  }

  function renderSavedPostcards() {
    const data = window.RinconData.load();
    const list = document.getElementById('saved-postcards-list');
    if (!list) return;
    list.innerHTML = data.postcards
      .slice().reverse()
      .map(
        (pc) => `
        <div class="scrap-card" style="padding:1rem 1.2rem;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="font-family:var(--font-display); font-size:1.18rem;">${esc(pc.title)}</strong>
            <span class="font-mono" style="font-size:0.74rem; color:var(--gold-star);">${esc(pc.date)}</span>
          </div>
          <p style="font-size:0.9rem; color:var(--ink-secondary); margin:0.4rem 0;">${esc(pc.body)}</p>
          <span class="font-hand" style="font-size:1.2rem; color:var(--rose-pop);">Para ${esc(pc.to)} · De ${esc(pc.from)}</span>
        </div>`
      )
      .join('');
  }

  function downloadPostcardPNG() {
    const title = document.getElementById('pc-title').value || 'Polaroid';
    const to = document.getElementById('pc-to').value || 'Ti';
    const from = document.getElementById('pc-from').value || 'Yo';
    const body = document.getElementById('pc-body').value || '';
    const styleKey = document.getElementById('pc-style').value;
    const pal = POLAROID_PALETTES[styleKey] || POLAROID_PALETTES.navy;

    const c = document.createElement('canvas');
    c.width = 960; c.height = 600;
    const ctx = c.getContext('2d');

    ctx.fillStyle = pal.flat;
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 28, c.width - 56, c.height - 56);

    ctx.fillStyle = pal.accent;
    ctx.font = 'bold 14px monospace';
    ctx.fillText('POLAROID DEDICADA', 64, 82);
    ctx.fillStyle = pal.ink;
    ctx.font = 'bold 42px Georgia, serif';
    ctx.fillText(title, 64, 134);

    let sx = c.width - 80;
    for (const st of activeStickers) {
      drawVectorSticker(ctx, st, sx, 98, pal.accent);
      sx -= 42;
    }

    ctx.fillStyle = pal.ink;
    ctx.font = 'italic 27px Georgia, serif';
    const words = body.split(/\s+/);
    let line = '', y = 225;
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > c.width - 140) {
        ctx.fillText(line, 64, y); line = w; y += 40;
      } else line = test;
    }
    if (line) ctx.fillText(line, 64, y);

    ctx.fillStyle = pal.accent;
    ctx.font = 'italic 28px Georgia, serif';
    ctx.fillText(`Para: ${to}`, 64, c.height - 68);
    ctx.textAlign = 'right';
    ctx.fillText(`De: ${from}`, c.width - 64, c.height - 68);

    const a = document.createElement('a');
    a.download = `polaroid-${to.toLowerCase().replace(/\s+/g, '-')}.png`;
    a.href = c.toDataURL('image/png');
    a.click();
    window.RinconSound && window.RinconSound.chime();
    window.RinconUI && window.RinconUI.showToast('Polaroid descargada en PNG.');
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderDaisy();
    renderVouchers();
    renderJarSlips();
    renderScratchCards();
    updatePostcardPreview();
    renderSavedPostcards();

    document.getElementById('reset-daisy-btn').addEventListener('click', () => {
      pluckedIndices.clear();
      document.getElementById('daisy-phrase').textContent = 'Toca cualquier pétalo morado o azul de la flor para descubrir qué dice.';
      renderDaisy();
      window.RinconSound && window.RinconSound.bloom();
    });

    const vForm = document.getElementById('add-voucher-form');
    document.getElementById('toggle-add-voucher').addEventListener('click', () => {
      vForm.style.display = vForm.style.display === 'none' ? 'block' : 'none';
    });
    vForm.addEventListener('submit', (e) => {
      e.preventDefault();
      window.RinconData.update((d) => {
        d.vouchers.push({
          id: 'v' + Date.now(),
          title: document.getElementById('v-title').value.trim(),
          tag: document.getElementById('v-tag').value.trim(),
          desc: document.getElementById('v-desc').value.trim(),
          redeemed: false
        });
      });
      e.target.reset(); vForm.style.display = 'none';
      renderVouchers();
      window.RinconSound && window.RinconSound.success();
    });

    document.getElementById('jar-trigger').addEventListener('click', drawRandomNote);
    document.getElementById('draw-another-btn').addEventListener('click', drawRandomNote);

    const addNotePanel = document.getElementById('add-note-panel');
    document.getElementById('toggle-add-note-btn').addEventListener('click', () => {
      addNotePanel.style.display = addNotePanel.style.display === 'none' ? 'block' : 'none';
    });
    document.getElementById('cancel-add-note').addEventListener('click', () => { addNotePanel.style.display = 'none'; });
    document.getElementById('add-jar-note-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const created = {
        id: 'n' + Date.now(),
        tag: document.getElementById('new-note-tag').value.trim(),
        title: document.getElementById('new-note-title').value.trim(),
        author: document.getElementById('new-note-author').value.trim() || 'Yo',
        text: document.getElementById('new-note-text').value.trim()
      };
      window.RinconData.update((d) => d.jarNotes.push(created));
      renderJarSlips();
      document.getElementById('drawn-tag').textContent = created.tag;
      document.getElementById('drawn-title').textContent = created.title;
      document.getElementById('drawn-text').textContent = created.text;
      document.getElementById('drawn-author').textContent = `— ${created.author}`;
      e.target.reset(); addNotePanel.style.display = 'none';
      window.RinconSound && window.RinconSound.success();
      window.RinconUI && window.RinconUI.showToast('Frase guardada en el tarro.');
    });

    const scForm = document.getElementById('add-scratch-form');
    document.getElementById('toggle-add-scratch').addEventListener('click', () => {
      scForm.style.display = scForm.style.display === 'none' ? 'block' : 'none';
    });
    scForm.addEventListener('submit', (e) => {
      e.preventDefault();
      window.RinconData.update((d) => {
        d.scratchCards.push({
          id: 's' + Date.now(),
          coverLabel: document.getElementById('sc-label').value.trim(),
          title: document.getElementById('sc-title').value.trim(),
          message: document.getElementById('sc-msg').value.trim()
        });
      });
      e.target.reset(); scForm.style.display = 'none';
      renderScratchCards();
      window.RinconSound && window.RinconSound.success();
    });

    document.querySelectorAll('.sticker-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-sticker');
        if (activeStickers.has(key)) {
          activeStickers.delete(key);
          btn.classList.remove('active', 'btn-primary'); btn.classList.add('btn-secondary');
        } else {
          activeStickers.add(key);
          btn.classList.add('active', 'btn-primary'); btn.classList.remove('btn-secondary');
        }
        updatePostcardPreview();
        window.RinconSound && window.RinconSound.softClick();
      });
    });

    ['pc-title', 'pc-to', 'pc-from', 'pc-body', 'pc-style'].forEach((id) => {
      document.getElementById(id).addEventListener('input', updatePostcardPreview);
      document.getElementById(id).addEventListener('change', updatePostcardPreview);
    });

    document.getElementById('download-postcard-btn').addEventListener('click', downloadPostcardPNG);
    document.getElementById('postcard-form').addEventListener('submit', (e) => {
      e.preventDefault();
      window.RinconData.update((d) => {
        d.postcards.push({
          id: 'p' + Date.now(),
          title: document.getElementById('pc-title').value.trim(),
          to: document.getElementById('pc-to').value.trim(),
          from: document.getElementById('pc-from').value.trim(),
          body: document.getElementById('pc-body').value.trim(),
          style: document.getElementById('pc-style').value,
          stickers: Array.from(activeStickers),
          date: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })
        });
      });
      renderSavedPostcards();
      window.RinconSound && window.RinconSound.success();
      window.RinconUI && window.RinconUI.showToast('Polaroid guardada.');
    });

    document.addEventListener('rincon:data-updated', () => {
      renderDaisy(); renderVouchers(); renderJarSlips(); renderScratchCards(); renderSavedPostcards();
    });
  });
})();
