import type { Event, PlacementResult } from "@/types/event";

export function sortEvents(events: Event[]): Event[] {
  return [...events].sort((a, b) => a.year - b.year);
}

export function getCorrectInsertionIndex(timeline: Event[], event: Event): number {
  return timeline.findIndex((item) => item.year > event.year) === -1
    ? timeline.length
    : timeline.findIndex((item) => item.year > event.year);
}

export function validatePlacement(
  timeline: Event[],
  event: Event,
  insertionIndex: number
): PlacementResult {
  const previous = timeline[insertionIndex - 1];
  const next = timeline[insertionIndex];
  const correct =
    (!previous || previous.year <= event.year) && (!next || event.year <= next.year);

  return {
    correct,
    correctIndex: getCorrectInsertionIndex(timeline, event)
  };
}

export function insertEventAt(timeline: Event[], event: Event, index: number): Event[] {
  return [...timeline.slice(0, index), event, ...timeline.slice(index)];
}

export function getUnusedEvents(events: Event[], usedIds: Set<string>): Event[] {
  return events.filter((event) => !usedIds.has(event.id));
}

export function pickRandomEvent(events: Event[]): Event {
  return events[Math.floor(Math.random() * events.length)];
}

export function formatYear(year: number): string {
  if (year < 0) {
    return `${Math.abs(year)} BCE`;
  }

  return `${year}`;
}
