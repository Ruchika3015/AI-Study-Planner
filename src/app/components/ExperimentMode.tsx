import React, { useState, useEffect } from 'react';
import { Beaker, Play, CheckCircle2, Clock, TrendingUp, Target, Brain, Sparkles } from 'lucide-react';

export function ExperimentMode() {
  const [activeExperiment, setActiveExperiment] = useState<string | null>(null);
  const [experimentStatus, setExperimentStatus] = useState<'tracking' | 'loading' | 'complete'>('tracking');
  const [loadingMessage, setLoadingMessage] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const loadingMessages = [
    'Analyzing your focus patterns…',
    'Evaluating retention trends…',
    'Comparing morning vs evening performance…',
    'Processing cognitive load data…',
    'Calculating optimal study windows…',
  ];

  // Cycle through loading messages
  useEffect(() => {
    if (experimentStatus === 'loading') {
      const interval = setInterval(() => {
        setLoadingMessage((prev) => (prev + 1) % loadingMessages.length);
      }, 2000);

      // Complete the loading after 8 seconds
      const completeTimer = setTimeout(() => {
        setExperimentStatus('complete');
        setTimeout(() => setShowResults(true), 300);
      }, 8000);

      return () => {
        clearInterval(interval);
        clearTimeout(completeTimer);
      };
    }
  }, [experimentStatus]);

  const handleCompleteExperiment = () => {
    setExperimentStatus('loading');
  };

  const handleStartNewExperiment = (id: string) => {
    setActiveExperiment(id);
    setExperimentStatus('tracking');
    setShowResults(false);
  };

  const handleResetExperiment = () => {
    setActiveExperiment(null);
    setExperimentStatus('tracking');
    setShowResults(false);
    setLoadingMessage(0);
  };

  // Dynamic results based on experiment type
  const getExperimentResults = () => {
    const resultsMap: Record<string, any> = {
      'morning-vs-evening': {
        metrics: [
          { label: 'Focus Score', value: '82%', color: 'text-blue-600' },
          { label: 'Tasks Completed', value: '14', color: 'text-purple-600' },
          { label: 'Retention Rate', value: '88%', color: 'text-teal-600' },
        ],
        insight: 'You perform 18% better during evening sessions with focused 45-minute study blocks.',
        recommendation: '🌙 Evening Study',
      },
      'pomodoro-vs-deepwork': {
        metrics: [
          { label: 'Completion Rate', value: '91%', color: 'text-blue-600' },
          { label: 'Quality Score', value: '8.4/10', color: 'text-purple-600' },
          { label: 'Energy Levels', value: 'High', color: 'text-teal-600' },
        ],
        insight: 'Deep work sessions led to 23% higher quality scores with sustained energy throughout the day.',
        recommendation: '🎯 Deep Work',
      },
      'theory-first-vs-practice': {
        metrics: [
          { label: 'Understanding Depth', value: '85%', color: 'text-blue-600' },
          { label: 'Application Speed', value: '76%', color: 'text-purple-600' },
          { label: 'Confidence', value: '92%', color: 'text-teal-600' },
        ],
        insight: 'Starting with practice increased your confidence by 27% and improved long-term retention.',
        recommendation: '💪 Practice First',
      },
    };

    return resultsMap[activeExperiment || ''] || resultsMap['morning-vs-evening'];
  };

  const experiments = [
    {
      id: 'morning-vs-evening',
      title: 'Morning vs Evening Study',
      description: 'Test whether you\'re more productive in morning or evening sessions',
      duration: '7 days',
      metrics: ['Focus Score', 'Tasks Completed', 'Retention Rate'],
      icon: '🌅',
    },
    {
      id: 'pomodoro-vs-deepwork',
      title: 'Pomodoro vs Deep Work',
      description: 'Compare 25-min intervals vs 90-min deep focus sessions',
      duration: '5 days',
      metrics: ['Completion Rate', 'Quality Score', 'Energy Levels'],
      icon: '⏰',
    },
    {
      id: 'theory-first-vs-practice',
      title: 'Theory First vs Practice First',
      description: 'Discover if you learn better with theory-then-practice or vice versa',
      duration: '6 days',
      metrics: ['Understanding Depth', 'Application Speed', 'Confidence'],
      icon: '📚',
    },
  ];

  const currentExperiment = experiments.find((e) => e.id === activeExperiment);

  return (
    <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/50 shadow-lg">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/30">
          <Beaker className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-gray-900 text-lg">Experiment Mode</h3>
          <p className="text-gray-600 text-sm">Discover what works best for you</p>
        </div>
      </div>

      {activeExperiment ? (
        // Active Experiment View
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-5 border border-teal-200">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">
                  {currentExperiment?.icon}
                </span>
                <div>
                  <h4 className="text-gray-900 font-medium">
                    {currentExperiment?.title}
                  </h4>
                  <p className="text-teal-700 text-sm">
                    {experimentStatus === 'complete' ? 'Experiment complete' : 'Experiment in progress'}
                  </p>
                </div>
              </div>
              {experimentStatus === 'complete' ? (
                <div className="bg-green-600 text-white px-3 py-1 rounded-full text-xs flex items-center gap-1.5 shadow-lg shadow-green-500/30 animate-fadeIn">
                  <CheckCircle2 className="w-3 h-3" />
                  Experiment Complete
                </div>
              ) : (
                <div className="bg-teal-600 text-white px-3 py-1 rounded-full text-xs flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Day 3 of 7
                </div>
              )}
            </div>

            {experimentStatus !== 'complete' && (
              <div className="mb-4">
                <div className="h-2 bg-teal-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-teal-600 to-cyan-600 rounded-full transition-all duration-500" 
                    style={{ width: experimentStatus === 'loading' ? '100%' : '43%' }} 
                  />
                </div>
              </div>
            )}

            {/* Metrics Section */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              {experimentStatus === 'loading' ? (
                // Loading State with Shimmer
                currentExperiment?.metrics.map((metric, index) => (
                  <div key={metric} className="bg-white rounded-lg p-3 border border-teal-100 relative overflow-hidden">
                    <p className="text-xs text-gray-600 mb-1">{metric}</p>
                    <div className="flex items-center gap-2">
                      <Brain className="w-4 h-4 text-teal-600 animate-pulse" />
                      <p className="text-sm text-teal-600 animate-pulse">Computing...</p>
                    </div>
                    {/* Shimmer Effect */}
                    <div 
                      className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent animate-shimmer"
                      style={{ animationDelay: `${index * 0.3}s` }} 
                    />
                  </div>
                ))
              ) : experimentStatus === 'complete' && showResults ? (
                // Complete State with Results - Fade In Animation
                getExperimentResults().metrics.map((metric, index) => (
                  <div 
                    key={metric.label} 
                    className="bg-white rounded-lg p-3 border border-teal-100 hover:border-teal-300 transition-all duration-300 hover:shadow-lg animate-fadeIn"
                    style={{ animationDelay: `${index * 0.15}s` }}
                  >
                    <p className="text-xs text-gray-600 mb-1">{metric.label}</p>
                    <p className={`text-2xl font-semibold ${metric.color}`}>{metric.value}</p>
                  </div>
                ))
              ) : (
                // Tracking State
                currentExperiment?.metrics.map((metric) => (
                  <div key={metric} className="bg-white rounded-lg p-3 border border-teal-100">
                    <p className="text-xs text-gray-600 mb-1">{metric}</p>
                    <p className="text-lg text-gray-400">Tracking...</p>
                  </div>
                ))
              )}
            </div>

            {/* AI Loading Message */}
            {experimentStatus === 'loading' && (
              <div className="mb-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 border border-purple-200 animate-fadeIn">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-purple-600 animate-pulse" />
                  <p className="text-gray-800 text-sm font-medium">
                    {loadingMessages[loadingMessage]}
                  </p>
                </div>
                {/* Animated Progress Dots */}
                <div className="flex gap-1.5 mt-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                  <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            )}

            {/* AI Insight Summary - Only show when complete */}
            {experimentStatus === 'complete' && showResults && (
              <div className="mb-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-200 animate-fadeIn" style={{ animationDelay: '0.5s' }}>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/30">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h5 className="text-gray-900 font-medium mb-1 flex items-center gap-2">
                      AI Insight
                      <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs px-2 py-0.5 rounded-full">
                        Personalized
                      </span>
                    </h5>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {getExperimentResults().insight}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Recommended Approach Badge - Only show when complete */}
            {experimentStatus === 'complete' && showResults && (
              <div className="mb-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200 animate-fadeIn" style={{ animationDelay: '0.7s' }}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-green-600" />
                    <span className="text-gray-800 text-sm font-medium">Recommended Approach:</span>
                  </div>
                  <span className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-1.5 rounded-full text-sm font-medium shadow-lg shadow-green-500/30">
                    {getExperimentResults().recommendation}
                  </span>
                </div>
              </div>
            )}

            {/* Action Button */}
            {experimentStatus === 'complete' ? (
              <button
                onClick={handleResetExperiment}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 flex items-center justify-center gap-2 group"
              >
                <TrendingUp className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Start New Experiment
              </button>
            ) : (
              <button
                onClick={handleCompleteExperiment}
                disabled={experimentStatus === 'loading'}
                className={`w-full py-3 rounded-xl transition-all duration-200 shadow-lg flex items-center justify-center gap-2 ${
                  experimentStatus === 'loading'
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-500/40'
                }`}
              >
                {experimentStatus === 'loading' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                    Analyzing Results...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    Complete Early & View Results
                  </>
                )}
              </button>
            )}
          </div>

          {/* Bottom Tip - Only show during tracking */}
          {experimentStatus === 'tracking' && (
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <p className="text-gray-800 text-sm">
                💡 Keep following your plan as usual. I'm tracking patterns in the background and will share insights when the experiment completes!
              </p>
            </div>
          )}
        </div>
      ) : (
        // Experiment Selection View
        <div className="space-y-3">
          {experiments.map((experiment) => (
            <div
              key={experiment.id}
              className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-5 border border-gray-200 hover:border-teal-300 hover:shadow-lg transition-all duration-200 cursor-pointer group"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-200">
                  {experiment.icon}
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900 mb-1">{experiment.title}</h4>
                  <p className="text-gray-600 text-sm mb-3">{experiment.description}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-teal-600 flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {experiment.duration}
                    </span>
                    <span className="text-gray-500">
                      {experiment.metrics.length} metrics tracked
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleStartNewExperiment(experiment.id)}
                  className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white px-4 py-2 rounded-xl transition-all duration-200 shadow-lg shadow-teal-500/30 flex items-center gap-2 opacity-0 group-hover:opacity-100"
                >
                  <Play className="w-4 h-4" />
                  Start
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {!activeExperiment && (
        <div className="mt-4 bg-purple-50 rounded-xl p-4 border border-purple-100">
          <p className="text-gray-800 text-sm">
            🧪 <strong>Advanced Feature:</strong> Experiments help you scientifically discover your optimal learning patterns. Each experiment runs for a few days and provides data-driven insights.
          </p>
        </div>
      )}
    </div>
  );
}