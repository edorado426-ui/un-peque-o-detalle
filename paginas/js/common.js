/* ==========================================================================
   Lógica Compartida: Tema, Tilt Holográfico 3D, Mariposas & Estudio de Frases
   (Cero emojis genéricos — solo íconos SVG propios)
   ========================================================================== */

(function (global) {
  function initTheme() {
    const saved = localStorage.getItem('rincon_theme_v3') || 'navy';
    if (saved === 'lavender') document.documentElement.setAttribute('data-theme', 'lavender');
    else document.documentElement.removeAttribute('data-theme');
    updateThemeBtn();
  }

  function updateThemeBtn() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const isDay = document.documentElement.getAttribute('data-theme') === 'lavender';
    btn.innerHTML = isDay
      ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg><span>Marino</span>`
      : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M1 12h2m18 0h2"/></svg><span>Lavanda</span>`;
  }

  function updateMuteBtn() {
    const btn = document.getElementById('sound-toggle');
    if (!btn || !global.RinconSound) return;
    const muted = global.RinconSound.isMuted();
    btn.innerHTML = muted
      ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5 6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`
      : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  }

  function showToast(msg) {
    let toast = document.getElementById('global-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'global-toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2900);
  }

  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    items.forEach((el) => obs.observe(el));
  }

  function initHoloTilt() {
    document.querySelectorAll('.holo-tilt').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * 100;
        const py = ((e.clientY - rect.top) / rect.height) * 100;
        el.style.setProperty('--mx', px + '%');
        el.style.setProperty('--my', py + '%');
        const rx = ((py - 50) / 50) * -5;
        const ry = ((px - 50) / 50) * 5;
        el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  }

  function spawnConfettiBurst(x, y) {
    const colors = ['#8b5cf6', '#f472b6', '#fcd34d', '#60a5fa', '#5eead4'];
    for (let i = 0; i < 28; i++) {
      const dot = document.createElement('span');
      const angle = (Math.PI * 2 * i) / 28 + (Math.random() - 0.5) * 0.4;
      const dist = 50 + Math.random() * 110;
      dot.style.cssText = `
        position: fixed; left: ${x}px; top: ${y}px;
        width: ${6 + Math.random() * 5}px; height: ${6 + Math.random() * 5}px;
        border-radius: ${i % 2 === 0 ? '50%' : '2px'};
        background: ${colors[i % colors.length]};
        pointer-events: none; z-index: 200;
        transition: transform 0.85s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.85s ease;
      `;
      document.body.appendChild(dot);
      requestAnimationFrame(() => {
        dot.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist - 22}px) rotate(${Math.random() * 180}deg) scale(0.3)`;
        dot.style.opacity = '0';
      });
      setTimeout(() => dot.remove(), 900);
    }
  }

  function spawnButterflyBurst(x, y) {
    const colors = ['#a78bfa', '#f472b6', '#fcd34d', '#60a5fa'];
    for (let i = 0; i < 7; i++) {
      const bf = document.createElement('span');
      bf.className = 'flutter-butterfly';
      bf.style.left = x + 'px';
      bf.style.top = y + 'px';
      bf.style.setProperty('--tx', (Math.random() - 0.5) * 260 + 'px');
      bf.style.setProperty('--ty', -90 - Math.random() * 170 + 'px');
      const col = colors[i % colors.length];
      bf.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="${col}"><path d="M12 12c-2-4-7-7-9-4s0 8 4 9c-2 2-1 6 2 5s3-4 3-4 0 3 3 4 4-3 2-5c4-1 6-6 4-9s-7 0-9 4z"/></svg>`;
      document.body.appendChild(bf);
      setTimeout(() => bf.remove(), 2300);
    }
  }

  function injectAuthorModal() {
    if (document.getElementById('author-modal')) return;
    const modal = document.createElement('div');
    modal.id = 'author-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="author-modal-title">
        <div class="modal-header">
          <div>
            <span class="sticker-tag">Estudio de Dedicatoria</span>
            <h3 id="author-modal-title" style="margin-top:0.45rem; font-size:1.65rem;">Personaliza tus frases y países</h3>
          </div>
          <button type="button" class="icon-btn" id="close-author-modal" aria-label="Cerrar">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <form id="author-form">
          <div class="grid-2">
            <div class="form-group">
              <label for="cfg-recipient">¿Para quién es? (nombre o apodo)</label>
              <input class="input" id="cfg-recipient" type="text" maxlength="40" required />
            </div>
            <div class="form-group">
              <label for="cfg-sender">Tu firma</label>
              <input class="input" id="cfg-sender" type="text" maxlength="40" required />
            </div>
          </div>

          <div class="grid-4" style="grid-template-columns: 1fr 90px 1fr 90px;">
            <div class="form-group">
              <label for="cfg-my-country">Tu país / ciudad</label>
              <input class="input" id="cfg-my-country" type="text" maxlength="30" />
            </div>
            <div class="form-group">
              <label for="cfg-my-offset">UTC</label>
              <input class="input" id="cfg-my-offset" type="number" min="-12" max="14" />
            </div>
            <div class="form-group">
              <label for="cfg-her-country">Su país / ciudad</label>
              <input class="input" id="cfg-her-country" type="text" maxlength="30" />
            </div>
            <div class="form-group">
              <label for="cfg-her-offset">UTC</label>
              <input class="input" id="cfg-her-offset" type="number" min="-12" max="14" />
            </div>
          </div>

          <div class="form-group">
            <label for="cfg-salutation">Saludo de la carta principal</label>
            <input class="input" id="cfg-salutation" type="text" maxlength="60" required />
          </div>

          <div class="form-group">
            <label for="cfg-letter">Carta principal</label>
            <textarea class="textarea" id="cfg-letter" rows="4" required></textarea>
          </div>

          <div class="form-group">
            <label for="cfg-sign">Cierre de la carta</label>
            <input class="input" id="cfg-sign" type="text" maxlength="80" required />
          </div>

          <div class="form-group">
            <label for="cfg-ribbon">Frases de la cinta animada superior (una por línea)</label>
            <textarea class="textarea" id="cfg-ribbon" rows="3"></textarea>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:0.6rem; justify-content:space-between; align-items:center; margin-top:1.2rem; padding-top:1rem; border-top:1px solid var(--border-subtle);">
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <button type="button" class="btn btn-secondary btn-sm" id="export-data-js-btn">Descargar data.js listo</button>
              <button type="button" class="btn btn-secondary btn-sm" id="reset-data-btn">Restaurar</button>
            </div>
            <button type="submit" class="btn btn-primary">Guardar cambios</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);

    const openBtns = document.querySelectorAll('[data-open-author]');
    const closeBtn = document.getElementById('close-author-modal');
    const form = document.getElementById('author-form');

    function populate() {
      const data = global.RinconData.load();
      document.getElementById('cfg-recipient').value = data.meta.recipientName;
      document.getElementById('cfg-sender').value = data.meta.senderName;
      document.getElementById('cfg-my-country').value = data.meta.myCountry || 'Mi ciudad';
      document.getElementById('cfg-my-offset').value = data.meta.myOffset ?? -5;
      document.getElementById('cfg-her-country').value = data.meta.herCountry || 'Tu país';
      document.getElementById('cfg-her-offset').value = data.meta.herOffset ?? -3;
      document.getElementById('cfg-salutation').value = data.meta.letterSalutation;
      document.getElementById('cfg-letter').value = data.meta.letterBody;
      document.getElementById('cfg-sign').value = data.meta.letterSignature;
      document.getElementById('cfg-ribbon').value = (data.meta.ribbonPhrases || []).join('\n');
    }

    openBtns.forEach((b) =>
      b.addEventListener('click', () => {
        populate();
        modal.classList.add('open');
        global.RinconSound && global.RinconSound.softClick();
      })
    );

    closeBtn.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const ribbonLines = document.getElementById('cfg-ribbon').value.split('\n').map((s) => s.trim()).filter(Boolean);
      global.RinconData.update((d) => {
        d.meta.recipientName = document.getElementById('cfg-recipient').value.trim() || 'ti';
        d.meta.senderName = document.getElementById('cfg-sender').value.trim() || 'Yo';
        d.meta.myCountry = document.getElementById('cfg-my-country').value.trim() || 'Mi ciudad';
        d.meta.myOffset = Number(document.getElementById('cfg-my-offset').value || 0);
        d.meta.herCountry = document.getElementById('cfg-her-country').value.trim() || 'Tu país';
        d.meta.herOffset = Number(document.getElementById('cfg-her-offset').value || 0);
        d.meta.letterSalutation = document.getElementById('cfg-salutation').value.trim() || 'Hola,';
        d.meta.letterBody = document.getElementById('cfg-letter').value.trim();
        d.meta.letterSignature = document.getElementById('cfg-sign').value.trim();
        if (ribbonLines.length) d.meta.ribbonPhrases = ribbonLines;
      });
      modal.classList.remove('open');
      global.RinconSound && global.RinconSound.chime();
      showToast('Frases y países actualizados.');
      document.dispatchEvent(new CustomEvent('rincon:data-updated'));
    });

    document.getElementById('export-data-js-btn').addEventListener('click', () => {
      const current = global.RinconData.load();
      const jsContent =
        `/* Respaldo personalizado generado desde Mis Frases */\n` +
        `(function(global){\n` +
        `  const DATA = ${JSON.stringify(current, null, 2)};\n` +
        `  const STORAGE_KEY = 'rincon_morado_v3';\n` +
        `  global.RinconData = {\n` +
        `    DEFAULT_DATA: DATA,\n` +
        `    load(){ try{ const r = localStorage.getItem(STORAGE_KEY); return r ? JSON.parse(r) : JSON.parse(JSON.stringify(DATA)); }catch(e){ return JSON.parse(JSON.stringify(DATA)); } },\n` +
        `    save(d){ try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); }catch(e){} },\n` +
        `    update(fn){ const d = this.load(); fn(d); this.save(d); return d; },\n` +
        `    reset(){ const f = JSON.parse(JSON.stringify(DATA)); this.save(f); return f; },\n` +
        `    getProgressPercent(d){ const p=d.progress; let s=0; if(p.envelopeOpened)s++; if(p.flowersBloomed.length>=2)s++; if(p.notesDrawn>=1||p.petalsPlucked>=3)s++; if(p.scratchedIds.length>=1)s++; if(p.vouchersRedeemed>=1)s++; if(p.petInteractions>=2)s++; if(p.runnerBest>=8||p.bubbleBest>=15||p.memoryWon||p.wordSearchWon)s++; if(p.constellationDone)s++; return Math.round((s/8)*100); }\n` +
        `  };\n` +
        `})(window);\n`;
      const blob = new Blob([jsContent], { type: 'application/javascript' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'data.js';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Descargado data.js con todo guardado.');
    });

    document.getElementById('reset-data-btn').addEventListener('click', () => {
      if (confirm('¿Restaurar textos iniciales?')) {
        global.RinconData.reset();
        populate();
        showToast('Contenido restaurado.');
        document.dispatchEvent(new CustomEvent('rincon:data-updated'));
      }
    });
  }

  function updateJourneyBar() {
    const fill = document.getElementById('journey-bar-fill');
    const label = document.getElementById('journey-percent');
    if (!fill || !label || !global.RinconData) return;
    const pct = global.RinconData.getProgressPercent(global.RinconData.load());
    fill.style.width = pct + '%';
    label.textContent = pct + '%';
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    updateMuteBtn();
    initScrollReveal();
    initHoloTilt();
    injectAuthorModal();
    updateJourneyBar();

    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const isDay = document.documentElement.getAttribute('data-theme') === 'lavender';
        if (isDay) {
          document.documentElement.removeAttribute('data-theme');
          localStorage.setItem('rincon_theme_v3', 'navy');
        } else {
          document.documentElement.setAttribute('data-theme', 'lavender');
          localStorage.setItem('rincon_theme_v3', 'lavender');
        }
        updateThemeBtn();
        global.RinconSound && global.RinconSound.softClick();
      });
    }

    const soundBtn = document.getElementById('sound-toggle');
    if (soundBtn && global.RinconSound) {
      soundBtn.addEventListener('click', () => {
        global.RinconSound.toggleMute();
        updateMuteBtn();
      });
    }

    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    if (navToggle && navLinks) {
      navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    }

    document.addEventListener('rincon:data-updated', updateJourneyBar);
  });

  global.RinconUI = {
    showToast,
    updateJourneyBar,
    spawnConfettiBurst,
    spawnButterflyBurst,
    initHoloTilt
  };
})(window);
