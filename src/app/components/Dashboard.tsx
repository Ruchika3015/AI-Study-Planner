import React, { useState, useEffect } from 'react';
import { TaskCard, Task } from './TaskCard';
import { TrendingUp, Zap, Target, Star, Sparkles, Brain, Award, Users, TrendingDown, Focus, Flame, Battery, Mic, PlayCircle } from 'lucide-react';
import { FocusMode } from './FocusMode';
import { GoalConfidenceMeter } from './GoalConfidenceMeter';
import { SkillTransferInsight } from './SkillTransferInsight';
import { AIDecisionGuardrail } from './AIDecisionGuardrail';
import { DailyReflection } from './DailyReflection';
import { AIThinkingIndicator } from './AIThinkingIndicator';
import { BackgroundPattern } from './BackgroundPattern';
import { TopicDetailModal } from './TopicDetailModal';

const initialTasks: Task[] = [
  {
    id: '1',
    timeSlot: '9:00 AM - 10:30 AM',
    title: 'Study Binary Trees - Theory',
    resourceLink: 'https://example.com/binary-trees',
    status: 'completed',
  },
  {
    id: '2',
    timeSlot: '11:00 AM - 12:30 PM',
    title: 'Practice Array Problems (LeetCode Easy)',
    resourceLink: 'https://leetcode.com',
    status: 'completed',
  },
  {
    id: '3',
    timeSlot: '2:00 PM - 3:30 PM',
    title: 'Watch Graph Algorithms Tutorial',
    resourceLink: 'https://youtube.com/graphs',
    status: 'pending',
  },
  {
    id: '4',
    timeSlot: '4:00 PM - 5:30 PM',
    title: 'Solve 3 Medium DSA Problems',
    status: 'pending',
  },
  {
    id: '5',
    timeSlot: '7:00 PM - 8:00 PM',
    title: 'Review & Revise Today\'s Topics',
    status: 'pending',
  },
];

interface DashboardProps {
  userName: string;
  onNavigate?: (view: string) => void;
}

export function Dashboard({ userName, onNavigate }: DashboardProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [selectedMood, setSelectedMood] = useState<'low' | 'normal' | 'high'>('normal');
  const [showTopicModal, setShowTopicModal] = useState(false);
  const [isLoadingNext, setIsLoadingNext] = useState(false);
  const [progressAnimated, setProgressAnimated] = useState(false);
  const [aiInsight, setAiInsight] = useState({
    icon: '💡',
    title: 'Today\'s Focus',
    message: 'Practice over theory — Solve 3 problems before watching tutorials',
  });

  // Animate progress on mount
  useEffect(() => {
    setTimeout(() => setProgressAnimated(true), 100);
  }, []);

  const currentTopic = {
    title: 'Graph Algorithms',
    description: 'Master graph traversal algorithms including BFS, DFS, shortest path algorithms like Dijkstra and Bellman-Ford, and advanced topics like minimum spanning trees.',
    progress: 35,
    status: 'active' as const,
    estimatedTime: '4-6 hours',
    modules: [
      { name: 'Introduction to Graphs', completed: true },
      { name: 'Breadth-First Search (BFS)', completed: true },
      { name: 'Depth-First Search (DFS)', completed: false },
      { name: 'Dijkstra\'s Algorithm', completed: false },
      { name: 'Bellman-Ford Algorithm', completed: false },
      { name: 'Practice Problems', completed: false },
    ],
  };

  const handleContinueLearning = () => {
    setIsLoadingNext(true);
    setTimeout(() => {
      setIsLoadingNext(false);
      setShowTopicModal(true);
    }, 800);
  };

  const handleStartTopic = () => {
    setShowTopicModal(false);
    alert('Starting: Depth-First Search (DFS) Module\n\nYou\'ll be redirected to the learning content...');
    // In a real app, this would navigate to the learning content
  };

  const handleComplete = (id: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, status: 'completed' as const } : task
      )
    );
  };

  const handleSkip = (id: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, status: 'skipped' as const } : task
      )
    );
  };

  const handleWhatShouldIDo = () => {
    const nextTask = tasks.find((t) => t.status === 'pending');
    if (nextTask) {
      alert(`AI Recommends: ${nextTask.title}\n\nThis aligns with your current learning path and energy level. Time: ${nextTask.timeSlot}`);
    }
  };

  const handleEnterFocusMode = () => {
    const currentTask = tasks.find((t) => t.status === 'pending');
    if (currentTask) {
      setIsFocusMode(true);
    } else {
      alert('No pending tasks available for focus mode!');
    }
  };

  const handleFocusComplete = () => {
    const currentTask = tasks.find((t) => t.status === 'pending');
    if (currentTask) {
      handleComplete(currentTask.id);
    }
  };

  const moods = [
    { id: 'low', label: 'Low Energy', icon: '😴', color: 'from-gray-400 to-gray-500' },
    { id: 'normal', label: 'Normal', icon: '🙂', color: 'from-blue-500 to-blue-600' },
    { id: 'high', label: 'Highly Motivated', icon: '🔥', color: 'from-orange-500 to-red-600' },
  ];

  const completedTasks = tasks.filter((task) => task.status === 'completed').length;
  const totalTasks = tasks.length;
  const progressPercentage = Math.round((completedTasks / totalTasks) * 100);

  return (
    <BackgroundPattern variant="dashboard">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Focus Mode Overlay */}
        {isFocusMode && (
          <FocusMode
            onExit={() => setIsFocusMode(false)}
            currentTask={{
              title: tasks.find((t) => t.status === 'pending')?.title || '',
              timeSlot: tasks.find((t) => t.status === 'pending')?.timeSlot || '',
            }}
            onComplete={handleFocusComplete}
          />
        )}

        <div className="mb-8">
          <h1 className="text-4xl text-gray-900 mb-2">
            Welcome back, <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{userName}</span>! 👋
          </h1>
          <p className="text-gray-600 text-lg">Monday, February 9, 2026 • Your personalized study plan</p>
        </div>

        {/* AI Daily Insight Card */}
        <div className="mb-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-6 text-white shadow-2xl shadow-indigo-500/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 flex items-start gap-4">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0 border border-white/30">
              <span className="text-3xl">{aiInsight.icon}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Brain className="w-5 h-5" />
                <h3 className="text-lg">AI Insight</h3>
                <span className="bg-white/20 text-xs px-2 py-1 rounded-full border border-white/30">Personalized</span>
              </div>
              <h4 className="text-xl mb-1">{aiInsight.title}</h4>
              <p className="text-white/90">{aiInsight.message}</p>
            </div>
          </div>
        </div>

        {/* Mood Selector & Action Buttons Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          {/* Study Mood Selector */}
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-5 border border-white/50 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <Battery className="w-5 h-5 text-gray-700" />
              <h3 className="text-gray-900">How are you feeling today?</h3>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {moods.map((mood) => (
                <button
                  key={mood.id}
                  onClick={() => setSelectedMood(mood.id as any)}
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-200 border-2 ${
                    selectedMood === mood.id
                      ? `bg-gradient-to-r ${mood.color} text-white border-transparent shadow-lg`
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="text-2xl">{mood.icon}</span>
                  <span className="text-xs text-center">{mood.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            {/* What Should I Do Now? */}
            <button
              onClick={handleWhatShouldIDo}
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white p-5 rounded-2xl transition-all duration-200 shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-6 h-6" />
                <div className="text-left">
                  <p className="text-lg">What Should I Do Now?</p>
                  <p className="text-emerald-100 text-sm">Get AI recommendation</p>
                </div>
              </div>
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform">
                →
              </div>
            </button>

            {/* Enter Focus Mode */}
            <button
              onClick={handleEnterFocusMode}
              className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white p-5 rounded-2xl transition-all duration-200 shadow-lg shadow-violet-500/30 hover:shadow-xl hover:shadow-violet-500/40 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <Focus className="w-6 h-6" />
                <div className="text-left">
                  <p className="text-lg">Enter Focus Mode</p>
                  <p className="text-violet-100 text-sm">Distraction-free studying</p>
                </div>
              </div>
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                🎯
              </div>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-5 border border-white/50 shadow-lg shadow-gray-900/5 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-gray-600 text-sm">Study Streak</span>
            </div>
            <p className="text-3xl text-gray-900 mb-1">7 days</p>
            <p className="text-sm text-blue-600">🔥 Keep it going!</p>
          </div>

          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-5 border border-white/50 shadow-lg shadow-gray-900/5 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
                <Target className="w-5 h-5 text-white" />
              </div>
              <span className="text-gray-600 text-sm">This Week</span>
            </div>
            <p className="text-3xl text-gray-900 mb-1">42 tasks</p>
            <p className="text-sm text-purple-600">✨ Great progress!</p>
          </div>

          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-5 border border-white/50 shadow-lg shadow-gray-900/5 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg shadow-pink-500/30">
                <Star className="w-5 h-5 text-white" />
              </div>
              <span className="text-gray-600 text-sm">Focus Score</span>
            </div>
            <p className="text-3xl text-gray-900 mb-1">8.5/10</p>
            <p className="text-sm text-pink-600">⭐ Excellent!</p>
          </div>
        </div>

        {/* Progress Card */}
        <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-8 mb-8 text-white shadow-2xl shadow-blue-600/30 relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-white/80 mb-2 text-lg">Today's Progress</p>
                <h2 className="text-6xl mb-3">{progressPercentage}%</h2>
                <p className="text-white/90 text-lg">
                  {completedTasks} of {totalTasks} tasks completed
                </p>
              </div>
              <div className="hidden md:flex flex-col items-end gap-3">
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-5 py-3 rounded-2xl border border-white/30">
                  <TrendingUp className="w-6 h-6" />
                  <span className="text-lg">On track!</span>
                </div>
                <div className="text-white/80 text-sm">+12% from yesterday</div>
              </div>
            </div>
            {/* Progress Bar */}
            <div className="relative">
              <div className="bg-white/20 backdrop-blur-sm rounded-full h-3 overflow-hidden border border-white/30">
                <div
                  className="bg-gradient-to-r from-white to-white/90 h-full rounded-full transition-all duration-500 shadow-lg"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Skill Transfer Insight */}
        <div className="mb-8">
          <SkillTransferInsight />
        </div>

        {/* Today's Study Plan */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-3xl text-gray-900">Your Study Plan for Today</h2>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-gray-200 hover:border-blue-300 text-gray-700 hover:text-blue-600 px-4 py-2 rounded-xl transition-all duration-200 shadow-sm hover:shadow-lg">
                <Mic className="w-4 h-4" />
                <span className="text-sm">Voice Plan</span>
              </button>
              <span className="text-sm text-gray-500 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200">
                Personalized for you
              </span>
            </div>
          </div>
          <div className="space-y-3">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onComplete={handleComplete}
                onSkip={handleSkip}
              />
            ))}
          </div>
        </div>

        {/* Motivational Message */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200/50 rounded-2xl p-6 backdrop-blur-sm shadow-lg">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/30">
              <span className="text-2xl">💡</span>
            </div>
            <div>
              <h3 className="text-gray-900 mb-1">Pro tip for you, {userName}!</h3>
              <p className="text-gray-700">
                Take a 10-minute break after each study session to boost retention. Your brain consolidates information during these breaks!
              </p>
            </div>
          </div>
        </div>

        {/* Additional Features Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Goal Confidence Meter */}
          <GoalConfidenceMeter 
            goalType="Placement"
            confidenceLevel={42}
            readinessLabel="Building Foundation"
          />

          {/* Focus Streaks & Badges */}
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-gray-700" />
              <h3 className="text-gray-900 text-lg">Your Achievements</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200/50">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-yellow-500/30">
                  <Flame className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-900">7-Day Streak</p>
                  <p className="text-sm text-gray-600">Unstoppable! 🔥</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200/50">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-900">DSA Beginner</p>
                  <p className="text-sm text-gray-600">First milestone achieved!</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200/50">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-900">Consistency Champion</p>
                  <p className="text-sm text-gray-600">42 tasks this week</p>
                </div>
              </div>
            </div>
          </div>

          {/* Future Self Motivation & Community Stats */}
          <div className="space-y-4">
            {/* Future Self */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-white shadow-lg shadow-purple-500/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">🎯</span>
                  <h3 className="text-lg">Your Future Self</h3>
                </div>
                <p className="text-white/90 text-lg mb-2">
                  You are <strong>90 days away</strong> from strong DSA fundamentals.
                </p>
                <p className="text-white/70 text-sm">
                  Stay consistent, and you'll be interview-ready soon!
                </p>
              </div>
            </div>

            {/* Community Motivation */}
            <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-gray-700" />
                <h3 className="text-gray-900 text-lg">Community Insights</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl border border-blue-100">
                  <p className="text-gray-700 text-sm">Avg. study time today</p>
                  <p className="text-blue-600 font-medium">2.5 hrs</p>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl border border-green-100">
                  <p className="text-gray-700 text-sm">Students active now</p>
                  <p className="text-green-600 font-medium">1,247</p>
                </div>
                <p className="text-gray-500 text-xs text-center mt-2">
                  You're part of a motivated community! 🌟
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Learning Button */}
        <div className="mt-8">
          <button
            onClick={handleContinueLearning}
            className="w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white p-5 rounded-2xl transition-all duration-200 shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/40 flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <PlayCircle className="w-6 h-6" />
              <div className="text-left">
                <p className="text-lg">Continue Learning</p>
                <p className="text-teal-100 text-sm">Next topic: Graph Algorithms</p>
              </div>
            </div>
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform">
              →
            </div>
          </button>
        </div>

        {/* Topic Detail Modal */}
        <TopicDetailModal
          isOpen={showTopicModal}
          onClose={() => setShowTopicModal(false)}
          topic={currentTopic}
          onStart={handleStartTopic}
        />
      </div>
    </BackgroundPattern>
  );
}