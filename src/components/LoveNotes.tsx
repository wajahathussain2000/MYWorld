"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { proposalContent, type LoveNoteItem } from "@/data/proposalContent";
import { editorialViewport, fadeUpEditorial, LUXURY_EASE } from "@/lib/motion";

const BotanicalEmblem: React.FC<{ type: LoveNoteItem["botanicalAccent"] }> = ({
  type,
}) => {
  if (type === "rose") {
    return (
      <svg viewBox="0 0 36 36" fill="none" className="w-7 h-7 text-[#A85C70]">
        <path
          d="M18 8 C22 8, 25 11, 24 15 C23 19, 19 21, 16 19 C13 17, 13 12, 16 10"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M18 21 L18 31 M18 25 C22 24, 24 22, 25 20 M18 27 C14 26, 12 24, 11 22"
          stroke="#C7A66A"
          strokeWidth="1"
        />
      </svg>
    );
  }
  if (type === "olive") {
    return (
      <svg viewBox="0 0 36 36" fill="none" className="w-7 h-7 text-[#C7A66A]">
        <path d="M8 28 C14 20, 22 14, 28 8" stroke="currentColor" strokeWidth="1" />
        <path
          d="M14 22 C11 18, 12 14, 16 14 C17 18, 16 20, 14 22 Z"
          stroke="#A85C70"
          strokeWidth="1"
        />
        <path
          d="M21 15 C24 16, 27 14, 26 10 C22 10, 20 12, 21 15 Z"
          stroke="#A85C70"
          strokeWidth="1"
        />
      </svg>
    );
  }
  if (type === "petal") {
    return (
      <svg viewBox="0 0 36 36" fill="none" className="w-7 h-7 text-[#A85C70]">
        <path
          d="M18 6 C25 10, 27 20, 20 28 C13 24, 11 14, 18 6 Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path d="M18 11 L18 25" stroke="#C7A66A" strokeWidth="0.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-7 h-7 text-[#C7A66A]">
      <path d="M18 6 L18 30" stroke="currentColor" strokeWidth="1" />
      <circle cx="18" cy="9" r="3" stroke="#A85C70" strokeWidth="1" />
      <path
        d="M18 18 C22 16, 25 17, 26 20 C22 21, 19 20, 18 18 Z"
        stroke="currentColor"
        strokeWidth="0.9"
      />
    </svg>
  );
};

const MiniPetalBurst: React.FC = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
    {[0, 1, 2, 3].map((i) => (
      <motion.svg
        key={i}
        viewBox="0 0 20 22"
        className="absolute w-3.5 h-4"
        style={{ left: `${22 + i * 18}%`, top: "30%" }}
        initial={{ opacity: 0, y: 0, x: 0, rotate: 0, scale: 0.6 }}
        animate={{
          opacity: [0, 0.85, 0],
          y: [-6, -26 - i * 4, 18],
          x: [(i % 2 === 0 ? -1 : 1) * 8, (i % 2 === 0 ? 1 : -1) * 14],
          rotate: [0, (i % 2 === 0 ? 1 : -1) * 85],
          scale: [0.6, 1, 0.8],
        }}
        transition={{ duration: 1.45, delay: i * 0.08, ease: LUXURY_EASE }}
      >
        <path
          d="M10 2 C15 4, 18 10, 15 16 C12 20, 6 20, 4 14 C2 9, 5 3, 10 2 Z"
          fill="#632338"
        />
      </motion.svg>
    ))}
  </div>
);

export const LoveNotes: React.FC = () => {
  const { loveNotes } = proposalContent;
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleNote = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="love-notes"
      aria-label="The Little Things I Love About You"
      className="relative bg-[#35101F] text-[#FAF4EC] py-24 sm:py-32 lg:py-36 px-6 sm:px-10 overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 cinema-grain" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={editorialViewport}
          variants={fadeUpEditorial}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-20"
        >
          <p className="text-[11px] font-sans-clean tracking-[0.28em] uppercase text-[#C7A66A] mb-4">
            {loveNotes.eyebrow}
          </p>
          <h2 className="font-serif-editorial font-light text-4xl sm:text-5xl md:text-6xl text-[#FAF4EC] mb-5">
            {loveNotes.heading}
          </h2>
          <p className="font-sans-clean text-sm sm:text-base text-[#D9AEB7]/85">
            {loveNotes.subheading}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {loveNotes.notes.map((note, idx) => {
            const isOpen = !!openIds[note.id];

            return (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, delay: idx * 0.08, ease: LUXURY_EASE }}
              >
                <motion.button
                  type="button"
                  onClick={() => toggleNote(note.id)}
                  aria-expanded={isOpen}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.4, ease: LUXURY_EASE }}
                  className="group relative w-full h-full min-h-[240px] text-left bg-[#FAF4EC] text-[#261820] paper-texture p-7 sm:p-8 border border-[#C7A66A]/55 shadow-[0_18px_45px_rgba(12,3,7,0.38)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A66A] flex flex-col justify-between overflow-hidden"
                >
                  {/* Delicate inner frame */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 border border-[#C7A66A]/25 transition-colors duration-500 group-hover:border-[#C7A66A]/55"
                  />

                  {isOpen && <MiniPetalBurst />}

                  {/* Top Row: Number & Botanical Emblem */}
                  <div className="relative z-10 flex items-center justify-between mb-6">
                    <span className="font-sans-clean text-[11px] tracking-[0.26em] uppercase text-[#A85C70]">
                      Note {note.number}
                    </span>
                    <BotanicalEmblem type={note.botanicalAccent} />
                  </div>

                  {/* Title & Revealable Message */}
                  <div className="relative z-10 flex-1 flex flex-col justify-center">
                    <h3 className="font-serif-editorial text-2xl sm:text-[26px] text-[#35101F] leading-snug mb-3">
                      {note.title}
                    </h3>

                    <AnimatePresence mode="wait">
                      {isOpen ? (
                        <motion.p
                          key="open"
                          initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.55, ease: LUXURY_EASE }}
                          className="font-sans-clean text-sm leading-[1.75] text-[#261820]/85"
                        >
                          {note.message}
                        </motion.p>
                      ) : (
                        <motion.p
                          key="closed"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="font-serif-editorial italic text-base text-[#A85C70]"
                        >
                          Tap gently to unfold...
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Bottom hint */}
                  <div className="relative z-10 mt-6 pt-3 border-t border-[#C7A66A]/25 flex items-center justify-between text-[10px] font-sans-clean tracking-[0.22em] uppercase text-[#A85C70]">
                    <span>{isOpen ? "Close Note" : "Open Note"}</span>
                    <span className="text-[#C7A66A]">
                      {isOpen ? "—" : "+"}
                    </span>
                  </div>
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
