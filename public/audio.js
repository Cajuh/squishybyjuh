/**
 * Squishys by Juh - Audio Engine v2
 * Realistic squishy/slime ASMR sounds using Web Audio API
 * Wet, squelchy, crunchy, sticky - like real squishys!
 */

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.enabled = true;
    this.initialized = false;
  }

  async init() {
    if (this.initialized) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.masterGain.connect(this.ctx.destination);
      this.masterGain.gain.value = 0.6;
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
    if (this.masterGain) this.masterGain.gain.value = enabled ? 0.6 : 0;
  }

  // Create various noise buffers
  createNoise(duration, color = 'white') {
    const sr = this.ctx.sampleRate;
    const len = Math.floor(sr * duration);
    const buf = this.ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      if (color === 'pink') {
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        data[i] *= 0.11;
      } else if (color === 'brown') {
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        data[i] *= 0.11 * (1 - i / len);
      } else {
        data[i] = white;
      }
    }
    return buf;
  }

  playSquishSound(type, intensity = 1) {
    if (!this.enabled || !this.initialized) return Promise.resolve();
    return this.resume().then(() => this._play(type, intensity));
  }

  _play(type, intensity) {
    const now = this.ctx.currentTime;
    const mainGain = this.ctx.createGain();
    mainGain.connect(this.masterGain);
    mainGain.gain.value = intensity * 0.4;

    // ============ SOUND PROFILES ============
    // Each profile creates a complete squishy sound with multiple layers

    switch (type) {
      case 'slime':      this._slime(mainGain, now); break;       // Melequento, wet, squelchy
      case 'gel':        this._gel(mainGain, now); break;         // Vaselina, wobbly, thick
      case 'crunch':     this._crunch(mainGain, now); break;      // Capivara, cookie - crocante
      case 'soft':       this._soft(mainGain, now); break;        // Queijo, pão - macio slow-rise
      case 'melt':       this._melt(mainGain, now); break;        // Manteiga derretendo
      case 'wax':        this._wax(mainGain, now); break;         // Cera quebrando
      case 'ice':        this._ice(mainGain, now); break;         // Gelo cristalino
      case 'pop':        this._pop(mainGain, now); break;         // Pato, elástico
      case 'fluff':      this._fluff(mainGain, now); break;       // Pinguim, felpudo
      case 'purr':       this._purr(mainGain, now); break;        // Gato ronrom
      case 'gold':       this._gold(mainGain, now); break;        // Dourados mágicos
      default:           this._slime(mainGain, now); break;
    }
  }

  // ============ CORE SOUND GENERATORS ============

  // SLIME - O som principal: melequento, wet, squelchy, como apertar slime real
  _slime(gain, now) {
    const dur = 0.45;

    // Layer 1: Wet squelch - filtered pink noise with high resonance (the "squelch")
    const squelchBuf = this.createNoise(dur, 'pink');
    const squelchSrc = this.ctx.createBufferSource();
    const squelchFilter = this.ctx.createBiquadFilter();
    const squelchGain = this.ctx.createGain();

    squelchSrc.buffer = squelchBuf;
    squelchFilter.type = 'lowpass';
    squelchFilter.frequency.setValueAtTime(600, now);
    squelchFilter.frequency.exponentialRampToValueAtTime(200, now + dur * 0.6);
    squelchFilter.Q.value = 12; // High resonance = wet squelch
    squelchSrc.connect(squelchFilter);
    squelchFilter.connect(squelchGain);
    squelchGain.connect(gain);

    squelchGain.gain.setValueAtTime(0, now);
    squelchGain.gain.linearRampToValueAtTime(0.35, now + 0.01);
    squelchGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    squelchSrc.start(now);
    squelchSrc.stop(now + dur);

    // Layer 2: Sticky pull - lower freq, slower (the "stretch" sound)
    const pullBuf = this.createNoise(dur * 1.2, 'pink');
    const pullSrc = this.ctx.createBufferSource();
    const pullFilter = this.ctx.createBiquadFilter();
    const pullGain = this.ctx.createGain();

    pullSrc.buffer = pullBuf;
    pullFilter.type = 'lowpass';
    pullFilter.frequency.setValueAtTime(180, now);
    pullFilter.frequency.exponentialRampToValueAtTime(80, now + dur);
    pullFilter.Q.value = 8;
    pullSrc.connect(pullFilter);
    pullFilter.connect(pullGain);
    pullGain.connect(gain);

    pullGain.gain.setValueAtTime(0, now);
    pullGain.gain.linearRampToValueAtTime(0.2, now + 0.03);
    pullGain.gain.exponentialRampToValueAtTime(0.001, now + dur * 1.2);
    pullSrc.start(now);
    pullSrc.stop(now + dur * 1.2);

    // Layer 3: Micro bubbles - tiny pops inside
    for (let i = 0; i < 4; i++) {
      const t = now + 0.05 + i * 0.09 + Math.random() * 0.02;
      const bBuf = this.createNoise(0.03, 'white');
      const bSrc = this.ctx.createBufferSource();
      const bFilter = this.ctx.createBiquadFilter();
      const bGain = this.ctx.createGain();
      bSrc.buffer = bBuf;
      bFilter.type = 'bandpass';
      bFilter.frequency.value = 800 + Math.random() * 400;
      bFilter.Q.value = 5;
      bSrc.connect(bFilter);
      bFilter.connect(bGain);
      bGain.connect(gain);
      bGain.gain.setValueAtTime(0, t);
      bGain.gain.linearRampToValueAtTime(0.15, t + 0.001);
      bGain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
      bSrc.start(t);
      bSrc.stop(t + 0.04);
    }

    // Layer 4: Low thump - the physical impact
    const thump = this.ctx.createOscillator();
    const thumpGain = this.ctx.createGain();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(120, now);
    thump.frequency.exponentialRampToValueAtTime(60, now + 0.1);
    thump.connect(thumpGain);
    thumpGain.connect(gain);
    thumpGain.gain.setValueAtTime(0, now);
    thumpGain.gain.linearRampToValueAtTime(0.25, now + 0.005);
    thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    thump.start(now);
    thump.stop(now + 0.15);
  }

  // GEL - Vaselina, mais grosso, wobbly, slow
  _gel(gain, now) {
    const dur = 0.6;

    // Thick wobble - very low frequency modulation
    const wobbleOsc = this.ctx.createOscillator();
    const wobbleGain = this.ctx.createGain();
    const mainGain2 = this.ctx.createGain();
    wobbleOsc.type = 'sine';
    wobbleOsc.frequency.value = 2.5; // 2.5Hz wobble
    wobbleGain.gain.value = 0.4;
    wobbleOsc.connect(wobbleGain);
    wobbleGain.connect(mainGain2.gain);
    mainGain2.connect(gain);
    mainGain2.gain.value = 0.2;
    wobbleOsc.start(now);
    wobbleOsc.stop(now + dur);

    // Thick wet noise
    const buf = this.createNoise(dur, 'brown');
    const src = this.ctx.createBufferSource();
    const filter = this.ctx.createBiquadFilter();
    const nGain = this.ctx.createGain();
    src.buffer = buf;
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(250, now);
    filter.frequency.exponentialRampToValueAtTime(100, now + dur);
    filter.Q.value = 10;
    src.connect(filter);
    filter.connect(nGain);
    nGain.connect(mainGain2);

    nGain.gain.setValueAtTime(0, now);
    nGain.gain.linearRampToValueAtTime(0.3, now + 0.05);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.start(now);
    src.stop(now + dur);

    // Suction cup release sound at end
    setTimeout(() => {
      const rel = this.ctx.createOscillator();
      const relGain = this.ctx.createGain();
      rel.type = 'sine';
      rel.frequency.setValueAtTime(200, this.ctx.currentTime);
      rel.frequency.exponentialRampToValueAtTime(50, this.ctx.currentTime + 0.15);
      rel.connect(relGain);
      relGain.connect(this.masterGain);
      relGain.gain.setValueAtTime(0, this.ctx.currentTime);
      relGain.gain.linearRampToValueAtTime(0.2, this.ctx.currentTime + 0.01);
      relGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);
      rel.start(this.ctx.currentTime);
      rel.stop(this.ctx.currentTime + 0.15);
    }, dur * 1000);
  }

  // CRUNCH - Capivara style: crocante, multiple crisp layers
  _crunch(gain, now) {
    const layers = 5;
    for (let i = 0; i < layers; i++) {
      const delay = i * 0.015 + Math.random() * 0.008;
      const t = now + delay;
      const layerDur = 0.06 + Math.random() * 0.04;

      // Each crunch layer: bandpass noise + transient
      const buf = this.createNoise(layerDur, 'white');
      const src = this.ctx.createBufferSource();
      const filter = this.ctx.createBiquadFilter();
      const lGain = this.ctx.createGain();
      src.buffer = buf;
      filter.type = 'bandpass';
      filter.frequency.value = 1200 + i * 300 + Math.random() * 400;
      filter.Q.value = 3 + Math.random() * 2;
      src.connect(filter);
      filter.connect(lGain);
      lGain.connect(gain);

      lGain.gain.setValueAtTime(0, t);
      lGain.gain.linearRampToValueAtTime(0.5 - i * 0.05, t + 0.001);
      lGain.gain.exponentialRampToValueAtTime(0.001, t + layerDur);
      src.start(t);
      src.stop(t + layerDur);
    }

    // Initial impact thump
    const thump = this.ctx.createOscillator();
    const thumpGain = this.ctx.createGain();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(200, now);
    thump.frequency.exponentialRampToValueAtTime(80, now + 0.05);
    thump.connect(thumpGain);
    thumpGain.connect(gain);
    thumpGain.gain.setValueAtTime(0, now);
    thumpGain.gain.linearRampToValueAtTime(0.3, now + 0.001);
    thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    thump.start(now);
    thump.stop(now + 0.08);
  }

  // SOFT - Queijo/pão: slow-rise, macio, low freq
  _soft(gain, now) {
    const dur = 0.4;

    // Gentle low-frequency compression sound
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(80, now + dur * 0.7);
    osc.frequency.exponentialRampToValueAtTime(120, now + dur);
    osc.connect(oscGain);
    oscGain.connect(gain);

    // Add harmonics for body
    for (let h = 2; h <= 4; h++) {
      const harm = this.ctx.createOscillator();
      const harmGain = this.ctx.createGain();
      harm.type = 'sine';
      harm.frequency.value = osc.frequency.value * h;
      harm.connect(harmGain);
      harmGain.connect(gain);
      harmGain.gain.value = 0.1 / h;
      harm.start(now);
      harm.stop(now + dur);
    }

    oscGain.gain.setValueAtTime(0, now);
    oscGain.gain.linearRampToValueAtTime(0.25, now + 0.02);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.start(now);
    osc.stop(now + dur);

    // Soft air escape noise
    const airBuf = this.createNoise(dur, 'pink');
    const airSrc = this.ctx.createBufferSource();
    const airFilter = this.ctx.createBiquadFilter();
    const airGain = this.ctx.createGain();
    airSrc.buffer = airBuf;
    airFilter.type = 'lowpass';
    airFilter.frequency.value = 300;
    airFilter.Q.value = 2;
    airSrc.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(gain);
    airGain.gain.setValueAtTime(0, now);
    airGain.gain.linearRampToValueAtTime(0.08, now + 0.02);
    airGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    airSrc.start(now);
    airSrc.stop(now + dur);
  }

  // MELT - Manteiga derretendo: long, wet, descending
  _melt(gain, now) {
    const dur = 0.9;

    // Descending wet smear
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + dur * 0.8);
    osc.connect(oscGain);
    oscGain.connect(gain);
    oscGain.gain.setValueAtTime(0, now);
    oscGain.gain.linearRampToValueAtTime(0.2, now + 0.05);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.start(now);
    osc.stop(now + dur);

    // Thick dripping noise
    const dripBuf = this.createNoise(dur, 'brown');
    const dripSrc = this.ctx.createBufferSource();
    const dripFilter = this.ctx.createBiquadFilter();
    const dripGain = this.ctx.createGain();
    dripSrc.buffer = dripBuf;
    dripFilter.type = 'lowpass';
    dripFilter.frequency.setValueAtTime(400, now);
    dripFilter.frequency.exponentialRampToValueAtTime(120, now + dur);
    dripFilter.Q.value = 8;
    dripSrc.connect(dripFilter);
    dripFilter.connect(dripGain);
    dripGain.connect(gain);
    dripGain.gain.setValueAtTime(0, now);
    dripGain.gain.linearRampToValueAtTime(0.25, now + 0.1);
    dripGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    dripSrc.start(now);
    dripSrc.stop(now + dur);

    // Drip drops
    for (let i = 0; i < 3; i++) {
      const t = now + 0.3 + i * 0.2;
      const drop = this.ctx.createOscillator();
      const dropGain = this.ctx.createGain();
      drop.type = 'sine';
      drop.frequency.setValueAtTime(300, t);
      drop.frequency.exponentialRampToValueAtTime(80, t + 0.15);
      drop.connect(dropGain);
      dropGain.connect(this.masterGain);
      dropGain.gain.setValueAtTime(0, t);
      dropGain.gain.linearRampToValueAtTime(0.15, t + 0.005);
      dropGain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      drop.start(t);
      drop.stop(t + 0.2);
    }
  }

  // WAX - Cera quebrando: sharp cracks, crystalline
  _wax(gain, now) {
    const cracks = 4;
    for (let i = 0; i < cracks; i++) {
      const t = now + i * 0.08;
      const buf = this.createNoise(0.04, 'white');
      const src = this.ctx.createBufferSource();
      const filter = this.ctx.createBiquadFilter();
      const cGain = this.ctx.createGain();
      src.buffer = buf;
      filter.type = 'highpass';
      filter.frequency.value = 2500 + i * 600;
      filter.Q.value = 2;
      src.connect(filter);
      filter.connect(cGain);
      cGain.connect(gain);
      cGain.gain.setValueAtTime(0, t);
      cGain.gain.linearRampToValueAtTime(0.7, t + 0.0005);
      cGain.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
      src.start(t);
      src.stop(t + 0.03);
    }
    // Resonant ring after break
    const ring = this.ctx.createOscillator();
    const ringGain = this.ctx.createGain();
    ring.type = 'sine';
    ring.frequency.value = 1200;
    ring.connect(ringGain);
    ringGain.connect(gain);
    ringGain.gain.setValueAtTime(0, now + 0.2);
    ringGain.gain.linearRampToValueAtTime(0.1, now + 0.21);
    ringGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    ring.start(now + 0.2);
    ring.stop(now + 0.5);
  }

  // ICE - Gelo cristalino: high, bright, glass-like
  _ice(gain, now) {
    const dur = 0.25;

    // Glass crack - multiple high bands
    for (let i = 0; i < 3; i++) {
      const t = now + i * 0.02;
      const buf = this.createNoise(0.05, 'white');
      const src = this.ctx.createBufferSource();
      const filter = this.ctx.createBiquadFilter();
      const iGain = this.ctx.createGain();
      src.buffer = buf;
      filter.type = 'bandpass';
      filter.frequency.value = 3000 + i * 1000;
      filter.Q.value = 5;
      src.connect(filter);
      filter.connect(iGain);
      iGain.connect(gain);
      iGain.gain.setValueAtTime(0, t);
      iGain.gain.linearRampToValueAtTime(0.4, t + 0.001);
      iGain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
      src.start(t);
      src.stop(t + 0.06);
    }

    // Crystalline ring
    const ring = this.ctx.createOscillator();
    const ringGain = this.ctx.createGain();
    ring.type = 'sine';
    ring.frequency.setValueAtTime(2200, now);
    ring.frequency.exponentialRampToValueAtTime(1800, now + 0.3);
    ring.connect(ringGain);
    ringGain.connect(gain);
    ringGain.gain.setValueAtTime(0, now);
    ringGain.gain.linearRampToValueAtTime(0.15, now + 0.01);
    ringGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    ring.start(now);
    ring.stop(now + 0.4);
  }

  // POP - Pato, borracha: quick, elastic, fun
  _pop(gain, now) {
    const dur = 0.18;

    // Elastic pop - frequency sweeps up then down
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(400, now);
    osc.frequency.exponentialRampToValueAtTime(900, now + 0.02);
    osc.frequency.exponentialRampToValueAtTime(300, now + dur);
    osc.connect(oscGain);
    oscGain.connect(gain);
    oscGain.gain.setValueAtTime(0, now);
    oscGain.gain.linearRampToValueAtTime(0.35, now + 0.002);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.start(now);
    osc.stop(now + dur);

    // Air pop noise
    const buf = this.createNoise(dur, 'white');
    const src = this.ctx.createBufferSource();
    const filter = this.ctx.createBiquadFilter();
    const nGain = this.ctx.createGain();
    src.buffer = buf;
    filter.type = 'highpass';
    filter.frequency.value = 800;
    filter.Q.value = 2;
    src.connect(filter);
    filter.connect(nGain);
    nGain.connect(gain);
    nGain.gain.setValueAtTime(0, now);
    nGain.gain.linearRampToValueAtTime(0.2, now + 0.001);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.start(now);
    src.stop(now + dur);
  }

  // FLUFF - Pinguim, coelho: soft, airy, gentle
  _fluff(gain, now) {
    const dur = 0.35;

    // Soft compression
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.exponentialRampToValueAtTime(80, now + dur);
    osc.connect(oscGain);
    oscGain.connect(gain);
    oscGain.gain.setValueAtTime(0, now);
    oscGain.gain.linearRampToValueAtTime(0.2, now + 0.03);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.start(now);
    osc.stop(now + dur);

    // Fluffy air noise
    const buf = this.createNoise(dur, 'pink');
    const src = this.ctx.createBufferSource();
    const filter = this.ctx.createBiquadFilter();
    const nGain = this.ctx.createGain();
    src.buffer = buf;
    filter.type = 'lowpass';
    filter.frequency.value = 250;
    filter.Q.value = 1.5;
    src.connect(filter);
    filter.connect(nGain);
    nGain.connect(gain);
    nGain.gain.setValueAtTime(0, now);
    nGain.gain.linearRampToValueAtTime(0.1, now + 0.02);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.start(now);
    src.stop(now + dur);
  }

  // PURR - Gato: low frequency modulation
  _purr(gain, now) {
    const dur = 0.6;

    // Purr fundamental
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 25;
    osc.connect(oscGain);
    oscGain.connect(gain);
    oscGain.gain.setValueAtTime(0, now);
    oscGain.gain.linearRampToValueAtTime(0.15, now + 0.05);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.start(now);
    osc.stop(now + dur);

    // Amplitude modulation for purr texture
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.type = 'square';
    lfo.frequency.value = 25;
    lfoGain.gain.value = 0.5;
    lfo.connect(lfoGain);
    lfoGain.connect(oscGain.gain);
    lfo.start(now);
    lfo.stop(now + dur);

    // Breath noise
    const buf = this.createNoise(dur, 'brown');
    const src = this.ctx.createBufferSource();
    const filter = this.ctx.createBiquadFilter();
    const nGain = this.ctx.createGain();
    src.buffer = buf;
    filter.type = 'lowpass';
    filter.frequency.value = 200;
    src.connect(filter);
    filter.connect(nGain);
    nGain.connect(gain);
    nGain.gain.setValueAtTime(0, now);
    nGain.gain.linearRampToValueAtTime(0.05, now + 0.1);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.start(now);
    src.stop(now + dur);
  }

  // GOLD - Dourados: magical, sparkling, rich harmonics
  _gold(gain, now) {
    const dur = 0.6;

    // Rich chord
    const freqs = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    freqs.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      osc.connect(oscGain);
      oscGain.connect(gain);
      oscGain.gain.setValueAtTime(0, now + i * 0.05);
      oscGain.gain.linearRampToValueAtTime(0.18, now + i * 0.05 + 0.02);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.5);
      osc.start(now + i * 0.05);
      osc.stop(now + i * 0.05 + 0.5);
    });

    // Sparkle layer
    for (let i = 0; i < 8; i++) {
      const t = now + 0.1 + i * 0.04;
      const spark = this.ctx.createOscillator();
      const sparkGain = this.ctx.createGain();
      spark.type = 'sine';
      spark.frequency.value = 1500 + Math.random() * 2000;
      spark.connect(sparkGain);
      sparkGain.connect(this.masterGain);
      sparkGain.gain.setValueAtTime(0, t);
      sparkGain.gain.linearRampToValueAtTime(0.12, t + 0.005);
      sparkGain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
      spark.start(t);
      spark.stop(t + 0.15);
    }

    // Shimmer noise
    const buf = this.createNoise(dur, 'white');
    const src = this.ctx.createBufferSource();
    const filter = this.ctx.createBiquadFilter();
    const nGain = this.ctx.createGain();
    src.buffer = buf;
    filter.type = 'bandpass';
    filter.frequency.value = 2000;
    filter.Q.value = 3;
    src.connect(filter);
    filter.connect(nGain);
    nGain.connect(gain);
    nGain.gain.setValueAtTime(0, now);
    nGain.gain.linearRampToValueAtTime(0.08, now + 0.05);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.start(now);
    src.stop(now + dur);
  }

  // UI Sounds
  playLevelUp() {
    if (!this.enabled || !this.initialized) return Promise.resolve();
    return this.resume().then(() => {
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((freq, i) => {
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
    });
  }

  playUnlock() {
    if (!this.enabled || !this.initialized) return Promise.resolve();
    return this.resume().then(() => {
      const now = this.ctx.currentTime;
      [880, 1108.73, 1318.51, 1760, 2093].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        osc.connect(g);
        g.connect(this.masterGain);
        g.gain.setValueAtTime(0, now + i * 0.06);
        g.gain.linearRampToValueAtTime(0.25, now + i * 0.06 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.5);
        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.5);
      });
      setTimeout(() => {
        for (let j = 0; j < 10; j++) {
          const t = this.ctx.currentTime + j * 0.025;
          const s = this.ctx.createOscillator();
          const sg = this.ctx.createGain();
          s.type = 'sine';
          s.frequency.value = 1800 + Math.random() * 2500;
          s.connect(sg);
          sg.connect(this.masterGain);
          sg.gain.setValueAtTime(0, t);
          sg.gain.linearRampToValueAtTime(0.18, t + 0.003);
          sg.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
          s.start(t);
          s.stop(t + 0.12);
        }
      }, 150);
    });
  }

  playGem() {
    if (!this.enabled || !this.initialized) return Promise.resolve();
    return this.resume().then(() => {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(2000, now + 0.15);
      osc.connect(g);
      g.connect(this.masterGain);
      g.gain.setValueAtTime(0, now);
      g.gain.linearRampToValueAtTime(0.25, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    });
  }

  playClick() {
    if (!this.enabled || !this.initialized) return Promise.resolve();
    return this.resume().then(() => {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 900;
      osc.connect(g);
      g.connect(this.masterGain);
      g.gain.setValueAtTime(0, now);
      g.gain.linearRampToValueAtTime(0.12, now + 0.003);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.06);
    });
  }
}

window.AudioEngine = new AudioEngine();