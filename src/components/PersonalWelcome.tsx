"use client";

import React from "react";
import { motion } from "framer-motion";
import { proposalContent } from "@/data/proposalContent";
import { FloralBackground } from "./FloralBackground";
import { Signature } from "./Signature";
import {
  editorialViewport,
  fadeUpEditorial,
  LUXURY_EASE,
  staggerContainer,
} from "@/lib/motion";

export const PersonalWelcome: React.FC = () => {
  const { welcome } = proposalContent;

  return (
    <section
      id="welcome"
      aria-label="Personal Welcome"
      className="relative bg-[#FAF4EC] text-[#261820] paper-texture overflow-hidden py-20 sm:py-32 lg:py-40 px-5 sm:px-10"
    >
      <FloralBackground tone="ivory" />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Editorial Left Column */}
        <motion.div
          variants={staggerContainer(0.2, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={editorialViewport}
          className="lg:col-span-6 space-y-6 sm:space-y-8"
        >
          <motion.div variants={fadeUpEditorial} className="space-y-3 sm:space-y-4">
            <span className="inline-block text-[11px] font-sans-clean tracking-[0.26em] uppercase text-[#A85C70]">
              A Quiet Beginning
            </span>
            <h2 className="font-serif-editorial font-light text-4xl sm:text-5xl md:text-6xl text-[#35101F] leading-[1.08]">
              {welcome.salutation}
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUpEditorial}
            className="h-px w-20 bg-[#C7A66A]/70"
          />

          <div className="space-y-4 sm:space-y-5 font-serif-editorial text-xl sm:text-2xl leading-[1.65] text-[#261820]/90">
            {welcome.paragraphs.map((line, idx) => (
              <motion.p
                key={idx}
                variants={fadeUpEditorial}
                className={idx === 1 ? "italic text-[#632338]" : ""}
              >
                {line}
              </motion.p>
            ))}
          </div>

          <div className="pt-3 sm:pt-4">
            <Signature text={welcome.signature} tone="ivory" />
          </div>
        </motion.div>

        {/* Transparent Floral Composition Right Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={editorialViewport}
          transition={{ duration: 1.3, ease: LUXURY_EASE }}
          className="lg:col-span-6 relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-xs sm:max-w-md lg:max-w-lg aspect-[4/5] flex items-center justify-center">
            <img
              src={welcome.floralImage}
              alt={welcome.floralAlt}
              className="relative z-10 w-full h-full object-contain drop-shadow-[0_18px_36px_rgba(53,16,31,0.12)]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
