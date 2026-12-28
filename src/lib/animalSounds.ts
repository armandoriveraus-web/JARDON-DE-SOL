// Studio-grade procedural Web Audio API animal foley synthesizer.
// Produces warm, expressive, unmistakable animal sounds with zero external files or API limits.

export type AnimalSoundId =
  | 'lion'
  | 'cow'
  | 'elephant'
  | 'frog'
  | 'duck'
  | 'rooster'
  | 'horse'
  | 'sheep'
  | 'owl'
  | 'wolf'
  | 'dolphin'
  | 'donkey'
  | 'crow'
  | 'whale'
  | 'eagle';

function createNoiseBuffer(ctx: AudioContext, durationSec: number, type: 'white' | 'pink' | 'brown'): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  if (type === 'white') {
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  } else if (type === 'pink') {
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }
  } else {
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.03 * white) / 1.03;
      lastOut = data[i];
      data[i] *= 3.2;
    }
  }

  return buffer;
}

function playLionRoar(ctx: AudioContext, master: GainNode): void {
  const now = ctx.currentTime;
  const duration = 1.18;

  // 1. Sub-bass chest rumble
  const sub = ctx.createOscillator();
  const subGain = ctx.createGain();
  sub.type = 'triangle';
  sub.frequency.setValueAtTime(62, now);
  sub.frequency.linearRampToValueAtTime(78, now + 0.24);
  sub.frequency.exponentialRampToValueAtTime(48, now + duration);

  subGain.gain.setValueAtTime(0.001, now);
  subGain.gain.linearRampToValueAtTime(0.28, now + 0.14);
  subGain.gain.setValueAtTime(0.24, now + 0.55);
  subGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  sub.connect(subGain);
  subGain.connect(master);
  sub.start(now);
  sub.stop(now + duration + 0.05);

  // 2. Gritty vocal cord source with guttural AM flutter
  const voice = ctx.createOscillator();
  const voice2 = ctx.createOscillator();
  voice.type = 'sawtooth';
  voice2.type = 'sawtooth';
  voice.frequency.setValueAtTime(118, now);
  voice.frequency.linearRampToValueAtTime(162, now + 0.22);
  voice.frequency.linearRampToValueAtTime(142, now + 0.55);
  voice.frequency.exponentialRampToValueAtTime(74, now + duration);

  voice2.frequency.setValueAtTime(121, now);
  voice2.frequency.linearRampToValueAtTime(166, now + 0.22);
  voice2.frequency.linearRampToValueAtTime(146, now + 0.55);
  voice2.frequency.exponentialRampToValueAtTime(77, now + duration);

  // Guttural growl amplitude modulator (16–24 Hz)
  const modOsc = ctx.createOscillator();
  const modDepth = ctx.createGain();
  const rawMix = ctx.createGain();
  modOsc.type = 'sine';
  modOsc.frequency.setValueAtTime(22, now);
  modOsc.frequency.linearRampToValueAtTime(14, now + duration);
  modDepth.gain.setValueAtTime(0.32, now);
  rawMix.gain.setValueAtTime(0.68, now);
  modOsc.connect(modDepth);
  modDepth.connect(rawMix.gain);

  // Three parallel vocal tract formants ("aw-OH-aaah-grr")
  const formants = [
    { start: 230, peak: 340, end: 210, q: 3.2, gain: 0.34 },
    { start: 480, peak: 690, end: 380, q: 3.8, gain: 0.28 },
    { start: 920, peak: 1180, end: 640, q: 4.5, gain: 0.14 },
  ];

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.001, now);
  env.gain.linearRampToValueAtTime(0.85, now + 0.16);
  env.gain.setValueAtTime(0.76, now + 0.58);
  env.gain.exponentialRampToValueAtTime(0.001, now + duration);

  voice.connect(rawMix);
  voice2.connect(rawMix);

  for (const f of formants) {
    const bp = ctx.createBiquadFilter();
    const fGain = ctx.createGain();
    bp.type = 'bandpass';
    bp.Q.setValueAtTime(f.q, now);
    bp.frequency.setValueAtTime(f.start, now);
    bp.frequency.linearRampToValueAtTime(f.peak, now + 0.26);
    bp.frequency.exponentialRampToValueAtTime(f.end, now + duration);
    fGain.gain.setValueAtTime(f.gain, now);
    rawMix.connect(bp);
    bp.connect(fGain);
    fGain.connect(env);
  }
  env.connect(master);

  // 3. Roaring breath turbulence layer (brown/pink noise)
  const noise = ctx.createBufferSource();
  noise.buffer = createNoiseBuffer(ctx, duration, 'pink');
  const noiseFilter = ctx.createBiquadFilter();
  const noiseGain = ctx.createGain();
  noiseFilter.type = 'bandpass';
  noiseFilter.Q.setValueAtTime(1.1, now);
  noiseFilter.frequency.setValueAtTime(340, now);
  noiseFilter.frequency.linearRampToValueAtTime(760, now + 0.26);
  noiseFilter.frequency.exponentialRampToValueAtTime(240, now + duration);

  noiseGain.gain.setValueAtTime(0.001, now);
  noiseGain.gain.linearRampToValueAtTime(0.42, now + 0.18);
  noiseGain.gain.setValueAtTime(0.32, now + 0.6);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(master);

  voice.start(now);
  voice2.start(now);
  modOsc.start(now);
  noise.start(now);

  voice.stop(now + duration + 0.05);
  voice2.stop(now + duration + 0.05);
  modOsc.stop(now + duration + 0.05);
  noise.stop(now + duration + 0.05);
}

function playCowMoo(ctx: AudioContext, master: GainNode): void {
  const now = ctx.currentTime;
  const duration = 1.15;

  // Dual detuned sawtooth oscillators for natural warm vocal fold richness
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  osc1.type = 'sawtooth';
  osc2.type = 'sawtooth';

  // Characteristic warm moo pitch arc ("mmm-UUU-uuu")
  osc1.frequency.setValueAtTime(112, now);
  osc1.frequency.linearRampToValueAtTime(154, now + 0.28);
  osc1.frequency.setValueAtTime(148, now + 0.62);
  osc1.frequency.linearRampToValueAtTime(126, now + duration);

  osc2.frequency.setValueAtTime(113.5, now);
  osc2.frequency.linearRampToValueAtTime(155.8, now + 0.28);
  osc2.frequency.setValueAtTime(149.8, now + 0.62);
  osc2.frequency.linearRampToValueAtTime(127.4, now + duration);

  // Subtle slow vibrato
  const vib = ctx.createOscillator();
  const vibGain = ctx.createGain();
  vib.type = 'sine';
  vib.frequency.setValueAtTime(4.8, now);
  vibGain.gain.setValueAtTime(2.6, now);
  vib.connect(vibGain);
  vibGain.connect(osc1.frequency);
  vibGain.connect(osc2.frequency);

  // Warm nasal "m" -> rounded "oo/uu" vowel formants
  const f1 = ctx.createBiquadFilter();
  f1.type = 'bandpass';
  f1.Q.setValueAtTime(4.2, now);
  f1.frequency.setValueAtTime(260, now);
  f1.frequency.linearRampToValueAtTime(340, now + 0.26);
  f1.frequency.setValueAtTime(325, now + 0.72);
  f1.frequency.linearRampToValueAtTime(240, now + duration);

  const f2 = ctx.createBiquadFilter();
  f2.type = 'bandpass';
  f2.Q.setValueAtTime(4.8, now);
  f2.frequency.setValueAtTime(760, now);
  f2.frequency.linearRampToValueAtTime(640, now + 0.28);
  f2.frequency.linearRampToValueAtTime(520, now + duration);

  const f3 = ctx.createBiquadFilter();
  f3.type = 'lowpass';
  f3.frequency.setValueAtTime(980, now);

  const g1 = ctx.createGain();
  const g2 = ctx.createGain();
  const g3 = ctx.createGain();
  g1.gain.setValueAtTime(0.55, now);
  g2.gain.setValueAtTime(0.32, now);
  g3.gain.setValueAtTime(0.18, now);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.001, now);
  env.gain.linearRampToValueAtTime(0.68, now + 0.16);
  env.gain.setValueAtTime(0.62, now + 0.74);
  env.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc1.connect(f1); osc2.connect(f1); f1.connect(g1); g1.connect(env);
  osc1.connect(f2); osc2.connect(f2); f2.connect(g2); g2.connect(env);
  osc1.connect(f3); osc2.connect(f3); f3.connect(g3); g3.connect(env);
  env.connect(master);

  // Soft warm breath exhale underneath
  const breath = ctx.createBufferSource();
  breath.buffer = createNoiseBuffer(ctx, duration, 'brown');
  const bFilter = ctx.createBiquadFilter();
  const bGain = ctx.createGain();
  bFilter.type = 'lowpass';
  bFilter.frequency.setValueAtTime(360, now);
  bGain.gain.setValueAtTime(0.001, now);
  bGain.gain.linearRampToValueAtTime(0.14, now + 0.2);
  bGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  breath.connect(bFilter);
  bFilter.connect(bGain);
  bGain.connect(master);

  osc1.start(now);
  osc2.start(now);
  vib.start(now);
  breath.start(now);

  osc1.stop(now + duration + 0.05);
  osc2.stop(now + duration + 0.05);
  vib.stop(now + duration + 0.05);
  breath.stop(now + duration + 0.05);
}

function playElephantTrumpet(ctx: AudioContext, master: GainNode): void {
  const now = ctx.currentTime;
  const duration = 0.96;

  // Dual brassy sawtooth waves for trunk resonance
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  osc1.type = 'sawtooth';
  osc2.type = 'sawtooth';

  osc1.frequency.setValueAtTime(245, now);
  osc1.frequency.exponentialRampToValueAtTime(720, now + 0.18);
  osc1.frequency.linearRampToValueAtTime(640, now + 0.56);
  osc1.frequency.exponentialRampToValueAtTime(420, now + duration);

  osc2.frequency.setValueAtTime(249, now);
  osc2.frequency.exponentialRampToValueAtTime(728, now + 0.18);
  osc2.frequency.linearRampToValueAtTime(646, now + 0.56);
  osc2.frequency.exponentialRampToValueAtTime(426, now + duration);

  // Iconic rapid trunk flutter-tongue rattle (28–34 Hz)
  const flutter = ctx.createOscillator();
  const flutterDepth = ctx.createGain();
  const flutterNode = ctx.createGain();
  flutter.type = 'sine';
  flutter.frequency.setValueAtTime(32, now);
  flutter.frequency.linearRampToValueAtTime(24, now + duration);
  flutterDepth.gain.setValueAtTime(0.32, now);
  flutterNode.gain.setValueAtTime(0.68, now);
  flutter.connect(flutterDepth);
  flutterDepth.connect(flutterNode.gain);

  // Brass trunk resonant filters
  const f1 = ctx.createBiquadFilter();
  f1.type = 'bandpass';
  f1.Q.setValueAtTime(2.6, now);
  f1.frequency.setValueAtTime(680, now);
  f1.frequency.exponentialRampToValueAtTime(1480, now + 0.22);
  f1.frequency.linearRampToValueAtTime(1020, now + duration);

  const f2 = ctx.createBiquadFilter();
  f2.type = 'bandpass';
  f2.Q.setValueAtTime(3.2, now);
  f2.frequency.setValueAtTime(1400, now);
  f2.frequency.exponentialRampToValueAtTime(2600, now + 0.24);
  f2.frequency.linearRampToValueAtTime(1750, now + duration);

  const g1 = ctx.createGain();
  const g2 = ctx.createGain();
  g1.gain.setValueAtTime(0.45, now);
  g2.gain.setValueAtTime(0.26, now);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.001, now);
  env.gain.linearRampToValueAtTime(0.75, now + 0.08);
  env.gain.setValueAtTime(0.64, now + 0.56);
  env.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc1.connect(flutterNode);
  osc2.connect(flutterNode);
  flutterNode.connect(f1); f1.connect(g1); g1.connect(env);
  flutterNode.connect(f2); f2.connect(g2); g2.connect(env);
  env.connect(master);

  // High-pressure air rush from trunk
  const air = ctx.createBufferSource();
  air.buffer = createNoiseBuffer(ctx, duration, 'white');
  const airFilter = ctx.createBiquadFilter();
  const airGain = ctx.createGain();
  airFilter.type = 'bandpass';
  airFilter.Q.setValueAtTime(1.6, now);
  airFilter.frequency.setValueAtTime(1100, now);
  airFilter.frequency.exponentialRampToValueAtTime(2400, now + 0.2);
  airFilter.frequency.linearRampToValueAtTime(1250, now + duration);

  airGain.gain.setValueAtTime(0.001, now);
  airGain.gain.linearRampToValueAtTime(0.32, now + 0.07);
  airGain.gain.setValueAtTime(0.2, now + 0.5);
  airGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  air.connect(airFilter);
  airFilter.connect(airGain);
  airGain.connect(master);

  osc1.start(now);
  osc2.start(now);
  flutter.start(now);
  air.start(now);

  osc1.stop(now + duration + 0.05);
  osc2.stop(now + duration + 0.05);
  flutter.stop(now + duration + 0.05);
  air.stop(now + duration + 0.05);
}

function playFrogCroak(ctx: AudioContext, master: GainNode): void {
  const now = ctx.currentTime;

  // Classic double "Ribbit / Croac-Croac" with rapid vocal-sac pulse rattle
  const calls = [
    { start: 0, dur: 0.22, baseFreq: 195, peakFreq: 350, endFreq: 158 },
    { start: 0.34, dur: 0.25, baseFreq: 210, peakFreq: 375, endFreq: 168 },
  ];

  for (const c of calls) {
    const t = now + c.start;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(c.baseFreq, t);
    osc.frequency.exponentialRampToValueAtTime(c.peakFreq, t + c.dur * 0.38);
    osc.frequency.exponentialRampToValueAtTime(c.endFreq, t + c.dur);

    // Rapid throat-sac trill (30–36 Hz gating)
    const pulse = ctx.createOscillator();
    const pulseDepth = ctx.createGain();
    const gate = ctx.createGain();
    pulse.type = 'square';
    pulse.frequency.setValueAtTime(34, t);
    pulseDepth.gain.setValueAtTime(0.45, t);
    gate.gain.setValueAtTime(0.55, t);
    pulse.connect(pulseDepth);
    pulseDepth.connect(gate.gain);

    // Resonant double vocal-sac bandpass
    const sac1 = ctx.createBiquadFilter();
    sac1.type = 'bandpass';
    sac1.Q.setValueAtTime(4.8, t);
    sac1.frequency.setValueAtTime(520, t);
    sac1.frequency.exponentialRampToValueAtTime(760, t + c.dur * 0.4);
    sac1.frequency.exponentialRampToValueAtTime(460, t + c.dur);

    const sac2 = ctx.createBiquadFilter();
    sac2.type = 'bandpass';
    sac2.Q.setValueAtTime(5.2, t);
    sac2.frequency.setValueAtTime(1250, t);
    sac2.frequency.exponentialRampToValueAtTime(1680, t + c.dur * 0.4);
    sac2.frequency.exponentialRampToValueAtTime(1120, t + c.dur);

    const g1 = ctx.createGain();
    const g2 = ctx.createGain();
    g1.gain.setValueAtTime(0.65, t);
    g2.gain.setValueAtTime(0.32, t);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, t);
    env.gain.linearRampToValueAtTime(0.88, t + 0.025);
    env.gain.setValueAtTime(0.72, t + c.dur * 0.65);
    env.gain.exponentialRampToValueAtTime(0.001, t + c.dur);

    osc.connect(gate);
    gate.connect(sac1); sac1.connect(g1); g1.connect(env);
    gate.connect(sac2); sac2.connect(g2); g2.connect(env);
    env.connect(master);

    osc.start(t);
    pulse.start(t);
    osc.stop(t + c.dur + 0.04);
    pulse.stop(t + c.dur + 0.04);
  }
}

function playDuckQuack(ctx: AudioContext, master: GainNode): void {
  const now = ctx.currentTime;

  // Cheerful triple "Cuac-Cuac-Cuac" with unmistakable nasal duck beak formants
  const quacks = [
    { start: 0, dur: 0.16, startF: 520, peakF: 720, endF: 330 },
    { start: 0.25, dur: 0.15, startF: 550, peakF: 760, endF: 350 },
    { start: 0.49, dur: 0.19, startF: 590, peakF: 810, endF: 340 },
  ];

  for (const q of quacks) {
    const t = now + q.start;

    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(q.startF, t);
    osc.frequency.exponentialRampToValueAtTime(q.peakF, t + 0.032);
    osc.frequency.exponentialRampToValueAtTime(q.endF, t + q.dur);

    // High-Q nasal double formant ("kwaak")
    const nasal1 = ctx.createBiquadFilter();
    nasal1.type = 'bandpass';
    nasal1.Q.setValueAtTime(5.5, t);
    nasal1.frequency.setValueAtTime(980, t);
    nasal1.frequency.linearRampToValueAtTime(1280, t + 0.04);
    nasal1.frequency.exponentialRampToValueAtTime(760, t + q.dur);

    const nasal2 = ctx.createBiquadFilter();
    nasal2.type = 'bandpass';
    nasal2.Q.setValueAtTime(6.0, t);
    nasal2.frequency.setValueAtTime(1920, t);
    nasal2.frequency.linearRampToValueAtTime(2250, t + 0.04);
    nasal2.frequency.exponentialRampToValueAtTime(1450, t + q.dur);

    const g1 = ctx.createGain();
    const g2 = ctx.createGain();
    g1.gain.setValueAtTime(0.62, t);
    g2.gain.setValueAtTime(0.36, t);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, t);
    env.gain.linearRampToValueAtTime(0.85, t + 0.015);
    env.gain.setValueAtTime(0.68, t + q.dur * 0.45);
    env.gain.exponentialRampToValueAtTime(0.001, t + q.dur);

    osc.connect(nasal1); nasal1.connect(g1); g1.connect(env);
    osc.connect(nasal2); nasal2.connect(g2); g2.connect(env);
    env.connect(master);

    // Tiny reed/beak air chirp at start of each quack
    const chirp = ctx.createBufferSource();
    chirp.buffer = createNoiseBuffer(ctx, 0.06, 'white');
    const cFilter = ctx.createBiquadFilter();
    const cGain = ctx.createGain();
    cFilter.type = 'bandpass';
    cFilter.Q.setValueAtTime(2.8, t);
    cFilter.frequency.setValueAtTime(1750, t);
    cGain.gain.setValueAtTime(0.001, t);
    cGain.gain.linearRampToValueAtTime(0.22, t + 0.008);
    cGain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
    chirp.connect(cFilter);
    cFilter.connect(cGain);
    cGain.connect(master);

    osc.start(t);
    chirp.start(t);
    osc.stop(t + q.dur + 0.03);
    chirp.stop(t + 0.065);
  }
}

export function synthesizeAnimalSound(ctx: AudioContext, id: AnimalSoundId): void {
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.58, ctx.currentTime);
  master.connect(ctx.destination);

  if (id === 'lion') playLionRoar(ctx, master);
  else if (id === 'cow') playCowMoo(ctx, master);
  else if (id === 'elephant') playElephantTrumpet(ctx, master);
  else if (id === 'frog') playFrogCroak(ctx, master);
  else if (id === 'duck') playDuckQuack(ctx, master);
  else {
    // Gentle double chime fallback if a recorded MP3 clip fails to load
    const now = ctx.currentTime;
    [440, 587.33].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.14);
      gain.gain.setValueAtTime(0.001, now + i * 0.14);
      gain.gain.linearRampToValueAtTime(0.28, now + i * 0.14 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 0.32);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now + i * 0.14);
      osc.stop(now + i * 0.14 + 0.34);
    });
  }
}
