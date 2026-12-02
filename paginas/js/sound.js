/* ==========================================================================
   Sintetizador Musical & Efectos Suaves (Web Audio API)
   ========================================================================== */

(function (global) {
  let ctx = null;
  let muted = localStorage.getItem('rincon_muted') === 'true';
  let melodyTimer = null;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type, volume, delay = 0) {
    const audio = ensureCtx();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume || 0.045, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  const Sound = {
    isMuted() { return muted; },
    toggleMute() {
      muted = !muted;
      localStorage.setItem('rincon_muted', String(muted));
      if (muted) Sound.stopMelody();
      else Sound.chime();
      return muted;
    },
    softClick() { playTone(480, 0.08, 'triangle', 0.032); },
    flip() { playTone(392, 0.09, 'sine', 0.03); playTone(587.33, 0.11, 'sine', 0.025, 0.04); },
    bloom() { playTone(523.25, 0.22, 'sine', 0.035, 0); playTone(659.25, 0.26, 'sine', 0.035, 0.06); playTone(783.99, 0.34, 'triangle', 0.03, 0.12); },
    chime() { playTone(587.33, 0.22, 'sine', 0.04, 0); playTone(739.99, 0.26, 'sine', 0.035, 0.06); playTone(880.0, 0.34, 'sine', 0.03, 0.12); },
    success() { [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => playTone(n, 0.32, 'sine', 0.04, i * 0.075)); },
    pop() { playTone(640 + Math.random() * 260, 0.12, 'sine', 0.04); },
    jump() {
      const audio = ensureCtx();
      if (!audio) return;
      const now = audio.currentTime;
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(560, now + 0.14);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    },
    petPurr() { playTone(392, 0.14, 'sine', 0.035, 0); playTone(523.25, 0.18, 'sine', 0.035, 0.08); playTone(659.25, 0.24, 'triangle', 0.028, 0.16); },
    stamp() { playTone(150, 0.12, 'triangle', 0.06, 0); playTone(240, 0.14, 'sine', 0.04, 0.04); },
    bump() { playTone(165, 0.18, 'triangle', 0.045); },
    startMelody(notes) {
      Sound.stopMelody();
      if (muted || !Array.isArray(notes) || !notes.length) return;
      let step = 0;
      const tick = () => {
        if (muted) { Sound.stopMelody(); return; }
        playTone(notes[step % notes.length], 0.55, 'sine', 0.028);
        step++;
      };
      tick();
      melodyTimer = setInterval(tick, 460);
    },
    stopMelody() {
      if (melodyTimer) {
        clearInterval(melodyTimer);
        melodyTimer = null;
      }
    }
  };

  global.RinconSound = Sound;
})(window);
