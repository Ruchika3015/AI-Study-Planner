import React from 'react';
import { CheckCircle2, Circle, Clock } from 'lucide-react';
import { BackgroundPattern } from './BackgroundPattern';

interface DayData {
  day: string;
  date: string;
  tasksCompleted: number;
  totalTasks: number;
  status: 'completed' | 'partial' | 'pending';
  tasks: string[];
}

const weekData: DayData[] = [
  {
    day: 'Monday',
    date: 'Feb 9',
    tasksCompleted: 2,
    totalTasks: 5,
    status: 'partial',
    tasks: [
      'Binary Trees Theory',
      'Array Problems Practice',
      'Graph Algorithms Tutorial',
      'Medium DSA Problems',
      'Review Session',
    ],
  },
  {
    day: 'Tuesday',
    date: 'Feb 10',
    tasksCompleted: 0,
    totalTasks: 5,
    status: 'pending',
    tasks: [
      'Dynamic Programming Basics',
      'DP Practice Problems',
      'System Design Fundamentals',
      'Mock Interview Practice',
      'Code Review',
    ],
  },
  {
    day: 'Wednesday',
    date: 'Feb 11',
    tasksCompleted: 0,
    totalTasks: 4,
    status: 'pending',
    tasks: [
      'Recursion Deep Dive',
      'Backtracking Problems',
      'String Algorithms',
      'Review & Practice',
    ],
  },
  {
    day: 'Thursday',
    date: 'Feb 12',
    tasksCompleted: 0,
    totalTasks: 5,
    status: 'pending',
    tasks: [
      'Linked Lists Advanced',
      'Stack & Queue Problems',
      'Hash Tables Deep Dive',
      'Coding Contest',
      'Weekly Review',
    ],
  },
  {
    day: 'Friday',
    date: 'Feb 13',
    tasksCompleted: 0,
    totalTasks: 4,
    status: 'pending',
    tasks: [
      'Greedy Algorithms',
      'Problem Solving Session',
      'Project Work',
      'Algorithm Analysis',
    ],
  },
  {
    day: 'Saturday',
    date: 'Feb 14',
    tasksCompleted: 0,
    totalTasks: 3,
    status: 'pending',
    tasks: ['Mock Interview', 'Problem Solving Marathon', 'Weekly Summary'],
  },
  {
    day: 'Sunday',
    date: 'Feb 15',
    tasksCompleted: 0,
    totalTasks: 2,
    status: 'pending',
    tasks: ['Light Review', 'Plan Next Week'],
  },
];

export function WeeklyPlanner() {
  return (
    <BackgroundPattern variant="default">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl text-white mb-2">
            Your <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Weekly Plan</span>
          </h1>
          <p className="text-gray-300 text-lg">Week of February 9 - 15, 2026</p>
        </div>

        {/* Weekly Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg shadow-gray-900/5">
            <p className="text-gray-600 text-sm mb-2">Total Tasks This Week</p>
            <p className="text-4xl text-gray-900 mb-1">28</p>
            <div className="h-1.5 bg-gray-200 rounded-full mt-3">
              <div className="h-full w-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full" />
            </div>
          </div>
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg shadow-gray-900/5">
            <p className="text-gray-600 text-sm mb-2">Completed</p>
            <p className="text-4xl text-green-600 mb-1">2</p>
            <p className="text-sm text-gray-500 mt-3">Keep going! 🚀</p>
          </div>
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg shadow-gray-900/5">
            <p className="text-gray-600 text-sm mb-2">Completion Rate</p>
            <p className="text-4xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-1">7%</p>
            <p className="text-sm text-gray-500 mt-3">Great start! ✨</p>
          </div>
        </div>

        {/* Weekly Calendar */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {weekData.map((dayData, index) => {
            const completionPercentage = Math.round(
              (dayData.tasksCompleted / dayData.totalTasks) * 100
            );
            const isToday = index === 0;

            return (
              <div
                key={dayData.day}
                className={`bg-white/70 backdrop-blur-xl rounded-2xl border p-5 transition-all duration-300 hover:shadow-xl shadow-lg shadow-gray-900/5 ${
                  isToday
                    ? 'border-blue-300/50 ring-2 ring-blue-100 shadow-blue-500/20'
                    : dayData.status === 'completed'
                    ? 'border-green-300/50 bg-gradient-to-br from-green-50 to-emerald-50'
                    : 'border-white/50'
                }`}
              >
                {/* Day Header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-gray-900 text-lg">{dayData.day}</h3>
                    <p className="text-gray-500 text-sm">{dayData.date}</p>
                  </div>
                  {isToday && (
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs px-3 py-1.5 rounded-full shadow-lg shadow-blue-500/30">
                      Today
                    </span>
                  )}
                </div>

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Progress</span>
                    <span className="text-sm text-gray-900">
                      {dayData.tasksCompleted}/{dayData.totalTasks}
                    </span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        completionPercentage === 100
                          ? 'bg-green-500'
                          : completionPercentage > 0
                          ? 'bg-blue-600'
                          : 'bg-gray-300'
                      }`}
                      style={{ width: `${completionPercentage}%` }}
                    />
                  </div>
                </div>

                {/* Task List */}
                <div className="space-y-2">
                  {dayData.tasks.map((task, taskIndex) => {
                    const isCompleted = taskIndex < dayData.tasksCompleted;
                    return (
                      <div
                        key={taskIndex}
                        className="flex items-start gap-2 text-sm"
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                        )}
                        <span
                          className={
                            isCompleted
                              ? 'text-gray-500 line-through'
                              : 'text-gray-700'
                          }
                        >
                          {task}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Tips */}
        <div className="mt-8 bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-gray-900 mb-1">Stay Consistent!</h3>
              <p className="text-gray-600 text-sm">
                Consistency is key to mastering DSA. Try to complete at least 3-4 tasks
                daily to stay on track with your goals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </BackgroundPattern>
  );
}