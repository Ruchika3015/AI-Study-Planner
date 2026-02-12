import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { TrendingUp, Target, Award, Flame, Brain, AlertTriangle, CheckCircle } from 'lucide-react';
import { BackgroundPattern } from './BackgroundPattern';

const weeklyCompletionData = [
  { day: 'Mon', completed: 60 },
  { day: 'Tue', completed: 80 },
  { day: 'Wed', completed: 45 },
  { day: 'Thu', completed: 90 },
  { day: 'Fri', completed: 70 },
  { day: 'Sat', completed: 85 },
  { day: 'Sun', completed: 50 },
];

const focusAreasData = [
  { name: 'Coding', value: 45, color: '#3b82f6' },
  { name: 'Theory', value: 25, color: '#8b5cf6' },
  { name: 'Practice', value: 20, color: '#10b981' },
  { name: 'Review', value: 10, color: '#f59e0b' },
];

export function Analytics() {
  const averageCompletion =
    weeklyCompletionData.reduce((sum, day) => sum + day.completed, 0) /
    weeklyCompletionData.length;

  return (
    <BackgroundPattern variant="analytics">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl text-white mb-2">
            Your <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Analytics</span>
          </h1>
          <p className="text-gray-300 text-lg">Track your progress and insights</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <span className="text-gray-600 text-sm">Avg. Completion</span>
            </div>
            <p className="text-3xl text-gray-900">{Math.round(averageCompletion)}%</p>
            <p className="text-green-600 text-sm mt-1">↑ 12% from last week</p>
          </div>

          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30">
                <Target className="w-5 h-5 text-white" />
              </div>
              <span className="text-gray-600 text-sm">Tasks Completed</span>
            </div>
            <p className="text-3xl text-gray-900">42</p>
            <p className="text-gray-500 text-sm mt-1">This week</p>
          </div>

          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <span className="text-gray-600 text-sm">Study Streak</span>
            </div>
            <p className="text-3xl text-gray-900">7 days</p>
            <p className="text-purple-600 text-sm mt-1">Keep it up! 🔥</p>
          </div>

          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                <Award className="w-5 h-5 text-white" />
              </div>
              <span className="text-gray-600 text-sm">Focus Score</span>
            </div>
            <p className="text-3xl text-gray-900">8.5/10</p>
            <p className="text-gray-500 text-sm mt-1">Excellent!</p>
          </div>
        </div>

        {/* AI Insights - Effort vs Outcome */}
        <div className="mb-8 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-6 text-white shadow-2xl shadow-indigo-500/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0 border border-white/30">
                <Brain className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl mb-4">AI Insights: Effort vs Outcome</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-5 h-5" />
                      <h4 className="font-medium">High Consistency</h4>
                    </div>
                    <p className="text-white/90 text-sm">
                      You're showing up daily! This builds momentum. Consider gradually increasing study complexity.
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-5 h-5" />
                      <h4 className="font-medium">Optimization Needed</h4>
                    </div>
                    <p className="text-white/90 text-sm">
                      Wednesday showed low completion (45%). Try breaking tasks into smaller chunks on mid-week slumps.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Weekly Completion Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-200">
            <h2 className="text-xl text-gray-900 mb-6">Weekly Completion Rate</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyCompletionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="day"
                  stroke="#9ca3af"
                  style={{ fontSize: '14px' }}
                />
                <YAxis stroke="#9ca3af" style={{ fontSize: '14px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="completed" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Focus Areas Pie Chart */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h2 className="text-xl text-gray-900 mb-6">Focus Areas</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={focusAreasData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {focusAreasData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {focusAreasData.map((area) => (
                <div key={area.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: area.color }}
                    />
                    <span className="text-sm text-gray-700">{area.name}</span>
                  </div>
                  <span className="text-sm text-gray-900">{area.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-8">
          <h2 className="text-2xl text-gray-900 mb-4">Recent Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-6 border border-yellow-200 bg-yellow-50/30">
              <div className="text-4xl mb-2">🏆</div>
              <h3 className="text-gray-900 mb-1">7-Day Streak</h3>
              <p className="text-gray-600 text-sm">
                Completed tasks for 7 consecutive days
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-purple-200 bg-purple-50/30">
              <div className="text-4xl mb-2">⭐</div>
              <h3 className="text-gray-900 mb-1">Quick Learner</h3>
              <p className="text-gray-600 text-sm">Completed 10 coding challenges</p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-blue-200 bg-blue-50/30">
              <div className="text-4xl mb-2">🎓</div>
              <h3 className="text-gray-900 mb-1">Knowledge Builder</h3>
              <p className="text-gray-600 text-sm">Studied 5 new DSA topics</p>
            </div>
          </div>
        </div>
      </div>
    </BackgroundPattern>
  );
}