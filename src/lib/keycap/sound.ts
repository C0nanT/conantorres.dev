import type { SwitchId } from './switches'

// Mechanical key switch sounds, synthesised with the Web Audio API (no audio
// files). Browser only: the AudioContext opens on the first press, which is a
// user gesture, so autoplay rules allow it. A new switch is a new entry in
// SOUNDS.

// A burst of filtered noise: the plastic click.
type Click = {
  kind: 'click'
  frequency: number
  gain: number
  duration: number
  delay?: number
}

// A falling sine: the keycap bottoming out on the plate.
type Thock = {
  kind: 'thock'
  from: number
  to: number
  gain: number
  duration: number
  delay?: number
}

type Layer = Click | Thock

const SOUNDS: Record<SwitchId, { down: Layer[]; up: Layer[] }> = {
  // clicky: the click jacket snaps twice on the way down and once on the way up
  blue: {
    down: [
      { kind: 'click', frequency: 5200, gain: 0.55, duration: 0.012 },
      {
        kind: 'click',
        frequency: 4200,
        gain: 0.7,
        duration: 0.02,
        delay: 0.009,
      },
      {
        kind: 'thock',
        from: 210,
        to: 110,
        gain: 0.18,
        duration: 0.04,
        delay: 0.012,
      },
    ],
    up: [
      { kind: 'click', frequency: 4600, gain: 0.45, duration: 0.015 },
      {
        kind: 'click',
        frequency: 3800,
        gain: 0.25,
        duration: 0.012,
        delay: 0.007,
      },
    ],
  },
  // tactile: a muted bump, no click
  brown: {
    down: [
      { kind: 'click', frequency: 2200, gain: 0.3, duration: 0.025 },
      {
        kind: 'thock',
        from: 170,
        to: 85,
        gain: 0.32,
        duration: 0.055,
        delay: 0.006,
      },
    ],
    up: [{ kind: 'click', frequency: 2600, gain: 0.12, duration: 0.018 }],
  },
  // linear: smooth, just the bottom-out
  red: {
    down: [
      { kind: 'click', frequency: 1600, gain: 0.16, duration: 0.02 },
      { kind: 'thock', from: 150, to: 75, gain: 0.38, duration: 0.06 },
    ],
    up: [{ kind: 'click', frequency: 2000, gain: 0.07, duration: 0.015 }],
  },
  // heavy linear: deeper and fuller than red
  black: {
    down: [
      { kind: 'click', frequency: 1200, gain: 0.14, duration: 0.025 },
      { kind: 'thock', from: 120, to: 55, gain: 0.48, duration: 0.08 },
    ],
    up: [{ kind: 'click', frequency: 1500, gain: 0.08, duration: 0.02 }],
  },
}

let context: AudioContext | null = null
let noise: AudioBuffer | null = null

function getContext() {
  if (!context) {
    context = new AudioContext()
    // 100 ms of white noise, reused by every click
    noise = context.createBuffer(
      1,
      Math.ceil(context.sampleRate * 0.1),
      context.sampleRate
    )
    const samples = noise.getChannelData(0)
    for (let index = 0; index < samples.length; index++) {
      samples[index] = Math.random() * 2 - 1
    }
  }
  if (context.state === 'suspended') {
    context.resume()
  }
  return context
}

// ±6% so repeated presses do not sound like a loop
function vary(value: number) {
  return value * (0.94 + Math.random() * 0.12)
}

function playLayer(audio: AudioContext, layer: Layer) {
  const start = audio.currentTime + (layer.delay ?? 0)
  const end = start + layer.duration
  const envelope = audio.createGain()
  envelope.gain.setValueAtTime(layer.gain, start)
  envelope.gain.exponentialRampToValueAtTime(0.001, end)
  envelope.connect(audio.destination)

  if (layer.kind === 'click') {
    if (!noise) {
      return
    }
    const source = audio.createBufferSource()
    source.buffer = noise
    const filter = audio.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = vary(layer.frequency)
    filter.Q.value = 1.4
    source.connect(filter).connect(envelope)
    source.start(start)
    source.stop(end)
    return
  }

  const oscillator = audio.createOscillator()
  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(vary(layer.from), start)
  oscillator.frequency.exponentialRampToValueAtTime(layer.to, end)
  oscillator.connect(envelope)
  oscillator.start(start)
  oscillator.stop(end)
}

function play(layers: Layer[]) {
  const audio = getContext()
  for (const layer of layers) {
    playLayer(audio, layer)
  }
}

export function playKeyDown(switchId: SwitchId) {
  play(SOUNDS[switchId].down)
}

export function playKeyUp(switchId: SwitchId) {
  play(SOUNDS[switchId].up)
}
