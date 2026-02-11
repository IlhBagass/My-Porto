"use client";

import { motion, Variants } from "framer-motion";
import SectionWrapper from "./ui/SectionWrapper";
import { experiences } from "@/data/portfolio-data";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 60,
    scale: 0.95,
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 60,
      damping: 15,
      mass: 0.8,
    },
  },
};

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      {/* Section Header */}
      <div className="text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="text-white opacity-60 font-mono text-sm"
        >
          My Journey
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold mt-2"
        >
          <span className="gradient-text">Experience</span>
        </motion.h2>
      </div>

      {/* Timeline */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="relative max-w-3xl mx-auto"
      >
        {/* Timeline line */}
        <motion.div 
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{ originY: 0 }}
          className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-border-light" 
        />

        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            variants={cardVariants}
            className={`relative flex items-center mb-12 ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Timeline dot */}
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ 
                type: "spring", 
                stiffness: 200, 
                damping: 15,
                delay: 0.2 + index * 0.1,
              }}
              className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-white border-4 border-background z-10" 
            />

            {/* Card */}
            <motion.div
              whileHover={{ 
                scale: 1.03, 
                y: -5,
              }}
              whileTap={{ scale: 0.98 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
              }}
              className={`ml-8 md:ml-0 md:w-[calc(50%-40px)] ${
                index % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
              }`}
            >
              <div className="bg-surface p-6 rounded-xl border border-border hover:border-white/30 transition-all duration-500 hover:shadow-xl hover:shadow-white/5">
                <span className="text-white opacity-60 font-mono text-xs">
                  {exp.period}
                </span>
                <h3 className="text-lg font-semibold mt-1 text-foreground">
                  {exp.role}
                </h3>
                <p className="text-white font-medium text-sm">
                  {exp.organization}
                </p>
                <p className="text-text-muted text-sm mt-3 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
