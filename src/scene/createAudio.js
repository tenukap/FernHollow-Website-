/* ---- ambient sound: a soft synthesized pad and wind, through a low-pass filter ---- */
export function createAudio() {
  return { ctx: null, gain: null, lp: null, on: false,
  init() { if (this.ctx) return; const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const ctx = this.ctx = new C();
    this.gain = ctx.createGain(); this.gain.gain.value = 0; this.lp = ctx.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 3200;
    this.lp.connect(this.gain).connect(ctx.destination);
    [146.83, 220, 277.18, 329.63, 440].forEach((f, i) => { const o = ctx.createOscillator(), g = ctx.createGain(), l = ctx.createOscillator(), lg = ctx.createGain();
      o.type = i % 2 ? 'sine' : 'triangle'; o.frequency.value = f; o.detune.value = (i - 2) * 4; g.gain.value = .05 / (1 + i * .4);
      l.frequency.value = .05 + i * .03; lg.gain.value = .03; l.connect(lg).connect(g.gain); o.connect(g).connect(this.lp); o.start(); l.start(); });
    const nb = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate), d = nb.getChannelData(0); let b = 0;
    for (let i = 0; i < d.length; i++) { b = .985 * b + .015 * (Math.random() * 2 - 1); d[i] = b * 3.2; }
    const n = ctx.createBufferSource(); n.buffer = nb; n.loop = true; const ng = ctx.createGain(); ng.gain.value = .18; n.connect(ng).connect(this.lp); n.start(); },
  toggle() { this.init(); if (!this.ctx) return false; this.ctx.resume(); this.on = !this.on; const t = this.ctx.currentTime;
    this.gain.gain.cancelScheduledValues(t); this.gain.gain.setTargetAtTime(this.on ? .9 : 0, t, .6); return this.on; },
  muffle(m) { if (!this.ctx) return; this.lp.frequency.setTargetAtTime(m ? 420 : 3200, this.ctx.currentTime, .5); },
  destroy() { if (this.ctx) this.ctx.close(); this.ctx = null; this.on = false; },
  };
}
