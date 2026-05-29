"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import BigQuestion from "@/components/BigQuestion";
import DatePicker from "@/components/DatePicker";
import Confirmation from "@/components/Confirmation";
import FloatingHearts from "@/components/FloatingHearts";
import HeartBurst from "@/components/HeartBurst";

export default function Page() {
  const [screen, setScreen] = useState("question"); // 'question' | 'calendar' | 'done'
  const [burstKey, setBurstKey] = useState(0);
  const [result, setResult] = useState(null);
  const [sending, setSending] = useState(false);

  const handleYes = () => {
    setBurstKey((k) => k + 1);
    // Let the burst start before swapping screens
    setTimeout(() => setScreen("calendar"), 350);
  };

  const handleConfirm = async (payload) => {
    setSending(true);
    setBurstKey((k) => k + 1);
    setResult(payload);
    setScreen("done");
    try {
      await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (e) {
      // UI still shows the confirmation; failures are server-logged.
      console.error(e);
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-5 py-10">
      <FloatingHearts />
      <HeartBurst trigger={burstKey} />

      <AnimatePresence mode="wait">
        {screen === "question" && (
          <BigQuestion key="q" onYes={handleYes} />
        )}
        {screen === "calendar" && (
          <DatePicker key="c" onConfirm={handleConfirm} />
        )}
        {screen === "done" && result && (
          <Confirmation
            key="d"
            prettyDate={result.prettyDate}
            prettyTime={result.prettyTime}
            location={result.location}
            autoChosen={result.autoChosen}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
