import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export interface FadeInProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Smooth entrance animation that stays on compositor properties (opacity + transform)
 * and automatically respects <MotionConfig reducedMotion="user">.
 */
export function FadeIn({
  children,
  delay = 0,
  y = 14,
  className,
}: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.52, delay, ease: EDITORIAL_EASE }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export interface PageTransitionProps {
  children: ReactNode;
  routeKey: string;
  className?: string;
}

export function PageTransition({
  children,
  routeKey,
  className,
}: PageTransitionProps) {
  return (
    <motion.div
      key={routeKey}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
