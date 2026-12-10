"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface FloatingParticlesProps {
  count?: number;
  className?: string;
}

export const FloatingParticles: React.FC<FloatingParticlesProps> = ({
  count = 22,
  className = "",
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || prefersReducedMotion) return null;

  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: ((i * 37 + 11) % 94) + 3,
    top: ((i * 53 + 17) % 88) + 6,
    size: 1.5 + (i % 3) * 1.1,
    duration: 7 + (i % 5) * 2.2,
    delay: (i * 0.65) % 6,
    driftX: (i % 2 === 0 ? 1 : -1) * (10 + (i % 4) * 6),
  }));

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-[#C7A66A]"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            boxShadow: "0 0 10px rgba(199, 166, 106, 0.65)",
          }}
          initial={{ opacity: 0, y: 0, x: 0 }}
          animate={{
            opacity: [0, 0.72, 0.25, 0.68, 0],
            y: [-8, -32, -56],
            x: [0, p.driftX, p.driftX * 0.5],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};
