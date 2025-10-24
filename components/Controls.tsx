
import React from 'react';
import { GameStatus } from '../types';

interface ControlsProps {
  gameStatus: GameStatus;
  onStart: () => void;
}

const Controls: React.FC<ControlsProps> = ({ gameStatus, onStart }) => {
  if (gameStatus !== GameStatus.Idle) {
    return null;
  }

  return (
    <div className="flex justify-center">
      <button
        onClick={onStart}
        className="px-8 py-4 bg-amber-500 text-slate-900 font-bold text-xl rounded-lg shadow-lg hover:bg-amber-400 transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-amber-300 focus:ring-opacity-50"
      >
        Start The Chase!
      </button>
    </div>
  );
};

export default Controls;
