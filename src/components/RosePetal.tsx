"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface RosePetalProps {
  id: number;
  variant?: 0 | 1 | 2;
  depth?: "far" | "mid" | "near";
  startX: number; // percentage 0-100
  startY?: number; // percentage -20 to 100
  duration: number;
  delay: number;
  swayAmount: number;
  initialRotate: number;
  rotateDelta: number;
  isBurst?: boolean;
}

const PETAL_PATHS = [
  // Organic cupped garden-rose petal
  "M18 3 C28 5, 34 15, 31 26 C28 35, 19 38, 13 33 C6 28, 4 18, 8 10 C11 5, 14 2, 18 3 Z",
  // Soft teardrop outer petal
  "M17 2 C25 6, 33 14, 30 24 C27 33, 18 37, 11 32 C4 27, 5 16, 10 9 C13 5, 15 2, 17 2 Z",
  // Delicate folded inner petal
  "M20 4 C29 8, 33 18, 28 28 C24 35, 14 36, 9 29 C5 22, 7 12, 13 6 C16 4, 18 3, 20 4 Z",
];

const DEPTH_CONFIG = {
  far: { scale: 0.55, opacity: 0.35, blur: "blur-[1.2px]" },
  mid: { scale: 0.85, opacity: 0.58, blur: "blur-[0.3px]" },
  near: { scale: 1.25, opacity: 0.78, blur: "blur-0" },
};

export const RosePetal: React.FC<RosePetalProps> = ({
  id,
  variant = 0,
  depth = "mid",
  startX,
  startY = -12,
  duration,
  delay,
  swayAmount,
  initialRotate,
  rotateDelta,
  isBurst = false,
}) => {
  const { scale, opacity, blur } = DEPTH_CONFIG[depth];
  const gradientId = `petal-grad-${id}-${variant}`;
  const path = PETAL_PATHS[variant];

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 will-change-transform ${blur}`}
      style={{
        left: `${startX}vw`,
        zIndex: depth === "near" ? 28 : 12,
      }}
      initial={{
        y: `${startY}vh`,
        x: 0,
        rotate: initialRotate,
        rotateX: 12,
        rotateY: -18,
        scale,
        opacity: 0,
      }}
      animate={{
        y: ["0vh", "35vh", "72vh", "112vh"],
        x: [0, swayAmount, -swayAmount * 0.65, swayAmount * 0.85],
        rotate: [
          initialRotate,
          initialRotate + rotateDelta * 0.35,
          initialRotate + rotateDelta * 0.7,
          initialRotate + rotateDelta,
        ],
        rotateX: [12, 42, -25, 30],
        rotateY: [-18, 35, -30, 22],
        opacity: [0, opacity, opacity * 0.9, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: isBurst ? 0 : Infinity,
        ease: "linear",
        times: [0, 0.25, 0.72, 1],
      }}
    >
      <svg
        width="36"
        height="40"
        viewBox="0 0 36 40"
        fill="none"
        className="drop-shadow-[0_4px_10px_rgba(20,4,10,0.35)]"
      >
        <defs>
          <radialGradient
            id={gradientId}
            cx="35%"
            cy="30%"
            r="75%"
            fx="30%"
            fy="25%"
          >
            <stop offset="0%" stopColor="#A84359" />
            <stop offset="48%" stopColor="#6E1B31" />
            <stop offset="88%" stopColor="#3B0B19" />
            <stop offset="100%" stopColor="#260610" />
          </radialGradient>
        </defs>
        <path d={path} fill={`url(#${gradientId})`} />
        <path
          d={path}
          stroke="rgba(217, 174, 183, 0.22)"
          strokeWidth="0.6"
          fill="none"
        />
      </svg>
    </motion.div>
  );
};

interface RosePetalSystemProps {
  intensity?: "subtle" | "transition" | "celebration";
}

function generatePetals(count: number, isBurst: boolean): RosePetalProps[] {
  return Array.from({ length: count }, (_, i) => {
    const depths: Array<"far" | "mid" | "near"> = ["far", "mid", "mid", "near"];
    const depth = depths[i % depths.length];
    return {
      id: i + (isBurst ? 500 : 0),
      variant: (i % 3) as 0 | 1 | 2,
      depth,
      startX: ((i * 19 + 7) % 96) + 2,
      startY: isBurst ? -10 - (i % 5) * 6 : -15,
      duration: isBurst ? 6.5 + (i % 4) * 1.4 : 15 + (i % 6) * 2.8,
      delay: isBurst ? (i % 8) * 0.25 : (i * 1.7) % 14,
      swayAmount: (i % 2 === 0 ? 1 : -1) * (24 + (i % 5) * 14),
      initialRotate: (i * 47) % 360,
      rotateDelta: (i % 2 === 0 ? 1 : -1) * (140 + (i % 4) * 55),
      isBurst,
    };
  });
}

export const RosePetalSystem: React.FC<RosePetalSystemProps> = ({
  intensity = "subtle",
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!mounted || prefersReducedMotion) return null;

  const baseCount = isMobile ? 7 : 12;
  const ambientPetals = generatePetals(baseCount, false);
  const burstPetals =
    intensity === "celebration"
      ? generatePetals(isMobile ? 16 : 26, true)
      : intensity === "transition"
      ? generatePetals(isMobile ? 8 : 14, true)
      : [];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-20"
    >
      {ambientPetals.map((petal) => (
        <RosePetal key={`ambient-${petal.id}`} {...petal} />
      ))}
      {burstPetals.map((petal) => (
        <RosePetal key={`burst-${intensity}-${petal.id}`} {...petal} />
      ))}
    </div>
  );
};
