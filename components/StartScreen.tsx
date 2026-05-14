"use client";

import { motion } from "framer-motion";
import { Play, Sparkles } from "lucide-react";
import { easeOut, quickPress, softSpring } from "@/lib/motion";

type StartScreenProps = {
  onStart: () => void;
  highScore: number;
};

export function StartScreen({ onStart, highScore }: StartScreenProps) {
  return (
    <main className="relative z-10 flex min-h-screen items-center justify-center px-5 py-10">
      <motion.section
        initial={{ opacity: 0, y: 24, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={softSpring}
        className="w-full max-w-4xl rounded-[2rem] border-[4px] border-ink bg-paper p-6 shadow-brutal-lg sm:p-10"
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border-[3px] border-ink bg-mint px-4 py-2 text-sm font-black uppercase shadow-brutal-sm">
            <Sparkles size={18} strokeWidth={3} />
            History with grip
          </span>
          <span className="rounded-full border-[3px] border-ink bg-butter px-4 py-2 text-sm font-black shadow-brutal-sm">
            Best score: {highScore}
          </span>
        </div>

        <h1 className="font-display text-6xl font-black leading-[0.9] tracking-normal text-ink sm:text-8xl">
          it&apos;sTimeline
        </h1>
        <p className="mt-6 max-w-2xl text-xl font-extrabold leading-snug text-ink/75 sm:text-2xl">
          Drag each mystery event into the exact chronological gap. Build the
          timeline, keep your lives, and see how long your history sense holds.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {["Start with one anchor card", "Drop between timeline cards", "Misses reveal the right spot"].map(
            (text, index) => (
              <motion.div
                key={text}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: 0.05 * index, ease: easeOut }}
                className="rounded-[1.25rem] border-[3px] border-ink bg-white p-4 font-black shadow-brutal-sm"
              >
                <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-ink bg-coral font-display text-lg">
                  {index + 1}
                </span>
                <p>{text}</p>
              </motion.div>
            )
          )}
        </div>

        <motion.button
          whileHover={{ transform: "translate3d(0, -3px, 0)", rotate: -0.6 }}
          whileTap={{ scale: 0.975, boxShadow: "2px 2px 0 #211c19" }}
          transition={quickPress}
          onClick={onStart}
          className="mt-10 inline-flex items-center gap-3 rounded-[1.25rem] border-[4px] border-ink bg-coral px-7 py-4 text-xl font-black shadow-brutal transition-colors hover:bg-butter"
        >
          <Play size={24} fill="currentColor" strokeWidth={3} />
          Play now
        </motion.button>
      </motion.section>
    </main>
  );
}
