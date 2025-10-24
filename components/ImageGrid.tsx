import React from 'react';
import { TileState } from '../types';
import Tile from './Tile';

interface ImageGridProps {
  tiles: TileState[];
  gridSize: number;
  mainImageUrl: string;
}

const ImageGrid: React.FC<ImageGridProps> = ({ tiles, gridSize, mainImageUrl }) => {
  const gridTemplateColumns = `repeat(${gridSize}, minmax(0, 1fr))`;
  
  return (
    <div 
        className="grid gap-2 w-full max-w-xl aspect-square p-2 bg-slate-950/50 rounded-lg shadow-inner border border-slate-700"
        style={{ gridTemplateColumns }}
    >
      {tiles.map(tile => (
        <Tile key={tile.id} tile={tile} gridSize={gridSize} mainImageUrl={mainImageUrl} />
      ))}
    </div>
  );
};

export default ImageGrid;
