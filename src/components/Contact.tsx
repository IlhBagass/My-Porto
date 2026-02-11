"use client";

import { motion, Variants, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { HiMail, HiUser, HiChatAlt, HiCheckCircle, HiExclamationCircle } from "react-icons/hi";
import Button from "./ui/Button";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
};

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://formsubmit.co/ajax/IBagas63@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: formState.message,
          _subject: `New Message from ${formState.name} (Portfolio)`,
        }),
      });

      const result = await response.json();
      if (result.success === "true") {
        setStatus("success");
        setFormState({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Form error:", error);
      setStatus("error");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 lg:px-16 bg-background relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/[0.02] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-16">
          <motion.h2 
            variants={itemVariants}
            className="text-3xl md:text-5xl font-bold mb-4 tracking-tight"
          >
            Get In <span className="text-white">Touch</span>
          </motion.h2>
          <motion.div 
            variants={itemVariants}
            className="w-20 h-1 bg-white mx-auto mb-6 rounded-full"
          />
          <motion.p 
            variants={itemVariants}
            className="text-white/60 max-w-xl mx-auto italic font-light"
          >
            Have a project in mind or just want to say hello? Drop me a message below.
          </motion.p>
        </div>

        <motion.div 
          variants={itemVariants}
          className="bg-surface border border-border rounded-2xl p-8 md:p-12 shadow-2xl relative z-10"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-mono text-white/50 flex items-center gap-2">
                  <HiUser className="w-4 h-4" /> Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  disabled={status === "sending"}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none transition-colors disabled:opacity-50"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-mono text-white/50 flex items-center gap-2">
                  <HiMail className="w-4 h-4" /> Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  disabled={status === "sending"}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none transition-colors disabled:opacity-50"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-mono text-white/50 flex items-center gap-2">
                <HiChatAlt className="w-4 h-4" /> Message
              </label>
              <textarea
                name="message"
                required
                rows={5}
                value={formState.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                disabled={status === "sending"}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none transition-colors resize-none disabled:opacity-50"
              />
            </div>
            
            <div className="pt-4 flex flex-col items-center gap-4">
              <Button 
                type="submit"
                icon={HiMail} 
                className="w-full md:w-auto px-12"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </Button>

              <AnimatePresence>
                {status === "success" && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-green-400 flex items-center gap-2 font-mono text-sm"
                  >
                    <HiCheckCircle className="w-5 h-5" /> Message sent successfully!
                  </motion.p>
                )}
                {status === "error" && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-red-400 flex items-center gap-2 font-mono text-sm"
                  >
                    <HiExclamationCircle className="w-5 h-5" /> Failed to send. Please try again.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </section>
  );
}
