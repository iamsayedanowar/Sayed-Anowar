"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

import { decodeAudioData, getAudioContext } from "@/lib/soundcn/sound-engine";
import type {
  SoundAsset,
  UseSoundOptions,
  UseSoundReturn,
} from "@/lib/soundcn/sound-types";

export function useSound(
  sound: SoundAsset,
  options: UseSoundOptions = {},
): UseSoundReturn {
  const {
    volume = 0.5,
    playbackRate = 1,
    interrupt = false,
    soundEnabled: _soundEnabled = true,
    onPlay,
    onEnd,
    onPause,
    onStop,
  } = options;

  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState<number | null>(
    sound.duration ?? null,
  );
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const gainRef = useRef<GainNode | null>(null);
  const bufferRef = useRef<AudioBuffer | null>(null);
  const playEpochRef = useRef(0);

  const shouldReduceMotion = useReducedMotion();
  const soundEnabled = _soundEnabled && !shouldReduceMotion;

  useEffect(() => {
    bufferRef.current = null;
    playEpochRef.current += 1;
    if (typeof AudioContext === "undefined") return;

    let cancelled = false;
    decodeAudioData(sound.dataUri)
      .then((buffer) => {
        if (!cancelled) {
          bufferRef.current = buffer;
          setDuration(buffer.duration);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      playEpochRef.current += 1;
    };
  }, [sound.dataUri]);

  const stop = useCallback(() => {
    playEpochRef.current += 1;
    for (const source of sourcesRef.current) {
      try {
        source.stop();
      } catch {
        // Already stopped
      }
    }
    sourcesRef.current.clear();
    setIsPlaying(false);
    onStop?.();
  }, [onStop]);

  const play = useCallback(
    (overrides?: { volume?: number; playbackRate?: number }) => {
      if (!soundEnabled || !bufferRef.current) return;

      const ctx = getAudioContext();
      const epoch = playEpochRef.current;

      const startPlayback = () => {
        if (
          playEpochRef.current !== epoch ||
          !soundEnabled ||
          !bufferRef.current
        ) {
          return;
        }

        if (interrupt && sourcesRef.current.size > 0) {
          stop();
        }

        const source = ctx.createBufferSource();
        const gain = ctx.createGain();

        source.buffer = bufferRef.current;
        source.playbackRate.value = overrides?.playbackRate ?? playbackRate;
        gain.gain.value = overrides?.volume ?? volume;

        source.connect(gain);
        gain.connect(ctx.destination);

        sourcesRef.current.add(source);
        source.onended = () => {
          sourcesRef.current.delete(source);
          if (sourcesRef.current.size === 0) {
            setIsPlaying(false);
          }
          onEnd?.();
        };

        source.start(0);
        gainRef.current = gain;
        setIsPlaying(true);
        onPlay?.();
      };

      if (ctx.state === "suspended") {
        ctx
          .resume()
          .then(startPlayback)
          .catch(() => {});
      } else {
        startPlayback();
      }
    },
    [soundEnabled, playbackRate, volume, interrupt, stop, onPlay, onEnd],
  );

  const pause = useCallback(() => {
    stop();
    onPause?.();
  }, [stop, onPause]);

  useEffect(() => {
    if (gainRef.current) {
      gainRef.current.gain.value = volume;
    }
  }, [volume]);

  useEffect(() => {
    const sources = sourcesRef.current;
    return () => {
      playEpochRef.current += 1;
      for (const source of sources) {
        try {
          source.stop();
        } catch {
          // Already stopped
        }
      }
      sources.clear();
    };
  }, []);

  return [play, { stop, pause, isPlaying, duration, sound }] as const;
}
