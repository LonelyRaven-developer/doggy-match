(() => {
  "use strict";
  let context = null, master = null, musicGain = null, noiseBuffer = null;
  let muted = false, musicMuted = false, silenced = false, musicTimer = null, melodyStep = 0;

  // Уютная лёгкая мелодия (C major, 16 восьмых нот)
  const MELODY = [
    523.25, 0, 659.25, 783.99, 659.25, 0, 587.33, 0,
    523.25, 0, 698.46, 880.00, 783.99, 0, 659.25, 0,
    587.33, 0, 783.99, 659.25, 523.25, 0, 587.33, 659.25,
    698.46, 659.25, 587.33, 0, 523.25, 0, 0, 0
  ];
  const BASS = {
    0: 130.81, 4: 196.00, 8: 174.61, 12: 196.00,
    16: 146.83, 20: 130.81, 24: 174.61, 28: 130.81
  };

  function ensure() {
    if (context) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      context = new AC();
      master = context.createGain();
      master.gain.value = muted ? 0 : 0.22;
      master.connect(context.destination);

      musicGain = context.createGain();
      musicGain.gain.value = musicMuted ? 0 : 0.055;
      musicGain.connect(context.destination);

      const len = Math.floor(context.sampleRate * 0.25);
      noiseBuffer = context.createBuffer(1, len, context.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      return true;
    } catch (err) {
      return false;
    }
  }

  function canPlaySfx() {
    return ensure() && !muted && !silenced && !document.hidden;
  }

  function canPlayMusic() {
    return !!context && !musicMuted && !silenced && !document.hidden && context.state === "running";
  }

  function note(freq, duration = 0.12, wave = "sine", volume = 0.25, endRatio = 1.35) {
    if (!canPlaySfx()) return;
    if (context.state === "suspended") context.resume().catch(() => {});
    const osc = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime;
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(25, freq * endRatio), now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(master);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function noiseBurst(duration = 0.1, filterType = "bandpass", startFreq = 1200, endFreq = 600, q = 1.5, volume = 0.2) {
    if (!canPlaySfx() || !noiseBuffer) return;
    if (context.state === "suspended") context.resume().catch(() => {});
    const src = context.createBufferSource();
    src.buffer = noiseBuffer;
    const filter = context.createBiquadFilter();
    filter.type = filterType;
    const now = context.currentTime;
    filter.frequency.setValueAtTime(startFreq, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(80, endFreq), now + duration);
    filter.Q.value = q;
    const gain = context.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    src.start(now);
    src.stop(now + duration + 0.02);
  }

  function playMusicTone(freq, duration, wave, volume) {
    if (!canPlayMusic() || !musicGain) return;
    const osc = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime;
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(musicGain);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  function stopMusicLoop() {
    if (musicTimer !== null) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function startMusicLoop() {
    if (musicTimer !== null || musicMuted || silenced || document.hidden) return;
    if (!ensure()) return;
    if (context.state === "suspended") {
      context.resume().then(() => {
        if (canPlayMusic() && musicTimer === null) startMusicLoop();
      }).catch(() => {});
      return;
    }
    musicTimer = setInterval(() => {
      if (!canPlayMusic()) {
        stopMusicLoop();
        return;
      }
      const step = melodyStep % MELODY.length;
      const m = MELODY[step];
      if (m > 0) playMusicTone(m, 0.28, "sine", 0.42);
      const b = BASS[step];
      if (b) playMusicTone(b, 0.56, "triangle", 0.34);
      melodyStep++;
    }, 265);
  }

  window.AudioFX = {
    pop(chain = 0) { note(420 + chain * 65, 0.11, "sine", 0.25, 1.55); },
    click() { note(560, 0.045, "sine", 0.14, 1.25); },
    invalid() {
      note(175, 0.1, "triangle", 0.28, 0.68);
      setTimeout(() => note(135, 0.12, "triangle", 0.24, 0.62), 65);
    },
    booster() { note(480, 0.14, "triangle", 0.22, 1.65); },
    shuffle() { [360, 440, 520, 620].forEach((f, i) => setTimeout(() => note(f, 0.11, "sine", 0.16, 1.18), i * 45)); },
    stripe() { note(680, 0.22, "sawtooth", 0.18, 0.55); },
    bomb() {
      note(120, 0.38, "triangle", 0.5, 0.28);
      note(68, 0.28, "sine", 0.3, 0.5);
    },
    rainbow() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => note(f, 0.24, "sine", 0.22, 1.12), i * 65)); },
    ice() {
      noiseBurst(0.11, "highpass", 2800, 1400, 1.2, 0.22);
      note(1950, 0.075, "triangle", 0.18, 0.65);
      setTimeout(() => note(2450, 0.09, "sine", 0.14, 0.8), 32);
    },
    wood() {
      note(210, 0.085, "triangle", 0.34, 0.42);
      noiseBurst(0.06, "bandpass", 650, 280, 2.2, 0.24);
    },
    dirt() {
      noiseBurst(0.13, "bandpass", 920, 320, 1.4, 0.26);
      note(290, 0.09, "sine", 0.14, 1.45);
    },
    bone() {
      [659.25, 880, 1318.5].forEach((f, i) => setTimeout(() => note(f, 0.19, "triangle", 0.24, 1.04), i * 55));
    },
    tick(urgent = false) {
      note(urgent ? 1050 : 780, 0.04, "triangle", urgent ? 0.2 : 0.11, 0.55);
    },
    fever() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => setTimeout(() => note(f, 0.22, "triangle", 0.24, 1.06), i * 42));
    },
    bonus() {
      note(740, 0.09, "sine", 0.18, 1.32);
    },
    win() {
      [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => note(f, 0.28, "sine", 0.28, 1.12), i * 105));
    },
    lose() {
      [392, 349.23, 311.13, 261.63].forEach((f, i) => setTimeout(() => note(f, 0.25, "triangle", 0.22, 0.94), i * 115));
    },
    setMuted(v) {
      muted = !!v;
      if (master && context) master.gain.setTargetAtTime(muted ? 0 : 0.22, context.currentTime, 0.025);
    },
    setMusicMuted(v) {
      musicMuted = !!v;
      if (musicGain && context) musicGain.gain.setTargetAtTime(musicMuted ? 0 : 0.055, context.currentTime, 0.04);
      if (musicMuted) stopMusicLoop();
      else if (!silenced && !document.hidden) startMusicLoop();
    },
    silence() {
      silenced = true;
      stopMusicLoop();
      if (context && context.state === "running") context.suspend().catch(() => {});
    },
    resume() {
      silenced = false;
      if (context && context.state === "suspended" && !document.hidden) {
        context.resume().then(() => {
          if (!musicMuted && !silenced && !document.hidden) startMusicLoop();
        }).catch(() => {});
      } else if (!musicMuted && !silenced && !document.hidden && context) {
        startMusicLoop();
      }
    }
  };

  document.addEventListener("pointerdown", () => {
    ensure();
    if (!silenced && !document.hidden && context) {
      if (context.state === "suspended") {
        context.resume().then(() => {
          if (!musicMuted && !silenced && !document.hidden) startMusicLoop();
        }).catch(() => {});
      } else if (!musicMuted) {
        startMusicLoop();
      }
    }
  }, { once: true });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopMusicLoop();
      if (context && context.state === "running") context.suspend().catch(() => {});
    } else if (!silenced && context && context.state === "suspended") {
      context.resume().then(() => {
        if (!musicMuted && !silenced && !document.hidden) startMusicLoop();
      }).catch(() => {});
    } else if (!silenced && !musicMuted && context) {
      startMusicLoop();
    }
  });
})();