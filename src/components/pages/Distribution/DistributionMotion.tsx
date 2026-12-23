"use client";

import React from "react";
import { MotionConfig, motion, useScroll, useTransform } from "framer-motion";

export function DistributionMotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function DistributionHeroParallaxGlow() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 90]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.15]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ y, scale }}
      className="absolute -top-24 right-0 w-96 h-96 bg-[#3A9AFF]/25 rounded-full blur-[120px] pointer-events-none"
    />
  );
}
