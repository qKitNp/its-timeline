export type Event = {
  id: string;
  title: string;
  description: string;
  year: number;
  image?: string;
  category?: string;
};

export type GameStatus = "start" | "playing" | "game-over";

export type PlacementResult = {
  correct: boolean;
  correctIndex: number;
};
