"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { Event } from "@/types/event";
import { DropZone } from "@/components/DropZone";
import { EventCard } from "@/components/EventCard";
import { easeInOut, snappySpring } from "@/lib/motion";

type TimelineProps = {
  events: Event[];
  activeDrag?: boolean;
  correctIndex?: number | null;
};

export function Timeline({ events, activeDrag = false, correctIndex = null }: TimelineProps) {
  return (
    <section className="relative w-full py-5" aria-label="Placed event timeline">
      <div className="absolute left-0 right-0 top-1/2 hidden h-3 -translate-y-1/2 border-y-[3px] border-ink bg-butter sm:block" />

      <div className="relative z-10 -mx-4 overflow-x-auto px-4 pb-5 pt-2">
        <div className="flex min-w-max items-center justify-center">
          <DropZone
            id="drop-0"
            index={0}
            active={activeDrag}
            correct={correctIndex === 0}
          />

          <AnimatePresence initial={false}>
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, y: 14, rotate: -1.5, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.96 }}
                transition={snappySpring}
                className="flex items-center"
              >
                <div className="relative px-2">
                  <motion.div
                    animate={
                      correctIndex === index
                        ? { scale: [1, 1.22, 1], rotate: [0, -8, 0] }
                        : activeDrag
                          ? { scale: 1.08 }
                          : { scale: 1 }
                    }
                    transition={{
                      duration: 0.22,
                      ease: easeInOut
                    }}
                    className="absolute -top-3 left-1/2 z-20 h-8 w-8 -translate-x-1/2 rounded-full border-[3px] border-ink bg-coral shadow-brutal-sm"
                  />
                  <EventCard event={event} revealYear compact />
                </div>

                <DropZone
                  id={`drop-${index + 1}`}
                  index={index + 1}
                  active={activeDrag}
                  correct={correctIndex === index + 1}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
