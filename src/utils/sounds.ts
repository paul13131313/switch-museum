import type { SwitchCategory } from '../data/switches';

let audioCtx: AudioContext | null = null;

function getAudioCtx(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'square',
  volume: number = 0.15,
  filterFreq?: number
) {
  const ctx = getAudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);

  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  if (filterFreq) {
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFreq, ctx.currentTime);
    osc.connect(filter);
    filter.connect(gain);
  } else {
    osc.connect(gain);
  }

  gain.connect(ctx.destination);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + duration);
}

function playNoise(duration: number, volume: number = 0.08, filterFreq: number = 3000) {
  const ctx = getAudioCtx();
  const bufferSize = ctx.sampleRate * duration;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.setValueAtTime(filterFreq, ctx.currentTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start();
}

function playClick(highPitch: boolean = true) {
  const freq = highPitch ? 2500 : 1800;
  playTone(freq, 0.04, 'square', 0.12, 4000);
  playNoise(0.03, 0.06, 5000);
}

function playSnap(heavy: boolean = false) {
  const freq = heavy ? 800 : 1200;
  playTone(freq, 0.06, 'square', 0.15, 3000);
  playNoise(0.04, 0.08, 4000);
}

function playPop() {
  playTone(600, 0.08, 'sine', 0.2);
  playTone(400, 0.06, 'sine', 0.1);
}

function playSweep(up: boolean = true) {
  const ctx = getAudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(up ? 300 : 800, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(up ? 800 : 300, ctx.currentTime + 0.12);
  gain.gain.setValueAtTime(0.12, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.15);
}

function playRatchet() {
  for (let i = 0; i < 3; i++) {
    setTimeout(() => playTone(1500 + i * 200, 0.02, 'square', 0.08), i * 25);
  }
}

function playSlide() {
  const ctx = getAudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(500, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.15);
  gain.gain.setValueAtTime(0.06, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.2);
}

function playMetal() {
  playTone(3000, 0.08, 'square', 0.1, 5000);
  playTone(1500, 0.1, 'triangle', 0.08);
  playNoise(0.05, 0.1, 6000);
}

function playBeep(high: boolean = true) {
  playTone(high ? 1800 : 1200, 0.06, 'sine', 0.15);
}

function playFlame() {
  playNoise(0.2, 0.1, 1000);
  playTone(200, 0.15, 'sawtooth', 0.04);
}

function playWater() {
  playTone(800, 0.1, 'sine', 0.08);
  setTimeout(() => playTone(1200, 0.08, 'sine', 0.06), 50);
}

function playWind() {
  playNoise(0.3, 0.06, 800);
}

function playLever() {
  playTone(400, 0.1, 'sawtooth', 0.1);
  playNoise(0.06, 0.08, 2000);
}

export function playSwitchSound(category: SwitchCategory, isOn: boolean) {
  switch (category) {
    case 'toggle':
      playClick(isOn);
      break;
    case 'rocker':
      playSnap(!isOn);
      break;
    case 'push':
      playPop();
      break;
    case 'slider':
      playSweep(isOn);
      break;
    case 'dial':
      playRatchet();
      break;
    case 'pull':
      if (isOn) playSlide();
      else playSnap(true);
      break;
    case 'key':
      playMetal();
      break;
    case 'touch':
      playBeep(isOn);
      break;
    case 'natural':
      if (isOn) playFlame();
      else playWater();
      break;
    case 'special':
      playLever();
      playWind();
      break;
  }
}
