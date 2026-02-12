import React from 'react';
import { X, PlayCircle, CheckCircle, Lock, BookOpen, Clock, Target } from 'lucide-react';

interface TopicDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  topic: {
    title: string;
    description: string;
    progress: number;
    status: 'completed' | 'active' | 'locked';
    estimatedTime: string;
    modules: { name: string; completed: boolean }[];
  };
  onStart: () => void;
}

export function TopicDetailModal({ isOpen, onClose, topic, onStart }: TopicDetailModalProps) {
  if (!isOpen) return null;

  const nextModule = topic.modules.find(m => !m.completed);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/50 animate-slideUp">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-3xl">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-all duration-200"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-start gap-4">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
              topic.status === 'completed' ? 'bg-green-500' :
              topic.status === 'active' ? 'bg-blue-500' :
              'bg-gray-400'
            }`}>
              {topic.status === 'completed' ? <CheckCircle className="w-8 h-8" /> :
               topic.status === 'active' ? <PlayCircle className="w-8 h-8" /> :
               <Lock className="w-8 h-8" />}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl mb-1">{topic.title}</h2>
              <div className="flex items-center gap-4 text-sm text-white/80">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {topic.estimatedTime}
                </span>
                <span className="flex items-center gap-1">
                  <Target className="w-4 h-4" />
                  {topic.progress}% Complete
                </span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 bg-white/20 rounded-full h-3 overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${topic.progress}%` }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Description */}
          <div className="mb-6">
            <h3 className="text-lg text-gray-900 mb-2 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              About This Topic
            </h3>
            <p className="text-gray-600 leading-relaxed">{topic.description}</p>
          </div>

          {/* Modules */}
          <div className="mb-6">
            <h3 className="text-lg text-gray-900 mb-3">Learning Modules</h3>
            <div className="space-y-2">
              {topic.modules.map((module, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all duration-200 ${
                    module.completed
                      ? 'bg-green-50 border-green-200'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    module.completed ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
                  }`}>
                    {module.completed ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <span className="text-sm">{index + 1}</span>
                    )}
                  </div>
                  <span className={module.completed ? 'text-gray-600 line-through' : 'text-gray-900'}>
                    {module.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            {topic.status === 'locked' ? (
              <button
                disabled
                className="flex-1 bg-gray-300 text-gray-500 py-4 rounded-xl cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Lock className="w-5 h-5" />
                Locked - Complete Previous Module
              </button>
            ) : (
              <>
                <button
                  onClick={onStart}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 flex items-center justify-center gap-2 group"
                >
                  <PlayCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  {topic.progress === 0 ? 'Start Learning' : 
                   topic.progress === 100 ? 'Review' : 
                   `Continue: ${nextModule?.name || 'Next Module'}`}
                </button>
                <button
                  onClick={onClose}
                  className="px-6 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all duration-200"
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
