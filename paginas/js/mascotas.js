/* ==========================================================================
   Mascota Interactiva Animada (Parpadeo, Cola Viva, Comida, Siesta & Recados)
   (Cero emojis Unicode — efectos SVG vectoriales)
   ========================================================================== */

(function () {
  let happyEyes = false;
  let sleeping = false;
  let eating = false;
  let noteIndex = 0;

  function buildAccessorySVG(acc, species) {
    const crownY = species === 'bunny' ? 42 : 44;
    if (acc === 'bow') {
      return `
        <g transform="translate(110, 148)">
          <polygon points="-18,-8 0,0 -18,8" fill="#a78bfa" stroke="#4c1d95" stroke-width="2"/>
          <polygon points="18,-8 0,0 18,8" fill="#a78bfa" stroke="#4c1d95" stroke-width="2"/>
          <circle cx="0" cy="0" r="5" fill="#f472b6"/>
        </g>`;
    }
    if (acc === 'scarf') {
      return `
        <g>
          <path d="M70 144 Q110 158 150 144 L145 162 Q110 174 75 162 Z" fill="#1e3a8a" stroke="#93c5fd" stroke-width="2"/>
          <path d="M122 155 L136 184 L120 186 L112 157 Z" fill="#1d4ed8"/>
        </g>`;
    }
    if (acc === 'crown') {
      return `
        <g transform="translate(110, ${crownY})">
          <polygon points="-24,14 -20,-6 -8,6 0,-12 8,6 20,-6 24,14" fill="#fcd34d" stroke="#b45309" stroke-width="2"/>
          <circle cx="0" cy="-12" r="3.5" fill="#f472b6"/>
        </g>`;
    }
    if (acc === 'glasses') {
      return `
        <g stroke="#fcd34d" stroke-width="2.5" fill="rgba(167,139,250,0.18)">
          <circle cx="91" cy="96" r="13"/>
          <circle cx="129" cy="96" r="13"/>
          <line x1="104" y1="96" x2="116" y2="96"/>
        </g>`;
    }
    return '';
  }

  function buildPetSVG(pet) {
    const eyes = sleeping
      ? `<path d="M84 96 Q91 102 98 96" stroke="#1e1b4b" stroke-width="3" fill="none" stroke-linecap="round"/>
         <path d="M122 96 Q129 102 136 96" stroke="#1e1b4b" stroke-width="3" fill="none" stroke-linecap="round"/>`
      : happyEyes
        ? `<path d="M84 98 Q91 89 98 98" stroke="#1e1b4b" stroke-width="3.2" fill="none" stroke-linecap="round"/>
           <path d="M122 98 Q129 89 136 98" stroke="#1e1b4b" stroke-width="3.2" fill="none" stroke-linecap="round"/>`
        : `<g class="pet-blink"><circle cx="91" cy="96" r="5.5" fill="#1e1b4b"/><circle cx="93" cy="94" r="2" fill="#fff"/></g>
           <g class="pet-blink"><circle cx="129" cy="96" r="5.5" fill="#1e1b4b"/><circle cx="131" cy="94" r="2" fill="#fff"/></g>`;

    const acc = buildAccessorySVG(pet.accessory, pet.species);

    if (pet.species === 'dog') {
      return `
        <svg width="220" height="220" viewBox="0 0 220 220">
          <path class="pet-tail" d="M156 168 Q190 144 182 122" stroke="#f5d0a9" stroke-width="12" stroke-linecap="round" fill="none"/>
          <ellipse cx="110" cy="166" rx="46" ry="38" fill="#f5d0a9"/>
          <ellipse cx="110" cy="172" rx="28" ry="24" fill="#fff4e6"/>
          <ellipse cx="64" cy="96" rx="16" ry="30" transform="rotate(14 64 96)" fill="#c08457"/>
          <ellipse cx="156" cy="96" rx="16" ry="30" transform="rotate(-14 156 96)" fill="#c08457"/>
          <circle cx="110" cy="98" r="44" fill="#f5d0a9"/>
          <ellipse cx="110" cy="112" rx="22" ry="15" fill="#fff4e6"/>
          ${eyes}
          <ellipse cx="78" cy="108" rx="6" ry="3.5" fill="#f472b6" opacity="0.5"/>
          <ellipse cx="142" cy="108" rx="6" ry="3.5" fill="#f472b6" opacity="0.5"/>
          <ellipse cx="110" cy="107" rx="7" ry="5" fill="#312e81"/>
          <path d="M103 116 Q110 122 117 116" stroke="#312e81" stroke-width="2.5" fill="none" stroke-linecap="round"/>
          ${acc}
        </svg>`;
    }

    if (pet.species === 'bunny') {
      return `
        <svg width="220" height="220" viewBox="0 0 220 220">
          <circle class="pet-tail" cx="158" cy="174" r="14" fill="#ffffff"/>
          <ellipse cx="88" cy="46" rx="13" ry="36" transform="rotate(-8 88 46)" fill="#f5ebff"/>
          <ellipse cx="88" cy="48" rx="7" ry="24" transform="rotate(-8 88 48)" fill="#f9a8d4"/>
          <ellipse cx="132" cy="46" rx="13" ry="36" transform="rotate(8 132 46)" fill="#f5ebff"/>
          <ellipse cx="132" cy="48" rx="7" ry="24" transform="rotate(8 132 48)" fill="#f9a8d4"/>
          <ellipse cx="110" cy="166" rx="44" ry="38" fill="#f5ebff"/>
          <circle cx="110" cy="100" r="43" fill="#f5ebff"/>
          ${eyes}
          <ellipse cx="77" cy="108" rx="7" ry="4" fill="#f472b6" opacity="0.55"/>
          <ellipse cx="143" cy="108" rx="7" ry="4" fill="#f472b6" opacity="0.55"/>
          <polygon points="106,105 114,105 110,110" fill="#ec4899"/>
          <path d="M102 114 Q110 120 118 114" stroke="#4c1d95" stroke-width="2.3" fill="none" stroke-linecap="round"/>
          ${acc}
        </svg>`;
    }

    return `
      <svg width="220" height="220" viewBox="0 0 220 220">
        <path class="pet-tail" d="M150 174 Q192 162 184 128" stroke="#e9d5ff" stroke-width="11" stroke-linecap="round" fill="none"/>
        <ellipse cx="110" cy="166" rx="44" ry="38" fill="#f3e8ff"/>
        <ellipse cx="110" cy="172" rx="26" ry="24" fill="#ffffff"/>
        <polygon points="68,84 74,46 100,68" fill="#e9d5ff"/>
        <polygon points="74,78 77,54 94,69" fill="#f9a8d4"/>
        <polygon points="152,84 146,46 120,68" fill="#e9d5ff"/>
        <polygon points="146,78 143,54 126,69" fill="#f9a8d4"/>
        <ellipse cx="110" cy="98" rx="46" ry="41" fill="#f3e8ff"/>
        ${eyes}
        <ellipse cx="76" cy="106" rx="6.5" ry="3.8" fill="#f472b6" opacity="0.55"/>
        <ellipse cx="144" cy="106" rx="6.5" ry="3.8" fill="#f472b6" opacity="0.55"/>
        <line x1="56" y1="100" x2="74" y2="103" stroke="#7c3aed" stroke-width="1.8" opacity="0.5"/>
        <line x1="56" y1="110" x2="74" y2="109" stroke="#7c3aed" stroke-width="1.8" opacity="0.5"/>
        <line x1="164" y1="100" x2="146" y2="103" stroke="#7c3aed" stroke-width="1.8" opacity="0.5"/>
        <line x1="164" y1="110" x2="146" y2="109" stroke="#7c3aed" stroke-width="1.8" opacity="0.5"/>
        <polygon points="106,104 114,104 110,109" fill="#ec4899"/>
        <path d="M101 114 Q106 119 110 113 Q114 119 119 114" stroke="#4c1d95" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        ${acc}
      </svg>`;
  }

  function renderPet() {
    const data = window.RinconData.load();
    const pet = data.pet;
    document.getElementById('pet-display-name').textContent = pet.name;
    document.getElementById('pet-species').value = pet.species;
    document.getElementById('pet-name-input').value = pet.name;
    document.getElementById('pet-accessory').value = pet.accessory;

    document.getElementById('stat-affection').textContent = pet.affection + '%';
    document.getElementById('bar-affection').style.width = pet.affection + '%';
    document.getElementById('stat-hunger').textContent = pet.hunger + '%';
    document.getElementById('bar-hunger').style.width = pet.hunger + '%';
    document.getElementById('stat-energy').textContent = pet.energy + '%';
    document.getElementById('bar-energy').style.width = pet.energy + '%';

    const avatar = document.getElementById('pet-avatar');
    avatar.classList.toggle('sleeping', sleeping);
    avatar.classList.toggle('eating', eating);
    avatar.innerHTML = buildPetSVG(pet);
  }

  function spawnSvgEffect(kind) {
    const stage = document.getElementById('pet-stage');
    for (let i = 0; i < 4; i++) {
      const el = document.createElement('span');
      el.className = 'floating-pet-fx';
      el.style.left = 36 + Math.random() * 28 + '%';
      el.style.top = 34 + Math.random() * 20 + '%';
      if (kind === 'heart') {
        el.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="#f472b6"><path d="M12 21s-7-4.4-9.3-8.3C.9 9.6 2.5 5.5 6.3 4.7c2.2-.5 4.2.5 5.7 2.1 1.5-1.6 3.5-2.6 5.7-2.1 3.8.8 5.4 4.9 3.6 8C19 16.6 12 21 12 21z"/></svg>';
      } else if (kind === 'star') {
        el.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="#fcd34d"><polygon points="12 2 15 9 22 9.5 17 14.5 18.5 22 12 18 5.5 22 7 14.5 2 9.5 9 9"/></svg>';
      } else {
        el.innerHTML = '<span class="font-hand" style="font-size:1.5rem; color:#d8b4fe;">Zzz</span>';
      }
      stage.appendChild(el);
      setTimeout(() => el.remove(), 1200);
    }
  }

  function deliverPetPhrase() {
    const notes = window.RinconData.load().pet.petNotes || [];
    if (!notes.length) return;
    document.getElementById('pet-delivered-note').textContent = notes[noteIndex % notes.length];
    noteIndex++;
  }

  function bounceAvatar() {
    const avatar = document.getElementById('pet-avatar');
    avatar.classList.remove('happy-jump');
    void avatar.offsetWidth;
    avatar.classList.add('happy-jump');
  }

  function interact(type) {
    sleeping = type === 'sleep';
    eating = type === 'feed';
    happyEyes = type !== 'sleep';

    window.RinconData.update((d) => {
      const p = d.pet;
      if (type === 'cuddle') p.affection = Math.min(100, p.affection + 8);
      else if (type === 'feed') { p.hunger = Math.min(100, p.hunger + 14); p.affection = Math.min(100, p.affection + 4); }
      else if (type === 'play') { p.affection = Math.min(100, p.affection + 10); p.energy = Math.max(15, p.energy - 8); }
      else if (type === 'sleep') p.energy = Math.min(100, p.energy + 22);
      d.progress.petInteractions += 1;
    });

    const bubble = document.getElementById('pet-reaction-bubble');
    const badge = document.getElementById('pet-mood-badge');

    if (type === 'cuddle') {
      bubble.textContent = 'Mmm… qué gusto';
      badge.textContent = 'Muy mimado';
      spawnSvgEffect('heart');
      bounceAvatar();
      window.RinconSound && window.RinconSound.petPurr();
    } else if (type === 'feed') {
      bubble.textContent = 'Ñam… premio delicioso';
      badge.textContent = 'Pancita feliz';
      spawnSvgEffect('star');
      window.RinconSound && window.RinconSound.bloom();
    } else if (type === 'play') {
      bubble.textContent = 'Persiguiendo mariposas';
      badge.textContent = 'Jugando';
      bounceAvatar();
      const stage = document.getElementById('pet-stage').getBoundingClientRect();
      window.RinconUI && window.RinconUI.spawnButterflyBurst(stage.left + stage.width / 2, stage.top + 80);
      window.RinconSound && window.RinconSound.chime();
    } else {
      bubble.textContent = 'Tomando una siesta';
      badge.textContent = 'Dormido';
      spawnSvgEffect('zzz');
      window.RinconSound && window.RinconSound.softClick();
    }

    if (type !== 'sleep') deliverPetPhrase();
    renderPet();
    window.RinconUI && window.RinconUI.updateJourneyBar();

    if (happyEyes || eating) {
      setTimeout(() => { happyEyes = false; eating = false; renderPet(); }, 1400);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderPet();
    document.getElementById('pet-stage').addEventListener('click', () => interact('cuddle'));
    document.getElementById('btn-pet-cuddle').addEventListener('click', () => interact('cuddle'));
    document.getElementById('btn-pet-feed').addEventListener('click', () => interact('feed'));
    document.getElementById('btn-pet-play').addEventListener('click', () => interact('play'));
    document.getElementById('btn-pet-sleep').addEventListener('click', () => interact('sleep'));

    document.getElementById('pet-species').addEventListener('change', (e) => {
      window.RinconData.update((d) => { d.pet.species = e.target.value; });
      sleeping = false; renderPet();
      window.RinconSound && window.RinconSound.flip();
    });

    document.getElementById('pet-accessory').addEventListener('change', (e) => {
      window.RinconData.update((d) => { d.pet.accessory = e.target.value; });
      renderPet();
      window.RinconSound && window.RinconSound.chime();
    });

    document.getElementById('pet-name-input').addEventListener('input', (e) => {
      const val = e.target.value.trim() || 'Nube';
      window.RinconData.update((d) => { d.pet.name = val; });
      document.getElementById('pet-display-name').textContent = val;
    });

    document.getElementById('add-pet-note-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('new-pet-note-input');
      const txt = input.value.trim();
      if (!txt) return;
      window.RinconData.update((d) => d.pet.petNotes.push(txt));
      input.value = '';
      document.getElementById('pet-delivered-note').textContent = txt;
      window.RinconSound && window.RinconSound.success();
      window.RinconUI && window.RinconUI.showToast('Recado guardado para tu mascota.');
    });

    document.addEventListener('rincon:data-updated', renderPet);
  });
})();
