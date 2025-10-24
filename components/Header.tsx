
import React from 'react';

const CameraIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 4h3l2-2h6l2 2h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm8 14c3.31 0 6-2.69 6-6s-2.69-6-6-6-6 2.69-6 6 2.69 6 6 6z" />
        <path d="M12 15c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3z" />
    </svg>
);

const Header: React.FC = () => {
  return (
    <header className="text-center mb-8 w-full">
      <div className="inline-flex items-center justify-center gap-4">
        <CameraIcon className="w-10 h-10 text-amber-400" />
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-300 to-orange-500">
          The Shutter Chase
        </h1>
        <CameraIcon className="w-10 h-10 text-amber-400" />
      </div>
      <p className="text-slate-400 mt-2 text-lg">Round 2: Find the location before the image is fully revealed!</p>
    </header>
  );
};

export default Header;
