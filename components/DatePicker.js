"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";

// === Change me if the plan changes ===
const LOCATION = "Tops, Cebu";
const LOCATION_NOTE = "the view from up there 🌅";

// Build a 6-row grid of dates for a given (year, month) starting on Sunday.
function buildMonthGrid(year, month) {
  const first = new Date(year, month, 1);
  const firstWeekday = first.getDay();
  const startDate = new Date(year, month, 1 - firstWeekday);
  return Array.from({ length: 42 }).map((_, i) => {
    const d = new Date(startDate);
    d.setDate(startDate.getDate() + i);
    return d;
  });
}

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const TIME_SLOTS = [
  { value: "10:00", label: "10:00 AM" },
  { value: "11:00", label: "11:00 AM" },
  { value: "12:00", label: "12:00 PM" },
  { value: "13:00", label: "1:00 PM" },
  { value: "14:00", label: "2:00 PM" },
  { value: "15:00", label: "3:00 PM" },
  { value: "16:00", label: "4:00 PM" },
  { value: "17:00", label: "5:00 PM" },
  { value: "18:00", label: "6:00 PM" },
  { value: "19:00", label: "7:00 PM" },
  { value: "20:00", label: "8:00 PM" },
];

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

function prettyDateFromDay(d) {
  return d.toLocaleDateString(undefined, {
    weekday: "long", month: "long", day: "numeric",
  });
}

export default function DatePicker({ onConfirm }) {
  const today = useMemo(() => startOfToday(), []);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [locked, setLocked] = useState(false);
  const [showAutoModal, setShowAutoModal] = useState(false);

  const grid = useMemo(() => buildMonthGrid(viewYear, viewMonth), [viewYear, viewMonth]);

  const goPrev = () => {
    if (locked) return;
    let m = viewMonth - 1;
    let y = viewYear;
    if (m < 0) { m = 11; y -= 1; }
    if (y < today.getFullYear() || (y === today.getFullYear() && m < today.getMonth())) return;
    setViewMonth(m);
    setViewYear(y);
  };

  const goNext = () => {
    if (locked) return;
    let m = viewMonth + 1;
    let y = viewYear;
    if (m > 11) { m = 0; y += 1; }
    setViewMonth(m);
    setViewYear(y);
  };

  const pickDate = (d) => {
    if (locked) return;
    if (d < today) return;
    setSelectedDate(d);
  };

  // "I can't decide": preview tomorrow @ 5pm, but DON'T lock — show the
  // "sure ka dong?" modal first so she can confirm or pick differently.
  const chooseForMe = () => {
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    setViewYear(tomorrow.getFullYear());
    setViewMonth(tomorrow.getMonth());
    setSelectedDate(tomorrow);
    setSelectedTime("17:00");
    setShowAutoModal(true);
  };

  const confirmAutoPick = () => {
    setLocked(true);
    setShowAutoModal(false);
  };

  const rejectAutoPick = () => {
    // Close the modal but keep the preview selection visible & unlocked
    // so she can tweak from there OR tap anything else freely.
    setShowAutoModal(false);
  };

  const canConfirm = selectedDate && selectedTime && !showAutoModal;

  const handleConfirm = () => {
    if (!canConfirm) return;
    const [hh, mm] = selectedTime.split(":").map(Number);
    const final = new Date(selectedDate);
    final.setHours(hh, mm, 0, 0);
    const prettyDate = final.toLocaleDateString(undefined, {
      weekday: "long", month: "long", day: "numeric", year: "numeric",
    });
    const prettyTime = final.toLocaleTimeString(undefined, {
      hour: "numeric", minute: "2-digit",
    });
    onConfirm({
      dateISO: final.toISOString(),
      prettyDate,
      prettyTime,
      location: LOCATION,
      autoChosen: locked,
    });
  };

  // Pretty-format the previewed pick for inside the modal.
  const previewLabel = selectedDate && selectedTime
    ? `${prettyDateFromDay(selectedDate)} • 5:00 PM`
    : "";

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 w-full max-w-md"
    >
      <div className="rounded-3xl bg-white/75 p-6 shadow-soft ring-1 ring-rose/30 backdrop-blur-md sm:p-7">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-bloom/80">yay! 💖 you said yes</p>
          <h2 className="mt-1 font-display text-4xl text-wine sm:text-5xl">pick our date</h2>
        </div>

        {/* Location — preset */}
        <div className="mt-5 flex items-center gap-3 rounded-2xl bg-blush/50 px-4 py-3 ring-1 ring-rose/40">
          <div className="text-2xl">📍</div>
          <div className="flex-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-bloom/80">where</p>
            <p className="font-display text-2xl leading-tight text-wine">{LOCATION}</p>
            <p className="text-xs text-ink/60">{LOCATION_NOTE}</p>
          </div>
        </div>

        {/* Calendar header */}
        <div className="mt-5 flex items-center justify-between">
          <button
            type="button"
            onClick={goPrev}
            disabled={locked}
            className="flex h-9 w-9 items-center justify-center rounded-full text-wine/80 transition hover:bg-blush disabled:opacity-30"
            aria-label="Previous month"
          >
            ‹
          </button>
          <div className="font-display text-2xl text-wine">
            {MONTH_NAMES[viewMonth]} {viewYear}
          </div>
          <button
            type="button"
            onClick={goNext}
            disabled={locked}
            className="flex h-9 w-9 items-center justify-center rounded-full text-wine/80 transition hover:bg-blush disabled:opacity-30"
            aria-label="Next month"
          >
            ›
          </button>
        </div>

        {/* Weekday row */}
        <div className="mt-3 grid grid-cols-7 text-center text-xs font-semibold tracking-wider text-bloom/70">
          {WEEKDAYS.map((d, i) => (
            <div key={i} className="py-1">{d}</div>
          ))}
        </div>

        {/* Day grid */}
        <div className="mt-1 grid grid-cols-7 gap-1">
          {grid.map((d, i) => {
            const inMonth = d.getMonth() === viewMonth;
            const isPast = d < today;
            const isSelected = selectedDate && isSameDay(d, selectedDate);
            const isToday = isSameDay(d, today);
            return (
              <motion.button
                key={i}
                type="button"
                onClick={() => pickDate(d)}
                disabled={isPast || locked}
                whileHover={!isPast && !locked ? { scale: 1.08 } : {}}
                whileTap={!isPast && !locked ? { scale: 0.94 } : {}}
                className={[
                  "relative aspect-square rounded-full text-sm font-medium transition",
                  inMonth ? "" : "opacity-30",
                  isPast ? "text-ink/30 cursor-not-allowed" : "text-ink/80",
                  isSelected
                    ? "bg-gradient-to-br from-petal to-bloom text-white shadow-soft ring-2 ring-white"
                    : isToday
                      ? "ring-2 ring-rose/60"
                      : "hover:bg-blush",
                ].join(" ")}
              >
                {d.getDate()}
              </motion.button>
            );
          })}
        </div>

        {/* Time picker */}
        <AnimatePresence>
          {selectedDate && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden"
            >
              <div className="mt-5 mb-2 flex items-center justify-between">
                <p className="font-display text-2xl text-wine">at what time?</p>
                {locked && (
                  <span className="rounded-full bg-blush px-3 py-1 text-xs font-semibold text-wine">
                    auto-picked 🎲
                  </span>
                )}
              </div>
              <div className="time-row -mx-1 flex gap-2 overflow-x-auto pb-2 pl-1 pr-1">
                {TIME_SLOTS.map((slot) => {
                  const sel = selectedTime === slot.value;
                  return (
                    <motion.button
                      key={slot.value}
                      type="button"
                      onClick={() => !locked && setSelectedTime(slot.value)}
                      whileHover={!locked ? { scale: 1.05, y: -2 } : {}}
                      whileTap={!locked ? { scale: 0.96 } : {}}
                      className={[
                        "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition",
                        sel
                          ? "bg-gradient-to-br from-petal to-bloom text-white shadow-soft"
                          : "bg-white/80 text-wine ring-1 ring-rose/40 hover:bg-blush",
                      ].join(" ")}
                    >
                      {slot.label}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Help me decide */}
        <motion.button
          type="button"
          onClick={chooseForMe}
          disabled={locked}
          whileHover={!locked ? { scale: 1.02 } : {}}
          whileTap={!locked ? { scale: 0.98 } : {}}
          className="mt-5 w-full rounded-2xl border-2 border-dashed border-rose/70 bg-blush/40 px-4 py-3 text-base font-semibold text-wine transition hover:bg-blush disabled:opacity-40"
        >
          {locked ? "✨ all locked in!" : "🎲 indecisive ko, ikaw pili!"}
        </motion.button>

        {/* Confirm */}
        <motion.button
          type="button"
          onClick={handleConfirm}
          disabled={!canConfirm}
          whileHover={canConfirm ? { scale: 1.03, y: -2 } : {}}
          whileTap={canConfirm ? { scale: 0.97 } : {}}
          className={[
            "mt-3 w-full rounded-2xl px-4 py-4 text-lg font-semibold text-white shadow-soft transition",
            canConfirm
              ? "bg-gradient-to-br from-petal to-bloom"
              : "bg-rose/40 cursor-not-allowed",
          ].join(" ")}
        >
          {canConfirm ? "it's a date! 💖" : "pick a date & time"}
        </motion.button>
      </div>

      {/* "sure ka dong?" modal — appears after she taps "I can't decide" */}
      <AnimatePresence>
        {showAutoModal && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={rejectAutoPick}
              className="fixed inset-0 z-40 bg-wine/30 backdrop-blur-sm"
            />
            <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center px-5">
              <motion.div
                key="modal"
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="pointer-events-auto w-full max-w-sm rounded-3xl bg-white/95 p-6 text-center shadow-glow ring-1 ring-rose/40 backdrop-blur-md"
              >
                <motion.div
                  initial={{ rotate: -20, scale: 0.5 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ delay: 0.1, type: "spring", stiffness: 220, damping: 12 }}
                  className="mx-auto mb-2 text-5xl"
                >
                  🎲
                </motion.div>
                <h3 className="font-display text-4xl leading-[0.95] text-wine">
                  sure ka dong?
                </h3>
                <p className="mt-1 font-display text-2xl text-bloom">HAHAHHA</p>

                {previewLabel && (
                  <div className="mt-4 rounded-2xl bg-blush/60 px-4 py-3 ring-1 ring-rose/40">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-bloom/80">
                      i picked
                    </p>
                    <p className="font-display text-xl leading-tight text-wine">{previewLabel}</p>
                    <p className="mt-0.5 text-xs text-ink/60">at {LOCATION}</p>
                  </div>
                )}

                <div className="mt-5 flex flex-col gap-2">
                  <motion.button
                    type="button"
                    onClick={confirmAutoPick}
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full rounded-2xl bg-gradient-to-br from-petal to-bloom px-4 py-3 text-base font-semibold text-white shadow-soft"
                  >
                    sige, lock it in 💖
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={rejectAutoPick}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full rounded-2xl bg-white px-4 py-3 text-base font-semibold text-wine ring-2 ring-rose/50"
                  >
                    wait, let me pick another 🤭
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
