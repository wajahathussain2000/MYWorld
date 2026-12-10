"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { proposalContent } from "@/data/proposalContent";
import { FloralBackground } from "./FloralBackground";
import { Signature } from "./Signature";
import {
  editorialViewport,
  fadeUpEditorial,
  LUXURY_EASE,
  SILK_EASE,
} from "@/lib/motion";

export const LoveLetter: React.FC = () => {
  const { letter } = proposalContent;
  const [isOpened, setIsOpened] = useState(false);

  return (
    <section
      id="love-letter"
      aria-label="A Letter From Wajahat"
      className="relative bg-[#FAF4EC] text-[#261820] paper-texture py-20 sm:py-32 lg:py-40 px-5 sm:px-10 overflow-hidden"
    >
      <FloralBackground tone="ivory" />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={editorialViewport}
          variants={fadeUpEditorial}
          className="text-center mb-12 sm:mb-20"
        >
          <h2 className="font-serif-editorial font-light text-4xl sm:text-5xl md:text-6xl text-[#35101F]">
            {letter.heading}
          </h2>
          <div className="gold-hairline w-32 mx-auto mt-6" />
        </motion.div>

        {/* Interactive Envelope + Letter */}
        <div className="relative flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!isOpened ? (
              <motion.div
                key="sealed-envelope"
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={editorialViewport}
                exit={{ opacity: 0, y: -24, scale: 0.96 }}
                transition={{ duration: 0.95, ease: LUXURY_EASE }}
                className="relative w-full max-w-xl"
              >
                {/* Transparent Rose resting beside the envelope */}
                <img
                  src={letter.roseImage}
                  alt={letter.roseAlt}
                  className="pointer-events-none hidden sm:block absolute -right-20 -bottom-12 w-48 h-48 object-contain z-20 rotate-12 drop-shadow-[0_14px_24px_rgba(38,24,32,0.18)]"
                />

                <button
                  type="button"
                  onClick={() => setIsOpened(true)}
                  className="group relative w-full aspect-[16/11] sm:aspect-[16/10] bg-[#F4EAD9] border border-[#C7A66A]/65 shadow-[0_26px_65px_rgba(38,24,32,0.14)] p-6 sm:p-8 flex flex-col items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A66A] overflow-hidden"
                >
                  {/* Envelope triangular flap lines */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 400 250"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 w-full h-full"
                  >
                    <path
                      d="M0 0 L200 135 L400 0"
                      fill="rgba(199, 166, 106, 0.08)"
                      stroke="rgba(199, 166, 106, 0.45)"
                      strokeWidth="1"
                    />
                    <path
                      d="M0 250 L150 118 M400 250 L250 118"
                      stroke="rgba(199, 166, 106, 0.3)"
                      strokeWidth="1"
                    />
                  </svg>

                  {/* Burgundy & Gold Wax Seal */}
                  <motion.div
                    whileHover={{ scale: 1.07 }}
                    transition={{ duration: 0.4, ease: LUXURY_EASE }}
                    className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-radial from-[#632338] via-[#451827] to-[#2B0A15] border-2 border-[#C7A66A]/70 shadow-[0_10px_24px_rgba(53,16,31,0.45)] flex items-center justify-center"
                  >
                    <svg
                      viewBox="0 0 44 44"
                      fill="none"
                      className="w-8 h-8 sm:w-10 sm:h-10 text-[#C7A66A]"
                    >
                      <circle
                        cx="22"
                        cy="22"
                        r="16"
                        stroke="currentColor"
                        strokeWidth="0.8"
                        strokeDasharray="2 2"
                      />
                      <path
                        d="M22 13 C26 13, 28 17, 26 21 C24 24, 19 25, 17 22 C15 19, 17 14, 21 14"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M22 24 L22 32 M22 28 C25 27, 27 25, 28 23"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                    </svg>
                  </motion.div>

                  <span className="relative z-10 mt-5 sm:mt-6 font-sans-clean text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#632338] group-hover:text-[#35101F] transition-colors">
                    {letter.prompt}
                  </span>
                </button>
              </motion.div>
            ) : (
              <motion.article
                key="opened-letter"
                initial={{ opacity: 0, y: 48, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.15, ease: SILK_EASE }}
                className="relative w-full max-w-2xl bg-[#FCF8F2] border border-[#C7A66A]/55 shadow-[0_30px_80px_rgba(38,24,32,0.14)] px-6 py-10 sm:px-14 sm:py-16"
              >
                {/* Inner botanical frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 sm:inset-5 border border-[#C7A66A]/30"
                />

                {/* Fresh transparent red rose placed gracefully at top-right of letter */}
                <motion.img
                  src={letter.roseImage}
                  alt={letter.roseAlt}
                  initial={{ opacity: 0, scale: 0.92, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 1.2, delay: 0.25, ease: LUXURY_EASE }}
                  className="pointer-events-none mx-auto sm:mx-0 sm:float-right sm:ml-6 mb-4 w-32 h-32 sm:w-40 sm:h-40 object-contain drop-shadow-[0_12px_20px_rgba(38,24,32,0.16)]"
                />

                {/* Fountain-pen divider */}
                <div className="relative z-10 mb-6 sm:mb-8 flex items-center gap-3 text-[#C7A66A]">
                  <span className="h-px w-10 bg-[#C7A66A]/60" />
                  <span className="font-serif-editorial italic text-xs tracking-[0.22em] uppercase text-[#A85C70]">
                    Personal Letter
                  </span>
                </div>

                {/* Salutation */}
                <motion.h3
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.2, ease: LUXURY_EASE }}
                  className="relative z-10 font-serif-editorial italic text-3xl sm:text-4xl text-[#35101F] mb-6 sm:mb-8"
                >
                  {letter.salutation}
                </motion.h3>

                {/* Progressive paragraphs */}
                <div className="relative z-10 space-y-5 sm:space-y-6 font-serif-editorial text-lg sm:text-xl leading-[1.8] text-[#261820]/90">
                  {letter.paragraphs.map((para, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.9,
                        delay: 0.35 + i * 0.2,
                        ease: LUXURY_EASE,
                      }}
                    >
                      {para}
                    </motion.p>
                  ))}
                </div>

                {/* Closing & Signature */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.4 + letter.paragraphs.length * 0.2,
                    ease: LUXURY_EASE,
                  }}
                  className="relative z-10 mt-10 sm:mt-12 pt-6 border-t border-[#C7A66A]/30 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
                >
                  <div>
                    <p className="font-serif-editorial italic text-xl text-[#632338] mb-2">
                      {letter.closing}
                    </p>
                    <Signature text={letter.signature} tone="ivory" />
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsOpened(false)}
                    className="self-start sm:self-end text-[11px] font-sans-clean tracking-[0.22em] uppercase text-[#A85C70] hover:text-[#35101F] transition-colors cursor-pointer"
                  >
                    Fold Envelope
                  </button>
                </motion.div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
