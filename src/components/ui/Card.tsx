"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = true,
}: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ duration: 0.3 }}
      className={`
        bg-surface rounded-xl border border-border p-6
        transition-all duration-300
        ${hover ? "hover:border-accent-primary/50 hover:shadow-lg hover:shadow-accent-primary/10" : ""}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
