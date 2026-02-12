import React from 'react';
import { AlertCircle, Zap, Scale, Heart } from 'lucide-react';

interface AIDecisionGuardrailProps {
  onSelectApproach: (approach: 'push' | 'balanced' | 'light') => void;
  onDismiss: () => void;
}

export function AIDecisionGuardrail({ onSelectApproach, onDismiss }: AIDecisionGuardrailProps) {
  const approaches = [
    {
      id: 'push',
      icon: Zap,
      emoji: '⚡',
      title: 'Push Hard',
      description: 'Keep the full workload. Challenge yourself!',
      color: 'from-orange-600 to-red-600',
      hoverColor: 'hover:from-orange-700 hover:to-red-700',
      shadowColor: 'shadow-orange-500/30',
    },
    {
      id: 'balanced',
      icon: Scale,
      emoji: '⚖️',
      title: 'Balanced',
      description: 'Reduce by 30%. Sustainable and effective.',
      color: 'from-blue-600 to-purple-600',
      hoverColor: 'hover:from-blue-700 hover:to-purple-700',
      shadowColor: 'shadow-blue-500/30',
      recommended: true,
    },
    {
      id: 'light',
      icon: Heart,
      emoji: '🧘',
      title: 'Light Day',
      description: 'Focus on 2-3 key tasks. Prevent burnout.',
      color: 'from-green-600 to-emerald-600',
      hoverColor: 'hover:from-green-700 hover:to-emerald-700',
      shadowColor: 'shadow-green-500/30',
    },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-gray-200 overflow-hidden animate-slideUp">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-6 text-white">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30 flex-shrink-0">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl mb-2">AI Workload Alert</h3>
              <p className="text-white/90">
                I noticed your plan for today has <strong>8 tasks</strong> totaling <strong>6.5 hours</strong>. Based on your recent patterns, this might be too aggressive.
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          <p className="text-gray-700 mb-6">
            Choose an approach that works for you today:
          </p>

          <div className="space-y-3">
            {approaches.map((approach) => {
              const Icon = approach.icon;
              return (
                <button
                  key={approach.id}
                  onClick={() => onSelectApproach(approach.id as any)}
                  className={`w-full text-left bg-gradient-to-r ${approach.color} ${approach.hoverColor} text-white rounded-2xl p-5 transition-all duration-200 shadow-lg ${approach.shadowColor} hover:shadow-xl hover:scale-[1.02] relative overflow-hidden group`}
                >
                  {approach.recommended && (
                    <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs border border-white/30">
                      ✨ Recommended
                    </div>
                  )}
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30 flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                      <span className="text-3xl">{approach.emoji}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl mb-1">{approach.title}</h4>
                      <p className="text-white/90 text-sm">{approach.description}</p>
                    </div>
                    <div className="text-white/80 group-hover:translate-x-1 transition-transform duration-200">
                      →
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Additional Info */}
          <div className="mt-6 bg-blue-50 rounded-xl p-4 border border-blue-100">
            <p className="text-gray-800 text-sm">
              💡 <strong>Why this matters:</strong> Your completion rate drops to 45% when daily workload exceeds 5 hours. Balanced planning leads to better outcomes and sustained motivation.
            </p>
          </div>

          {/* Dismiss Option */}
          <div className="mt-4 text-center">
            <button
              onClick={onDismiss}
              className="text-gray-600 hover:text-gray-800 text-sm transition-colors duration-200"
            >
              Keep my original plan anyway
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
