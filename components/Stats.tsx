import React from 'react';
import { formatTime } from '../utils/gameUtils';

interface StatsProps {
  moves: number;
  timer: number;
  onRestart: () => void;
}

const Stats: React.FC<StatsProps> = ({ moves, timer, onRestart }) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between w-full max-w-lg mb-6 gap-4 px-4">
      <div className="flex gap-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg w-full sm:w-auto justify-center">
        <div className="flex flex-col items-center">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Moves</span>
          <span className="text-2xl font-black text-indigo-600 font-mono">{moves}</span>
        </div>
        <div className="w-px bg-gray-200"></div>
        <div className="flex flex-col items-center">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Time</span>
          <span className="text-2xl font-black text-indigo-600 font-mono w-20 text-center">
            {formatTime(timer)}
          </span>
        </div>
      </div>

      <button
        onClick={onRestart}
        className="group relative px-6 py-3 font-bold text-white transition-all duration-200 bg-indigo-600 rounded-xl hover:bg-indigo-700 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        <span className="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 transition-transform group-hover:rotate-180 duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Restart
        </span>
      </button>
    </div>
  );
};

export default Stats;