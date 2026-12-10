"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { proposalContent } from "@/data/proposalContent";
import { GoldenLight } from "./GoldenLight";
import { editorialViewport, fadeUpEditorial, LUXURY_EASE } from "@/lib/motion";

export const FutureDreams: React.FC = () => {
  const { future } = proposalContent;
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={containerRef}
      id="our-future"
      aria-label="Our Future"
      className="relative min-h-[85vh] bg-[#451827] text-[#FAF4EC] py-20 sm:py-36 px-5 sm:px-10 overflow-hidden flex items-center"
    >
      {/* Parallax Dreamy Garden Background */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: bgY }}
        className="pointer-events-none absolute -inset-12 z-0"
      >
        <img
          src={future.gardenImage}
          alt={future.gardenAlt}
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#35101F]/90 via-[#451827]/72 to-[#35101F]/95" />
      </motion.div>

      <GoldenLight variant="candlelight" className="z-0" />

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={editorialViewport}
          variants={fadeUpEditorial}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-20"
        >
          <h2 className="font-serif-editorial font-light text-4xl sm:text-6xl text-[#FAF4EC]">
            {future.heading}
          </h2>
          <div className="gold-hairline w-32 mx-auto mt-6 sm:mt-8" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {future.dreams.map((dream, index) => (
            <motion.div
              key={dream.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.95,
                delay: index * 0.14,
                ease: LUXURY_EASE,
              }}
              className="relative bg-[#35101F]/70 backdrop-blur-sm border border-[#C7A66A]/35 p-7 sm:p-9 flex flex-col justify-between"
            >
              <div>
                <span className="font-serif-editorial italic text-2xl text-[#C7A66A]">
                  {dream.roman}
                </span>
                <h3 className="mt-3 mb-4 font-serif-editorial text-2xl sm:text-[26px] text-[#FAF4EC] leading-snug">
                  {dream.title}
                </h3>
                <p className="font-sans-clean text-sm leading-[1.8] text-[#EBD5D2]/85">
                  {dream.promise}
                </p>
              </div>
              <div className="mt-8 h-px w-12 bg-[#C7A66A]/55" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
