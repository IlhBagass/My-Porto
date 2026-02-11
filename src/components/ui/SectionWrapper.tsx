"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export default function SectionWrapper({
  children,
  className = "",
  id,
}: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={`px-4 md:px-8 lg:px-16 py-16 md:py-24 max-w-7xl mx-auto ${className}`}
    >
      {children}
    </motion.section>
  );
}
