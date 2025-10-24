
import React from 'react';
import { GameStatus } from '../types';

interface TimerProps {
  timeLeft: number;
  maxTime: number;
  gameStatus: GameStatus;
}

const Timer: React.FC<TimerProps> = ({ timeLeft, maxTime, gameStatus }) => {
  if (gameStatus === GameStatus.Idle) {
    return null;
  }
  
  const progressPercentage = (timeLeft / maxTime) * 100;

  return (
    <div className="w-full mt-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-slate-400">Next reveal in...</span>
        <span className="text-lg font-bold text-amber-400 tabular-nums">{timeLeft}s</span>
      </div>
      <div className="w-full bg-slate-700 rounded-full h-2.5">
        <div
          className="bg-gradient-to-r from-amber-400 to-orange-500 h-2.5 rounded-full transition-all duration-1000 ease-linear"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default Timer;
