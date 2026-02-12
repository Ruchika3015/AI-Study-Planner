import React, { useState, useEffect } from 'react';
import { Brain, Sparkles } from 'lucide-react';

interface AIThinkingIndicatorProps {
  messages?: string[];
  duration?: number;
}

export function AIThinkingIndicator({ 
  messages = [
    'Analyzing your habits...',
    'Optimizing your workload...',
    'Personalizing recommendations...',
    'Calculating confidence levels...',
    'Learning from your patterns...',
  ],
  duration = 2000
}: AIThinkingIndicatorProps) {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % messages.length);
    }, duration);

    return () => clearInterval(interval);
  }, [messages.length, duration]);

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/50 to-pink-600/50 animate-pulse" />
      
      <div className="relative z-10 flex items-center gap-4">
        {/* Animated Brain Icon */}
        <div className="relative">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
            <Brain className="w-8 h-8 animate-pulse" />
          </div>
          {/* Orbiting sparkles */}
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
            <span className="text-sm text-white/80">AI Processing</span>
          </div>
          <p className="text-lg font-medium transition-all duration-500">
            {messages[currentMessageIndex]}
          </p>
        </div>

        {/* Progress indicator */}
        <div className="hidden md:block">
          <div className="w-20 h-20 relative">
            <svg className="w-20 h-20 transform -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="36"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="4"
                fill="none"
              />
              <circle
                cx="40"
                cy="40"
                r="36"
                stroke="white"
                strokeWidth="4"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 36}`}
                strokeDashoffset={`${2 * Math.PI * 36 * 0.7}`}
                className="animate-spin"
                style={{ animationDuration: '3s' }}
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
