"use client";

import { motion } from "framer-motion";
import DodgyNoButton from "./DodgyNoButton";

export default function BigQuestion({ onYes }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 flex w-full max-w-md flex-col items-center text-center"
    >
      <motion.div
        initial={{ scale: 0.5, rotate: -20, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 220, damping: 14 }}
        className="mb-6 text-7xl"
      >
        💌
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.5 }}
        className="mb-2 text-sm uppercase tracking-[0.35em] text-bloom/80"
      >
        a tiny question
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.55 }}
        className="font-display text-6xl leading-[0.95] text-wine sm:text-7xl"
      >
        will you go on
        <br />
        a date <span className="text-bloom">with me?</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="mt-5 max-w-xs text-base text-ink/70"
      >
        Para kang Hillary rani 💕
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="mt-9 flex items-center gap-4"
      >
        <motion.button
          type="button"
          onClick={onYes}
          whileHover={{ scale: 1.06, y: -3 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 400, damping: 16 }}
          className="rounded-full bg-gradient-to-br from-petal to-bloom px-10 py-4 text-xl font-semibold text-white shadow-soft ring-2 ring-white/60"
        >
          Yes!! 💖
        </motion.button>

        <DodgyNoButton />
      </motion.div>
    </motion.section>
  );
}
