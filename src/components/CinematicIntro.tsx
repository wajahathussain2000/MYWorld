"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { proposalContent } from "@/data/proposalContent";
import { FloatingParticles } from "./FloatingParticles";
import { GoldenLight } from "./GoldenLight";
import { LUXURY_EASE, SILK_EASE } from "@/lib/motion";

interface CinematicIntroProps {
  onEnter: () => void;
  hasEntered: boolean;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  onEnter,
  hasEntered,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const { intro } = proposalContent;

  return (
    <section
      id="intro"
      aria-label="Opening Invitation"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#35101F] flex flex-col items-center justify-center px-6 py-20 select-none"
    >
      {/* 1. Screen starts dark and blooms into deep wine */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#14040B]"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: prefersReducedMotion ? 0.2 : 2.2, ease: LUXURY_EASE }}
      />

      {/* 2. Soft golden spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.4, delay: 0.35, ease: LUXURY_EASE }}
      >
        <GoldenLight variant="spotlight" />
      </motion.div>

      {/* Subtle cinema grain & vignette */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 cinema-grain" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 cinema-vignette z-10" />

      {/* 4. Large partially visible deep-red roses around corners */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-10 sm:bottom-0 sm:right-0 w-[72vw] max-w-[520px] aspect-square z-0"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 0.9, scale: 1 }}
        transition={{ duration: 2.6, delay: 0.7, ease: LUXURY_EASE }}
      >
        <img
          src="/images/hero-roses.jpg"
          alt=""
          className="h-full w-full object-cover mix-blend-lighten opacity-90"
          style={{
            maskImage: "radial-gradient(circle at 75% 75%, black 38%, transparent 78%)",
            WebkitMaskImage:
              "radial-gradient(circle at 75% 75%, black 38%, transparent 78%)",
          }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-14 -left-14 sm:-top-8 sm:-left-8 w-[58vw] max-w-[400px] aspect-square rotate-180 z-0"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 0.62, scale: 1 }}
        transition={{ duration: 2.8, delay: 0.9, ease: LUXURY_EASE }}
      >
        <img
          src="/images/hero-roses.jpg"
          alt=""
          className="h-full w-full object-cover mix-blend-lighten opacity-80"
          style={{
            maskImage: "radial-gradient(circle at 75% 75%, black 35%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(circle at 75% 75%, black 35%, transparent 75%)",
          }}
        />
      </motion.div>

      {/* Delicate golden dust particles */}
      <FloatingParticles count={24} className="z-10" />

      {/* Fine champagne-gold editorial border frame */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#C7A66A]/20 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 1.0 }}
      />

      {/* Center Editorial Content */}
      <div className="relative z-20 max-w-3xl mx-auto text-center flex flex-col items-center">
        {/* 5. Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 14, letterSpacing: "0.35em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "0.28em" }}
          transition={{ duration: 1.2, delay: 1.15, ease: LUXURY_EASE }}
          className="text-[11px] sm:text-xs font-sans-clean uppercase text-[#C7A66A] mb-6 sm:mb-8"
        >
          {intro.eyebrow}
        </motion.p>

        {/* 6. Main Heading */}
        <div className="overflow-hidden py-2">
          <motion.h1
            initial={{ opacity: 0, y: "45%", filter: "blur(8px)" }}
            animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
            transition={{ duration: 1.4, delay: 1.55, ease: SILK_EASE }}
            className="font-serif-editorial font-light text-5xl sm:text-7xl md:text-8xl tracking-[-0.015em] text-[#FAF4EC] leading-[1.04]"
          >
            Especially for{" "}
            <span className="italic font-normal text-[#EBD5D2]">
              {proposalContent.couple.recipient}
            </span>
          </motion.h1>
        </div>

        {/* Thin gold separator */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: 2.05, ease: LUXURY_EASE }}
          className="gold-hairline w-36 sm:w-48 my-7 sm:my-8"
        />

        {/* 7. Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 2.25, ease: LUXURY_EASE }}
          className="font-serif-editorial italic text-xl sm:text-2xl text-[#D9AEB7] tracking-wide mb-11 sm:mb-14"
        >
          {intro.subheading}
        </motion.p>

        {/* 8. Enter CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 2.65, ease: LUXURY_EASE }}
        >
          <button
            type="button"
            onClick={onEnter}
            className="group relative inline-flex items-center gap-3.5 px-8 py-4 sm:px-10 sm:py-4.5 border border-[#C7A66A]/65 bg-[#35101F]/65 backdrop-blur-xs text-[#FAF4EC] font-sans-clean text-xs sm:text-[13px] tracking-[0.24em] uppercase transition-all duration-500 hover:border-[#C7A66A] hover:bg-[#C7A66A]/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A66A] cursor-pointer"
          >
            <span>{intro.ctaLabel}</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#C7A66A] transition-transform duration-500 group-hover:translate-y-1" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 border border-[#C7A66A]/0 transition-all duration-500 group-hover:inset-1 group-hover:border-[#C7A66A]/35"
            />
          </button>
        </motion.div>

        {hasEntered && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            className="mt-8 text-[11px] tracking-[0.2em] uppercase text-[#D9AEB7]"
          >
            Scroll gently to continue
          </motion.p>
        )}
      </div>
    </section>
  );
};
