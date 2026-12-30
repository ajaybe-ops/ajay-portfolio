import * as THREE from "three";

// Synthetic bird chirp buffer — random short frequency-swept sine bursts with
// silence gaps, looped to sound like intermittent jungle bird calls.
function createBirdBuffer(context) {
  const duration = 6.0;
  const sampleRate = context.sampleRate;
  const buffer = context.createBuffer(1, Math.floor(sampleRate * duration), sampleRate);
  const data = buffer.getChannelData(0);
  data.fill(0);
  const chirpCount = 4 + Math.floor(Math.random() * 3);
  for (let c = 0; c < chirpCount; c++) {
    const start = Math.random() * (duration - 0.5);
    const chirpDuration = 0.08 + Math.random() * 0.08;
    const baseFreq = 1800 + Math.random() * 1500;
    for (let i = 0; i < sampleRate * chirpDuration; i++) {
      const idx = Math.floor(start * sampleRate) + i;
      if (idx >= data.length) break;
      const t = i / sampleRate;
      const freq = baseFreq + 2000 * Math.sin(t * 40);
      const env = Math.sin(Math.PI * t / chirpDuration);
      data[idx] += Math.sin(2 * Math.PI * freq * t) * env * 0.25;
    }
  }
  return buffer;
}

// Synthetic rustling leaves — very low-pass filtered noise with slow
// amplitude modulation, looped to sound like wind through foliage.
function createRustlingBuffer(context) {
  const duration = 5.0;
  const sampleRate = context.sampleRate;
  const buffer = context.createBuffer(1, Math.floor(sampleRate * duration), sampleRate);
  const data = buffer.getChannelData(0);
  let lastVal = 0;
  for (let i = 0; i < data.length; i++) {
    const noise = Math.random() * 2 - 1;
    lastVal = lastVal * 0.98 + noise * 0.02;
    const mod = 0.3 + 0.7 * Math.sin((i / sampleRate) * 0.5);
    data[i] = lastVal * mod * 0.15;
  }
  return buffer;
}

// Synthetic water buffer — low-pass filtered white noise with amplitude
// modulation, looped to sound like continuous ocean/waterfall ambience.
function createWaterBuffer(context) {
  const duration = 3.0;
  const sampleRate = context.sampleRate;
  const buffer = context.createBuffer(1, Math.floor(sampleRate * duration), sampleRate);
  const data = buffer.getChannelData(0);
  let lastVal = 0;
  for (let i = 0; i < data.length; i++) {
    const noise = Math.random() * 2 - 1;
    lastVal = lastVal * 0.95 + noise * 0.05;
    const mod = 0.5 + 0.5 * Math.sin((i / sampleRate) * 2.5);
    data[i] = lastVal * mod * 0.4;
  }
  return buffer;
}

// Creates positional sound sources: bird calls near tree clusters and water
// sounds near the shoreline. Volume falls off with distance from the camera.
export function createPositionalSounds(listener, scene) {
  const sounds = [];
  try {
    if (listener.context.state === "suspended") {
      listener.context.resume().catch(() => {});
    }

    // Bird calls — 4 sources placed near tree clusters
    const birdPositions = [
      [14, 2, 8], [-12, 2, -6], [10, 2, -12], [-14, 2, 10],
    ];
    birdPositions.forEach((pos) => {
      const sound = new THREE.PositionalAudio(listener);
      sound.setBuffer(createBirdBuffer(listener.context));
      sound.setRefDistance(4);
      sound.setMaxDistance(18);
      sound.setLoop(true);
      sound.setVolume(0.6);
      sound.position.set(pos[0], pos[1], pos[2]);
      scene.add(sound);
      sounds.push(sound);
    });

    // Water sounds — 2 sources near the shoreline
    const waterPositions = [
      [0, -1, 11], [-8, -1, -10],
    ];
    waterPositions.forEach((pos) => {
      const sound = new THREE.PositionalAudio(listener);
      sound.setBuffer(createWaterBuffer(listener.context));
      sound.setRefDistance(6);
      sound.setMaxDistance(25);
      sound.setLoop(true);
      sound.setVolume(0.5);
      sound.position.set(pos[0], pos[1], pos[2]);
      scene.add(sound);
      sounds.push(sound);
    });

    // Rustling leaves — 3 sources in the tree canopy
    const rustlePositions = [
      [12, 3, 6], [-10, 3, -8], [6, 3, -14],
    ];
    rustlePositions.forEach((pos) => {
      const sound = new THREE.PositionalAudio(listener);
      sound.setBuffer(createRustlingBuffer(listener.context));
      sound.setRefDistance(3);
      sound.setMaxDistance(15);
      sound.setLoop(true);
      sound.setVolume(0.35);
      sound.position.set(pos[0], pos[1], pos[2]);
      scene.add(sound);
      sounds.push(sound);
    });
  } catch (e) {
    // Audio not available — continue silently
  }
  return sounds;
}