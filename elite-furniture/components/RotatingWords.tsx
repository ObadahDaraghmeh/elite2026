"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/cn";

export default function RotatingWords({
  words,
  intervalMs = 1800,
  className,
}: {
  words: string[];
  intervalMs?: number;
  className?: string;
}) {
  const safeWords = useMemo(() => words.filter(Boolean), [words]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (safeWords.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((v) => (v + 1) % safeWords.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [safeWords.length, intervalMs]);

  const word = safeWords[index] || "";

  return (
    <span className={cn("inline-flex min-w-[8ch] justify-start", className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={word}
          initial={{ y: 10, opacity: 0, filter: "blur(8px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: -10, opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.35, ease: [0.21, 0.9, 0.2, 1] }}
          className="inline-block"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
