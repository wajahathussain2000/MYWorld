"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { proposalContent } from "@/data/proposalContent";
import { FloatingParticles } from "./FloatingParticles";
import { GoldenLight } from "./GoldenLight";
import { Signature } from "./Signature";
import { LUXURY_EASE, SILK_EASE } from "@/lib/motion";

interface GrandProposalProps {
  onCelebrate: () => void;
}

export const GrandProposal: React.FC<GrandProposalProps> = ({ onCelebrate }) => {
  const { proposal } = proposalContent;
  const [accepted, setAccepted] = useState(false);

  const handleAccept = () => {
    setAccepted(true);
    onCelebrate();
  };

  return (
    <section
      id="proposal"
      aria-label="The Grand Proposal"
      className="relative min-h-[100svh] bg-[#35101F] text-[#FAF4EC] py-28 sm:py-36 px-6 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Dramatic Spotlight & Candlelight */}
      <GoldenLight variant={accepted ? "celebration" : "candlelight"} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 cinema-grain" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 cinema-vignette z-10" />

      {/* Large realistic red rose composition */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.06 }}
        whileInView={{ opacity: accepted ? 0.95 : 0.72, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.8, ease: LUXURY_EASE }}
        className="pointer-events-none absolute -bottom-10 -left-10 w-[68vw] max-w-[480px] aspect-square rotate-90 z-0"
      >
        <img
          src="/images/hero-roses.jpg"
          alt=""
          className="w-full h-full object-cover mix-blend-lighten"
          style={{
            maskImage: "radial-gradient(circle at 70% 70%, black 35%, transparent 76%)",
            WebkitMaskImage:
              "radial-gradient(circle at 70% 70%, black 35%, transparent 76%)",
          }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.06 }}
        whileInView={{ opacity: accepted ? 0.95 : 0.72, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.8, ease: LUXURY_EASE }}
        className="pointer-events-none absolute -bottom-10 -right-10 w-[68vw] max-w-[480px] aspect-square z-0"
      >
        <img
          src="/images/hero-roses.jpg"
          alt=""
          className="w-full h-full object-cover mix-blend-lighten"
          style={{
            maskImage: "radial-gradient(circle at 75% 75%, black 35%, transparent 76%)",
            WebkitMaskImage:
              "radial-gradient(circle at 75% 75%, black 35%, transparent 76%)",
          }}
        />
      </motion.div>

      <FloatingParticles count={accepted ? 36 : 22} className="z-10" />

      <div className="relative z-20 max-w-3xl mx-auto text-center">
        <AnimatePresence mode="wait">
          {!accepted ? (
            <motion.div
              key="proposal-question"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              exit={{ opacity: 0, y: -20, transition: { duration: 0.7 } }}
              className="space-y-8 sm:space-y-10"
            >
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.9, ease: LUXURY_EASE },
                  },
                }}
                className="text-[11px] font-sans-clean tracking-[0.28em] uppercase text-[#C7A66A]"
              >
                {proposal.eyebrow}
              </motion.p>

              {/* Lead in: Zoya... */}
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 1.0, delay: 0.25, ease: LUXURY_EASE },
                  },
                }}
                className="font-serif-editorial italic text-4xl sm:text-5xl text-[#EBD5D2]"
              >
                {proposal.leadIn}
              </motion.p>

              {/* Statement */}
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 18, filter: "blur(5px)" },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: { duration: 1.2, delay: 0.65, ease: LUXURY_EASE },
                  },
                }}
                className="font-serif-editorial font-light text-2xl sm:text-4xl text-[#FAF4EC] leading-[1.45]"
              >
                {proposal.statement}
              </motion.p>

              {/* Personal line naming Wajahat */}
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 1.0, delay: 1.15, ease: LUXURY_EASE },
                  },
                }}
                className="font-sans-clean text-sm sm:text-base text-[#D9AEB7]/90 max-w-xl mx-auto leading-relaxed"
              >
                {proposal.personalLine}
              </motion.p>

              <motion.div
                variants={{
                  hidden: { scaleX: 0, opacity: 0 },
                  visible: {
                    scaleX: 1,
                    opacity: 1,
                    transition: { duration: 1.0, delay: 1.5, ease: LUXURY_EASE },
                  },
                }}
                className="gold-hairline w-40 mx-auto"
              />

              {/* Final Question */}
              <motion.h2
                variants={{
                  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: { duration: 1.3, delay: 1.85, ease: SILK_EASE },
                  },
                }}
                className="font-serif-editorial font-normal text-4xl sm:text-6xl text-[#FAF4EC] leading-[1.15]"
              >
                {proposal.question}
              </motion.h2>

              {/* Champagne-Gold YES Button */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 1.0, delay: 2.3, ease: LUXURY_EASE },
                  },
                }}
                className="pt-4"
              >
                <button
                  type="button"
                  onClick={handleAccept}
                  className="group relative inline-flex items-center justify-center px-12 py-4.5 sm:px-14 sm:py-5 bg-gradient-to-r from-[#C7A66A] via-[#D8BC88] to-[#C7A66A] text-[#261820] font-sans-clean font-medium text-xs sm:text-sm tracking-[0.28em] uppercase shadow-[0_14px_45px_rgba(199,166,106,0.35)] transition-all duration-500 hover:shadow-[0_18px_55px_rgba(199,166,106,0.55)] hover:scale-[1.02] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF4EC]"
                >
                  <span>{proposal.yesButton}</span>
                </button>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="proposal-celebration"
              initial={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.4, ease: SILK_EASE }}
              className="space-y-8 py-8"
            >
              {/* Delicate gold botanical wreath crest */}
              <motion.svg
                viewBox="0 0 80 80"
                fill="none"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.2, ease: LUXURY_EASE }}
                className="w-16 h-16 mx-auto text-[#C7A66A]"
              >
                <circle
                  cx="40"
                  cy="40"
                  r="30"
                  stroke="currentColor"
                  strokeWidth="0.8"
                  strokeDasharray="3 3"
                />
                <path
                  d="M40 22 C46 22, 50 28, 47 34 C44 40, 36 41, 33 36 C30 31, 33 24, 39 24"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d="M40 39 L40 56 M40 46 C45 45, 49 42, 51 39 M40 49 C35 48, 31 45, 29 42"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </motion.svg>

              <h2 className="font-serif-editorial font-light text-4xl sm:text-6xl text-[#FAF4EC] leading-[1.2] whitespace-pre-line">
                {proposal.celebrationHeading}
              </h2>

              <div className="gold-hairline w-40 mx-auto" />

              <p className="font-sans-clean text-sm sm:text-base text-[#EBD5D2]/90 max-w-md mx-auto leading-relaxed">
                {proposal.celebrationSubtext}
              </p>

              <div className="pt-6 flex flex-col items-center">
                <p className="font-serif-editorial italic text-xl text-[#D9AEB7] mb-2">
                  {proposal.celebrationSignature}
                </p>
                <Signature
                  text={proposal.celebrationName}
                  tone="dark"
                  className="items-center"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
