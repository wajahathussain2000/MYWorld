"use client";

import React, { useRef, useState } from "react";
import { MotionConfig, motion, AnimatePresence } from "framer-motion";
import { RosePetalSystem } from "@/components/RosePetal";
import { CinematicIntro } from "@/components/CinematicIntro";
import { PersonalWelcome } from "@/components/PersonalWelcome";
import { MemoryGallery } from "@/components/MemoryGallery";
import { LoveNotes } from "@/components/LoveNotes";
import { LoveLetter } from "@/components/LoveLetter";
import { FutureDreams } from "@/components/FutureDreams";
import { GrandProposal } from "@/components/GrandProposal";
import { MusicPlayer } from "@/components/MusicPlayer";
import { LUXURY_EASE } from "@/lib/motion";

export default function HomePage() {
  const [hasEntered, setHasEntered] = useState(false);
  const [petalIntensity, setPetalIntensity] = useState<
    "subtle" | "transition" | "celebration"
  >("subtle");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const welcomeRef = useRef<HTMLDivElement>(null);

  const handleEnterWorld = () => {
    setHasEntered(true);
    setPetalIntensity("transition");
    setIsTransitioning(true);

    // Smooth cinematic veil + scroll into PersonalWelcome
    window.setTimeout(() => {
      welcomeRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 420);

    window.setTimeout(() => {
      setIsTransitioning(false);
    }, 1150);

    window.setTimeout(() => {
      setPetalIntensity((prev) => (prev === "celebration" ? "celebration" : "subtle"));
    }, 4500);
  };

  const handleCelebrate = () => {
    setPetalIntensity("celebration");
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen bg-[#35101F] text-[#FAF4EC] overflow-x-clip">
        {/* Centralized GPU-friendly 3D-inspired Rose Petal System */}
        <RosePetalSystem intensity={petalIntensity} />

        {/* Cinematic golden-burgundy transition veil on entering */}
        <AnimatePresence>
          {isTransitioning && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.72 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: LUXURY_EASE }}
              className="pointer-events-none fixed inset-0 z-40 bg-radial from-[#C7A66A]/25 via-[#451827]/85 to-[#35101F]"
            />
          )}
        </AnimatePresence>

        {/* 1. Cinematic Opening Experience */}
        <CinematicIntro onEnter={handleEnterWorld} hasEntered={hasEntered} />

        {/* 2. Personal Welcome Section */}
        <div ref={welcomeRef}>
          <PersonalWelcome />
        </div>

        {/* 3. Our Story — Interactive Memory Gallery */}
        <MemoryGallery />

        {/* 4. The Little Things I Love About You */}
        <LoveNotes />

        {/* 5. A Letter From Wajahat */}
        <LoveLetter />

        {/* 6. Our Future */}
        <FutureDreams />

        {/* 7. The Grand Proposal */}
        <GrandProposal onCelebrate={handleCelebrate} />

        {/* Quiet Editorial Footer */}
        <footer className="bg-[#260915] text-[#D9AEB7]/70 py-10 px-6 text-center border-t border-[#C7A66A]/15">
          <p className="font-serif-editorial italic text-lg text-[#EBD5D2]">
            A world made with love, exclusively for Zoya — by Wajahat
          </p>
        </footer>

        {/* Optional Manual Background Music Player */}
        <MusicPlayer />
      </main>
    </MotionConfig>
  );
}
