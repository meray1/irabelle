"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

const EMOJIS = ["💖", "🌸", "💕", "✨", "🌷", "💗", "🦋"];

export default function FloatingHearts({ count = 14 }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        emoji: EMOJIS[i % EMOJIS.length],
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 16 + Math.random() * 22,
        duration: 6 + Math.random() * 6,
        delay: Math.random() * 4,
        sway: 8 + Math.random() * 16,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {items.map((it) => (
        <motion.span
          key={it.id}
          className="absolute"
          style={{
            left: `${it.left}%`,
            top: `${it.top}%`,
            fontSize: it.size,
            opacity: 0.5,
            filter: "drop-shadow(0 4px 12px rgba(240,117,154,0.25))",
          }}
          animate={{
            y: [0, -20, 0, 18, 0],
            x: [0, it.sway, 0, -it.sway, 0],
            rotate: [0, 8, -6, 4, 0],
          }}
          transition={{
            duration: it.duration,
            delay: it.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {it.emoji}
        </motion.span>
      ))}
    </div>
  );
}
