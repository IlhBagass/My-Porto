"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function IBLogo({ className = "" }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`relative ${className}`}
    >
      <Image
        src="/Logo_IBagas.png"
        alt="iBagas Logo"
        width={400}
        height={100}
        className="w-full h-full object-contain"
        priority
      />
    </motion.div>
  );
}
