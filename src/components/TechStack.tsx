"use client";

import { motion, Variants } from "framer-motion";
import SectionWrapper from "./ui/SectionWrapper";
import { techStack } from "@/data/portfolio-data";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 30,
    scale: 0.9,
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

export default function TechStack() {
  return (
    <SectionWrapper id="tech-stack" className="bg-surface/30">
      {/* Section Header */}
      <div className="text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="text-accent-emerald font-mono text-sm"
        >
          Skills & Expertise
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold mt-2"
        >
          <span className="gradient-text">Tools & Technologies</span>
        </motion.h2>
      </div>

      {/* Tech Categories */}
      <div className="space-y-12">
        {techStack.map((category, categoryIndex) => (
          <motion.div
            key={category.category}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ 
              type: "spring",
              stiffness: 60,
              damping: 15,
              delay: categoryIndex * 0.1,
            }}
          >
            <h3 className="text-lg font-semibold text-text-muted mb-6 text-center md:text-left">
              {category.category}
            </h3>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-30px" }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
            >
              {category.items.map((tech) => (
                <motion.div
                  key={tech.name}
                  variants={itemVariants}
                  whileHover={{
                    scale: 1.08,
                    y: -5,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 20,
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative bg-surface rounded-xl border border-border p-4 flex flex-col items-center gap-3 cursor-pointer transition-colors duration-300 hover:border-transparent overflow-hidden"
                  style={{
                    boxShadow: "none",
                  }}
                >
                  {/* Glow effect on hover */}
                  <div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-white"
                  />

                  {/* Icon */}
                  <tech.icon
                    className="w-8 h-8 transition-all duration-300 relative z-10 group-hover:scale-110 text-white"
                  />

                  {/* Name */}
                  <span className="text-sm font-medium text-foreground text-center relative z-10">
                    {tech.name}
                  </span>

                  {/* Underline effect */}
                  <div
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 group-hover:w-3/4 transition-all duration-300 rounded-full bg-white"
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
