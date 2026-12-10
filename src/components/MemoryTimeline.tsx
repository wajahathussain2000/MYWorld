"use client";

import React from "react";
import { motion } from "framer-motion";
import type { MemoryItem } from "@/data/proposalContent";
import { LUXURY_EASE } from "@/lib/motion";

interface MemoryTimelineProps {
  memories: MemoryItem[];
  activeId: string;
  onSelect: (id: string) => void;
}

export const MemoryTimeline: React.FC<MemoryTimelineProps> = ({
  memories,
  activeId,
  onSelect,
}) => {
  return (
    <nav
      aria-label="Memory Chapters"
      className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mb-14 sm:mb-20"
    >
      {memories.map((memory, index) => {
        const isActive = memory.id === activeId;
        return (
          <button
            key={memory.id}
            type="button"
            onClick={() => onSelect(memory.id)}
            className={`group relative px-3 py-2 sm:px-4 sm:py-2.5 text-center sm:text-left transition-colors duration-400 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C7A66A] ${
              isActive ? "text-[#FAF4EC]" : "text-[#D9AEB7]/65 hover:text-[#FAF4EC]"
            }`}
          >
            <span className="block text-[10px] font-sans-clean tracking-[0.24em] uppercase text-[#C7A66A]">
              Chapter 0{index + 1} · {memory.date}
            </span>
            <span className="mt-0.5 block font-serif-editorial text-base sm:text-lg italic">
              {memory.title.replace(/^\[|\]$/g, "")}
            </span>
            {isActive && (
              <motion.span
                layoutId="timeline-active-underline"
                transition={{ duration: 0.55, ease: LUXURY_EASE }}
                className="absolute bottom-0 left-4 right-4 h-px bg-[#C7A66A]"
              />
            )}
          </button>
        );
      })}
    </nav>
  );
};
