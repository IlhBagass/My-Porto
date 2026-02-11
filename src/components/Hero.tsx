"use client";

import { motion, Variants, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { HiDownload, HiMail, HiChevronDown } from "react-icons/hi";
import Button from "./ui/Button";
import { profile } from "@/data/portfolio-data";
import IBLogo from "./ui/IBLogo";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring",
      stiffness: 60,
      damping: 15,
      mass: 1,
    },
  },
};

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number; angle: number; distance: number; size: number }[]>([]);
  
  // Mouse position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Trail particles - 10 springs with decreasing stiffness
  const x1 = useSpring(mouseX, { stiffness: 150, damping: 15 });
  const y1 = useSpring(mouseY, { stiffness: 150, damping: 15 });
  const x2 = useSpring(mouseX, { stiffness: 120, damping: 18 });
  const y2 = useSpring(mouseY, { stiffness: 120, damping: 18 });
  const x3 = useSpring(mouseX, { stiffness: 100, damping: 20 });
  const y3 = useSpring(mouseY, { stiffness: 100, damping: 20 });
  const x4 = useSpring(mouseX, { stiffness: 80, damping: 22 });
  const y4 = useSpring(mouseY, { stiffness: 80, damping: 22 });
  const x5 = useSpring(mouseX, { stiffness: 60, damping: 25 });
  const y5 = useSpring(mouseY, { stiffness: 60, damping: 25 });
  const x6 = useSpring(mouseX, { stiffness: 50, damping: 28 });
  const y6 = useSpring(mouseY, { stiffness: 50, damping: 28 });
  const x7 = useSpring(mouseX, { stiffness: 40, damping: 30 });
  const y7 = useSpring(mouseY, { stiffness: 40, damping: 30 });
  const x8 = useSpring(mouseX, { stiffness: 30, damping: 32 });
  const y8 = useSpring(mouseY, { stiffness: 30, damping: 32 });
  const x9 = useSpring(mouseX, { stiffness: 25, damping: 35 });
  const y9 = useSpring(mouseY, { stiffness: 25, damping: 35 });
  const x10 = useSpring(mouseX, { stiffness: 20, damping: 38 });
  const y10 = useSpring(mouseY, { stiffness: 20, damping: 38 });

  // Background gradients
  const bgX1 = useSpring(mouseX, { stiffness: 15, damping: 40 });
  const bgY1 = useSpring(mouseY, { stiffness: 15, damping: 40 });
  const bgX2 = useSpring(mouseX, { stiffness: 10, damping: 45 });
  const bgY2 = useSpring(mouseY, { stiffness: 10, damping: 45 });

  // Scattered dots - ALL useTransform calls at top level
  const dotX1 = useTransform(x2, v => v * 0.3);
  const dotY1 = useTransform(y2, v => v * 0.3);
  const dotX2 = useTransform(x3, v => v * 0.25);
  const dotY2 = useTransform(y3, v => v * 0.25);
  const dotX3 = useTransform(x4, v => v * 0.2);
  const dotY3 = useTransform(y4, v => v * 0.2);
  const dotX4 = useTransform(x2, v => v * -0.3);
  const dotY4 = useTransform(y2, v => v * 0.3);
  const dotX5 = useTransform(x3, v => v * -0.25);
  const dotY5 = useTransform(y3, v => v * 0.25);
  const dotX6 = useTransform(x4, v => v * -0.2);
  const dotY6 = useTransform(y4, v => v * 0.2);
  const dotX7 = useTransform(x2, v => v * 0.3);
  const dotY7 = useTransform(y2, v => v * -0.3);
  const dotX8 = useTransform(x3, v => v * 0.25);
  const dotY8 = useTransform(y3, v => v * -0.25);
  const dotX9 = useTransform(x4, v => v * 0.2);
  const dotY9 = useTransform(y4, v => v * -0.2);
  const dotX10 = useTransform(x2, v => v * -0.3);
  const dotY10 = useTransform(y2, v => v * -0.3);
  const dotX11 = useTransform(x3, v => v * -0.25);
  const dotY11 = useTransform(y3, v => v * -0.25);
  const dotX12 = useTransform(x4, v => v * -0.2);
  const dotY12 = useTransform(y4, v => v * -0.2);
  const dotX13 = useTransform(x5, v => v * 0.15);
  const dotY13 = useTransform(y5, v => v * 0.15);
  const dotX14 = useTransform(x6, v => v * -0.15);
  const dotY14 = useTransform(y6, v => v * 0.15);
  const dotX15 = useTransform(x7, v => v * 0.1);
  const dotY15 = useTransform(y7, v => v * -0.1);
  const dotX16 = useTransform(x8, v => v * -0.1);
  const dotY16 = useTransform(y8, v => v * -0.1);

  useEffect(() => {
    setMounted(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX - window.innerWidth / 2;
      const y = e.clientY - window.innerHeight / 2;
      mouseX.set(x);
      mouseY.set(y);
    };

    const handleClick = (e: MouseEvent) => {
      const particleCount = 6;
      const newSparkles = Array.from({ length: particleCount }).map((_, i) => ({
        id: Date.now() + i,
        x: e.clientX,
        y: e.clientY,
        angle: (i * (360 / particleCount)) * (Math.PI / 180),
        distance: 40 + Math.random() * 40,
        size: 2 + Math.random() * 3,
      }));
      
      setSparkles(prev => [...prev, ...newSparkles]);
      setTimeout(() => {
        setSparkles(prev => prev.filter(s => !newSparkles.find(ns => ns.id === s.id)));
      }, 800);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
    };
  }, [mouseX, mouseY]);

  return (
    <section className="min-h-screen flex items-center justify-center px-4 md:px-8 lg:px-16 relative overflow-hidden">
      {/* Custom cursor */}
      {mounted && (
        <motion.div
          style={{ x: x1, y: y1 }}
          className="fixed top-1/2 left-1/2 w-4 h-4 bg-white rounded-full pointer-events-none z-50 mix-blend-difference"
          whileTap={{ scale: 4, opacity: 0 }}
        />
      )}

      {/* Sparkle burst effect */}
      <AnimatePresence>
        {sparkles.map(sparkle => (
          <motion.div
            key={sparkle.id}
            initial={{ 
              opacity: 1, 
              scale: 0, 
              x: sparkle.x, 
              y: sparkle.y 
            }}
            animate={{ 
              opacity: 0, 
              scale: 1,
              x: sparkle.x + Math.cos(sparkle.angle) * sparkle.distance,
              y: sparkle.y + Math.sin(sparkle.angle) * sparkle.distance,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0"
            style={{
              width: sparkle.size,
              height: sparkle.size,
              backgroundColor: 'white',
              boxShadow: '0 0 10px white',
              borderRadius: '50%',
            }}
          />
        ))}
      </AnimatePresence>

      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large cursor-following gradients */}
        <motion.div 
          style={{ x: mounted ? bgX1 : 0, y: mounted ? bgY1 : 0 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] rounded-full blur-[150px]" 
        />
        <motion.div 
          style={{ x: mounted ? bgX2 : 0, y: mounted ? bgY2 : 0 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.01] rounded-full blur-[120px]" 
        />

        {/* Trail particles */}
        {mounted && (
          <>
            <motion.div style={{ x: x1, y: y1 }} className="fixed top-1/2 left-1/2 w-5 h-5 bg-white opacity-40 rounded-full pointer-events-none" />
            <motion.div style={{ x: x2, y: y2 }} className="fixed top-1/2 left-1/2 w-[18px] h-[18px] bg-white opacity-30 rounded-full pointer-events-none" />
            <motion.div style={{ x: x3, y: y3 }} className="fixed top-1/2 left-1/2 w-4 h-4 bg-white opacity-20 rounded-full pointer-events-none" />
            <motion.div style={{ x: x4, y: y4 }} className="fixed top-1/2 left-1/2 w-[14px] h-[14px] bg-white opacity-15 rounded-full pointer-events-none" />
            <motion.div style={{ x: x5, y: y5 }} className="fixed top-1/2 left-1/2 w-3 h-3 bg-white opacity-10 rounded-full pointer-events-none" />
            <motion.div style={{ x: x6, y: y6 }} className="fixed top-1/2 left-1/2 w-[10px] h-[10px] bg-white opacity-8 rounded-full pointer-events-none" />
            <motion.div style={{ x: x7, y: y7 }} className="fixed top-1/2 left-1/2 w-2 h-2 bg-white opacity-6 rounded-full pointer-events-none" />
            <motion.div style={{ x: x8, y: y8 }} className="fixed top-1/2 left-1/2 w-[6px] h-[6px] bg-white opacity-4 rounded-full pointer-events-none" />
            <motion.div style={{ x: x9, y: y9 }} className="fixed top-1/2 left-1/2 w-[5px] h-[5px] bg-white opacity-2 rounded-full pointer-events-none" />
            <motion.div style={{ x: x10, y: y10 }} className="fixed top-1/2 left-1/2 w-1 h-1 bg-white opacity-1 rounded-full pointer-events-none" />
          </>
        )}

        {/* Ring particles */}
        {mounted && (
          <>
            <motion.div style={{ x: x3, y: y3 }} className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-white/20 rounded-full pointer-events-none" />
            <motion.div style={{ x: x5, y: y5 }} className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-white/10 rounded-full pointer-events-none" />
            <motion.div style={{ x: x7, y: y7 }} className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-white/5 rounded-full pointer-events-none" />
            <motion.div style={{ x: x9, y: y9 }} className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border border-white/5 rounded-full pointer-events-none" />
          </>
        )}

        {/* Scattered dots - Top left cluster */}
        {mounted && (
          <>
            <motion.div style={{ x: dotX1, y: dotY1 }} className="absolute top-[10%] left-[10%] w-3 h-3 bg-accent-primary/60 rounded-full" />
            <motion.div style={{ x: dotX2, y: dotY2 }} className="absolute top-[15%] left-[15%] w-2 h-2 bg-accent-secondary/50 rounded-full" />
            <motion.div style={{ x: dotX3, y: dotY3 }} className="absolute top-[8%] left-[20%] w-4 h-4 bg-accent-emerald/40 rounded-full" />
            
            {/* Top right cluster */}
            <motion.div style={{ x: dotX4, y: dotY4 }} className="absolute top-[12%] right-[12%] w-3 h-3 bg-accent-secondary/60 rounded-full" />
            <motion.div style={{ x: dotX5, y: dotY5 }} className="absolute top-[18%] right-[18%] w-2 h-2 bg-accent-emerald/50 rounded-full" />
            <motion.div style={{ x: dotX6, y: dotY6 }} className="absolute top-[6%] right-[25%] w-4 h-4 bg-accent-primary/40 rounded-full" />
            
            {/* Bottom left cluster */}
            <motion.div style={{ x: dotX7, y: dotY7 }} className="absolute bottom-[15%] left-[8%] w-3 h-3 bg-accent-emerald/60 rounded-full" />
            <motion.div style={{ x: dotX8, y: dotY8 }} className="absolute bottom-[20%] left-[15%] w-2 h-2 bg-accent-primary/50 rounded-full" />
            <motion.div style={{ x: dotX9, y: dotY9 }} className="absolute bottom-[10%] left-[22%] w-4 h-4 bg-accent-secondary/40 rounded-full" />
            
            {/* Bottom right cluster */}
            <motion.div style={{ x: dotX10, y: dotY10 }} className="absolute bottom-[12%] right-[10%] w-3 h-3 bg-accent-primary/60 rounded-full" />
            <motion.div style={{ x: dotX11, y: dotY11 }} className="absolute bottom-[18%] right-[16%] w-2 h-2 bg-accent-secondary/50 rounded-full" />
            <motion.div style={{ x: dotX12, y: dotY12 }} className="absolute bottom-[8%] right-[24%] w-4 h-4 bg-accent-emerald/40 rounded-full" />

            {/* Center scattered */}
            <motion.div style={{ x: dotX13, y: dotY13 }} className="absolute top-[30%] left-[5%] w-2 h-2 bg-accent-primary/50 rounded-full" />
            <motion.div style={{ x: dotX14, y: dotY14 }} className="absolute top-[40%] right-[5%] w-2 h-2 bg-accent-secondary/50 rounded-full" />
            <motion.div style={{ x: dotX15, y: dotY15 }} className="absolute bottom-[35%] left-[8%] w-2 h-2 bg-accent-emerald/50 rounded-full" />
            <motion.div style={{ x: dotX16, y: dotY16 }} className="absolute bottom-[40%] right-[8%] w-2 h-2 bg-accent-primary/50 rounded-full" />
          </>
        )}

        {/* Grid */}
        <div 
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-white/5 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10 w-full h-full flex flex-col items-center justify-center">
        {/* Top Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute top-4 left-1/2 -translate-x-1/2"
        >
          <IBLogo className="w-40 h-10 md:w-48 md:h-12" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mt-12"
        >
        <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-7xl font-bold mb-8 tracking-tight text-white mt-8">
          {profile.role}
        </motion.h1>

        <motion.p variants={itemVariants} className="text-base md:text-lg text-text-muted max-w-2xl mx-auto mb-12 leading-relaxed font-light">
          {profile.tagline}. I craft high-performance, 
          visually stunning web experiences with a focus on geometric precision and clean code.
        </motion.p>
      </motion.div>
      </div>

      {/* Minimalist Scroll Notification */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <motion.span 
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-white text-[10px] font-mono tracking-[0.3em] uppercase opacity-80"
        >
          Scroll to explore
        </motion.span>
        <motion.div 
          animate={{ y: [0, 8, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-white/80 to-transparent"
        />
      </motion.div>
    </section>
  );
}
