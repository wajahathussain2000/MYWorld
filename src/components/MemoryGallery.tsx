"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { proposalContent } from "@/data/proposalContent";
import { MemoryTimeline } from "./MemoryTimeline";
import { FloralBackground } from "./FloralBackground";
import { editorialViewport, fadeUpEditorial, LUXURY_EASE } from "@/lib/motion";

export const MemoryGallery: React.FC = () => {
  const { story } = proposalContent;
  const [activeId, setActiveId] = useState<string>(story.memories[0]?.id ?? "");
  const [expandedNoteId, setExpandedNoteId] = useState<string | null>(null);

  const handleSelectChapter = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section
      id="our-story"
      aria-label="Our Story — Memory Gallery"
      className="relative bg-[#451827] text-[#FAF4EC] py-20 sm:py-32 lg:py-40 px-5 sm:px-10 overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 cinema-grain" />
      <FloralBackground tone="dark" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={editorialViewport}
          variants={fadeUpEditorial}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-16"
        >
          <p className="text-[11px] font-sans-clean tracking-[0.28em] uppercase text-[#C7A66A] mb-4">
            {story.eyebrow}
          </p>
          <h2 className="font-serif-editorial font-light text-4xl sm:text-6xl text-[#FAF4EC]">
            {story.heading}
          </h2>
          <div className="gold-hairline w-32 mx-auto mt-7 sm:mt-8" />
        </motion.div>

        {/* Interactive Chapter Timeline */}
        <MemoryTimeline
          memories={story.memories}
          activeId={activeId}
          onSelect={handleSelectChapter}
        />

        {/* Editorial Framed Photographs */}
        <div className="space-y-16 sm:space-y-28">
          {story.memories.map((memory, index) => {
            const isEven = index % 2 === 0;
            const isNoteOpen = expandedNoteId === memory.id;

            return (
              <motion.article
                key={memory.id}
                id={memory.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                onViewportEnter={() => setActiveId(memory.id)}
                transition={{ duration: 1.1, ease: LUXURY_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center"
              >
                {/* Framed Vintage Polaroid / Luxury Editorial Photo */}
                <div
                  className={`lg:col-span-6 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="group relative mx-auto max-w-sm sm:max-w-md bg-[#FAF4EC] p-3 sm:p-4 pb-9 sm:pb-12 shadow-[0_24px_60px_rgba(12,3,7,0.55)] border border-[#C7A66A]/35 transition-transform duration-700 hover:-translate-y-1">
                    {index !== 1 && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 64 64"
                        fill="none"
                        className="pointer-events-none absolute -top-3 -right-3 w-11 h-11 sm:w-12 sm:h-12 text-[#C7A66A] z-20"
                      >
                        <path
                          d="M10 12 C28 12, 46 22, 52 44"
                          stroke="currentColor"
                          strokeWidth="1"
                        />
                        <circle cx="52" cy="44" r="2.2" fill="currentColor" />
                        <path
                          d="M28 16 C34 8, 44 10, 44 18 C38 22, 30 20, 28 16 Z"
                          stroke="currentColor"
                          strokeWidth="0.9"
                        />
                      </svg>
                    )}

                    <div className="relative aspect-[4/5] overflow-hidden bg-[#261820]">
                      <img
                        src={memory.image}
                        alt={memory.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#35101F]/35 via-transparent to-transparent"
                      />
                    </div>

                    {/* Vintage Polaroid Caption */}
                    <div className="pt-3.5 sm:pt-4 px-1 flex items-center justify-between text-[#261820]">
                      <span className="font-script-hand text-2xl text-[#632338]">
                        Chapter 0{index + 1}
                      </span>
                      <span className="font-sans-clean text-[11px] tracking-[0.2em] uppercase text-[#A85C70]">
                        {memory.date}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Editorial Story Text */}
                <div
                  className={`lg:col-span-6 space-y-4 sm:space-y-5 ${
                    isEven ? "lg:order-2 lg:pl-6" : "lg:order-1 lg:pr-6"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-sans-clean text-xs tracking-[0.24em] uppercase text-[#C7A66A]">
                      {memory.date}
                    </span>
                    <span className="h-px flex-1 bg-[#C7A66A]/30" />
                  </div>

                  <h3 className="font-serif-editorial font-light text-3xl sm:text-4xl text-[#FAF4EC] leading-snug">
                    {memory.title}
                  </h3>

                  <p className="font-sans-clean text-sm sm:text-base text-[#EBD5D2]/85 leading-[1.8]">
                    {memory.description}
                  </p>

                  {memory.personalNote && (
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedNoteId(isNoteOpen ? null : memory.id)
                        }
                        className="inline-flex items-center gap-2 text-xs font-sans-clean tracking-[0.2em] uppercase text-[#C7A66A] hover:text-[#FAF4EC] transition-colors cursor-pointer"
                      >
                        <span>
                          {isNoteOpen ? "Hide Personal Note" : "Read Personal Note"}
                        </span>
                        <span aria-hidden="true">—</span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isNoteOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.45, ease: LUXURY_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="mt-4 pl-4 border-l border-[#C7A66A]/60 font-serif-editorial italic text-lg text-[#D9AEB7]">
                              {memory.personalNote}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
