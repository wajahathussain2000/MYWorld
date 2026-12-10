"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface GoldenLightProps {
  variant?: "spotlight" | "candlelight" | "celebration";
  className?: string;
}

export const GoldenLight: React.FC<GoldenLightProps> = ({
  variant = "spotlight",
  className = "",
}) => {
  const prefersReducedMotion = useReducedMotion();

  const gradient =
    variant === "celebration"
      ? "radial-gradient(circle at 50% 45%, rgba(199, 166, 106, 0.34) 0%, rgba(168, 92, 112, 0.16) 42%, transparent 72%)"
      : variant === "candlelight"
      ? "radial-gradient(circle at 50% 55%, rgba(199, 166, 106, 0.2) 0%, rgba(99, 35, 56, 0.18) 45%, transparent 75%)"
      : "radial-gradient(circle at 50% 42%, rgba(199, 166, 106, 0.18) 0%, rgba(99, 35, 56, 0.14) 48%, transparent 76%)";

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{ background: gradient }}
      animate={
        prefersReducedMotion
          ? undefined
          : {
              opacity: [0.78, 1, 0.82],
              scale: [1, 1.04, 1],
            }
      }
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
};
