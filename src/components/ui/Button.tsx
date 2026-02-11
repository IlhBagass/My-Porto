"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { IconType } from "react-icons";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  icon?: IconType;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  icon: Icon,
  className = "",
  disabled = false,
  type = "button",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 cursor-pointer";

  const variants = {
    primary:
      "bg-white text-black hover:bg-gray-200 border border-white",
    secondary:
      "bg-transparent text-white border border-white/20 hover:border-white hover:bg-white/10",
    outline:
      "bg-transparent border border-white/20 text-white hover:border-white hover:bg-white/10",
  };

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      href={disabled ? undefined : href}
      onClick={disabled ? (e: React.MouseEvent) => e.preventDefault() : onClick}
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${
        disabled ? "opacity-50 cursor-not-allowed select-none pointer-events-none" : ""
      } ${className}`}
      {...(!href ? { disabled, type } : {})}
      target={!disabled && href?.startsWith("http") ? "_blank" : undefined}
      rel={!disabled && href?.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </Component>
  );
}
