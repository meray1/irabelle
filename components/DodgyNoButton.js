"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const DANGER_RADIUS = 110;     // px — start dodging when pointer enters this radius
const TAUNTS = [
  "HAHAHAHHAHAHAHA",
  "yes nalang dong🤭",
  "tarong diha",
  "sugot ba",
  "ganahan raba ka na",
  "yes oy",
  "ge na",
  "hoy ngano no",
];

export default function DodgyNoButton() {
  const btnRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState(0);
  const [taunt, setTaunt] = useState("No");
  const lastMove = useRef(0);
  const tauntTimer = useRef(null);

  // Compute a new random offset and a fresh tilt so the spring re-animates.
  const dodge = () => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const angle = Math.random() * Math.PI * 2;
    const dist = 130 + Math.random() * 160;

    let dx = Math.cos(angle) * dist;
    let dy = Math.sin(angle) * dist;

    // Keep the button on-screen
    const pad = 16;
    const futureLeft = rect.left + dx;
    const futureTop = rect.top + dy;
    if (futureLeft < pad) dx += pad - futureLeft;
    if (futureLeft + rect.width > vw - pad) dx -= futureLeft + rect.width - (vw - pad);
    if (futureTop < pad) dy += pad - futureTop;
    if (futureTop + rect.height > vh - pad) dy -= futureTop + rect.height - (vh - pad);

    setOffset((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
    setTilt((Math.random() - 0.5) * 22); // -11° .. 11°
    setTaunt(TAUNTS[Math.floor(Math.random() * TAUNTS.length)]);

    if (tauntTimer.current) clearTimeout(tauntTimer.current);
    tauntTimer.current = setTimeout(() => setTaunt("No"), 1200);
  };

  // Track pointer globally (works for mouse and touch via pointer events).
  useEffect(() => {
    const handler = (e) => {
      if (!btnRef.current) return;
      const now = performance.now();
      if (now - lastMove.current < 30) return; // throttle
      lastMove.current = now;

      const rect = btnRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      if (dx * dx + dy * dy < DANGER_RADIUS * DANGER_RADIUS) {
        dodge();
      }
    };

    window.addEventListener("pointermove", handler, { passive: true });
    window.addEventListener("pointerdown", handler, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handler);
      window.removeEventListener("pointerdown", handler);
    };
  }, []);

  // Belt-and-braces touch + click handlers in case the tap somehow lands.
  const onTouchStart = (e) => {
    e.preventDefault();
    dodge();
  };

  const onClick = (e) => {
    e.preventDefault();
    dodge();
  };

  return (
    <div className="relative inline-block">
      <motion.button
        ref={btnRef}
        type="button"
        onClick={onClick}
        onMouseEnter={dodge}
        onTouchStart={onTouchStart}
        animate={{ x: offset.x, y: offset.y, rotate: tilt }}
        transition={{ type: "spring", stiffness: 380, damping: 22, mass: 0.6 }}
        className="no-select relative z-10 rounded-full bg-white/80 backdrop-blur px-8 py-3.5 text-lg font-semibold text-wine ring-2 ring-rose/60 shadow-soft hover:bg-white"
        style={{ touchAction: "none" }}
      >
        {taunt}
      </motion.button>
    </div>
  );
}
