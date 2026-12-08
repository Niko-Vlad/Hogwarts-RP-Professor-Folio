export type AmbientChannelId = 'hearth' | 'rain' | 'cauldron' | 'wind';

export interface AmbientChannelState {
  enabled: boolean;
  volume: number; // 0..1
}

interface ActiveNodes {
  stop: () => void;
  gain: GainNode;
}

class WizardingSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private activeLoops: Partial<Record<AmbientChannelId, ActiveNodes>> = {};

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.5;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer) return this.noiseBuffer;
    const length = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.04 * white) / 1.04;
      lastOut = data[i];
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  setMasterVolume(vol: number) {
    const ctx = this.ctx;
    if (ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(Math.max(0, Math.min(1, vol)), ctx.currentTime, 0.05);
    }
  }

  setChannel(id: AmbientChannelId, enabled: boolean, volume: number) {
    if (!enabled || volume <= 0.001) {
      const existing = this.activeLoops[id];
      if (existing) {
        existing.stop();
        delete this.activeLoops[id];
      }
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const existing = this.activeLoops[id];
    if (existing) {
      existing.gain.gain.setTargetAtTime(volume * 0.42, ctx.currentTime, 0.08);
      return;
    }

    const channelGain = ctx.createGain();
    channelGain.gain.value = volume * 0.42;
    channelGain.connect(this.masterGain);

    const buf = this.getNoiseBuffer(ctx);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    let crackleTimer: number | null = null;
    let lfo: OscillatorNode | null = null;

    if (id === 'hearth') {
      filter.type = 'lowpass';
      filter.frequency.value = 340;
      src.connect(filter);
      filter.connect(channelGain);

      crackleTimer = window.setInterval(() => {
        if (!this.ctx || !this.activeLoops.hearth) return;
        if (Math.random() > 0.45) return;
        const pop = this.ctx.createOscillator();
        const popGain = this.ctx.createGain();
        pop.type = 'triangle';
        pop.frequency.setValueAtTime(900 + Math.random() * 1400, this.ctx.currentTime);
        popGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
        popGain.gain.exponentialRampToValueAtTime(0.08, this.ctx.currentTime + 0.008);
        popGain.gain.exponentialRampToValueAtTime(0.0005, this.ctx.currentTime + 0.055);
        pop.connect(popGain);
        popGain.connect(channelGain);
        pop.start();
        pop.stop(this.ctx.currentTime + 0.06);
      }, 240);
    } else if (id === 'rain') {
      filter.type = 'bandpass';
      filter.frequency.value = 1150;
      filter.Q.value = 0.7;
      src.connect(filter);
      filter.connect(channelGain);
    } else if (id === 'cauldron') {
      filter.type = 'lowpass';
      filter.frequency.value = 260;
      src.connect(filter);
      filter.connect(channelGain);

      crackleTimer = window.setInterval(() => {
        if (!this.ctx || !this.activeLoops.cauldron) return;
        if (Math.random() > 0.55) return;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        const now = this.ctx.currentTime;
        const startF = 180 + Math.random() * 160;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(startF, now);
        osc.frequency.exponentialRampToValueAtTime(startF * 2.1, now + 0.14);
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(0.11, now + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0005, now + 0.16);
        osc.connect(g);
        g.connect(channelGain);
        osc.start(now);
        osc.stop(now + 0.17);
      }, 360);
    } else {
      // wind
      filter.type = 'bandpass';
      filter.frequency.value = 420;
      filter.Q.value = 2.2;
      lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.14;
      lfoGain.gain.value = 190;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();
      src.connect(filter);
      filter.connect(channelGain);
    }

    src.start();
    this.activeLoops[id] = {
      gain: channelGain,
      stop: () => {
        try {
          src.stop();
        } catch {
          // ignore
        }
        if (lfo) {
          try {
            lfo.stop();
          } catch {
            // ignore
          }
        }
        if (crackleTimer !== null) window.clearInterval(crackleTimer);
        channelGain.disconnect();
      },
    };
  }

  stopAllAmbient() {
    (['hearth', 'rain', 'cauldron', 'wind'] as AmbientChannelId[]).forEach((id) => {
      const loop = this.activeLoops[id];
      if (loop) {
        loop.stop();
        delete this.activeLoops[id];
      }
    });
  }

  playSfx(
    type:
      | 'pageTurn'
      | 'waxSeal'
      | 'owlPost'
      | 'lumos'
      | 'nox'
      | 'patronus'
      | 'marauder'
      | 'snitch'
      | 'timeTurner'
      | 'alohomora'
      | 'obliviate'
      | 'riddikulus'
      | 'incendio'
      | 'aguamenti'
      | 'leviosa'
      | 'peeves'
      | 'quietus'
      | 'finite',
    enabled = true
  ) {
    if (!enabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;
      const now = ctx.currentTime;

      const playTone = (
        freq: number,
        delay: number,
        dur: number,
        wave: OscillatorType = 'sine',
        peak = 0.12,
        endFreq?: number
      ) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, now + delay);
        if (endFreq !== undefined) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + delay + dur);
        }
        g.gain.setValueAtTime(0.001, now + delay);
        g.gain.exponentialRampToValueAtTime(peak, now + delay + Math.min(0.035, dur * 0.25));
        g.gain.exponentialRampToValueAtTime(0.0005, now + delay + dur);
        osc.connect(g);
        g.connect(this.masterGain!);
        osc.start(now + delay);
        osc.stop(now + delay + dur + 0.02);
      };

      if (type === 'pageTurn') {
        const src = ctx.createBufferSource();
        src.buffer = this.getNoiseBuffer(ctx);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1600, now);
        bp.frequency.exponentialRampToValueAtTime(750, now + 0.14);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(0.14, now + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0005, now + 0.15);
        src.connect(bp);
        bp.connect(g);
        g.connect(this.masterGain);
        src.start(now);
        src.stop(now + 0.16);
      } else if (type === 'waxSeal') {
        playTone(165, 0, 0.17, 'sine', 0.24, 64);
      } else if (type === 'owlPost') {
        playTone(587.33, 0, 0.44, 'sine', 0.14);
        playTone(880, 0.09, 0.44, 'sine', 0.14);
      } else if (type === 'lumos') {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) =>
          playTone(freq, idx * 0.045, 0.65, 'triangle', 0.11)
        );
      } else if (type === 'patronus') {
        [440, 554.37, 659.25, 880, 1108.73, 1318.5].forEach((freq, idx) =>
          playTone(freq, idx * 0.055, 0.9, 'sine', 0.095)
        );
      } else if (type === 'snitch') {
        [987.77, 1318.51, 1567.98, 1975.53].forEach((freq, idx) =>
          playTone(freq, idx * 0.038, 0.45, 'triangle', 0.1)
        );
      } else if (type === 'alohomora') {
        playTone(620, 0, 0.09, 'square', 0.06, 860);
        playTone(987.77, 0.1, 0.35, 'triangle', 0.11);
      } else if (type === 'timeTurner') {
        [1046.5, 880, 783.99, 659.25, 523.25, 659.25, 880].forEach((freq, idx) =>
          playTone(freq, idx * 0.05, 0.28, 'sine', 0.09)
        );
      } else if (type === 'marauder') {
        [392, 493.88, 587.33].forEach((freq, idx) =>
          playTone(freq, idx * 0.08, 0.36, 'triangle', 0.1)
        );
      } else if (type === 'obliviate') {
        playTone(622.25, 0, 0.75, 'sine', 0.12, 220);
      } else if (type === 'riddikulus') {
        [523.25, 659.25, 783.99, 659.25, 1046.5].forEach((freq, idx) =>
          playTone(freq, idx * 0.06, 0.22, 'triangle', 0.1)
        );
      } else if (type === 'incendio') {
        playTone(220, 0, 0.28, 'sawtooth', 0.07, 460);
        playTone(698.46, 0.06, 0.4, 'triangle', 0.1);
      } else if (type === 'aguamenti') {
        playTone(540, 0, 0.36, 'sine', 0.11, 290);
        playTone(820, 0.08, 0.3, 'sine', 0.08, 420);
      } else if (type === 'leviosa') {
        [523.25, 587.33, 783.99].forEach((freq, idx) =>
          playTone(freq, idx * 0.07, 0.55, 'sine', 0.1)
        );
      } else if (type === 'peeves') {
        [698.46, 622.25, 739.99, 554.37].forEach((freq, idx) =>
          playTone(freq, idx * 0.055, 0.16, 'triangle', 0.1)
        );
      } else if (type === 'quietus' || type === 'finite') {
        playTone(523.25, 0, 0.34, 'sine', 0.11, 261.63);
      } else {
        // nox
        playTone(440, 0, 0.36, 'sine', 0.16, 140);
      }
    } catch {
      // ignore WebAudio restrictions
    }
  }
}

export const soundEngine = new WizardingSoundEngine();
