"use client";

import { motion } from "framer-motion";
import { RotateCcw, Trophy } from "lucide-react";
import { quickPress, softSpring } from "@/lib/motion";

type GameOverModalProps = {
  score: number;
  highScore: number;
  onRestart: () => void;
};

export function GameOverModal({ score, highScore, onRestart }: GameOverModalProps) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/35 p-5 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, rotate: -1.2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={softSpring}
        className="w-full max-w-lg rounded-[2rem] border-[4px] border-ink bg-paper p-7 text-center shadow-brutal-lg"
      >
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-[4px] border-ink bg-butter shadow-brutal-sm">
          <Trophy size={32} strokeWidth={3} />
        </div>
        <h2 className="font-display text-5xl font-black leading-none">Game over</h2>
        <p className="mx-auto mt-4 max-w-sm text-lg font-extrabold text-ink/70">
          Final score: <strong className="text-ink">{score}</strong>. Best score:{" "}
          <strong className="text-ink">{highScore}</strong>.
        </p>
        <motion.button
          whileHover={{ transform: "translate3d(0, -3px, 0)", rotate: 0.6 }}
          whileTap={{ scale: 0.975, boxShadow: "2px 2px 0 #211c19" }}
          transition={quickPress}
          onClick={onRestart}
          className="mt-8 inline-flex items-center gap-3 rounded-[1.2rem] border-[4px] border-ink bg-mint px-6 py-4 text-lg font-black shadow-brutal transition-colors hover:bg-butter"
        >
          <RotateCcw size={22} strokeWidth={3} />
          Restart
        </motion.button>
      </motion.div>
    </div>
  );
}
