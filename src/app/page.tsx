'use client';

import { useState } from 'react';
import GameMenu from '../GameMenu';
import GameModeMenu from '../GameModeMenu';
import DifficultyMenu from '../DifficultyMenu';
import PlayerSelectMenu from '../PlayerSelectMenu'; // Import new component

export default function Home() {
  // Navigation: WELCOME -> MODE_SELECT -> (if multi) PLAYER_SELECT -> DIFFICULTY -> PLAYING
  const [screen, setScreen] = useState<'WELCOME' | 'MODE_SELECT' | 'PLAYER_SELECT' | 'DIFFICULTY' | 'PLAYING'>('WELCOME');
  const [gameMode, setGameMode] = useState<'single' | 'multi' | null>(null);
  const [player, setPlayer] = useState<1 | 2 | null>(null);
  const [difficulty, setDifficulty] = useState<'novice' | 'expert' | null>(null);

  // Screen 1: Welcome
  if (screen === 'WELCOME') {
    return <GameMenu onStartGame={() => setScreen('MODE_SELECT')} />;
  }

  // Screen 2: Game Mode
  if (screen === 'MODE_SELECT') {
    return (
      <GameModeMenu 
        onSelectMode={(mode) => {
          setGameMode(mode);
          // If multi, go to player select. If single, skip to difficulty.
          setScreen(mode === 'multi' ? 'PLAYER_SELECT' : 'DIFFICULTY');
        }} 
        onBack={() => setScreen('WELCOME')} 
      />
    );
  }

  // Screen 3: Player Select (Only for Multiplayer)
  if (screen === 'PLAYER_SELECT') {
    return (
      <PlayerSelectMenu 
        onSelectPlayer={(p) => {
          setPlayer(p);
          setScreen('DIFFICULTY');
        }}
        onBack={() => setScreen('MODE_SELECT')}
      />
    );
  }

  // Screen 4: Difficulty
  if (screen === 'DIFFICULTY') {
    return (
      <DifficultyMenu
        onSelectDifficulty={(diff) => {
          setDifficulty(diff);
          setScreen('PLAYING');
        }}
        onBack={() => {
          // If was in multi, go back to player select. Otherwise, back to mode select.
          setScreen(gameMode === 'multi' ? 'PLAYER_SELECT' : 'MODE_SELECT');
        }} 
      />
    );
  }

  // Screen 5: Game Board
  return (
    <div className="flex min-h-screen w-full bg-[#13002b] p-4 md:p-8 justify-center items-center font-sans">
        <div className="grid w-full max-w-6xl grid-cols-1 gap-8 md:grid-cols-12 items-center">
            
            {/* Sidebar with dynamic selections */}
            <div className="md:col-span-4 text-white flex flex-col gap-6">
                <h1 className="text-4xl font-bold">♞ Knight's Tour</h1>
                
                <div className="bg-[#1e0a3d] p-4 rounded-xl border border-[#3b1375]">
                    <p className="text-lavender-200">Mode: <strong>{gameMode === 'single' ? 'Single' : 'Multi'}</strong></p>
                    {gameMode === 'multi' && <p>Side: <strong>Player {player}</strong></p>}
                    <p>Level: <strong className="capitalize">{difficulty}</strong></p>
                </div>

                <div className="text-2xl font-mono">⏱ 00:00</div>
            </div>

            {/* Board Area */}
            <div className="md:col-span-8 flex justify-center">
                <div className="grid grid-cols-5 gap-1 bg-[#1e0a3d] p-4 rounded-2xl border border-[#3b1375]">
                    {Array.from({ length: 25 }).map((_, i) => (
                        <div key={i} className="w-16 h-16 md:w-20 md:h-20 bg-[#3b1375] rounded-md hover:bg-[#5b21b6] cursor-pointer transition-all" />
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
}