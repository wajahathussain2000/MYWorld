"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { proposalContent } from "@/data/proposalContent";
import { LUXURY_EASE } from "@/lib/motion";

/**
 * Optional, manual-start romantic piano player.
 * Never autoplays. Supports a custom MP3 URL in proposalContent.music.audioUrl,
 * or gracefully synthesizes a gentle ambient piano progression via Web Audio API.
 */
export const MusicPlayer: React.FC = () => {
  const { music } = proposalContent;
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(music.defaultVolume);
  const [showControls, setShowControls] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);

  const hasExternalAudio = Boolean(music.audioUrl && music.audioUrl.trim() !== "");

  // Clean up audio resources on unmount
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

  // Update volume smoothly
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
    if (masterGainRef.current && ctxRef.current && isPlaying) {
      masterGainRef.current.gain.setTargetAtTime(
        volume * 0.22,
        ctxRef.current.currentTime,
        0.15
      );
    }
  }, [volume, isPlaying]);

  const startAmbientPiano = () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(
      Math.max(volume * 0.22, 0.01),
      ctx.currentTime + 1.4
    );
    master.connect(ctx.destination);
    masterGainRef.current = master;

    // Gentle romantic progression: Fmaj9 -> Dm9 -> Bbmaj7 -> C6
    const chords = [
      [174.61, 261.63, 329.63, 392.0],
      [146.83, 220.0, 261.63, 329.63],
      [116.54, 174.61, 220.0, 293.66],
      [130.81, 196.0, 261.63, 329.63],
    ];
    let step = 0;

    const playChord = () => {
      if (!ctxRef.current || !masterGainRef.current) return;
      const now = ctxRef.current.currentTime;
      const notes = chords[step % chords.length];
      step += 1;

      notes.forEach((freq, idx) => {
        const osc = ctxRef.current!.createOscillator();
        const noteGain = ctxRef.current!.createGain();
        osc.type = idx === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, now + idx * 0.16);

        noteGain.gain.setValueAtTime(0.0001, now + idx * 0.16);
        noteGain.gain.exponentialRampToValueAtTime(
          0.18 / (idx + 1),
          now + idx * 0.16 + 0.12
        );
        noteGain.gain.exponentialRampToValueAtTime(
          0.0001,
          now + idx * 0.16 + 3.6
        );

        osc.connect(noteGain);
        noteGain.connect(masterGainRef.current!);
        osc.start(now + idx * 0.16);
        osc.stop(now + idx * 0.16 + 3.8);
      });
    };

    playChord();
    timerRef.current = window.setInterval(playChord, 3800);
  };

  const stopAmbientPiano = () => {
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
          startAmbientPiano();
          setIsPlaying(true);
        }
      }
      return;
    }

    if (isPlaying) {
      stopAmbientPiano();
      setIsPlaying(false);
    } else {
      startAmbientPiano();
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2">
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, x: 14, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.95 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="hidden sm:flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#261820]/90 backdrop-blur-md border border-[#C7A66A]/40 text-[#FAF4EC] shadow-[0_12px_32px_rgba(10,2,5,0.5)]"
          >
            <div className="pr-2 border-r border-[#C7A66A]/25">
              <p className="text-[10px] tracking-[0.18em] uppercase text-[#C7A66A]">
                {music.trackTitle}
              </p>
              <p className="text-[11px] text-[#D9AEB7]/80">{music.artist}</p>
            </div>
            <button
              type="button"
              aria-label={volume === 0 ? "Unmute" : "Mute"}
              onClick={() => setVolume(volume === 0 ? 0.45 : 0)}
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
              className="w-20 accent-[#C7A66A] cursor-pointer"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center rounded-full bg-[#261820]/90 backdrop-blur-md border border-[#C7A66A]/50 shadow-[0_12px_32px_rgba(10,2,5,0.55)] p-1">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause ambient piano" : "Play ambient piano"}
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
          className="hidden sm:flex items-center justify-center w-8 h-8 rounded-full text-[#D9AEB7] hover:text-[#FAF4EC] transition-colors cursor-pointer"
        >
          <Music className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
