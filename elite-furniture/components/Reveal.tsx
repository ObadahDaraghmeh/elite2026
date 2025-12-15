"use client";

import { motion, type MotionProps } from "framer-motion";
import { cn } from "@/lib/cn";

export default function Reveal({
  children,
  className,
  ...props
}: MotionProps & { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.21, 0.9, 0.2, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
