import React, { useState, useEffect } from 'react';
import { X, Play, Pause, RotateCcw, CheckCircle2 } from 'lucide-react';

interface FocusModeProps {
  onExit: () => void;
  currentTask: {
    title: string;
    timeSlot: string;
  };
  onComplete: () => void;
}

export function FocusMode({ onExit, currentTask, onComplete }: FocusModeProps) {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsCompleted(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => setIsRunning(!isRunning);
  const resetTimer = () => {
    setTimeLeft(25 * 60);
    setIsRunning(false);
    setIsCompleted(false);
  };

  const handleComplete = () => {
    onComplete();
    onExit();
  };

  const progress = ((25 * 60 - timeLeft) / (25 * 60)) * 100;

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 z-50 flex items-center justify-center p-6">
      {/* Exit Button */}
      <button
        onClick={onExit}
        className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-200 border border-white/20"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="max-w-2xl w-full text-center">
        {/* Focus Mode Title */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 mb-6">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-white/90 text-sm">Focus Mode Active</span>
          </div>
          <h1 className="text-white text-2xl mb-2">Current Task</h1>
          <p className="text-white/70 text-lg">{currentTask.timeSlot}</p>
        </div>

        {/* Task Title */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 mb-8 border border-white/20">
          <h2 className="text-white text-3xl mb-2">{currentTask.title}</h2>
          <p className="text-white/60">Stay focused. You've got this! 🎯</p>
        </div>

        {/* Timer Circle */}
        <div className="relative mb-8">
          <svg className="w-64 h-64 mx-auto transform -rotate-90">
            <circle
              cx="128"
              cy="128"
              r="112"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="12"
              fill="none"
            />
            <circle
              cx="128"
              cy="128"
              r="112"
              stroke="url(#gradient)"
              strokeWidth="12"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 112}`}
              strokeDashoffset={`${2 * Math.PI * 112 * (1 - progress / 100)}`}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-white text-6xl mb-2">{formatTime(timeLeft)}</div>
              <div className="text-white/60 text-sm">
                {isCompleted ? 'Time\'s up!' : isRunning ? 'Keep going...' : 'Ready to focus?'}
              </div>
            </div>
          </div>
        </div>

        {/* Timer Controls */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <button
            onClick={toggleTimer}
            className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-full flex items-center justify-center text-white shadow-2xl shadow-blue-500/50 transition-all duration-200 hover:scale-110"
          >
            {isRunning ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
          </button>
          <button
            onClick={resetTimer}
            className="w-14 h-14 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-200 border border-white/20"
          >
            <RotateCcw className="w-6 h-6" />
          </button>
        </div>

        {/* Complete Task Button */}
        {isCompleted && (
          <button
            onClick={handleComplete}
            className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-4 rounded-2xl shadow-2xl shadow-green-500/50 transition-all duration-200 flex items-center gap-3 mx-auto"
          >
            <CheckCircle2 className="w-6 h-6" />
            <span className="text-lg">Mark as Complete</span>
          </button>
        )}

        {/* Tips */}
        <div className="mt-8 text-white/60 text-sm">
          <p>💡 Tip: Minimize distractions. Close unnecessary tabs and notifications.</p>
        </div>
      </div>
    </div>
  );
}
