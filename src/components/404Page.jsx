
import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Play, RotateCcw, Trophy } from 'lucide-react';

const Page404 = () => {
  const [isJumping, setIsJumping] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [score, setScore] = useState(0);
  const playerRef = useRef(null);
  const obstacleRef = useRef(null);
  const scoreInterval = useRef(null);
  const [highScore, setHighScore] = useState(
    parseInt(localStorage.getItem('cloudJumpHighScore')) || 0
  );

  const CloudIcon = ({ className, color = "currentColor" }) => (
    <svg viewBox="0 0 24 24" fill={color} className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M18.5 12C18.8 12 19 12.1 19.3 12.2C19.7 10.1 18.3 8.1 16.2 7.6C14.7 7.3 13.3 8 12.5 9.2C11.8 8.6 10.8 8.3 9.8 8.6C8.2 9 7.2 10.5 7.4 12.1C5.6 12.3 4 14 4 16C4 18.2 5.8 20 8 20H18.5C20.4 20 22 18.4 22 16.5C22 14.6 20.4 12 18.5 12Z" />
    </svg>
  );

  // --- Game Logic ---
  const jump = useCallback(() => {
    if (!gameStarted) {
      startGame();
      return;
    }
    if (gameOver) {
      resetGame();
      return;
    }
    if (!isJumping) {
      setIsJumping(true);
      setTimeout(() => setIsJumping(false), 500);
    }
  }, [isJumping, gameStarted, gameOver]);

  const startGame = () => {
    setGameStarted(true);
    setGameOver(false);
    setScore(0);
  };

  const resetGame = () => {
    setGameOver(false);
    setGameStarted(true);
    setScore(0);

    if (obstacleRef.current) {
        obstacleRef.current.style.animation = 'none';
        obstacleRef.current.offsetHeight;
        obstacleRef.current.style.animation = 'slide 1.5s infinite linear'; 
    }
  };

  useEffect(() => {
    if (gameStarted && !gameOver) {
      scoreInterval.current = setInterval(() => {
        setScore((prev) => prev + 1);
      }, 100);
    } else {
      clearInterval(scoreInterval.current);
    }
    return () => clearInterval(scoreInterval.current);
  }, [gameStarted, gameOver]);

  // High Score Logic
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('cloudJumpHighScore', score);
    }
  }, [score, highScore]);

  useEffect(() => {
    const checkCollision = setInterval(() => {
      if (!gameStarted || gameOver) return;

      const playerTop = parseInt(window.getComputedStyle(playerRef.current).getPropertyValue('top'));
      const obstacleLeft = parseInt(window.getComputedStyle(obstacleRef.current).getPropertyValue('left'));
      if (obstacleLeft < 40 && obstacleLeft > 0 && playerTop >= 110) {
        setGameOver(true);
      }
    }, 10);

    return () => clearInterval(checkCollision);
  }, [gameStarted, gameOver]);

  // Controls Listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        jump();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [jump]);

  return (
    <div className="relative w-full h-screen bg-linear-to-b from-sky-900 to-sky-200 overflow-hidden flex flex-col items-center justify-center font-sans select-none">
      <div className="absolute top-10 animate-[drift_25s_linear_infinite] opacity-60">
        <CloudIcon className="w-24 h-24 text-white" />
      </div>
      <div className="absolute top-20 left-10 animate-[drift_15s_linear_infinite] opacity-40 delay-[-10s]">
        <CloudIcon className="w-16 h-16 text-white" />
      </div>
      <div className="absolute bottom-1/4 right-20 animate-[drift_20s_linear_infinite] opacity-75 delay-[-5s]">
        <CloudIcon className="w-28 h-28 text-white" />
      </div>
      {/* --- 404 Text --- */}
      <div className="z-20 text-center mb-8 pointer-events-none">
        <h1 className="text-8xl font-black text-white/50 tracking-tighter mix-blend-overlay">404</h1>
        <p className="text-sky-700 font-bold uppercase tracking-widest text-lg">Page Not Found</p>
      </div>
      {/* --- THE GAME CONTAINER --- */}
      <div onClick={jump} className="relative w-full max-w-lg h-48 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 shadow-2xl overflow-hidden cursor-pointer active:scale-[0.99] transition-transform z-30 touch-manipulation">
        {/* Game UI Layer */}
        <div className="absolute top-4 right-4 z-40 text-right">
             <div className="text-xs font-bold text-sky-800 uppercase tracking-wider flex items-center justify-end gap-1">
                HI {highScore} <Trophy size={12} className="text-amber-400" />
             </div>
             <div className="text-2xl font-black text-white drop-shadow-sm font-mono">
                {score.toString().padStart(5, '0')}
             </div>
        </div>
        {!gameStarted && !gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-sky-900/10 z-50 animate-pulse">
                <Play size={48} className="text-white opacity-80" />
                <p className="text-white font-bold mt-2">PRESS SPACE or TAP</p>
            </div>
        )}
        {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/10 backdrop-blur-sm z-50">
                <h3 className="text-2xl font-black text-sky-900 mb-2">GAME OVER</h3>
                <button onClick={(e) => { e.stopPropagation(); resetGame(); }} className="flex items-center gap-2 px-6 py-2 bg-white text-sky-600 rounded-full font-bold shadow-lg hover:scale-105 transition-transform">
                    <RotateCcw size={18} /> Try Again
                </button>
            </div>
        )}
        {/* Player (Cloud Jumper) */}
        <div ref={playerRef} className={`absolute left-8 w-10 h-10 ${isJumping ? 'animate-jump' : ''}`} style={{ top: '128px' }} >
            <div className="w-full h-full bg-white rounded-lg shadow-sm border-2 border-sky-100 flex items-center justify-center">
                 {/* Cute Face */}
                 <div className="flex gap-1 mt-1">
                    <div className="w-1 h-1 bg-sky-900 rounded-full"></div>
                    <div className="w-1 h-1 bg-sky-900 rounded-full"></div>
                 </div>
            </div>
        </div>
        <div ref={obstacleRef} className={`absolute w-8 h-8 bottom-0 ${gameStarted && !gameOver ? 'animate-slide' : 'hidden'}`} style={{ top: '136px' }} >
             <CloudIcon className="w-full h-full text-indigo-600 drop-shadow-md" />
        </div>
        <div className="absolute bottom-0 w-full h-8 bg-white/40 border-t border-white/50"></div>
      </div>
      <Link to="/" className="mt-12 z-20 px-8 py-3 bg-white text-sky-600 rounded-full font-bold shadow-[0_10px_20px_rgba(0,0,0,0.1)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.15)] hover:-translate-y-1 transition-all duration-300"> 
        Return Home
      </Link>
    </div>
  );
};
export default Page404;