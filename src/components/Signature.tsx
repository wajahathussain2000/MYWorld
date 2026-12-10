"use client";

import React from "react";
import { motion } from "framer-motion";
import { editorialViewport, LUXURY_EASE } from "@/lib/motion";

interface SignatureProps {
  text: string;
  tone?: "dark" | "ivory";
  className?: string;
}

export const Signature: React.FC<SignatureProps> = ({
  text,
  tone = "ivory",
  className = "",
}) => {
  const textColor = tone === "dark" ? "text-[#FAF4EC]" : "text-[#451827]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={editorialViewport}
      transition={{ duration: 1.1, ease: LUXURY_EASE }}
      className={`inline-flex flex-col items-start ${className}`}
    >
      <span className={`font-script-hand text-4xl sm:text-5xl leading-none ${textColor}`}>
        {text}
      </span>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={editorialViewport}
        transition={{ duration: 0.9, delay: 0.25, ease: LUXURY_EASE }}
        className="mt-1.5 h-px w-24 origin-left bg-gradient-to-r from-[#C7A66A] to-transparent"
      />
    </motion.div>
  );
};
