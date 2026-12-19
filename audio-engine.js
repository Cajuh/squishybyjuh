/**
 * Squishys by Juh - Audio Engine
 * Web Audio API based sound generation for satisfying ASMR sounds
 */

class AudioEngine {
    constructor() {
        this.audioContext = null;
        this.enabled = true;
        this.masterGain = null;
        this.soundCache = new Map();
        this.initialized = false;
    }

    // Initialize audio context on first user interaction
    async init() {
        if (this.initialized) return;

        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.masterGain = this.audioContext.createGain();
            this.masterGain.connect(this.audioContext.destination);
            this.masterGain.gain.value = 0.5;
            this.initialized = true;
        } catch (e) {
            console.warn('Web Audio API not supported:', e);
            this.enabled = false;
        }
    }

    // Resume context if suspended (browser policy)
    async resume() {
        if (this.audioContext && this.audioContext.state === 'suspended') {
            await this.audioContext.resume();
        }
    }

    setEnabled(enabled) {
        this.enabled = enabled;
        if (this.masterGain) {
            this.masterGain.gain.value = enabled ? 0.5 : 0;
        }
    }

    setVolume(volume) {
        if (this.masterGain) {
            this.masterGain.gain.value = Math.max(0, Math.min(1, volume)) * (this.enabled ? 1 : 0);
        }
    }

    // Generate noise buffer
    createNoiseBuffer(duration, type = 'white') {
        const sampleRate = this.audioContext.sampleRate;
        const length = Math.floor(sampleRate * duration);
        const buffer = this.audioContext.createBuffer(1, length, sampleRate);
        const data = buffer.getChannelData(0);

        for (let i = 0; i < length; i++) {
            if (type === 'white') {
                data[i] = Math.random() * 2 - 1;
            } else if (type === 'pink') {
                // Simple pink noise approximation
                data[i] = (Math.random() * 2 - 1) * Math.pow(i / length, 0.5);
            } else if (type === 'brown') {
                data[i] = (Math.random() * 2 - 1) * (1 - i / length);
            }
        }
        return buffer;
    }

    // Main sound generation function
    playSquishSound(squishyId, intensity = 1) {
        if (!this.enabled || !this.initialized) return Promise.resolve();
        return this.resume().then(() => this._generateSound(squishyId, intensity));
    }

    async _generateSound(squishyId, intensity) {
        const squishy = window.SQUISHY_DATA.SQUISHY_TYPES[squishyId];
        if (!squishy) return;

        const params = { ...squishy.soundParams };
        const now = this.audioContext.currentTime;

        // Create master gain for this sound
        const soundGain = this.audioContext.createGain();
        soundGain.connect(this.masterGain);
        soundGain.gain.value = 0.3 * intensity;

        // Apply sound profile
        switch (params.type) {
            case 'sine':
                this._playToneSound(soundGain, params, now);
                break;
            case 'square':
                this._playSquareSound(soundGain, params, now);
                break;
            case 'noise':
                this._playNoiseSound(soundGain, params, now);
                break;
            case 'mixed':
                this._playMixedSound(soundGain, params, now, squishyId);
                break;
        }

        // Special effects
        if (params.stretchEffect) this._addStretchEffect(soundGain, params, now);
        if (params.wobbleEffect) this._addWobbleEffect(soundGain, params, now);
        if (params.purrEffect) this._addPurrEffect(soundGain, params, now);
        if (params.squeakEffect) this._addSqueakEffect(soundGain, params, now);
        if (params.breakSound) this._addBreakEffect(soundGain, params, now);
        if (params.heartbeatEffect) this._addHeartbeatEffect(soundGain, params, now);
        if (params.bounceEffect) this._addBounceEffect(soundGain, params, now);
        if (params.twinkleEffect) this._addTwinkleEffect(soundGain, params, now);
        if (params.popEffect) this._addPopEffect(soundGain, params, now);
        if (params.wetEffect) this._addWetEffect(soundGain, params, now);
        if (params.cosmicEffect) this._addCosmicEffect(soundGain, params, now);
    }

    // Base tone generator
    _playToneSound(gainNode, params, now) {
        const osc = this.audioContext.createOscillator();
        const oscGain = this.audioContext.createGain();

        osc.type = 'sine';
        osc.frequency.value = params.baseFreq + (Math.random() - 0.5) * params.freqVariation;
        osc.connect(oscGain);
        oscGain.connect(gainNode);

        // Add harmonics
        params.harmonics.forEach((level, i) => {
            if (i === 0 || level === 0) return;
            const harm = this.audioContext.createOscillator();
            const harmGain = this.audioContext.createGain();
            harm.type = 'sine';
            harm.frequency.value = osc.frequency.value * (i + 1);
            harm.connect(harmGain);
            harmGain.connect(gainNode);
            harmGain.gain.value = level * 0.3;
            harm.start(now);
            harm.stop(now + params.duration);
        });

        // Envelope
        oscGain.gain.setValueAtTime(0, now);
        oscGain.gain.linearRampToValueAtTime(1, now + params.attack);
        oscGain.gain.exponentialRampToValueAtTime(0.001, now + params.duration);

        osc.start(now);
        osc.stop(now + params.duration);
    }

    // Square wave for squeaky sounds
    _playSquareSound(gainNode, params, now) {
        const osc = this.audioContext.createOscillator();
        const oscGain = this.audioContext.createGain();

        osc.type = 'square';
        osc.frequency.value = params.baseFreq + (Math.random() - 0.5) * params.freqVariation;
        osc.connect(oscGain);
        oscGain.connect(gainNode);

        // Add harmonics for richness
        params.harmonics.forEach((level, i) => {
            if (i === 0 || level === 0) return;
            const harm = this.audioContext.createOscillator();
            const harmGain = this.audioContext.createGain();
            harm.type = 'square';
            harm.frequency.value = osc.frequency.value * (i + 1);
            harm.connect(harmGain);
            harmGain.connect(gainNode);
            harmGain.gain.value = level * 0.2;
            harm.start(now);
            harm.stop(now + params.duration);
        });

        oscGain.gain.setValueAtTime(0, now);
        oscGain.gain.linearRampToValueAtTime(0.5, now + params.attack);
        oscGain.gain.exponentialRampToValueAtTime(0.001, now + params.duration);

        osc.start(now);
        osc.stop(now + params.duration);
    }

    // Noise-based sounds (crunchy, crunch)
    _playNoiseSound(gainNode, params, now) {
        const buffer = this.createNoiseBuffer(params.duration, 'white');
        const source = this.audioContext.createBufferSource();
        const filter = this.audioContext.createBiquadFilter();
        const noiseGain = this.audioContext.createGain();

        source.buffer = buffer;
        filter.type = 'bandpass';
        filter.frequency.value = params.baseFreq;
        filter.Q.value = 2;

        source.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(gainNode);

        // Envelope with multiple crunches
        const crunchCount = params.crackleCount || 3;
        for (let i = 0; i < crunchCount; i++) {
            const t = now + (i / crunchCount) * params.duration * 0.8;
            noiseGain.gain.setValueAtTime(0, t);
            noiseGain.gain.linearRampToValueAtTime(params.noiseAmount, t + 0.01);
            noiseGain.gain.exponentialRampToValueAtTime(0.001, t + params.duration / crunchCount);
        }

        source.start(now);
        source.stop(now + params.duration);
    }

    // Mixed tone + noise
    _playMixedSound(gainNode, params, now, squishyId) {
        // Play tone component
        if (params.harmonics.length > 0) {
            const osc = this.audioContext.createOscillator();
            const oscGain = this.audioContext.createGain();
            osc.type = 'sine';
            osc.frequency.value = params.baseFreq;
            osc.connect(oscGain);
            oscGain.connect(gainNode);
            oscGain.gain.setValueAtTime(0, now);
            oscGain.gain.linearRampToValueAtTime(0.3, now + params.attack);
            oscGain.gain.exponentialRampToValueAtTime(0.001, now + params.duration);
            osc.start(now);
            osc.stop(now + params.duration);

            params.harmonics.forEach((level, i) => {
                if (i === 0 || level === 0) return;
                const harm = this.audioContext.createOscillator();
                const harmGain = this.audioContext.createGain();
                harm.type = 'sine';
                harm.frequency.value = osc.frequency.value * (i + 1);
                harm.connect(harmGain);
                harmGain.connect(gainNode);
                harmGain.gain.value = level * 0.2;
                harm.start(now);
                harm.stop(now + params.duration);
            });
        }

        // Play noise component
        if (params.noiseAmount > 0) {
            const buffer = this.createNoiseBuffer(params.duration * 0.5, 'white');
            const source = this.audioContext.createBufferSource();
            const filter = this.audioContext.createBiquadFilter();
            const noiseGain = this.audioContext.createGain();

            source.buffer = buffer;
            filter.type = 'highpass';
            filter.frequency.value = 800;
            source.connect(filter);
            filter.connect(noiseGain);
            noiseGain.connect(gainNode);

            const crunchCount = params.crunchCount || 2;
            for (let i = 0; i < crunchCount; i++) {
                const t = now + (i / crunchCount) * params.duration * 0.6;
                noiseGain.gain.setValueAtTime(0, t);
                noiseGain.gain.linearRampToValueAtTime(params.noiseAmount * 0.5, t + 0.005);
                noiseGain.gain.exponentialRampToValueAtTime(0.001, t + params.duration / crunchCount);
            }

            source.start(now);
            source.stop(now + params.duration * 0.5);
        }
    }

    // ========================================
    // SPECIAL EFFECTS
    // ========================================

    _addStretchEffect(gainNode, params, now) {
        // Frequency glide down then up
        const osc = this.audioContext.createOscillator();
        const oscGain = this.audioContext.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(params.baseFreq * 1.5, now);
        osc.frequency.exponentialRampToValueAtTime(params.baseFreq * 0.5, now + params.duration * 0.6);
        osc.frequency.exponentialRampToValueAtTime(params.baseFreq, now + params.duration);
        osc.connect(oscGain);
        oscGain.connect(gainNode);
        oscGain.gain.setValueAtTime(0, now);
        oscGain.gain.linearRampToValueAtTime(0.2, now + 0.05);
        oscGain.gain.exponentialRampToValueAtTime(0.001, now + params.duration);
        osc.start(now);
        osc.stop(now + params.duration);
    }

    _addWobbleEffect(gainNode, params, now) {
        // LFO modulating amplitude
        const lfo = this.audioContext.createOscillator();
        const lfoGain = this.audioContext.createGain();
        const mainGain = this.audioContext.createGain();

        lfo.type = 'sine';
        lfo.frequency.value = params.wobbleFreq || 4;
        lfoGain.gain.value = 0.3;
        lfo.connect(lfoGain);
        lfoGain.connect(mainGain.gain);

        mainGain.connect(gainNode);
        mainGain.gain.value = 0.2;

        lfo.start(now);
        lfo.stop(now + params.duration);
    }

    _addPurrEffect(gainNode, params, now) {
        // Rapid amplitude modulation for purr
        const lfo = this.audioContext.createOscillator();
        const lfoGain = this.audioContext.createGain();

        lfo.type = 'square';
        lfo.frequency.value = params.purrFreq || 25;
        lfoGain.gain.value = 0.4;
        lfo.connect(lfoGain);
        lfoGain.connect(gainNode.gain);

        lfo.start(now);
        lfo.stop(now + params.duration);
    }

    _addSqueakEffect(gainNode, params, now) {
        // Quick frequency sweep up
        const osc = this.audioContext.createOscillator();
        const oscGain = this.audioContext.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(params.baseFreq * 0.5, now);
        osc.frequency.exponentialRampToValueAtTime(params.baseFreq * 2, now + 0.05);
        osc.frequency.exponentialRampToValueAtTime(params.baseFreq, now + params.duration);
        osc.connect(oscGain);
        oscGain.connect(gainNode);
        oscGain.gain.setValueAtTime(0, now);
        oscGain.gain.linearRampToValueAtTime(0.4, now + 0.01);
        oscGain.gain.exponentialRampToValueAtTime(0.001, now + params.duration);
        osc.start(now);
        osc.stop(now + params.duration);
    }

    _addBreakEffect(gainNode, params, now) {
        // Multiple sharp cracks
        const shatterCount = params.shatterCount || 3;
        for (let i = 0; i < shatterCount; i++) {
            const t = now + params.duration * 0.3 + (i * params.duration * 0.15);
            const buffer = this.createNoiseBuffer(0.05, 'white');
            const source = this.audioContext.createBufferSource();
            const filter = this.audioContext.createBiquadFilter();
            const crackGain = this.audioContext.createGain();

            source.buffer = buffer;
            filter.type = 'highpass';
            filter.frequency.value = 2000 + i * 500;
            source.connect(filter);
            filter.connect(crackGain);
            crackGain.connect(gainNode);

            crackGain.gain.setValueAtTime(0, t);
            crackGain.gain.linearRampToValueAtTime(0.6, t + 0.001);
            crackGain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);

            source.start(t);
            source.stop(t + 0.05);
        }
    }

    _addHeartbeatEffect(gainNode, params, now) {
        // Double thump: lub-dub
        const beats = [
            { time: now, freq: params.baseFreq, dur: 0.1 },
            { time: now + 0.12, freq: params.baseFreq * 0.8, dur: 0.15 },
            { time: now + 0.4, freq: params.baseFreq, dur: 0.1 },
            { time: now + 0.52, freq: params.baseFreq * 0.8, dur: 0.15 }
        ];

        beats.forEach(beat => {
            const osc = this.audioContext.createOscillator();
            const oscGain = this.audioContext.createGain();
            osc.type = 'sine';
            osc.frequency.value = beat.freq;
            osc.connect(oscGain);
            oscGain.connect(gainNode);
            oscGain.gain.setValueAtTime(0, beat.time);
            oscGain.gain.linearRampToValueAtTime(0.5, beat.time + 0.01);
            oscGain.gain.exponentialRampToValueAtTime(0.001, beat.time + beat.dur);
            osc.start(beat.time);
            osc.stop(beat.time + beat.dur);
        });
    }

    _addBounceEffect(gainNode, params, now) {
        // Quick decay with slight pitch drop
        const osc = this.audioContext.createOscillator();
        const oscGain = this.audioContext.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(params.baseFreq * 1.3, now);
        osc.frequency.exponentialRampToValueAtTime(params.baseFreq * 0.7, now + params.duration);
        osc.connect(oscGain);
        oscGain.connect(gainNode);
        oscGain.gain.setValueAtTime(0, now);
        oscGain.gain.linearRampToValueAtTime(0.6, now + 0.005);
        oscGain.gain.exponentialRampToValueAtTime(0.001, now + params.duration);
        osc.start(now);
        osc.stop(now + params.duration);
    }

    _addTwinkleEffect(gainNode, params, now) {
        // Multiple high-pitched short tones
        for (let i = 0; i < 5; i++) {
            const t = now + i * 0.06;
            const osc = this.audioContext.createOscillator();
            const oscGain = this.audioContext.createGain();
            osc.type = 'sine';
            osc.frequency.value = params.baseFreq + i * 200 + Math.random() * 100;
            osc.connect(oscGain);
            oscGain.connect(gainNode);
            oscGain.gain.setValueAtTime(0, t);
            oscGain.gain.linearRampToValueAtTime(0.3, t + 0.01);
            oscGain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
            osc.start(t);
            osc.stop(t + 0.15);
        }
    }

    _addPopEffect(gainNode, params, now) {
        // Sharp pop with quick decay
        const osc = this.audioContext.createOscillator();
        const oscGain = this.audioContext.createGain();
        osc.type = 'sine';
        osc.frequency.value = params.baseFreq;
        osc.connect(oscGain);
        oscGain.connect(gainNode);
        oscGain.gain.setValueAtTime(0, now);
        oscGain.gain.linearRampToValueAtTime(0.8, now + 0.001);
        oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);

        // Add noise burst
        const buffer = this.createNoiseBuffer(0.03, 'white');
        const source = this.audioContext.createBufferSource();
        const filter = this.audioContext.createBiquadFilter();
        const noiseGain = this.audioContext.createGain();
        source.buffer = buffer;
        filter.type = 'highpass';
        filter.frequency.value = 1000;
        source.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(gainNode);
        noiseGain.gain.setValueAtTime(0, now);
        noiseGain.gain.linearRampToValueAtTime(0.3, now + 0.001);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
        source.start(now);
        source.stop(now + 0.03);
    }

    _addWetEffect(gainNode, params, now) {
        // Wet/squelchy sound - filtered noise with resonance
        const buffer = this.createNoiseBuffer(params.duration, 'pink');
        const source = this.audioContext.createBufferSource();
        const filter = this.audioContext.createBiquadFilter();
        const wetGain = this.audioContext.createGain();

        source.buffer = buffer;
        filter.type = 'lowpass';
        filter.frequency.value = 400;
        filter.Q.value = 8; // High resonance for wet sound
        source.connect(filter);
        filter.connect(wetGain);
        wetGain.connect(gainNode);

        wetGain.gain.setValueAtTime(0, now);
        wetGain.gain.linearRampToValueAtTime(params.noiseAmount, now + params.attack);
        wetGain.gain.exponentialRampToValueAtTime(0.001, now + params.duration);

        source.start(now);
        source.stop(now + params.duration);
    }

    _addCosmicEffect(gainNode, params, now) {
        // Deep resonant hum with shimmering harmonics
        const osc = this.audioContext.createOscillator();
        const oscGain = this.audioContext.createGain();
        osc.type = 'sine';
        osc.frequency.value = params.baseFreq;
        osc.connect(oscGain);
        oscGain.connect(gainNode);

        // Rich harmonics
        params.harmonics.forEach((level, i) => {
            if (i === 0 || level === 0) return;
            const harm = this.audioContext.createOscillator();
            const harmGain = this.audioContext.createGain();
            harm.type = 'sine';
            harm.frequency.value = osc.frequency.value * (i + 1);
            harm.connect(harmGain);
            harmGain.connect(gainNode);
            harmGain.gain.value = level * 0.4;
            harm.start(now);
            harm.stop(now + params.duration);
        });

        // Slow LFO on filter for movement
        const lfo = this.audioContext.createOscillator();
        const lfoGain = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 200;
        filter.Q.value = 5;

        oscGain.connect(filter);
        filter.connect(gainNode);

        lfo.type = 'sine';
        lfo.frequency.value = 0.3;
        lfoGain.gain.value = 100;
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);

        oscGain.gain.setValueAtTime(0, now);
        oscGain.gain.linearRampToValueAtTime(0.4, now + params.attack);
        oscGain.gain.exponentialRampToValueAtTime(0.001, now + params.duration);

        osc.start(now);
        lfo.start(now);
        osc.stop(now + params.duration);
        lfo.stop(now + params.duration);
    }

    // Play level up fanfare
    playLevelUp() {
        if (!this.enabled || !this.initialized) return Promise.resolve();
        return this.resume().then(() => {
            const now = this.audioContext.currentTime;
            const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6

            notes.forEach((freq, i) => {
                const osc = this.audioContext.createOscillator();
                const oscGain = this.audioContext.createGain();
                osc.type = 'sine';
                osc.frequency.value = freq;
                osc.connect(oscGain);
                oscGain.connect(this.masterGain);
                oscGain.gain.setValueAtTime(0, now + i * 0.1);
                oscGain.gain.linearRampToValueAtTime(0.2, now + i * 0.1 + 0.02);
                oscGain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.3);
                osc.start(now + i * 0.1);
                osc.stop(now + i * 0.1 + 0.3);
            });
        });
    }

    // Play unlock sound
    playUnlock() {
        if (!this.enabled || !this.initialized) return Promise.resolve();
        return this.resume().then(() => {
            const now = this.audioContext.currentTime;
            const notes = [880, 1108.73, 1318.51, 1760]; // A5, C#6, E6, A6

            notes.forEach((freq, i) => {
                const osc = this.audioContext.createOscillator();
                const oscGain = this.audioContext.createGain();
                osc.type = 'sine';
                osc.frequency.value = freq;
                osc.connect(oscGain);
                oscGain.connect(this.masterGain);
                oscGain.gain.setValueAtTime(0, now + i * 0.08);
                oscGain.gain.linearRampToValueAtTime(0.25, now + i * 0.08 + 0.01);
                oscGain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.4);
                osc.start(now + i * 0.08);
                osc.stop(now + i * 0.08 + 0.4);
            });

            // Add sparkle
            setTimeout(() => {
                for (let j = 0; j < 8; j++) {
                    const t = this.audioContext.currentTime + j * 0.03;
                    const spark = this.audioContext.createOscillator();
                    const sparkGain = this.audioContext.createGain();
                    spark.type = 'sine';
                    spark.frequency.value = 2000 + Math.random() * 2000;
                    spark.connect(sparkGain);
                    sparkGain.connect(this.masterGain);
                    sparkGain.gain.setValueAtTime(0, t);
                    sparkGain.gain.linearRampToValueAtTime(0.15, t + 0.005);
                    sparkGain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
                    spark.start(t);
                    spark.stop(t + 0.1);
                }
            }, 200);
        });
    }

    // Play coin/gem sound
    playGem() {
        if (!this.enabled || !this.initialized) return Promise.resolve();
        return this.resume().then(() => {
            const now = this.audioContext.currentTime;
            const osc = this.audioContext.createOscillator();
            const oscGain = this.audioContext.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(1000, now);
            osc.frequency.exponentialRampToValueAtTime(2000, now + 0.1);
            osc.connect(oscGain);
            oscGain.connect(this.masterGain);
            oscGain.gain.setValueAtTime(0, now);
            oscGain.gain.linearRampToValueAtTime(0.2, now + 0.01);
            oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
            osc.start(now);
            osc.stop(now + 0.2);
        });
    }

    // Play button click
    playClick() {
        if (!this.enabled || !this.initialized) return Promise.resolve();
        return this.resume().then(() => {
            const now = this.audioContext.currentTime;
            const osc = this.audioContext.createOscillator();
            const oscGain = this.audioContext.createGain();
            osc.type = 'sine';
            osc.frequency.value = 800;
            osc.connect(oscGain);
            oscGain.connect(this.masterGain);
            oscGain.gain.setValueAtTime(0, now);
            oscGain.gain.linearRampToValueAtTime(0.1, now + 0.005);
            oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
            osc.start(now);
            osc.stop(now + 0.08);
        });
    }
}

// Export singleton
window.AudioEngine = new AudioEngine();