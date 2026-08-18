const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98];

class MusicBox {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private lastIndex = 4;
  private _playing = false;

  get playing(): boolean {
    return this._playing;
  }

  private ensure(): void {
    if (this.ctx) return;
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    this.ctx = new Ctor();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(this.ctx.destination);

    const delay = this.ctx.createDelay(2);
    delay.delayTime.value = 0.46;
    const feedback = this.ctx.createGain();
    feedback.gain.value = 0.32;
    const wet = this.ctx.createGain();
    wet.gain.value = 0.38;
    this.master.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(this.ctx.destination);
  }

  private pluck(freq: number, when: number, gain = 0.16): void {
    if (!this.ctx || !this.master) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const shimmer = this.ctx.createOscillator();
    shimmer.type = 'sine';
    shimmer.frequency.value = freq * 3;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(gain, when + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 2.6);

    const g2 = this.ctx.createGain();
    g2.gain.setValueAtTime(0, when);
    g2.gain.linearRampToValueAtTime(gain * 0.12, when + 0.01);
    g2.gain.exponentialRampToValueAtTime(0.0001, when + 1.2);

    osc.connect(g);
    g.connect(this.master);
    shimmer.connect(g2);
    g2.connect(this.master);
    osc.start(when);
    osc.stop(when + 2.8);
    shimmer.start(when);
    shimmer.stop(when + 1.4);
  }

  private scheduleNext(): void {
    if (!this.ctx || !this._playing) return;
    const rest = Math.random() < 0.22;
    if (!rest) {
      const move = Math.floor(Math.random() * 5) - 2;
      this.lastIndex = Math.min(SCALE.length - 1, Math.max(0, this.lastIndex + move));
      this.pluck(SCALE[this.lastIndex], this.ctx.currentTime + 0.02);
      if (Math.random() < 0.24) {
        const harmony = Math.min(SCALE.length - 1, this.lastIndex + 2);
        this.pluck(SCALE[harmony], this.ctx.currentTime + 0.28, 0.09);
      }
    }
    this.timer = setTimeout(() => this.scheduleNext(), 420 + Math.random() * 520);
  }

  async start(): Promise<void> {
    this.ensure();
    if (!this.ctx || !this.master) return;
    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        /* ignore */
      }
    }
    this._playing = true;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(0.5, now + 1.2);
    if (this.timer) clearTimeout(this.timer);
    this.scheduleNext();
  }

  stop(): void {
    this._playing = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.ctx && this.master) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(this.master.gain.value, now);
      this.master.gain.linearRampToValueAtTime(0, now + 0.8);
    }
  }

  async toggle(): Promise<boolean> {
    if (this._playing) this.stop();
    else await this.start();
    return this._playing;
  }
}

export const musicBox = new MusicBox();
