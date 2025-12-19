import React, { useState, useEffect, useCallback } from 'react';
import CardComponent from './components/CardComponent';
import Stats from './components/Stats';
import WinModal from './components/WinModal';
import { generateDeck } from './utils/gameUtils';
import { Card } from './types';

const App: React.FC = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [moves, setMoves] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isWon, setIsWon] = useState(false);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  // Initialize game
  const startNewGame = useCallback(() => {
    setCards(generateDeck());
    setMoves(0);
    setTimer(0);
    setIsPlaying(true);
    setIsWon(false);
    setFlippedIndices([]);
    setIsProcessing(false);
  }, []);

  // Initial load
  useEffect(() => {
    startNewGame();
  }, [startNewGame]);

  // Timer logic
  useEffect(() => {
    let interval: number;
    if (isPlaying && !isWon) {
      interval = window.setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, isWon]);

  // Check for win condition
  useEffect(() => {
    if (cards.length > 0 && cards.every((card) => card.isMatched)) {
      setIsWon(true);
      setIsPlaying(false);
    }
  }, [cards]);

  const handleCardClick = (clickedId: number) => {
    // Ignore clicks if processing match, already flipped, or matched
    if (
      isProcessing ||
      flippedIndices.includes(clickedId) ||
      cards[clickedId].isMatched
    ) {
      return;
    }

    // Flip the clicked card
    const newCards = [...cards];
    newCards[clickedId].isFlipped = true;
    setCards(newCards);

    const newFlippedIndices = [...flippedIndices, clickedId];
    setFlippedIndices(newFlippedIndices);

    // If 2 cards are flipped, check for match
    if (newFlippedIndices.length === 2) {
      setMoves((prev) => prev + 1);
      setIsProcessing(true);
      checkForMatch(newFlippedIndices, newCards);
    }
  };

  const checkForMatch = (currentFlippedIndices: number[], currentCards: Card[]) => {
    const [firstIndex, secondIndex] = currentFlippedIndices;
    const firstCard = currentCards[firstIndex];
    const secondCard = currentCards[secondIndex];

    if (firstCard.emoji === secondCard.emoji) {
      // Match found
      setTimeout(() => {
        const matchedCards = currentCards.map((card, index) =>
          index === firstIndex || index === secondIndex
            ? { ...card, isMatched: true }
            : card
        );
        setCards(matchedCards);
        setFlippedIndices([]);
        setIsProcessing(false);
      }, 500);
    } else {
      // No match
      setTimeout(() => {
        const resetCards = currentCards.map((card, index) =>
          index === firstIndex || index === secondIndex
            ? { ...card, isFlipped: false }
            : card
        );
        setCards(resetCards);
        setFlippedIndices([]);
        setIsProcessing(false);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4 font-sans text-gray-800">
      
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-2">
          MindMatch
        </h1>
        <p className="text-gray-500 font-medium">Find all the matching pairs!</p>
      </div>

      {/* Stats Bar */}
      <Stats moves={moves} timer={timer} onRestart={startNewGame} />

      {/* Game Grid */}
      <div className="w-full max-w-lg bg-white p-4 sm:p-6 rounded-3xl shadow-xl border border-white/50">
        <div className="grid grid-cols-4 gap-3 sm:gap-4">
          {cards.map((card) => (
            <CardComponent
              key={card.id}
              card={card}
              onClick={handleCardClick}
              disabled={isWon}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-8 text-gray-400 text-sm font-medium">
        Train your brain 🧠
      </footer>

      {/* Modals */}
      <WinModal 
        isOpen={isWon} 
        moves={moves} 
        time={timer} 
        onRestart={startNewGame} 
      />
    </div>
  );
};

export default App;