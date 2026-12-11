/**
 * Procedural Web Audio Indian Ambient Synthesizer
 * Generates an ethereal Tanpura drone (Sa-Pa C# harmonic resonance) 
 * and gentle temple bell chimes entirely in real-time in the browser.
 * 
 * Network footprint: 0 KB (No heavy MP3/WAV files to download!)
 */

class AmbientSynthesizer {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private masterGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private chimeTimer: ReturnType<typeof setInterval> | null = null;

  private initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public start() {
    try {
      this.initContext();
      if (!this.ctx) return;

      this.isPlaying = true;
      const now = this.ctx.currentTime;

      // Master Gain with gentle fade in
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.001, now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.28, now + 3);
      this.masterGain.connect(this.ctx.destination);

      // Lowpass warmth filter
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(650, now);
      filter.connect(this.masterGain);

      // Tanpura frequencies (C#3 fundamental: ~138.59Hz, G#3 fifth: ~207.65Hz, C#4 octave: 277.18Hz)
      const freqs = [138.59, 207.65, 277.18, 138.59 * 2];
      this.droneOscs = [];

      freqs.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const oscGain = this.ctx.createGain();

        // Slight micro-detuning for rich acoustic warmth
        const detune = (idx - 1.5) * 3.5;
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime(detune, now);

        // LFO for subtle breathing pulse
        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        lfo.frequency.setValueAtTime(0.15 + idx * 0.05, now);
        lfoGain.gain.setValueAtTime(0.04, now);
        lfo.connect(lfoGain);

        oscGain.gain.setValueAtTime(0.08 / (idx + 1), now);
        lfoGain.connect(oscGain.gain);

        osc.connect(oscGain);
        oscGain.connect(filter);

        osc.start(now);
        lfo.start(now);
        this.droneOscs.push(osc);
      });

      // Periodic gentle temple chime (every 4 to 7 seconds)
      const playTempleBell = () => {
        if (!this.isPlaying || !this.ctx || !this.masterGain) return;
        const chimeNow = this.ctx.currentTime;
        const bellNotes = [554.37, 622.25, 830.61, 1108.73]; // C#5, D#5, G#5, C#6
        const randomNote = bellNotes[Math.floor(Math.random() * bellNotes.length)];

        const chimeOsc = this.ctx.createOscillator();
        const chimeGain = this.ctx.createGain();

        chimeOsc.type = 'sine';
        chimeOsc.frequency.setValueAtTime(randomNote, chimeNow);

        chimeGain.gain.setValueAtTime(0.0001, chimeNow);
        chimeGain.gain.linearRampToValueAtTime(0.045, chimeNow + 0.04);
        chimeGain.gain.exponentialRampToValueAtTime(0.0001, chimeNow + 3.5);

        chimeOsc.connect(chimeGain);
        chimeGain.connect(this.masterGain);

        chimeOsc.start(chimeNow);
        chimeOsc.stop(chimeNow + 3.6);
      };

      playTempleBell();
      this.chimeTimer = setInterval(() => {
        playTempleBell();
      }, 5500);

    } catch (e) {
      console.warn('Audio synthesis not permitted or supported yet:', e);
      this.isPlaying = false;
    }
  }

  public stop() {
    if (!this.isPlaying || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      if (this.masterGain) {
        this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
      }
      setTimeout(() => {
        this.droneOscs.forEach(osc => {
          try {
            osc.stop();
            osc.disconnect();
          } catch {
            // Already stopped
          }
        });
        this.droneOscs = [];
        if (this.chimeTimer) {
          clearInterval(this.chimeTimer);
          this.chimeTimer = null;
        }
        this.isPlaying = false;
      }, 1300);
    } catch {
      this.isPlaying = false;
    }
  }
}

export const ambientAudio = new AmbientSynthesizer();
