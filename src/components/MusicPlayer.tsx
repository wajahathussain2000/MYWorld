"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { proposalContent } from "@/data/proposalContent";
import { LUXURY_EASE } from "@/lib/motion";

/**
 * Optional, manual-start romantic orchestra & piano player.
 * Never autoplays. Supports a custom MP3 URL in proposalContent.music.audioUrl,
 * or synthesizes a warm, lush soft string-orchestra & piano score via Web Audio API.
 */
export const MusicPlayer: React.FC = () => {
  const { music } = proposalContent;
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(music.defaultVolume ?? 0.65);
  const [showControls, setShowControls] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const isPlayingRef = useRef(false);

  const hasExternalAudio = Boolean(music.audioUrl && music.audioUrl.trim() !== "");

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
    if (masterGainRef.current && ctxRef.current && isPlaying) {
      masterGainRef.current.gain.setTargetAtTime(
        Math.max(volume * 0.6, 0.001),
        ctxRef.current.currentTime,
        0.15
      );
    }
  }, [volume, isPlaying]);

  const startOrchestra = () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    // Master gain + warm low-pass filter for silky orchestral strings
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(
      Math.max(volume * 0.6, 0.05),
      ctx.currentTime + 1.2
    );

    const warmthFilter = ctx.createBiquadFilter();
    warmthFilter.type = "lowpass";
    warmthFilter.frequency.setValueAtTime(1850, ctx.currentTime);
    warmthFilter.Q.setValueAtTime(0.6, ctx.currentTime);

    // Subtle stereo-feel delay echo for concert-hall depth
    const delay = ctx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.36, ctx.currentTime);
    const delayFeedback = ctx.createGain();
    delayFeedback.gain.setValueAtTime(0.28, ctx.currentTime);
    const delayWet = ctx.createGain();
    delayWet.gain.setValueAtTime(0.32, ctx.currentTime);

    warmthFilter.connect(master);
    warmthFilter.connect(delay);
    delay.connect(delayFeedback);
    delayFeedback.connect(delay);
    delay.connect(delayWet);
    delayWet.connect(master);

    master.connect(ctx.destination);
    masterGainRef.current = master;

    // Romantic orchestral progression: Fmaj9 -> Dm9 -> Bbmaj7 -> C6sus4
    const score = [
      {
        bass: 87.31, // F2
        strings: [174.61, 220.0, 261.63, 329.63, 392.0], // F3 A3 C4 E4 G4
        melody: [523.25, 440.0, 392.0, 440.0], // C5 A4 G4 A4
      },
      {
        bass: 73.42, // D2
        strings: [146.83, 220.0, 261.63, 329.63, 349.23], // D3 A3 C4 E4 F4
        melody: [440.0, 349.23, 329.63, 392.0], // A4 F4 E4 G4
      },
      {
        bass: 116.54, // Bb2
        strings: [174.61, 233.08, 293.66, 349.23, 440.0], // F3 Bb3 D4 F4 A4
        melody: [587.33, 523.25, 440.0, 392.0], // D5 C5 A4 G4
      },
      {
        bass: 130.81, // C3
        strings: [196.0, 261.63, 293.66, 329.63, 392.0], // G3 C4 D4 E4 G4
        melody: [523.25, 440.0, 392.0, 329.63], // C5 A4 G4 E4
      },
    ];

    let bar = 0;

    const playBar = () => {
      if (!ctxRef.current || !isPlayingRef.current) return;
      const now = ctxRef.current.currentTime;
      const current = score[bar % score.length];
      bar += 1;

      // 1. Warm Cello / Contrabass foundation
      const bassOsc = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bassOsc.type = "triangle";
      bassOsc.frequency.setValueAtTime(current.bass, now);
      bassGain.gain.setValueAtTime(0.001, now);
      bassGain.gain.linearRampToValueAtTime(0.28, now + 0.9);
      bassGain.gain.exponentialRampToValueAtTime(0.001, now + 4.3);
      bassOsc.connect(bassGain);
      bassGain.connect(warmthFilter);
      bassOsc.start(now);
      bassOsc.stop(now + 4.4);

      // 2. Lush detuned String Ensemble (violins & violas)
      current.strings.forEach((freq, idx) => {
        [-4, 4].forEach((detuneCents) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(freq, now);
          osc.detune.setValueAtTime(detuneCents + idx * 0.8, now);

          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.032, now + 1.15);
          gain.gain.setValueAtTime(0.028, now + 2.8);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);

          osc.connect(gain);
          gain.connect(warmthFilter);
          osc.start(now);
          osc.stop(now + 4.5);
        });
      });

      // 3. Soft Solo Piano / Harp Melody
      current.melody.forEach((noteFreq, i) => {
        const t = now + 0.25 + i * 0.95;
        const osc = ctx.createOscillator();
        const noteGain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(noteFreq, t);

        noteGain.gain.setValueAtTime(0.0001, t);
        noteGain.gain.linearRampToValueAtTime(0.16, t + 0.06);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, t + 1.9);

        osc.connect(noteGain);
        noteGain.connect(warmthFilter);
        osc.start(t);
        osc.stop(t + 2.0);
      });
    };

    isPlayingRef.current = true;
    playBar();
    timerRef.current = window.setInterval(playBar, 4000);
  };

  const stopOrchestra = () => {
    isPlayingRef.current = false;
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (masterGainRef.current && ctxRef.current) {
      const now = ctxRef.current.currentTime;
      masterGainRef.current.gain.setTargetAtTime(0.0001, now, 0.35);
    }
  };

  const togglePlay = async () => {
    if (hasExternalAudio) {
      if (!audioRef.current) {
        audioRef.current = new Audio(music.audioUrl);
        audioRef.current.loop = true;
        audioRef.current.volume = 0;
      }
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        try {
          audioRef.current.volume = volume;
          await audioRef.current.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(true);
          startOrchestra();
        }
      }
      return;
    }

    if (isPlaying) {
      stopOrchestra();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      startOrchestra();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex items-center gap-2">
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, x: 14, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.95 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="flex items-center gap-2.5 sm:gap-3 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full bg-[#261820]/95 backdrop-blur-md border border-[#C7A66A]/40 text-[#FAF4EC] shadow-[0_12px_32px_rgba(10,2,5,0.5)]"
          >
            <div className="hidden sm:block pr-2 border-r border-[#C7A66A]/25">
              <p className="text-[10px] tracking-[0.18em] uppercase text-[#C7A66A]">
                {music.trackTitle}
              </p>
              <p className="text-[11px] text-[#D9AEB7]/80">{music.artist}</p>
            </div>
            <button
              type="button"
              aria-label={volume === 0 ? "Unmute" : "Mute"}
              onClick={() => setVolume(volume === 0 ? 0.65 : 0)}
              className="text-[#C7A66A] hover:text-[#FAF4EC] transition-colors cursor-pointer"
            >
              {volume === 0 ? (
                <VolumeX className="w-3.5 h-3.5" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              aria-label="Music volume"
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-16 sm:w-20 accent-[#C7A66A] cursor-pointer"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center rounded-full bg-[#261820]/95 backdrop-blur-md border border-[#C7A66A]/50 shadow-[0_12px_32px_rgba(10,2,5,0.55)] p-1">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause romantic orchestra" : "Play romantic orchestra"}
          className="flex items-center gap-2.5 px-3.5 py-2 rounded-full text-[#FAF4EC] hover:bg-[#C7A66A]/15 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C7A66A]"
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5 text-[#C7A66A]" />
          ) : (
            <Play className="w-3.5 h-3.5 text-[#C7A66A]" />
          )}
          <span className="text-[11px] font-sans-clean tracking-[0.2em] uppercase">
            {isPlaying ? "Playing" : "Music"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setShowControls((v) => !v)}
          aria-label="Toggle audio controls"
          className="flex items-center justify-center w-8 h-8 rounded-full text-[#D9AEB7] hover:text-[#FAF4EC] transition-colors cursor-pointer"
        >
          <Music className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
