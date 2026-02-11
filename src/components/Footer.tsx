"use client";

import { useState, useEffect } from "react";
import { motion, Variants } from "framer-motion";
import { FiGithub, FiLinkedin, FiInstagram, FiHeart } from "react-icons/fi";
import { profile } from "@/data/portfolio-data";
import IBLogo from "./ui/IBLogo";

const socialLinks = [
  {
    name: "LinkedIn",
    icon: FiLinkedin,
    href: profile.linkedin,
    color: "#0077b5",
  },
  {
    name: "GitHub",
    icon: FiGithub,
    href: profile.github,
    color: "#6366f1",
  },
  {
    name: "Instagram",
    icon: FiInstagram,
    href: profile.instagram,
    color: "#e4405f",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 30,
    scale: 0.8,
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
};

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="py-12 px-4 md:px-8 lg:px-16 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col items-center gap-6"
        >
          {/* Logo */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            className="w-48 h-12 md:w-56 md:h-14"
          >
            <IBLogo />
          </motion.div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.2, 
                  y: -5,
                }}
                whileTap={{ scale: 0.9 }}
                className="p-3 rounded-full bg-surface border border-border text-text-muted hover:text-foreground transition-colors duration-300"
                aria-label={link.name}
              >
                <link.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>

          {/* Divider */}
          <motion.div 
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: 96, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="h-px bg-gradient-to-r from-transparent via-border to-transparent" 
          />

          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.4 }}
            className="text-text-muted text-sm flex items-center gap-2"
          >
            <span>© {currentYear}</span>
            <span className="text-accent-primary">{profile.name}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              Made with 
              <motion.span
                animate={{ 
                  scale: [1, 1.2, 1],
                }}
                transition={{ 
                  duration: 1, 
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <FiHeart className="w-4 h-4 text-red-500" />
              </motion.span>
            </span>
          </motion.p>

          {/* Back to top */}
          <motion.a
            href="#"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="text-xs text-text-muted hover:text-accent-primary transition-colors duration-300 mt-2"
          >
            Back to top ↑
          </motion.a>
        </motion.div>
      </div>
    </footer>
  );
}
