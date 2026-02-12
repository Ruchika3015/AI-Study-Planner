import React, { useState } from 'react';
import { Sparkles, CheckCircle2, AlertCircle, X } from 'lucide-react';

interface DailyReflectionProps {
  onComplete: (reflection: { wentWell: string; feltDifficult: string; mood: string }) => void;
  onDismiss: () => void;
}

export function DailyReflection({ onComplete, onDismiss }: DailyReflectionProps) {
  const [wentWell, setWentWell] = useState('');
  const [feltDifficult, setFeltDifficult] = useState('');
  const [selectedMood, setSelectedMood] = useState('');

  const wentWellOptions = [
    '✅ Completed all tasks',
    '🎯 Stayed focused',
    '💡 Understood concepts quickly',
    '⚡ High energy throughout',
    '🔥 Beat my streak',
  ];

  const difficultOptions = [
    '😓 Lost focus easily',
    '🤯 Concepts were hard',
    '⏰ Ran out of time',
    '😴 Low energy',
    '🔄 Too many distractions',
  ];

  const moodOptions = [
    { emoji: '🎉', label: 'Great', color: 'from-green-500 to-emerald-600' },
    { emoji: '😊', label: 'Good', color: 'from-blue-500 to-blue-600' },
    { emoji: '😐', label: 'Okay', color: 'from-yellow-500 to-yellow-600' },
    { emoji: '😕', label: 'Tough', color: 'from-orange-500 to-orange-600' },
  ];

  const handleSubmit = () => {
    if (wentWell && feltDifficult && selectedMood) {
      onComplete({ wentWell, feltDifficult, mood: selectedMood });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-gray-200 overflow-hidden animate-slideUp">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
          <button
            onClick={onDismiss}
            className="absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-200"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="relative z-10 flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl mb-1">Daily Reflection</h3>
              <p className="text-white/90 text-sm">Help me understand your day better</p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Question 1: What went well? */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <h4 className="text-gray-900">What went well today?</h4>
            </div>
            <div className="space-y-2">
              {wentWellOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setWentWell(option)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 border-2 ${
                    wentWell === option
                      ? 'bg-green-50 border-green-500 text-green-900 shadow-lg shadow-green-500/20'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-green-300 hover:bg-green-50/50'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Question 2: What felt difficult? */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              <h4 className="text-gray-900">What felt difficult?</h4>
            </div>
            <div className="space-y-2">
              {difficultOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setFeltDifficult(option)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 border-2 ${
                    feltDifficult === option
                      ? 'bg-orange-50 border-orange-500 text-orange-900 shadow-lg shadow-orange-500/20'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-orange-300 hover:bg-orange-50/50'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Mood Selector */}
          <div>
            <h4 className="text-gray-900 mb-3">How would you rate your day?</h4>
            <div className="grid grid-cols-4 gap-3">
              {moodOptions.map((mood) => (
                <button
                  key={mood.label}
                  onClick={() => setSelectedMood(mood.label)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-200 border-2 ${
                    selectedMood === mood.label
                      ? `bg-gradient-to-r ${mood.color} text-white border-transparent shadow-lg scale-105`
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span className="text-3xl">{mood.emoji}</span>
                  <span className="text-sm">{mood.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={!wentWell || !feltDifficult || !selectedMood}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-xl transition-all duration-200 shadow-lg disabled:shadow-none flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            <span className="text-lg">Complete Reflection</span>
          </button>

          {/* Info Note */}
          <div className="bg-blue-50 rounded-xl p-3 border border-blue-100">
            <p className="text-blue-900 text-xs text-center">
              Your insights help me personalize tomorrow's plan and improve your learning experience
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
