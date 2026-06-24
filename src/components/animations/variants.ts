import type { Variants } from "framer-motion";

export const viewportOnce = {
  once: true,
  margin: "-80px",
} as const;

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

export const revealImageVariants: Variants = {
  hidden: { opacity: 0, scale: 1.04, clipPath: "inset(0 0 18% 0 round 8px)" },
  visible: {
    opacity: 1,
    scale: 1,
    clipPath: "inset(0 0 0% 0 round 8px)",
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

export const buttonHover = {
  y: -2,
  transition: { duration: 0.25, ease: "easeOut" },
};

export const cardHover = {
  y: -6,
  transition: { duration: 0.25, ease: "easeOut" },
};
