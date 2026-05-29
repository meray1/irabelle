"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const EMOJIS = ["💖", "💕", "💗", "💘", "💝", "🌸", "✨"];

let nextId = 0;

export default function HeartBurst({ trigger }) {
  const [bursts, setBursts] = useState([]);

  useEffect(() => {
    if (!trigger) return;
    const id = ++nextId;
    const particles = Array.from({ length: 24 }).map((_, i) => ({
      i,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      angle: (i / 24) * Math.PI * 2 + Math.random() * 0.4,
      distance: 180 + Math.random() * 220,
      size: 22 + Math.random() * 26,
      duration: 1.4 + Math.random() * 0.8,
      delay: Math.random() * 0.1,
    }));
    setBursts((b) => [...b, { id, particles }]);
    const t = setTimeout(() => {
      setBursts((b) => b.filter((x) => x.id !== id));
    }, 2400);
    return () => clearTimeout(t);
  }, [trigger]);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
      <AnimatePresence>
        {bursts.map((burst) => (
          <div key={burst.id} className="absolute">
            {burst.particles.map((p) => {
              const tx = Math.cos(p.angle) * p.distance;
              const ty = Math.sin(p.angle) * p.distance;
              return (
                <motion.span
                  key={p.i}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
                  animate={{
                    x: tx,
                    y: ty,
                    opacity: 0,
                    scale: 1.2,
                    rotate: Math.random() * 360,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: p.duration,
                    delay: p.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    position: "absolute",
                    fontSize: p.size,
                    filter: "drop-shadow(0 6px 14px rgba(240,117,154,0.45))",
                  }}
                >
                  {p.emoji}
                </motion.span>
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
