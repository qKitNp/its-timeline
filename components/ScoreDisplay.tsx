"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart, Trophy, Zap } from "lucide-react";
import { snappySpring } from "@/lib/motion";

type ScoreDisplayProps = {
  score: number;
  highScore: number;
  lives: number;
};

export function ScoreDisplay({ score, highScore, lives }: ScoreDisplayProps) {
  return (
    <div className="grid grid-cols-3 gap-3 text-ink">
      <ScorePill label="Score" value={score} icon={<Zap size={18} strokeWidth={3} />} />
      <ScorePill label="Best" value={highScore} icon={<Trophy size={18} strokeWidth={3} />} />
      <div className="rounded-[1.15rem] border-[3px] border-ink bg-coral px-3 py-3 shadow-brutal-sm">
        <div className="flex items-center gap-1 text-xs font-black uppercase">Lives</div>
        <div className="mt-1 flex gap-1">
          <AnimatePresence initial={false}>
            {Array.from({ length: lives }).map((_, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.92, rotate: -12 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 6, rotate: 10 }}
                transition={snappySpring}
                className="inline-flex rounded-full border-2 border-ink bg-white p-1"
              >
                <Heart size={16} fill="#ff7a6b" strokeWidth={3} />
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function ScorePill({
  label,
  value,
  icon
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-[1.15rem] border-[3px] border-ink bg-white px-3 py-3 shadow-brutal-sm">
      <div className="flex items-center gap-1 text-xs font-black uppercase">{icon} {label}</div>
      <motion.div
        key={value}
        initial={{ opacity: 0, y: 7, scale: 0.94, filter: "blur(2px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        transition={snappySpring}
        className="font-display text-3xl font-black leading-none"
      >
        {value}
      </motion.div>
    </div>
  );
}
