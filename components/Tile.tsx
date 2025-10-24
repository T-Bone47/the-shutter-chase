import React from 'react';
import { TileState } from '../types';

interface TileProps {
  tile: TileState;
  gridSize: number;
  mainImageUrl: string;
}

const QuestionMarkIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-1/3 w-1/3 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


const Tile: React.FC<TileProps> = ({ tile, gridSize, mainImageUrl }) => {
  const row = Math.floor(tile.id / gridSize);
  const col = tile.id % gridSize;

  const backgroundSize = `${gridSize * 100}% ${gridSize * 100}%`;
  const backgroundPositionX = `${(col / (gridSize - 1)) * 100}%`;
  const backgroundPositionY = `${(row / (gridSize - 1)) * 100}%`;

  return (
    <div className="aspect-square w-full h-full rounded-md overflow-hidden transition-all duration-500 ease-in-out transform-gpu">
      {tile.revealed ? (
        <div
          className="w-full h-full transition-opacity duration-1000 ease-in opacity-0 animate-fade-in"
          style={{ 
            backgroundImage: `url(${mainImageUrl})`,
            backgroundSize: backgroundSize,
            backgroundPosition: `${backgroundPositionX} ${backgroundPositionY}`,
            animationFillMode: 'forwards'
          }}
        >
          <style>{`
            @keyframes fade-in {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            .animate-fade-in {
              animation: fade-in 0.7s ease-in-out;
            }
          `}</style>
        </div>
      ) : (
        <div className="w-full h-full bg-slate-800 flex items-center justify-center border border-slate-700/50 rounded-md">
            <QuestionMarkIcon/>
        </div>
      )}
    </div>
  );
};

export default Tile;
