"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import SectionWrapper from "./ui/SectionWrapper";
import { projects } from "@/data/portfolio-data";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      {/* Section Header */}
      <div className="text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="text-accent-emerald font-mono text-sm"
        >
          Featured Work
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold mt-2"
        >
          <span className="gradient-text">Projects</span>
        </motion.h2>
      </div>

      {/* Projects Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
      >
        {projects.map((project) => (
          <motion.article
            key={project.id}
            variants={cardVariants}
            whileHover={{ y: -12 }}
            whileTap={{ scale: 0.98 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
            }}
            className="group relative bg-surface rounded-2xl border border-border overflow-hidden hover:border-accent-primary/50 transition-colors duration-500 hover:shadow-2xl hover:shadow-accent-primary/10"
          >
            {/* Image Container */}
            <div className="relative h-48 md:h-56 overflow-hidden">
              {/* Placeholder gradient when no image */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/20 via-accent-secondary/20 to-accent-emerald/20" />
              
              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-transparent z-10" />

              {/* Project image with zoom effect */}
              <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
            </div>

            {/* Content */}
            <div className="relative z-20 p-6 -mt-8">
              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent-primary transition-colors duration-300">
                {project.title}
              </h3>

              <p className="text-text-muted text-sm leading-relaxed mb-4">
                {project.description}
              </p>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-mono bg-background/50 border border-border rounded-full text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex items-center gap-4">
                {project.githubUrl && (
                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="text-text-muted hover:text-accent-primary transition-colors duration-300"
                    aria-label="View on GitHub"
                  >
                    <FiGithub className="w-5 h-5" />
                  </motion.a>
                )}
                {project.liveUrl && (
                  <motion.a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="text-text-muted hover:text-accent-emerald transition-colors duration-300"
                    aria-label="View Live Demo"
                  >
                    <FiExternalLink className="w-5 h-5" />
                  </motion.a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
