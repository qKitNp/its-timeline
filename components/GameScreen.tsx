"use client";

import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  TouchSensor,
  useDraggable,
  useSensor,
  useSensors
} from "@dnd-kit/core";
import { restrictToWindowEdges } from "@dnd-kit/modifiers";
import { AnimatePresence, motion } from "framer-motion";
import { History, RotateCcw } from "lucide-react";
import eventsData from "@/data/events.json";
import { EventCard } from "@/components/EventCard";
import { GameOverModal } from "@/components/GameOverModal";
import { ScoreDisplay } from "@/components/ScoreDisplay";
import { StartScreen } from "@/components/StartScreen";
import { Timeline } from "@/components/Timeline";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  getUnusedEvents,
  insertEventAt,
  pickRandomEvent,
  sortEvents,
  validatePlacement
} from "@/lib/timeline";
import type { Event, GameStatus } from "@/types/event";
import { easeInOut, easeOut, quickPress, snappySpring } from "@/lib/motion";

const allEvents = eventsData as Event[];
const maxLives = 3;

export function GameScreen() {
  const [status, setStatus] = useState<GameStatus>("start");
  const [timeline, setTimeline] = useState<Event[]>([]);
  const [currentEvent, setCurrentEvent] = useState<Event | null>(null);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(maxLives);
  const [activeDrag, setActiveDrag] = useState(false);
  const [correctIndex, setCorrectIndex] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<"success" | "miss" | null>(null);
  const [dealtIds, setDealtIds] = useState<Set<string>>(new Set());
  const [highScore, setHighScore] = useLocalStorage("itsTimelineHighScore", 0);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 8 } })
  );

  function startGame() {
    const first = pickRandomEvent(allEvents);
    const next = pickRandomEvent(allEvents.filter((event) => event.id !== first.id));

    setTimeline([first]);
    setCurrentEvent(next);
    setDealtIds(new Set([first.id, next.id]));
    setScore(0);
    setLives(maxLives);
    setCorrectIndex(null);
    setFeedback(null);
    setStatus("playing");
  }

  function drawNextEvent(excludedIds: Set<string>) {
    const remaining = getUnusedEvents(allEvents, excludedIds);

    if (remaining.length === 0) {
      setCurrentEvent(null);
      setStatus("game-over");
      return;
    }

    const next = pickRandomEvent(remaining);
    setCurrentEvent(next);
    setDealtIds(new Set([...excludedIds, next.id]));
  }

  function handleDragStart(_: DragStartEvent) {
    setActiveDrag(true);
    setFeedback(null);
    setCorrectIndex(null);
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveDrag(false);

    if (!currentEvent || !event.over) {
      return;
    }

    const insertionIndex = event.over.data.current?.index;
    if (typeof insertionIndex !== "number") {
      return;
    }

    const result = validatePlacement(timeline, currentEvent, insertionIndex);

    if (result.correct) {
      const nextTimeline = insertEventAt(timeline, currentEvent, insertionIndex);
      const sortedTimeline = sortEvents(nextTimeline);
      const nextScore = score + 1;

      setTimeline(sortedTimeline);
      setScore(nextScore);
      setHighScore(Math.max(highScore, nextScore));
      setFeedback("success");
      drawNextEvent(new Set([...dealtIds, currentEvent.id]));
      return;
    }

    const nextLives = lives - 1;
    setLives(nextLives);
    setCorrectIndex(result.correctIndex);
    setFeedback("miss");

    window.setTimeout(() => {
      setCorrectIndex(null);
      setFeedback(null);
      if (nextLives <= 0) {
        setStatus("game-over");
      } else {
        drawNextEvent(new Set([...dealtIds, currentEvent.id]));
      }
    }, 1150);
  }

  if (status === "start") {
    return (
      <Shell>
        <StartScreen onStart={startGame} highScore={highScore} />
      </Shell>
    );
  }

  return (
    <Shell>
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border-[3px] border-ink bg-mint px-4 py-2 text-sm font-black uppercase shadow-brutal-sm">
              <History size={18} strokeWidth={3} />
              it&apos;sTimeline
            </div>
            <h1 className="mt-3 font-display text-4xl font-black leading-none sm:text-5xl">
              Place the past in order.
            </h1>
          </div>
          <div className="flex flex-col gap-3 sm:min-w-[24rem]">
            <ScoreDisplay score={score} highScore={highScore} lives={lives} />
            <motion.button
              whileHover={{ transform: "translate3d(0, -2px, 0)" }}
              whileTap={{ scale: 0.97, boxShadow: "2px 2px 0 #211c19" }}
              transition={quickPress}
              onClick={startGame}
              className="self-end rounded-full border-[3px] border-ink bg-white px-4 py-2 text-sm font-black shadow-brutal-sm"
            >
              <RotateCcw className="mr-2 inline" size={16} strokeWidth={3} />
              Restart
            </motion.button>
          </div>
        </header>

        <DndContext
          sensors={sensors}
          modifiers={[restrictToWindowEdges]}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <motion.div
            animate={
              feedback === "miss"
                ? { transform: ["translateX(0)", "translateX(-9px)", "translateX(8px)", "translateX(-5px)", "translateX(0)"] }
                : feedback === "success"
                  ? { scale: [1, 1.012, 1] }
                  : {}
            }
            transition={{
              duration: feedback === "miss" ? 0.34 : 0.24,
              ease: feedback === "miss" ? easeInOut : easeOut
            }}
            className="mt-2"
          >
            <Timeline events={timeline} activeDrag={activeDrag} correctIndex={correctIndex} />
          </motion.div>

          <section className="mx-auto mb-6 mt-0 w-full max-w-[25rem]" aria-label="Current event">
            <AnimatePresence mode="wait">
              {currentEvent ? (
                <DraggableCurrentCard key={currentEvent.id} event={currentEvent} />
              ) : null}
            </AnimatePresence>
          </section>

          <DragOverlay dropAnimation={{ duration: 180, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }}>
            {activeDrag && currentEvent ? <EventCard event={currentEvent} draggable /> : null}
          </DragOverlay>
        </DndContext>
      </main>

      {status === "game-over" ? (
        <GameOverModal score={score} highScore={highScore} onRestart={startGame} />
      ) : null}
    </Shell>
  );
}

function DraggableCurrentCard({ event }: { event: Event }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: event.id,
    data: { event }
  });

  return (
    <motion.div
      ref={setNodeRef}
      style={{
        transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined
      }}
      initial={{ opacity: 0, transform: "translate3d(0, 18px, 0) rotate(1.2deg)", scale: 0.98 }}
      animate={{
        opacity: isDragging ? 0.16 : 1,
        transform: "translate3d(0, 0, 0) rotate(0deg)",
        scale: 1
      }}
      exit={{ opacity: 0, transform: "translate3d(0, 12px, 0)", scale: 0.98 }}
      transition={snappySpring}
      {...listeners}
      {...attributes}
      className="touch-none"
    >
      <EventCard event={event} draggable />
    </motion.div>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-cream text-ink">
      <div className="grain" />
      <motion.div
        aria-hidden
        animate={{ rotate: [0, 2, -2, 0], y: [0, -8, 8, 0] }}
        transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }}
        className="pointer-events-none fixed -left-14 top-20 h-36 w-36 rotate-12 rounded-[2rem] border-[4px] border-ink bg-skysoft shadow-brutal"
      />
      <motion.div
        aria-hidden
        animate={{ rotate: [8, -4, 8], x: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 16, ease: "easeInOut" }}
        className="pointer-events-none fixed -right-10 bottom-20 h-44 w-44 rounded-[2.25rem] border-[4px] border-ink bg-butter shadow-brutal"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed bottom-7 left-[28%] h-12 w-44 -rotate-6 border-[4px] border-ink bg-coral/80 shadow-brutal-sm"
      />
      {children}
    </div>
  );
}
