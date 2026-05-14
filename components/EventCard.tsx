"use client";

import { motion } from "framer-motion";
import { CalendarDays, Grip, Sparkles } from "lucide-react";
import type { Event } from "@/types/event";
import { formatYear } from "@/lib/timeline";
import { quickPress, snappySpring } from "@/lib/motion";

type EventCardProps = {
  event: Event;
  revealYear?: boolean;
  compact?: boolean;
  draggable?: boolean;
  isGhost?: boolean;
  className?: string;
};

const categoryColors = [
  "bg-butter",
  "bg-mint",
  "bg-skysoft",
  "bg-coral",
  "bg-lilacsoft"
];

function getCategoryColor(category = "") {
  const index = [...category].reduce((total, char) => total + char.charCodeAt(0), 0);
  return categoryColors[index % categoryColors.length];
}

export function EventCard({
  event,
  revealYear = false,
  compact = false,
  draggable = false,
  isGhost = false,
  className = ""
}: EventCardProps) {
  return (
    <motion.article
      layout
      animate={draggable ? { transform: "translate3d(0, 0, 0) rotate(0deg) scale(1)" } : undefined}
      whileHover={
        draggable
          ? { transform: "translate3d(0, -6px, 0) rotate(-0.8deg) scale(1.006)" }
          : undefined
      }
      whileTap={
        draggable
          ? { transform: "translate3d(0, -2px, 0) rotate(0.6deg) scale(0.985)" }
          : undefined
      }
      transition={draggable ? snappySpring : undefined}
      className={[
        "relative overflow-hidden rounded-[1.35rem] border-[3px] border-ink bg-paper p-4 text-ink shadow-brutal",
        compact ? "min-h-[11rem] w-[14rem]" : "min-h-[14.5rem] w-full max-w-[23rem] p-5",
        draggable ? "cursor-grab active:cursor-grabbing" : "",
        isGhost ? "opacity-45" : "",
        className
      ].join(" ")}
    >
      <div className="absolute -right-8 -top-8 h-24 w-24 rotate-12 rounded-[1.5rem] border-[3px] border-ink bg-mint opacity-70" />
      <div className="absolute bottom-3 right-3 h-8 w-8 rotate-12 border-[3px] border-ink bg-coral" />

      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-4 flex items-start justify-between gap-3">
          <span
            className={`inline-flex items-center gap-1 rounded-full border-2 border-ink px-3 py-1 text-xs font-black uppercase tracking-wide ${getCategoryColor(
              event.category
            )}`}
          >
            <Sparkles size={13} strokeWidth={3} />
            {event.category ?? "History"}
          </span>
          {draggable ? (
            <span className="rounded-full border-2 border-ink bg-white p-2 shadow-brutal-sm">
              <Grip size={18} strokeWidth={3} />
            </span>
          ) : null}
        </div>

        <h3
          className={[
            "card-text-balance font-display font-black leading-[1.02] tracking-normal",
            compact ? "text-2xl" : "text-3xl sm:text-4xl"
          ].join(" ")}
        >
          {event.title}
        </h3>

        <p
          className={[
            "mt-3 flex-1 font-bold leading-snug text-ink/75",
            compact ? "text-sm" : "text-base sm:text-lg"
          ].join(" ")}
        >
          {event.description}
        </p>

        {revealYear ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={quickPress}
            className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border-[3px] border-ink bg-butter px-4 py-2 text-lg font-black shadow-brutal-sm"
          >
            <CalendarDays size={18} strokeWidth={3} />
            {formatYear(event.year)}
          </motion.div>
        ) : (
          <div className="mt-4 inline-flex w-fit items-center rounded-full border-[3px] border-ink bg-white px-4 py-2 text-sm font-black uppercase shadow-brutal-sm">
            Guess the year
          </div>
        )}
      </div>
    </motion.article>
  );
}
