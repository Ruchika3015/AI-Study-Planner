import React, { useState } from 'react';
import { FastForward, TrendingUp, Target, Award, Zap } from 'lucide-react';

export function TimeWarpProjection() {
  const [projectionDays, setProjectionDays] = useState(30);

  const projections = {
    30: {
      tasksCompleted: 120,
      skillLevel: 'Intermediate',
      streakDays: 30,
      confidence: 68,
      achievements: ['DSA Intermediate', '30-Day Warrior', 'Problem Solver'],
    },
    60: {
      tasksCompleted: 240,
      skillLevel: 'Advanced',
      streakDays: 60,
      confidence: 85,
      achievements: ['DSA Advanced', '60-Day Legend', 'Interview Ready'],
    },
    90: {
      tasksCompleted: 360,
      skillLevel: 'Expert',
      streakDays: 90,
      confidence: 92,
      achievements: ['DSA Expert', '90-Day Master', 'Placement Ready'],
    },
  };

  const currentProjection = projections[projectionDays as keyof typeof projections];

  return (
    <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 rounded-3xl p-8 text-white shadow-2xl shadow-purple-500/30 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
            <FastForward className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-2xl mb-1">Time Warp: Your Future Self</h3>
            <p className="text-white/80 text-sm">If you stay consistent...</p>
          </div>
        </div>

        {/* Time Selector */}
        <div className="flex gap-3 mb-8">
          {[30, 60, 90].map((days) => (
            <button
              key={days}
              onClick={() => setProjectionDays(days)}
              className={`flex-1 py-3 px-4 rounded-xl transition-all duration-200 border-2 ${
                projectionDays === days
                  ? 'bg-white text-purple-600 border-white shadow-lg scale-105'
                  : 'bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20'
              }`}
            >
              <div className="text-2xl mb-1">{days}</div>
              <div className="text-xs opacity-90">days</div>
            </button>
          ))}
        </div>

        {/* Projection Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5" />
              <p className="text-white/70 text-xs uppercase tracking-wide">Tasks</p>
            </div>
            <p className="text-3xl">{currentProjection.tasksCompleted}</p>
            <p className="text-white/80 text-xs mt-1">completed</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5" />
              <p className="text-white/70 text-xs uppercase tracking-wide">Streak</p>
            </div>
            <p className="text-3xl">{currentProjection.streakDays}</p>
            <p className="text-white/80 text-xs mt-1">days 🔥</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5" />
              <p className="text-white/70 text-xs uppercase tracking-wide">Level</p>
            </div>
            <p className="text-lg">{currentProjection.skillLevel}</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-5 h-5" />
              <p className="text-white/70 text-xs uppercase tracking-wide">Confidence</p>
            </div>
            <p className="text-3xl">{currentProjection.confidence}%</p>
          </div>
        </div>

        {/* Achievements Preview */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
          <div className="flex items-center gap-2 mb-3">
            <Award className="w-5 h-5" />
            <h4 className="text-sm uppercase tracking-wide">Achievements You'll Unlock</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {currentProjection.achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-white/20 backdrop-blur-sm border border-white/30 px-3 py-2 rounded-xl text-sm flex items-center gap-2"
              >
                <span className="text-yellow-300">⭐</span>
                {achievement}
              </div>
            ))}
          </div>
        </div>

        {/* Motivational Message */}
        <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
          <p className="text-white/95 text-center">
            {projectionDays === 30 && '✨ In just one month, you could be solving intermediate problems with confidence!'}
            {projectionDays === 60 && '🚀 Two months from now, you could be ready for technical interviews!'}
            {projectionDays === 90 && '🎯 Three months of consistency will make you placement-ready. Your future self will thank you!'}
          </p>
        </div>
      </div>
    </div>
  );
}
