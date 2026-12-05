export type AmbienceMode = 'off' | 'rain' | 'piano' | 'fireplace';

class StudyAmbienceEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private stopTimer: number | null = null;
  private activeNodes: AudioNode[] = [];
  private currentMode: AmbienceMode = 'off';
  private volume = 0.25;

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (!this.masterGain) {
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
  }

  public setVolume(nextVol: number) {
    this.volume = Math.max(0, Math.min(1, nextVol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  public getMode(): AmbienceMode {
    return this.currentMode;
  }

  public stop() {
    if (this.stopTimer !== null) {
      window.clearInterval(this.stopTimer);
      this.stopTimer = null;
    }
    for (const node of this.activeNodes) {
      try {
        if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
          (node as AudioScheduledSourceNode).stop();
        }
        node.disconnect();
      } catch {
        // ignore already-stopped nodes
      }
    }
    this.activeNodes = [];
    this.currentMode = 'off';
  }

  public start(mode: AmbienceMode, vol?: number) {
    if (typeof vol === 'number') {
      this.volume = vol;
    }
    if (mode === 'off') {
      this.stop();
      return;
    }
    if (mode === this.currentMode && this.activeNodes.length > 0) {
      this.setVolume(this.volume);
      return;
    }
    this.stop();
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;

    this.currentMode = mode;
    this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);

    if (mode === 'rain') {
      this.startRain();
    } else if (mode === 'fireplace') {
      this.startFireplace();
    } else if (mode === 'piano') {
      this.startWarmPad();
    }
  }

  private createNoiseBuffer(seconds: number): AudioBuffer {
    const ctx = this.ctx!;
    const bufferSize = ctx.sampleRate * seconds;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.03 * white) / 1.03;
      lastOut = output[i];
      output[i] *= 2.8;
    }
    return buffer;
  }

  private startRain() {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.createNoiseBuffer(4);
    src.loop = true;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 950;
    bandpass.Q.value = 0.45;

    const highshelf = ctx.createBiquadFilter();
    highshelf.type = 'lowpass';
    highshelf.frequency.value = 2400;

    const gain = ctx.createGain();
    gain.gain.value = 0.42;

    src.connect(bandpass);
    bandpass.connect(highshelf);
    highshelf.connect(gain);
    gain.connect(this.masterGain!);
    src.start();

    this.activeNodes.push(src, bandpass, highshelf, gain);
  }

  private startFireplace() {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.createNoiseBuffer(4);
    src.loop = true;

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 380;

    const gain = ctx.createGain();
    gain.gain.value = 0.65;

    src.connect(lowpass);
    lowpass.connect(gain);
    gain.connect(this.masterGain!);
    src.start();
    this.activeNodes.push(src, lowpass, gain);

    this.stopTimer = window.setInterval(() => {
      if (!this.ctx || !this.masterGain || this.currentMode !== 'fireplace') return;
      if (Math.random() > 0.45) {
        const crackOsc = this.ctx.createOscillator();
        const crackGain = this.ctx.createGain();
        crackOsc.type = 'triangle';
        crackOsc.frequency.value = 900 + Math.random() * 1400;
        const now = this.ctx.currentTime;
        crackGain.gain.setValueAtTime(0.001, now);
        crackGain.gain.exponentialRampToValueAtTime(0.06, now + 0.008);
        crackGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
        crackOsc.connect(crackGain);
        crackGain.connect(this.masterGain);
        crackOsc.start(now);
        crackOsc.stop(now + 0.05);
      }
    }, 320);
  }

  private startWarmPad() {
    const ctx = this.ctx!;
    const chords = [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0], // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 349.23] // G6/7
    ];
    let idx = 0;

    const playChord = () => {
      if (!this.ctx || !this.masterGain || this.currentMode !== 'piano') return;
      const notes = chords[idx % chords.length];
      idx += 1;
      const now = this.ctx.currentTime;

      notes.forEach((freq, i) => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;

        const startAt = now + i * 0.14;
        noteGain.gain.setValueAtTime(0.0001, startAt);
        noteGain.gain.linearRampToValueAtTime(0.08, startAt + 0.5);
        noteGain.gain.exponentialRampToValueAtTime(0.0008, startAt + 3.8);

        osc.connect(noteGain);
        noteGain.connect(this.masterGain);
        osc.start(startAt);
        osc.stop(startAt + 4.0);
      });
    };

    playChord();
    this.stopTimer = window.setInterval(playChord, 3800);
  }
}

export const ambienceEngine = new StudyAmbienceEngine();
