import React from 'react';
import { formatTime } from '../utils/gameUtils';

interface WinModalProps {
  isOpen: boolean;
  moves: number;
  time: number;
  onRestart: () => void;
}

const WinModal: React.FC<WinModalProps> = ({ isOpen, moves, time, onRestart }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center transform transition-all animate-bounce-in">
        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">🏆</span>
        </div>
        
        <h2 className="text-3xl font-black text-gray-800 mb-2">You Won!</h2>
        <p className="text-gray-500 mb-8">Great memory! Here is how you did:</p>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-50 p-4 rounded-2xl">
            <p className="text-sm text-gray-500 uppercase font-bold">Moves</p>
            <p className="text-2xl font-black text-indigo-600">{moves}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-2xl">
            <p className="text-sm text-gray-500 uppercase font-bold">Time</p>
            <p className="text-2xl font-black text-indigo-600">{formatTime(time)}</p>
          </div>
        </div>

        <button
          onClick={onRestart}
          className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-indigo-500/30"
        >
          Play Again
        </button>
      </div>
    </div>
  );
};

export default WinModal;