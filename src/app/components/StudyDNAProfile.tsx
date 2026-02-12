import React from 'react';
import { Sun, Moon, Zap, Brain, TrendingUp, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';

export function StudyDNAProfile() {
  const dnaProfile = {
    bestTime: 'Morning',
    focusStyle: 'Deep Work',
    strengths: ['Problem Solving', 'Consistency', 'Visual Learning'],
    riskAreas: ['Evening Burnout', 'Skipping Reviews'],
  };

  return (
    <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-8 text-white shadow-2xl shadow-indigo-500/30 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
            <Brain className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-2xl mb-1">Your Study DNA</h3>
            <p className="text-white/80 text-sm">Personalized learning profile</p>
          </div>
        </div>

        {/* DNA Attributes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Best Study Time */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
            <div className="flex items-center gap-3 mb-3">
              {dnaProfile.bestTime === 'Morning' ? (
                <Sun className="w-6 h-6 text-yellow-300" />
              ) : (
                <Moon className="w-6 h-6 text-blue-300" />
              )}
              <div>
                <p className="text-white/70 text-xs uppercase tracking-wide">Best Study Time</p>
                <p className="text-lg font-medium">{dnaProfile.bestTime}</p>
              </div>
            </div>
            <p className="text-white/80 text-sm">Peak focus: 9 AM - 12 PM</p>
          </div>

          {/* Focus Style */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
            <div className="flex items-center gap-3 mb-3">
              <Clock className="w-6 h-6 text-emerald-300" />
              <div>
                <p className="text-white/70 text-xs uppercase tracking-wide">Focus Style</p>
                <p className="text-lg font-medium">{dnaProfile.focusStyle}</p>
              </div>
            </div>
            <p className="text-white/80 text-sm">90-min sessions work best</p>
          </div>
        </div>

        {/* Strengths */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-5 h-5 text-green-300" />
            <h4 className="text-sm uppercase tracking-wide text-white/70">Your Strengths</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {dnaProfile.strengths.map((strength, index) => (
              <div
                key={index}
                className="bg-green-500/20 backdrop-blur-sm border border-green-400/30 text-green-100 px-4 py-2 rounded-xl text-sm flex items-center gap-2"
              >
                <TrendingUp className="w-4 h-4" />
                {strength}
              </div>
            ))}
          </div>
        </div>

        {/* Risk Areas */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-yellow-300" />
            <h4 className="text-sm uppercase tracking-wide text-white/70">Watch Out For</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {dnaProfile.riskAreas.map((risk, index) => (
              <div
                key={index}
                className="bg-yellow-500/20 backdrop-blur-sm border border-yellow-400/30 text-yellow-100 px-4 py-2 rounded-xl text-sm flex items-center gap-2"
              >
                <AlertTriangle className="w-4 h-4" />
                {risk}
              </div>
            ))}
          </div>
        </div>

        {/* AI Learning Note */}
        <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
          <p className="text-white/90 text-sm flex items-start gap-2">
            <Zap className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>
              This profile is continuously refined based on your study patterns and outcomes. The more you use the planner, the smarter it gets!
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
