import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface OnboardingScreenProps {
  onComplete: (data: {
    studyGoal: string;
    dailyHours: string;
    preferredTime: string;
  }) => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [studyGoal, setStudyGoal] = useState('');
  const [dailyHours, setDailyHours] = useState('');
  const [preferredTime, setPreferredTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (studyGoal && dailyHours && preferredTime) {
      onComplete({ studyGoal, dailyHours, preferredTime });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-400/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-md w-full relative z-10">
        {/* Logo and Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl mb-6 shadow-2xl shadow-blue-500/30">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl mb-3 text-gray-900 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AI Study Planner
          </h1>
          <p className="text-gray-600 text-xl">Plan smarter with AI</p>
        </div>

        {/* Onboarding Form */}
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl shadow-gray-900/10 p-8 border border-white/50">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="studyGoal" className="block mb-2 text-gray-700">
                What's your study goal?
              </label>
              <select
                id="studyGoal"
                value={studyGoal}
                onChange={(e) => setStudyGoal(e.target.value)}
                className="w-full px-4 py-3.5 bg-white/80 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 transition-all duration-200 shadow-sm"
                required
              >
                <option value="">Select a goal</option>
                <option value="DSA">Data Structures & Algorithms</option>
                <option value="Exams">Prepare for Exams</option>
                <option value="Skills">Learn New Skills</option>
                <option value="Interview">Interview Preparation</option>
              </select>
            </div>

            <div>
              <label htmlFor="dailyHours" className="block mb-2 text-gray-700">
                Daily study hours available
              </label>
              <select
                id="dailyHours"
                value={dailyHours}
                onChange={(e) => setDailyHours(e.target.value)}
                className="w-full px-4 py-3.5 bg-white/80 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 transition-all duration-200 shadow-sm"
                required
              >
                <option value="">Select hours</option>
                <option value="1-2">1-2 hours</option>
                <option value="2-4">2-4 hours</option>
                <option value="4-6">4-6 hours</option>
                <option value="6+">6+ hours</option>
              </select>
            </div>

            <div>
              <label htmlFor="preferredTime" className="block mb-2 text-gray-700">
                Preferred study time
              </label>
              <select
                id="preferredTime"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full px-4 py-3.5 bg-white/80 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 transition-all duration-200 shadow-sm"
                required
              >
                <option value="">Select time</option>
                <option value="Morning">Morning (6 AM - 12 PM)</option>
                <option value="Afternoon">Afternoon (12 PM - 6 PM)</option>
                <option value="Evening">Evening (6 PM - 12 AM)</option>
                <option value="Night">Night (12 AM - 6 AM)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 rounded-xl transition-all duration-200 shadow-lg shadow-blue-600/40 hover:shadow-xl hover:shadow-blue-600/50 text-lg"
            >
              Generate Study Plan
            </button>
          </form>
        </div>

        <p className="text-center text-gray-500 text-sm mt-6">
          ✨ Your personalized AI study plan will be ready in seconds
        </p>
      </div>
    </div>
  );
}