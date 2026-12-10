"use client";

import React from "react";
import { motion } from "framer-motion";
import { botanicalDraw, editorialViewport } from "@/lib/motion";

interface FloralBackgroundProps {
  tone?: "dark" | "ivory";
  className?: string;
}

/**
 * Fine champagne-gold botanical line illustrations framing editorial sections.
 */
export const FloralBackground: React.FC<FloralBackgroundProps> = ({
  tone = "dark",
  className = "",
}) => {
  const strokeColor =
    tone === "dark" ? "rgba(199, 166, 106, 0.28)" : "rgba(199, 166, 106, 0.42)";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Top-left delicate rose stem illustration */}
      <motion.svg
        viewBox="0 0 260 320"
        fill="none"
        className="absolute -top-6 -left-6 w-48 sm:w-64 md:w-72 opacity-80"
        initial="hidden"
        whileInView="visible"
        viewport={editorialViewport}
      >
        <motion.path
          d="M20 10 C45 68, 70 118, 92 185 C106 226, 110 268, 108 308"
          stroke={strokeColor}
          strokeWidth="1"
          variants={botanicalDraw}
        />
        <motion.path
          d="M58 94 C94 84, 126 92, 142 114 C112 126, 82 116, 58 94 Z"
          stroke={strokeColor}
          strokeWidth="0.9"
          variants={botanicalDraw}
        />
        <motion.path
          d="M78 148 C48 142, 24 156, 16 178 C46 184, 68 170, 78 148 Z"
          stroke={strokeColor}
          strokeWidth="0.9"
          variants={botanicalDraw}
        />
        <motion.path
          d="M96 196 C126 188, 154 202, 164 222 C134 230, 108 216, 96 196 Z"
          stroke={strokeColor}
          strokeWidth="0.9"
          variants={botanicalDraw}
        />
        {/* Delicate rosebud outline */}
        <motion.path
          d="M142 114 C156 96, 178 96, 186 112 C192 126, 178 142, 162 138 C148 134, 140 124, 142 114 Z"
          stroke={strokeColor}
          strokeWidth="0.95"
          variants={botanicalDraw}
        />
      </motion.svg>

      {/* Bottom-right mirrored botanical branch */}
      <motion.svg
        viewBox="0 0 260 320"
        fill="none"
        className="absolute -bottom-6 -right-6 w-48 sm:w-64 md:w-72 opacity-80 rotate-180"
        initial="hidden"
        whileInView="visible"
        viewport={editorialViewport}
      >
        <motion.path
          d="M20 10 C45 68, 70 118, 92 185 C106 226, 110 268, 108 308"
          stroke={strokeColor}
          strokeWidth="1"
          variants={botanicalDraw}
        />
        <motion.path
          d="M58 94 C94 84, 126 92, 142 114 C112 126, 82 116, 58 94 Z"
          stroke={strokeColor}
          strokeWidth="0.9"
          variants={botanicalDraw}
        />
        <motion.path
          d="M78 148 C48 142, 24 156, 16 178 C46 184, 68 170, 78 148 Z"
          stroke={strokeColor}
          strokeWidth="0.9"
          variants={botanicalDraw}
        />
      </motion.svg>
    </div>
  );
};
