import React, { useState } from 'react';
import { Check, Lock, Circle } from 'lucide-react';
import { BackgroundPattern } from './BackgroundPattern';
import { TopicDetailModal } from './TopicDetailModal';

const pathStages = [
  {
    id: 1,
    title: 'Basics',
    description: 'Fundamental concepts',
    fullDescription: 'Master the fundamental concepts of Data Structures and Algorithms including arrays, linked lists, stacks, queues, and basic algorithmic thinking.',
    status: 'completed' as const,
    progress: 100,
    estimatedTime: '2-3 weeks',
    modules: [
      { name: 'Arrays & Strings', completed: true },
      { name: 'Linked Lists', completed: true },
      { name: 'Stacks & Queues', completed: true },
      { name: 'Basic Sorting', completed: true },
    ],
  },
  {
    id: 2,
    title: 'Practice',
    description: 'Hands-on problems',
    fullDescription: 'Apply your knowledge by solving real-world problems on platforms like LeetCode, HackerRank, and CodeChef. Build problem-solving confidence.',
    status: 'active' as const,
    progress: 65,
    estimatedTime: '3-4 weeks',
    modules: [
      { name: 'Easy Problems (50)', completed: true },
      { name: 'Medium Problems (30)', completed: false },
      { name: 'Time Complexity Analysis', completed: true },
      { name: 'Space Optimization', completed: false },
    ],
  },
  {
    id: 3,
    title: 'Advanced Topics',
    description: 'Deep dive into DSA',
    fullDescription: 'Explore advanced data structures like trees, graphs, heaps, and complex algorithms including dynamic programming and greedy algorithms.',
    status: 'locked' as const,
    progress: 0,
    estimatedTime: '4-5 weeks',
    modules: [
      { name: 'Binary Trees & BST', completed: false },
      { name: 'Graph Algorithms', completed: false },
      { name: 'Dynamic Programming', completed: false },
      { name: 'Advanced Sorting', completed: false },
    ],
  },
  {
    id: 4,
    title: 'Projects',
    description: 'Build real applications',
    fullDescription: 'Apply DSA concepts to build real-world projects that demonstrate your problem-solving abilities and algorithmic thinking.',
    status: 'locked' as const,
    progress: 0,
    estimatedTime: '2-3 weeks',
    modules: [
      { name: 'File System Implementation', completed: false },
      { name: 'Search Engine Algorithm', completed: false },
      { name: 'Social Network Graph', completed: false },
      { name: 'Cache System Design', completed: false },
    ],
  },
  {
    id: 5,
    title: 'Interview Prep',
    description: 'Mock interviews & tips',
    fullDescription: 'Prepare for technical interviews with mock sessions, behavioral questions, system design basics, and interview strategies.',
    status: 'locked' as const,
    progress: 0,
    estimatedTime: '2-3 weeks',
    modules: [
      { name: 'Mock Coding Interviews', completed: false },
      { name: 'Behavioral Questions', completed: false },
      { name: 'System Design Basics', completed: false },
      { name: 'Interview Strategies', completed: false },
    ],
  },
];

export function LearningPath() {
  const [selectedStage, setSelectedStage] = useState<typeof pathStages[0] | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleStageClick = (stage: typeof pathStages[0]) => {
    setSelectedStage(stage);
    setShowModal(true);
  };

  const handleStartStage = () => {
    setShowModal(false);
    if (selectedStage) {
      alert(`Starting ${selectedStage.title}!\n\nYou'll be redirected to the learning content...`);
    }
  };

  return (
    <BackgroundPattern variant="default">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl text-white mb-2">
            Your <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Learning Path</span>
          </h1>
          <p className="text-gray-300 text-lg">Visual roadmap to placement success</p>
        </div>

        {/* Path Visualization */}
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-500 via-blue-500 to-gray-300" />

          {/* Path Stages */}
          <div className="space-y-8">
            {pathStages.map((stage, index) => {
              const isCompleted = stage.status === 'completed';
              const isActive = stage.status === 'active';
              const isLocked = stage.status === 'locked';

              return (
                <div key={stage.id} className="relative">
                  {/* Stage Marker */}
                  <div className="absolute left-0 w-16 h-16 flex items-center justify-center">
                    <button
                      onClick={() => !isLocked && handleStageClick(stage)}
                      disabled={isLocked}
                      className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
                        isCompleted
                          ? 'bg-gradient-to-br from-green-500 to-emerald-600 shadow-green-500/40 hover:scale-110 cursor-pointer'
                          : isActive
                          ? 'bg-gradient-to-br from-blue-600 to-purple-600 shadow-blue-500/40 ring-4 ring-blue-100 hover:scale-110 cursor-pointer'
                          : 'bg-gray-300 shadow-gray-300/40 cursor-not-allowed'
                      }`}
                      title={isLocked ? 'Complete previous modules to unlock' : `View ${stage.title} details`}
                    >
                      {isCompleted ? (
                        <Check className="w-8 h-8 text-white" />
                      ) : isActive ? (
                        <Circle className="w-8 h-8 text-white fill-white" />
                      ) : (
                        <Lock className="w-6 h-6 text-white" />
                      )}
                    </button>
                  </div>

                  {/* Stage Card */}
                  <div className="ml-24">
                    <button
                      onClick={() => !isLocked && handleStageClick(stage)}
                      disabled={isLocked}
                      className={`w-full text-left bg-white/70 backdrop-blur-xl rounded-2xl p-6 border transition-all duration-300 shadow-lg shadow-gray-900/5 ${
                        isCompleted
                          ? 'border-green-300/50 bg-gradient-to-r from-green-50 to-emerald-50 hover:shadow-xl cursor-pointer'
                          : isActive
                          ? 'border-blue-300/50 ring-2 ring-blue-100 hover:shadow-xl cursor-pointer'
                          : 'border-gray-200 opacity-60 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-2xl text-gray-900 mb-1">{stage.title}</h3>
                          <p className="text-gray-600">{stage.description}</p>
                        </div>
                        {isActive && (
                          <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs px-3 py-1.5 rounded-full shadow-lg shadow-blue-500/30">
                            In Progress
                          </span>
                        )}
                        {isCompleted && (
                          <span className="bg-green-100 text-green-700 text-xs px-3 py-1.5 rounded-full border border-green-200">
                            ✓ Completed
                          </span>
                        )}
                        {isLocked && (
                          <span className="bg-gray-100 text-gray-500 text-xs px-3 py-1.5 rounded-full border border-gray-200">
                            🔒 Locked
                          </span>
                        )}
                      </div>

                      {/* Progress Bar */}
                      {!isLocked && (
                        <div className="mt-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-600">Progress</span>
                            <span className="text-sm text-gray-900">{stage.progress}%</span>
                          </div>
                          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-1000 ${
                                isCompleted
                                  ? 'bg-gradient-to-r from-green-500 to-emerald-600'
                                  : 'bg-gradient-to-r from-blue-600 to-purple-600'
                              }`}
                              style={{ width: `${stage.progress}%` }}
                            />
                          </div>
                        </div>
                      )}

                      {!isLocked && (
                        <p className="mt-3 text-sm text-gray-500">
                          Click to view details and {isActive ? 'continue' : isCompleted ? 'review' : 'start'}
                        </p>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Motivational Message */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200/50 rounded-2xl p-6 backdrop-blur-sm shadow-lg">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/30">
              <span className="text-2xl">🚀</span>
            </div>
            <div>
              <h3 className="text-gray-900 mb-1">You're making great progress!</h3>
              <p className="text-gray-700">
                You're currently in the Practice phase. Keep solving problems daily, and you'll be ready for Advanced Topics soon!
              </p>
            </div>
          </div>
        </div>

        {/* Topic Detail Modal */}
        {selectedStage && (
          <TopicDetailModal
            isOpen={showModal}
            onClose={() => setShowModal(false)}
            topic={{
              title: selectedStage.title,
              description: selectedStage.fullDescription,
              progress: selectedStage.progress,
              status: selectedStage.status,
              estimatedTime: selectedStage.estimatedTime,
              modules: selectedStage.modules,
            }}
            onStart={handleStartStage}
          />
        )}
      </div>
    </BackgroundPattern>
  );
}