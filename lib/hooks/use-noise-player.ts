"use client";

import { useCallback, useRef, useState } from "react";

export type TipZgomot = "maro" | "alb" | "ploaie";

function creeazaBuffer(ctx: AudioContext, tip: TipZgomot): AudioBuffer {
  const durataSecunde = 4;
  const marimeBuffer = ctx.sampleRate * durataSecunde;
  const buffer = ctx.createBuffer(1, marimeBuffer, ctx.sampleRate);
  const canal = buffer.getChannelData(0);

  let ultim = 0;
  for (let i = 0; i < marimeBuffer; i++) {
    const alb = Math.random() * 2 - 1;
    if (tip === "alb") {
      canal[i] = alb * 0.5;
    } else {
      ultim = (ultim + 0.02 * alb) / 1.02;
      canal[i] = ultim * (tip === "ploaie" ? 2.6 : 3.5);
    }
  }
  return buffer;
}

export function useNoisePlayer() {
  const ctxRef = useRef<AudioContext | null>(null);
  const sursaRef = useRef<AudioBufferSourceNode | null>(null);
  const filtruRef = useRef<BiquadFilterNode | null>(null);
  const [activ, setActiv] = useState<TipZgomot | null>(null);

  const opreste = useCallback(() => {
    sursaRef.current?.stop();
    sursaRef.current?.disconnect();
    sursaRef.current = null;
    setActiv(null);
  }, []);

  const porneste = useCallback(
    (tip: TipZgomot) => {
      if (activ === tip) {
        opreste();
        return;
      }
      sursaRef.current?.stop();

      if (!ctxRef.current) {
        ctxRef.current = new AudioContext();
      }
      const ctx = ctxRef.current;
      const buffer = creeazaBuffer(ctx, tip);
      const sursa = ctx.createBufferSource();
      sursa.buffer = buffer;
      sursa.loop = true;

      const filtru = ctx.createBiquadFilter();
      filtru.type = "lowpass";
      filtru.frequency.value = tip === "ploaie" ? 1200 : tip === "alb" ? 8000 : 4000;

      const gain = ctx.createGain();
      gain.gain.value = 0.35;

      sursa.connect(filtru).connect(gain).connect(ctx.destination);
      sursa.start();

      sursaRef.current = sursa;
      filtruRef.current = filtru;
      setActiv(tip);
    },
    [activ, opreste]
  );

  return { activ, porneste, opreste };
}
