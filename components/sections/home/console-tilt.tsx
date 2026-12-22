"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * Starts tilted back in perspective and flattens as the page scrolls.
 * Reduced motion is handled in CSS, so server and client render the same markup.
 */
export function ConsoleTilt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  return (
    <div ref={ref} className="perspective-[1600px]">
      <motion.div
        style={{ rotateX, scale, transformOrigin: "50% 0%" }}
        className="will-change-transform motion-reduce:transform-none!"
      >
        {children}
      </motion.div>
    </div>
  );
}
