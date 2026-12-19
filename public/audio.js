/**
 * Squishys by Juh - Audio Engine
 * Web Audio API for satisfying ASMR sounds per squishy type
 */

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.enabled = true;
    this.initialized = false;
    this.soundCache = new Map();
  }

  async init() {
    if (this.initialized) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.masterGain.connect(this.ctx.destination);
      this.masterGain.gain.value = 0.5;
      this.initialized = true;
    } catch (e) {
      console.warn('Web Audio API not supported:', e);
      this.enabled = false;
    }
  }

  async resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    if (this.masterGain) {
      this.masterGain.gain.value = enabled ? 0.5 : 0;
    }
  }

  createNoiseBuffer(duration, type = 'white') {
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      if (type === 'white') data[i] = Math.random() * 2 - 1;
      else if (type === 'pink') data[i] = (Math.random() * 2 - 1) * Math.pow(i / length, 0.5);
      else data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    }
    return buffer;
  }

  playSquishSound(squishyType, intensity = 1) {
    if (!this.enabled || !this.initialized) return Promise.resolve();
    return this.resume().then(() => this._generateSound(squishyType, intensity));
  }

  _generateSound(type, intensity) {
    const now = this.ctx.currentTime;
    const gain = this.ctx.createGain();
    gain.connect(this.masterGain);
    gain.gain.value = 0.3 * intensity;

    const profiles = {
      // Soft creamy (cheese, bread, soft squishys)
      soft: { baseFreq: 180, variation: 40, dur: 0.35, attack: 0.02, decay: 0.3, wave: 'sine', harmonics: [0.3, 0.15, 0.07], noise: 0.03 },
      // Crunchy (cookie, capybara, crunchy combos)
      crunch: { baseFreq: 1000, variation: 400, dur: 0.18, attack: 0.001, decay: 0.12, wave: 'noise', harmonics: [], noise: 0.85, cracks: 5 },
      // Butter melt (special hold)
      melt: { baseFreq: 120, variation: 30, dur: 0.8, attack: 0.15, decay: 0.6, wave: 'sine', harmonics: [0.4, 0.2, 0.1], noise: 0.02, wet: true },
      // Ice crystal (gel ice cube)
      ice: { baseFreq: 1200, variation: 300, dur: 0.25, attack: 0.001, decay: 0.18, wave: 'mixed', harmonics: [0.3], noise: 0.7, cracks: 4 },
      // Elastic pop (rubber duck, stretchy)
      pop: { baseFreq: 600, variation: 200, dur: 0.22, attack: 0.005, decay: 0.18, wave: 'square', harmonics: [0.5, 0.33, 0.25], noise: 0.15, pop: true },
      // Golden sparkle (rare golden squishys)
      gold: { baseFreq: 880, variation: 200, dur: 0.5, attack: 0.01, decay: 0.4, wave: 'sine', harmonics: [0.5, 0.33, 0.25, 0.2, 0.15], noise: 0.02, twinkle: true },
      // Wax break (butter with wax)
      wax: { baseFreq: 500, variation: 250, dur: 0.45, attack: 0.001, decay: 0.35, wave: 'mixed', harmonics: [0.5], noise: 0.6, shatter: 3 },
      // Gel wobble (vaseline cube)
      gel: { baseFreq: 100, variation: 25, dur: 0.55, attack: 0.08, decay: 0.45, wave: 'sine', harmonics: [0.4, 0.2, 0.1], noise: 0.01, wobble: 3 },
      // Fluffy (penguin, bunny)
      fluff: { baseFreq: 160, variation: 30, dur: 0.4, attack: 0.04, decay: 0.35, wave: 'sine', harmonics: [0.25, 0.1], noise: 0.02 },
      // Purr (cat)
      purr: { baseFreq: 25, variation: 5, dur: 0.8, attack: 0.1, decay: 0.7, wave: 'sine', harmonics: [0.5, 0.33, 0.25, 0.2], noise: 0.01, purrFreq: 25 },
    };

    const p = profiles[type] || profiles.soft;

    // Base oscillator
    if (p.wave !== 'noise') {
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      osc.type = p.wave;
      osc.frequency.value = p.baseFreq + (Math.random() - 0.5) * p.variation;
      osc.connect(oscGain);
      oscGain.connect(gain);

      p.harmonics.forEach((level, i) => {
        if (level > 0) {
          const h = this.ctx.createOscillator();
          const hGain = this.ctx.createGain();
          h.type = p.wave;
          h.frequency.value = osc.frequency.value * (i + 2);
          h.connect(hGain);
          hGain.connect(gain);
          hGain.gain.value = level * 0.25;
          h.start(now);
          h.stop(now + p.dur);
        }
      });

      oscGain.gain.setValueAtTime(0, now);
      oscGain.gain.linearRampToValueAtTime(1, now + p.attack);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + p.dur);
      osc.start(now);
      osc.stop(now + p.dur);
    }

    // Noise component
    if (p.noise > 0) {
      const buf = this.createNoiseBuffer(p.dur * (p.wave === 'mixed' ? 0.5 : 1), 'white');
      const src = this.ctx.createBufferSource();
      const filter = this.ctx.createBiquadFilter();
      const nGain = this.ctx.createGain();
      src.buffer = buf;
      filter.type = p.wave === 'ice' ? 'highpass' : (p.wet ? 'lowpass' : 'bandpass');
      filter.frequency.value = p.wave === 'ice' ? 1000 : (p.wet ? 400 : p.baseFreq);
      filter.Q.value = p.wet ? 8 : 2;
      src.connect(filter);
      filter.connect(nGain);
      nGain.connect(gain);

      const cracks = p.cracks || 1;
      for (let i = 0; i < cracks; i++) {
        const t = now + (i / cracks) * p.dur * 0.8;
        nGain.gain.setValueAtTime(0, t);
        nGain.gain.linearRampToValueAtTime(p.noise * (p.wave === 'mixed' ? 0.5 : 1), t + 0.005);
        nGain.gain.exponentialRampToValueAtTime(0.001, t + p.dur / cracks);
      }
      src.start(now);
      src.stop(now + p.dur * (p.wave === 'mixed' ? 0.5 : 1));
    }

    // Special effects
    if (p.wet) this._addWetEffect(gain, p, now);
    if (p.wobble) this._addWobbleEffect(gain, p, now);
    if (p.purrFreq) this._addPurrEffect(gain, p, now);
    if (p.pop) this._addPopEffect(gain, p, now);
    if (p.shatter) this._addShatterEffect(gain, p, now);
    if (p.twinkle) this._addTwinkleEffect(gain, p, now);
  }

  _addWetEffect(gain, p, now) {
    const buf = this.createNoiseBuffer(p.dur, 'pink');
    const src = this.ctx.createBufferSource();
    const filter = this.ctx.createBiquadFilter();
    const wGain = this.ctx.createGain();
    src.buffer = buf;
    filter.type = 'lowpass';
    filter.frequency.value = 400;
    filter.Q.value = 8;
    src.connect(filter);
    filter.connect(wGain);
    wGain.connect(gain);
    wGain.gain.setValueAtTime(0, now);
    wGain.gain.linearRampToValueAtTime(p.noise * 0.5, now + p.attack);
    wGain.gain.exponentialRampToValueAtTime(0.001, now + p.dur);
    src.start(now);
    src.stop(now + p.dur);
  }

  _addWobbleEffect(gain, p, now) {
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const modGain = this.ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = p.wobble;
    lfoGain.gain.value = 0.3;
    lfo.connect(lfoGain);
    lfoGain.connect(modGain.gain);
    modGain.connect(gain);
    modGain.gain.value = 0.15;
    lfo.start(now);
    lfo.stop(now + p.dur);
  }

  _addPurrEffect(gain, p, now) {
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.type = 'square';
    lfo.frequency.value = p.purrFreq;
    lfoGain.gain.value = 0.4;
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    lfo.start(now);
    lfo.stop(now + p.dur);
  }

  _addPopEffect(gain, p, now) {
    const osc = this.ctx.createOscillator();
    const oGain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(p.baseFreq * 1.5, now);
    osc.frequency.exponentialRampToValueAtTime(p.baseFreq * 0.5, now + 0.05);
    osc.connect(oGain);
    oGain.connect(gain);
    oGain.gain.setValueAtTime(0, now);
    oGain.gain.linearRampToValueAtTime(0.8, now + 0.001);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  _addShatterEffect(gain, p, now) {
    for (let i = 0; i < p.shatter; i++) {
      const t = now + p.dur * 0.3 + i * p.dur * 0.15;
      const buf = this.createNoiseBuffer(0.05, 'white');
      const src = this.ctx.createBufferSource();
      const filter = this.ctx.createBiquadFilter();
      const sGain = this.ctx.createGain();
      src.buffer = buf;
      filter.type = 'highpass';
      filter.frequency.value = 2000 + i * 500;
      src.connect(filter);
      filter.connect(sGain);
      sGain.connect(gain);
      sGain.gain.setValueAtTime(0, t);
      sGain.gain.linearRampToValueAtTime(0.6, t + 0.001);
      sGain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
      src.start(t);
      src.stop(t + 0.05);
    }
  }

  _addTwinkleEffect(gain, p, now) {
    for (let i = 0; i < 5; i++) {
      const t = now + i * 0.06;
      const osc = this.ctx.createOscillator();
      const oGain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = p.baseFreq + i * 200 + Math.random() * 100;
      osc.connect(oGain);
      oGain.connect(gain);
      oGain.gain.setValueAtTime(0, t);
      oGain.gain.linearRampToValueAtTime(0.3, t + 0.01);
      oGain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
      osc.start(t);
      osc.stop(t + 0.15);
    }
  }

  // UI Sounds
  playLevelUp() {
    if (!this.enabled || !this.initialized) return Promise.resolve();
    return this.resume().then(() => {
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        osc.connect(g);
        g.connect(this.masterGain);
        g.gain.setValueAtTime(0, now + i * 0.1);
        g.gain.linearRampToValueAtTime(0.2, now + i * 0.1 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.3);
        osc.start(now + i * 0.1);
        osc.stop(now + i * 0.1 + 0.3);
      });
    });
  }

  playUnlock() {
    if (!this.enabled || !this.initialized) return Promise.resolve();
    return this.resume().then(() => {
      const now = this.ctx.currentTime;
      [880, 1108.73, 1318.51, 1760].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        osc.connect(g);
        g.connect(this.masterGain);
        g.gain.setValueAtTime(0, now + i * 0.08);
        g.gain.linearRampToValueAtTime(0.25, now + i * 0.08 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.4);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.4);
      });
      setTimeout(() => {
        for (let j = 0; j < 8; j++) {
          const t = this.ctx.currentTime + j * 0.03;
          const s = this.ctx.createOscillator();
          const sg = this.ctx.createGain();
          s.type = 'sine';
          s.frequency.value = 2000 + Math.random() * 2000;
          s.connect(sg);
          sg.connect(this.masterGain);
          sg.gain.setValueAtTime(0, t);
          sg.gain.linearRampToValueAtTime(0.15, t + 0.005);
          sg.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
          s.start(t);
          s.stop(t + 0.1);
        }
      }, 200);
    });
  }

  playGem() {
    if (!this.enabled || !this.initialized) return Promise.resolve();
    return this.resume().then(() => {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1000, now);
      osc.frequency.exponentialRampToValueAtTime(2000, now + 0.1);
      osc.connect(g);
      g.connect(this.masterGain);
      g.gain.setValueAtTime(0, now);
      g.gain.linearRampToValueAtTime(0.2, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    });
  }

  playClick() {
    if (!this.enabled || !this.initialized) return Promise.resolve();
    return this.resume().then(() => {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 800;
      osc.connect(g);
      g.connect(this.masterGain);
      g.gain.setValueAtTime(0, now);
      g.gain.linearRampToValueAtTime(0.1, now + 0.005);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    });
  }
}

window.AudioEngine = new AudioEngine();