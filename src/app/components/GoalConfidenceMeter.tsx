import React from 'react';
import { Target, TrendingUp, Sparkles } from 'lucide-react';

interface GoalConfidenceMeterProps {
  goalType?: string;
  confidenceLevel: number; // 0-100
  readinessLabel?: string;
}

export function GoalConfidenceMeter({ 
  goalType = 'Placement', 
  confidenceLevel = 42,
  readinessLabel = 'Building Foundation'
}: GoalConfidenceMeterProps) {
  
  const getConfidenceColor = (level: number) => {
    if (level >= 75) return 'from-green-500 to-emerald-600';
    if (level >= 50) return 'from-blue-500 to-purple-600';
    if (level >= 25) return 'from-yellow-500 to-orange-600';
    return 'from-gray-400 to-gray-500';
  };

  const getConfidenceLabel = (level: number) => {
    if (level >= 75) return 'High Confidence';
    if (level >= 50) return 'Growing Confidence';
    if (level >= 25) return 'Building Foundation';
    return 'Early Stage';
  };

  const getMotivationalMessage = (level: number) => {
    if (level >= 75) return 'You\'re interview-ready! Keep practicing to maintain your edge.';
    if (level >= 50) return 'Strong progress! Focus on consistency and you\'ll be ready soon.';
    if (level >= 25) return 'Great foundation building! Stay consistent and watch your confidence grow.';
    return 'Every expert started here. Your journey is just beginning!';
  };

  return (
    <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
          <Target className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-gray-900 text-lg">{goalType} Readiness</h3>
          <p className="text-gray-600 text-sm">AI-powered assessment</p>
        </div>
      </div>

      {/* Confidence Level Display */}
      <div className="mb-4">
        <div className="flex items-end justify-between mb-3">
          <div>
            <p className="text-5xl bg-gradient-to-r ${getConfidenceColor(confidenceLevel)} bg-clip-text text-transparent">
              {confidenceLevel}%
            </p>
          </div>
          <div className="text-right">
            <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm bg-gradient-to-r ${getConfidenceColor(confidenceLevel)} text-white shadow-lg`}>
              <Sparkles className="w-4 h-4" />
              {getConfidenceLabel(confidenceLevel)}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`absolute inset-y-0 left-0 bg-gradient-to-r ${getConfidenceColor(confidenceLevel)} rounded-full transition-all duration-1000 shadow-lg`}
            style={{ width: `${confidenceLevel}%` }}
          />
          {/* Animated shimmer effect */}
          <div 
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"
            style={{ width: `${confidenceLevel}%` }}
          />
        </div>
      </div>

      {/* Breakdown */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            DSA Fundamentals
          </span>
          <span className="text-gray-900 font-medium">65%</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full" />
            Problem Solving
          </span>
          <span className="text-gray-900 font-medium">48%</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 flex items-center gap-2">
            <div className="w-2 h-2 bg-purple-500 rounded-full" />
            Interview Skills
          </span>
          <span className="text-gray-900 font-medium">25%</span>
        </div>
      </div>

      {/* Motivational Message */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-100">
        <p className="text-gray-800 text-sm flex items-start gap-2">
          <TrendingUp className="w-4 h-4 mt-0.5 text-blue-600 flex-shrink-0" />
          {getMotivationalMessage(confidenceLevel)}
        </p>
      </div>

      {/* Projection */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-gray-600 text-xs">
          <strong className="text-gray-900">Projection:</strong> With consistent effort, you could reach <strong className="text-blue-600">75% readiness</strong> in 45 days
        </p>
      </div>
    </div>
  );
}
