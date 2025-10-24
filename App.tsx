import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { GameStatus, TileState } from './types';
import { TOTAL_TILES, REVEAL_INTERVAL_SECONDS, TILES_TO_REVEAL_PER_INTERVAL, GRID_SIZE, MAIN_IMAGE_URL } from './constants';
import Header from './components/Header';
import ImageGrid from './components/ImageGrid';
import Timer from './components/Timer';
import Controls from './components/Controls';
import GameStatusDisplay from './components/GameStatusDisplay';

const App: React.FC = () => {
  const [gameStatus, setGameStatus] = useState<GameStatus>(GameStatus.Idle);
  const [tiles, setTiles] = useState<TileState[]>([]);
  const [timeLeft, setTimeLeft] = useState(REVEAL_INTERVAL_SECONDS);

  const revealedCount = useMemo(() => tiles.filter(t => t.revealed).length, [tiles]);

  const initializeTiles = useCallback(() => {
    const newTiles = Array.from({ length: TOTAL_TILES }, (_, i) => ({
      id: i,
      revealed: false,
    }));
    setTiles(newTiles);
  }, []);

  useEffect(() => {
    initializeTiles();
  }, [initializeTiles]);

  const revealTiles = useCallback(() => {
    setTiles(prevTiles => {
      const unrevealedIndexes = prevTiles
        .map((tile, index) => (tile.revealed ? -1 : index))
        .filter(index => index !== -1);

      if (unrevealedIndexes.length === 0) {
        setGameStatus(GameStatus.Finished);
        return prevTiles;
      }
      
      const shuffled = unrevealedIndexes.sort(() => 0.5 - Math.random());
      const toReveal = shuffled.slice(0, TILES_TO_REVEAL_PER_INTERVAL);

      const newTiles = prevTiles.map((tile, index) => {
        if (toReveal.includes(index)) {
          return { ...tile, revealed: true };
        }
        return tile;
      });

      const totalRevealed = newTiles.filter(t => t.revealed).length;
      if(totalRevealed === TOTAL_TILES) {
        setGameStatus(GameStatus.Finished);
      }

      return newTiles;
    });
  }, []);

  useEffect(() => {
    if (gameStatus !== GameStatus.Running) {
      return;
    }

    if (timeLeft <= 0) {
      revealTiles();
      setTimeLeft(REVEAL_INTERVAL_SECONDS);
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft(t => t - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [gameStatus, timeLeft, revealTiles]);


  const startGame = () => {
    // Reveal the first tile immediately on start
    revealTiles();
    setGameStatus(GameStatus.Running);
    setTimeLeft(REVEAL_INTERVAL_SECONDS);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center p-4 sm:p-6 md:p-8 font-sans">
      <Header />
      <main className="w-full max-w-5xl mx-auto flex flex-col items-center flex-grow">
        <div className="w-full bg-slate-800/50 rounded-xl shadow-2xl p-4 sm:p-8 mb-8 border border-slate-700">
            <GameStatusDisplay status={gameStatus} revealedCount={revealedCount} totalCount={TOTAL_TILES} />
            {gameStatus !== GameStatus.Idle && <Timer timeLeft={timeLeft} maxTime={REVEAL_INTERVAL_SECONDS} gameStatus={gameStatus} />}
        </div>
        
        <ImageGrid tiles={tiles} gridSize={GRID_SIZE} mainImageUrl={MAIN_IMAGE_URL} />
        
        <div className="mt-8">
            <Controls gameStatus={gameStatus} onStart={startGame} />
        </div>
      </main>
      <footer className="text-center py-4 text-slate-500 text-sm">
        <p>The Shutter Chase &copy; 2024. Good luck, adventurers!</p>
      </footer>
    </div>
  );
};

export default App;
