
import React from 'react';
import { GameStatus } from '../types';

interface GameStatusDisplayProps {
  status: GameStatus;
  revealedCount: number;
  totalCount: number;
}

const GameStatusDisplay: React.FC<GameStatusDisplayProps> = ({ status, revealedCount, totalCount }) => {
  let message = '';
  switch (status) {
    case GameStatus.Idle:
      message = 'The hunt is about to begin. Get ready!';
      break;
    case GameStatus.Running:
      message = 'The image is revealing... Find the location!';
      break;
    case GameStatus.Finished:
      message = 'The full picture is revealed! Did you find it?';
      break;
  }

  return (
    <div className="text-center">
      <p className="text-xl sm:text-2xl font-semibold text-white">{message}</p>
      <p className="text-slate-400 mt-1">
        {revealedCount} / {totalCount} tiles revealed
      </p>
    </div>
  );
};

export default GameStatusDisplay;
