import type { Transition } from "framer-motion";

export const easeOut = [0.23, 1, 0.32, 1] as const;
export const easeInOut = [0.77, 0, 0.175, 1] as const;

export const quickPress: Transition = {
  duration: 0.14,
  ease: easeOut
};

export const softSpring: Transition = {
  type: "spring",
  duration: 0.42,
  bounce: 0.18
};

export const snappySpring: Transition = {
  type: "spring",
  duration: 0.28,
  bounce: 0.12
};
