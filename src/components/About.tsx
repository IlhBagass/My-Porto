"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { HiDownload } from "react-icons/hi";
import Button from "./ui/Button";
import { profile } from "@/data/portfolio-data";
import SectionWrapper from "./ui/SectionWrapper";

export default function About() {
  return (
    <SectionWrapper id="about" className="relative overflow-hidden border-t border-white/5">
      {/* Section Header */}
      <div className="text-center mb-12 md:mb-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="text-white opacity-60 font-mono text-sm"
        >
          My Story
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold mt-2"
        >
          About <span className="gradient-text">Me</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center max-w-5xl mx-auto">
        {/* Image Column */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative group">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 border border-white/5 rounded-full pointer-events-none"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-48 h-48 md:w-60 md:h-60 overflow-hidden bg-white/5"
              style={{ 
                clipPath: 'polygon(15% 0, 100% 0, 100% 85%, 85% 100%, 0 100%, 0 15%)',
                border: '1px solid rgba(255,255,255,0.1)'
              }}
            >
              <div className="absolute inset-0 w-full h-full bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:100%_4px] pointer-events-none z-10" />
              <Image
                src="/foto-profil.png"
                alt={profile.name}
                fill
                className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-1000 brightness-90 hover:brightness-110"
                priority
              />
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-20 transition-opacity pointer-events-none" />
            </motion.div>
            <div className="absolute -top-4 -left-4 w-6 h-6 border-t border-l border-white/40" />
            <div className="absolute -bottom-4 -right-4 w-6 h-6 border-b border-r border-white/40" />
          </div>
        </div>

        {/* Content Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-white">
                Hi I'm, {profile.name}
              </h3>
              <p className="text-text-muted leading-relaxed text-base md:text-lg">
                {profile.tagline}. I craft high-performance web experiences 
                with a focus on geometric precision and clean code.
              </p>
              <p className="text-text-muted/80 leading-relaxed text-sm md:text-base">
                Currently exploring the intersection of modern UI architectures and 
                AI-driven interactions. Every line of code is written with a focus 
                on scalability and visual harmony.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <Button href="/cv.pdf" icon={HiDownload} className="px-8">
                Download CV
              </Button>
              <div className="flex gap-8">
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-white/30 uppercase tracking-wider">Experience</span>
                  <span className="text-lg font-medium text-white">2.5 Years</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-white/30 uppercase tracking-wider">Projects</span>
                  <span className="text-lg font-medium text-white">15+ Executed</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-white/[0.02] blur-[100px] rounded-full pointer-events-none" />
    </SectionWrapper>
  );
}
