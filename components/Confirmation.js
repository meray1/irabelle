"use client";

import { motion } from "framer-motion";

export default function Confirmation({ prettyDate, prettyTime, location, autoChosen }) {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 w-full max-w-md text-center"
    >
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 180, damping: 12 }}
        className="mx-auto mb-4 text-7xl"
      >
        🌷
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="font-display text-6xl text-wine sm:text-7xl"
      >
        yay! it's a date!
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="mt-2 text-base text-ink/70"
      >
        bantay di mo tunga ha
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.55 }}
        className="mt-7 rounded-3xl bg-white/80 p-6 shadow-soft ring-1 ring-rose/30 backdrop-blur-md"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-bloom/80">our date</p>
        <p className="mt-2 font-display text-3xl text-wine">{prettyDate}</p>
        <div className="mx-auto my-3 h-px w-12 bg-rose/60" />
        <p className="font-display text-3xl text-wine">{prettyTime}</p>
        {location && (
          <>
            <div className="mx-auto my-3 h-px w-12 bg-rose/60" />
            <p className="font-display text-2xl text-bloom">📍 {location}</p>
          </>
        )}
        {autoChosen && (
          <p className="mt-3 inline-block rounded-full bg-blush px-3 py-1 text-xs font-semibold text-wine">
            🎲 chosen by destiny
          </p>
        )}
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.5 }}
        className="mt-6 text-sm text-ink/60"
      >
        i-screenshot dong para di malimtan ✨
      </motion.p>
    </motion.section>
  );
}
