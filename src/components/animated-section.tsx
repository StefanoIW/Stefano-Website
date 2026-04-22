"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

type AnimatedSectionProps = {
  id: string;
  className?: string;
  children: React.ReactNode;
};

export function AnimatedSection({ id, className, children }: AnimatedSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
