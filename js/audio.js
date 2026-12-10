// Web Audio API synthesizer for Riker's clatter, purrs, and chimes
class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('riker_muted') === '1';
  }

  ensureCtx() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('riker_muted', this.muted ? '1' : '0');
    return this.muted;
  }

  playTone(freq, duration = 0.1, type = 'sine', gainVal = 0.12, slideTo = null) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playSwap() {
    this.playTone(320, 0.08, 'triangle', 0.08, 440);
  }

  playInvalid() {
    this.playTone(180, 0.12, 'sawtooth', 0.07, 130);
  }

  playClatter(itemType = 'coffeepens', fast = false) {
    const dur = fast ? 0.07 : 0.13;
    const vol = fast ? 0.09 : 0.13;
    switch (itemType) {
      case 'glasses':
      case 'earbuds':
        this.playTone(1150 + Math.random() * 300, dur, 'sine', vol, 780);
        break;
      case 'coffeepens':
        this.playTone(680 + Math.random() * 200, dur, 'triangle', vol, 420);
        setTimeout(() => this.playTone(940, dur * 0.8, 'sine', vol * 0.7, 620), fast ? 25 : 45);
        break;
      case 'plasticbag':
        this.playTone(420 + Math.random() * 180, dur, 'sawtooth', vol * 0.65, 220);
        break;
      case 'remote':
        this.playTone(170, dur, 'square', vol * 0.7, 90);
        break;
      default:
        this.playTone(340 + Math.random() * 120, dur, 'triangle', vol, 210);
    }
  }

  playBooster() {
    this.playTone(520, 0.18, 'triangle', 0.14, 980);
  }

  playMeow() {
    this.playTone(520, 0.22, 'triangle', 0.14, 780);
    setTimeout(() => this.playTone(760, 0.2, 'triangle', 0.12, 480), 140);
  }

  playWin() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 0.22, 'triangle', 0.13), idx * 95);
    });
  }
}

export const sfx = new SoundFX();
