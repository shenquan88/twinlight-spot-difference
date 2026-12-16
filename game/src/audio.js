// Tiny synthesised sound effects (Web Audio, no audio files). Every call is wrapped so a browser
// that blocks audio — or has no AudioContext at all — simply stays silent.

export function createAudio() {
  let ctx = null;
  let muted = false;

  function context() {
    try {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
      }
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    } catch {
      return null;
    }
  }

  function note(freq, at, dur, type = 'sine', gain = 0.07, slideTo = 0) {
    const ac = context();
    if (!ac || muted) return;
    try {
      const t0 = ac.currentTime + at;
      const osc = ac.createOscillator();
      const amp = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
      amp.gain.setValueAtTime(0.0001, t0);
      amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
      amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(amp).connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    } catch {
      // Audio is a nicety; never let it break play.
    }
  }

  return {
    unlock() {
      context();
    },
    setMuted(value) {
      muted = value;
    },
    isMuted() {
      return muted;
    },
    tap() {
      note(520, 0, 0.07, 'triangle', 0.04);
    },
    find(streak = 1) {
      const base = 523.25 * Math.pow(1.0595, Math.min(streak, 6) * 2);
      note(base, 0, 0.16, 'sine', 0.08);
      note(base * 1.5, 0.07, 0.22, 'sine', 0.07);
      note(base * 2, 0.14, 0.3, 'triangle', 0.045);
    },
    miss() {
      note(210, 0, 0.16, 'sawtooth', 0.045, 130);
      note(150, 0.08, 0.18, 'sine', 0.05, 96);
    },
    hint() {
      note(660, 0, 0.12, 'sine', 0.05);
      note(880, 0.1, 0.14, 'sine', 0.045);
      note(1174.7, 0.2, 0.2, 'sine', 0.04);
    },
    timeUp() {
      note(392, 0, 0.22, 'triangle', 0.07);
      note(311, 0.18, 0.26, 'triangle', 0.07);
      note(233, 0.38, 0.42, 'triangle', 0.07);
    },
    chapterClear() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => note(f, i * 0.09, 0.34, 'sine', 0.07));
    },
    finale() {
      [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568].forEach((f, i) => note(f, i * 0.1, 0.42, 'sine', 0.07));
      note(1046.5, 0.66, 0.7, 'triangle', 0.05);
    },
  };
}
