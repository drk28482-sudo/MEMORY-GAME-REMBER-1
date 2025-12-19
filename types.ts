export interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameState {
  cards: Card[];
  moves: number;
  timer: number;
  isPlaying: boolean;
  isWon: boolean;
  flippedIndices: number[];
}

export const EMOJI_SET = ['🚀', '🌟', '🎨', '🎮', '🍕', '🌵', '🦄', '🎈'];