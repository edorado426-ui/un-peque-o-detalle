/* ==========================================================================
   Portada Collage: Reloj Dos Países, Avión, Sobre, Regadera Mágica & Notas
   ========================================================================== */

(function () {
  function esc(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function flowerSVG(color, bloomed) {
    if (!bloomed) {
      return `
        <svg class="flower-svg" width="48" height="48" viewBox="0 0 64 64" fill="none">
          <path d="M32 56 V32" stroke="#5eead4" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M32 42 C24 38, 22 30, 30 28" fill="#34d399" opacity="0.8"/>
          <circle cx="32" cy="24" r="7" fill="${color}" opacity="0.85"/>
        </svg>`;
    }
    return `
      <svg class="flower-svg" width="56" height="56" viewBox="0 0 64 64" fill="none">
        <path d="M32 58 V30" stroke="#5eead4" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M32 45 C22 42, 20 33, 29 33" fill="#34d399"/>
        <path d="M32 42 C42 39, 44 30, 35 30" fill="#34d399"/>
        <circle cx="32" cy="14" r="8" fill="${color}"/>
        <circle cx="42" cy="21" r="8" fill="${color}"/>
        <circle cx="38" cy="31" r="8" fill="${color}"/>
        <circle cx="26" cy="31" r="8" fill="${color}"/>
        <circle cx="22" cy="21" r="8" fill="${color}"/>
        <circle cx="32" cy="23" r="6.5" fill="#fcd34d"/>
      </svg>`;
  }

  function formatUtcOffsetTime(offsetHours) {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const target = new Date(utcMs + offsetHours * 3600000);
    return target.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  }

  function updateClocks() {
    const data = window.RinconData.load();
    const myOff = Number(data.meta.myOffset ?? -5);
    const herOff = Number(data.meta.herOffset ?? -3);
    const myClock = document.getElementById('my-clock');
    const herClock = document.getElementById('her-clock');
    const diffNote = document.getElementById('timezone-diff-note');
    if (!myClock || !herClock) return;

    document.getElementById('my-country-label').textContent = data.meta.myCountry || 'Mi ciudad';
    document.getElementById('her-country-label').textContent = data.meta.herCountry || 'Tu país';
    myClock.textContent = formatUtcOffsetTime(myOff);
    herClock.textContent = formatUtcOffsetTime(herOff);

    const diff = Math.abs(herOff - myOff);
    diffNote.textContent =
      diff === 0
        ? 'Compartimos exactamente la misma hora bajo el mismo cielo.'
        : `Solo ${diff} hora${diff === 1 ? '' : 's'} de diferencia entre nosotros (pero igual miramos la misma luna).`;
  }

  function renderHome() {
    const data = window.RinconData.load();

    document.getElementById('nav-brand-name').textContent =
      data.meta.recipientName && data.meta.recipientName !== 'ti' ? `Para ${data.meta.recipientName}` : 'Para Ti';
    document.getElementById('hero-recipient').textContent = data.meta.recipientName || 'ti';
    document.getElementById('env-recipient').textContent = data.meta.recipientName || 'ti';
    document.getElementById('hero-headline').textContent = data.meta.heroHeadline;
    document.getElementById('hero-subtitle').textContent = data.meta.heroSubtitle;
    document.getElementById('letter-salutation').textContent = data.meta.letterSalutation;
    document.getElementById('letter-body').textContent = data.meta.letterBody;
    document.getElementById('letter-sign').textContent = data.meta.letterSignature;
    document.getElementById('letter-from-badge').textContent = data.meta.senderName;
    document.getElementById('footer-signature').textContent = data.meta.senderName;

    updateClocks();

    // Cinta superior sin emojis IA (con estrellita SVG inline)
    const track = document.getElementById('ribbon-track');
    if (track) {
      const phrases = data.meta.ribbonPhrases || [];
      const doubled = [...phrases, ...phrases];
      const dotSvg = '<svg width="11" height="11" viewBox="0 0 24 24" fill="#fcd34d"><polygon points="12 2 15 9 22 9.5 17 14.5 18.5 22 12 18 5.5 22 7 14.5 2 9.5 9 9"/></svg>';
      track.innerHTML = doubled.map((p) => `<span class="ribbon-item">${dotSvg}<span>${esc(p)}</span></span>`).join('');
    }

    // Jardín nocturno
    const flowerGrid = document.getElementById('flower-pots-grid');
    if (flowerGrid) {
      const bloomedList = data.progress.flowersBloomed || [];
      flowerGrid.innerHTML = data.gardenFlowers
        .map((fl) => {
          const isBloomed = bloomedList.includes(fl.id);
          return `
            <button type="button" class="flower-spot ${isBloomed ? 'bloomed' : ''}" data-flower-id="${fl.id}">
              ${flowerSVG(fl.color, isBloomed)}
              <strong style="font-size:0.86rem; color:var(--ink-primary);">${esc(fl.name)}</strong>
              <span style="font-size:0.75rem; color:var(--ink-muted);">${isBloomed ? 'Abierta' : 'Toca para abrir'}</span>
            </button>`;
        })
        .join('');

      flowerGrid.querySelectorAll('.flower-spot').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-flower-id');
          const d = window.RinconData.load();
          const fl = d.gardenFlowers.find((x) => x.id === id);
          if (!fl) return;
          if (!d.progress.flowersBloomed.includes(id)) {
            window.RinconData.update((st) => {
              if (!st.progress.flowersBloomed.includes(id)) st.progress.flowersBloomed.push(id);
            });
            const rect = btn.getBoundingClientRect();
            window.RinconUI && window.RinconUI.spawnButterflyBurst(rect.left + rect.width / 2, rect.top + 20);
          }
          window.RinconSound && window.RinconSound.bloom();
          const banner = document.getElementById('flower-message-banner');
          banner.style.display = 'block';
          document.getElementById('flower-banner-name').textContent = `FLOR: ${fl.name.toUpperCase()}`;
          document.getElementById('flower-banner-phrase').textContent = `"${fl.phrase}"`;
          renderHome();
          window.RinconUI && window.RinconUI.updateJourneyBar();
        });
      });
    }

    // Muro esparcido de tarjetas con pin
    const flipGrid = document.getElementById('home-flip-grid');
    if (flipGrid) {
      const sample = data.jarNotes.slice(0, 3);
      flipGrid.innerHTML = sample
        .map(
          (note, idx) => `
          <div class="flip-card pinned-card ${idx === 1 ? 'pin-blue' : idx === 2 ? 'pin-gold' : ''}" tabindex="0" role="button">
            <div class="flip-card-inner">
              <div class="flip-face flip-front">
                <span class="sticker-tag">${esc(note.tag)}</span>
                <div>
                  <h3 style="font-size:1.5rem; margin-bottom:0.35rem;">${esc(note.title)}</h3>
                  <p style="font-size:0.84rem; color:#d5ccf0;">Toca para voltear la nota</p>
                </div>
                <span class="font-mono" style="font-size:0.74rem; color:var(--gold-star);">Confesión #0${idx + 1}</span>
              </div>
              <div class="flip-face flip-back">
                <span class="font-hand" style="font-size:1.45rem; color:#6d28d9;">${esc(note.title)}</span>
                <p style="font-size:0.94rem; line-height:1.5;">${esc(note.text)}</p>
                <span class="font-mono" style="font-size:0.74rem; color:#5b21b6; text-align:right;">— ${esc(note.author || data.meta.senderName)}</span>
              </div>
            </div>
          </div>`
        )
        .join('');

      flipGrid.querySelectorAll('.flip-card').forEach((card) => {
        const flip = () => {
          card.classList.toggle('is-flipped');
          window.RinconSound && window.RinconSound.flip();
        };
        card.addEventListener('click', flip);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
        });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderHome();
    setInterval(updateClocks, 15000);

    const envelope = document.getElementById('main-envelope');
    const ctaBtn = document.getElementById('open-envelope-cta');

    function openEnvelope(e) {
      if (e && e.target.closest('[data-open-author]')) return;
      if (!envelope.classList.contains('is-open')) {
        envelope.classList.add('is-open');
        ctaBtn.textContent = 'Carta abierta';
        window.RinconSound && window.RinconSound.chime();
        const rect = envelope.getBoundingClientRect();
        window.RinconUI && window.RinconUI.spawnConfettiBurst(rect.left + rect.width / 2, rect.top + 80);
        window.RinconUI && window.RinconUI.spawnButterflyBurst(rect.left + rect.width / 2, rect.top + 60);
        window.RinconData.update((d) => { d.progress.envelopeOpened = true; });
        window.RinconUI && window.RinconUI.updateJourneyBar();
      }
    }

    envelope.addEventListener('click', openEnvelope);
    envelope.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnvelope(e); } });
    ctaBtn.addEventListener('click', () => {
      envelope.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => openEnvelope(), 240);
    });

    // Regadera mágica animada
    document.getElementById('water-garden-btn').addEventListener('click', () => {
      const bed = document.getElementById('garden-bed');
      for (let i = 0; i < 22; i++) {
        const drop = document.createElement('span');
        drop.className = 'stardust-drop';
        drop.style.left = Math.random() * 95 + '%';
        drop.style.top = '12px';
        drop.style.animationDelay = Math.random() * 0.45 + 's';
        bed.appendChild(drop);
        setTimeout(() => drop.remove(), 1400);
      }
      window.RinconData.update((d) => {
        d.progress.flowersBloomed = d.gardenFlowers.map((f) => f.id);
      });
      renderHome();
      window.RinconSound && window.RinconSound.bloom();
      window.RinconUI && window.RinconUI.updateJourneyBar();
      window.RinconUI && window.RinconUI.showToast('Todas las flores florecieron.');
    });

    const flowerForm = document.getElementById('add-flower-form');
    document.getElementById('toggle-add-flower').addEventListener('click', () => {
      flowerForm.style.display = flowerForm.style.display === 'none' ? 'block' : 'none';
    });
    flowerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      window.RinconData.update((d) => {
        d.gardenFlowers.push({
          id: 'f' + Date.now(),
          name: document.getElementById('new-flower-name').value.trim(),
          color: document.getElementById('new-flower-color').value,
          phrase: document.getElementById('new-flower-phrase').value.trim()
        });
      });
      e.target.reset();
      flowerForm.style.display = 'none';
      renderHome();
      window.RinconSound && window.RinconSound.bloom();
      window.RinconUI && window.RinconUI.showToast('Flor plantada con tu frase.');
    });

    document.addEventListener('rincon:data-updated', renderHome);
  });
})();
