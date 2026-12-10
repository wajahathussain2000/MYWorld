import type { Variants, Transition } from "framer-motion";

/**
 * Bespoke luxury motion curves — slow, unhurried, and tactile.
 */
export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const SILK_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const gentleSpring: Transition = {
  type: "spring",
  stiffness: 90,
  damping: 22,
  mass: 1.1,
};

export const editorialViewport = {
  once: true,
  amount: 0.22,
} as const;

export const fadeUpEditorial: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1.05,
      ease: LUXURY_EASE,
    },
  },
};

export const maskRevealLine: Variants = {
  hidden: {
    opacity: 0,
    y: "100%",
  },
  visible: {
    opacity: 1,
    y: "0%",
    transition: {
      duration: 1.0,
      ease: SILK_EASE,
    },
  },
};

export const staggerContainer = (stagger = 0.14, delayChildren = 0.1): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

export const botanicalDraw: Variants = {
  hidden: {
    pathLength: 0,
    opacity: 0,
  },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1.8, ease: LUXURY_EASE },
      opacity: { duration: 0.6 },
    },
  },
};
