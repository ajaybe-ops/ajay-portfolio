import { useEffect, useRef } from "react";

// Synthesizes a subtle, low-frequency ambient drone (no external audio file
// needed) that fades in when `active` becomes true and fades out otherwise.
export default function useAmbientAudio(active) {
  const ctxRef = useRef(null);
  const nodesRef = useRef(null);

  useEffect(() => {
    if (!active) {
      const nodes = nodesRef.current;
      const ctx = ctxRef.current;
      if (nodes && ctx && ctx.state !== "closed") {
        const now = ctx.currentTime;
        try {
          nodes.gain.gain.cancelScheduledValues(now);
          nodes.gain.gain.linearRampToValueAtTime(0, now + 1);
        } catch (e) {
          /* ignore */
        }
        const toClose = ctx;
        const toStop = nodes;
        setTimeout(() => {
          try {
            if (toClose.state !== "closed") {
              toStop.osc1.stop();
              toStop.osc2.stop();
              toStop.lfo.stop();
              toClose.close();
            }
          } catch (e) {
            /* ignore */
          }
        }, 1100);
      }
      nodesRef.current = null;
      ctxRef.current = null;
      return;
    }

    let ctx;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      return;
    }
    ctxRef.current = ctx;

    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(ctx.destination);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 220;
    filter.connect(gain);

    const osc1 = ctx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.value = 55;
    osc1.connect(filter);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.value = 0.35;
    const osc2 = ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.value = 82.5;
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);

    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 30;
    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.07;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    osc1.start();
    osc2.start();
    lfo.start();

    const now = ctx.currentTime;
    gain.gain.linearRampToValueAtTime(0.045, now + 2.5);

    nodesRef.current = { gain, osc1, osc2, lfo };

    return () => {
      try {
        if (ctx.state !== "closed") {
          osc1.stop();
          osc2.stop();
          lfo.stop();
          ctx.close();
        }
      } catch (e) {
        /* ignore */
      }
    };
  }, [active]);
}