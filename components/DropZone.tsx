"use client";

import { useDroppable } from "@dnd-kit/core";
import { motion } from "framer-motion";
import { easeOut, snappySpring } from "@/lib/motion";

type DropZoneProps = {
  id: string;
  index: number;
  active?: boolean;
  correct?: boolean;
};

export function DropZone({ id, index, active = false, correct = false }: DropZoneProps) {
  const { isOver, setNodeRef } = useDroppable({
    id,
    data: { index }
  });

  return (
    <motion.div
      ref={setNodeRef}
      layout
      animate={{
        scale: isOver ? 1.06 : correct ? 1.04 : active ? 1.02 : 1,
        opacity: active || correct ? 1 : 0.62
      }}
      transition={snappySpring}
      className={[
        "mx-1 flex min-h-[7.5rem] w-16 shrink-0 items-center justify-center rounded-[1.25rem] border-[3px] border-dashed border-ink bg-white/70 sm:w-20",
        isOver ? "bg-mint shadow-brutal-sm" : "",
        correct ? "bg-butter shadow-brutal-sm" : ""
      ].join(" ")}
      aria-label={`Drop at position ${index + 1}`}
    >
      <motion.div
        animate={
          isOver || correct
            ? { scale: [1, 1.22, 1], transform: ["translateY(0)", "translateY(-5px)", "translateY(0)"] }
            : { scale: 1, transform: "translateY(0)" }
        }
        transition={{
          repeat: isOver ? Infinity : 0,
          repeatDelay: 0.12,
          duration: 0.42,
          ease: easeOut
        }}
        className="h-5 w-5 rounded-full border-[3px] border-ink bg-coral"
      />
    </motion.div>
  );
}
