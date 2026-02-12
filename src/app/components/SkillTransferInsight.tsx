import React from 'react';
import { Lightbulb, ArrowRight } from 'lucide-react';

export function SkillTransferInsight() {
  const insights = [
    {
      from: 'DSA Practice',
      to: 'System Design',
      connection: 'Your work on Graph Algorithms is improving your understanding of distributed systems architecture',
      strength: 'Strong',
    },
    {
      from: 'Coding Consistency',
      to: 'Problem Solving Speed',
      connection: 'Daily practice has increased your pattern recognition by 35%',
      strength: 'Moderate',
    },
  ];

  const currentInsight = insights[0];

  return (
    <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-6 border border-cyan-200 shadow-lg">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/30 flex-shrink-0">
          <Lightbulb className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <h4 className="text-gray-900">Skill Transfer Detected</h4>
            <span className="bg-cyan-600 text-white text-xs px-2 py-1 rounded-full">
              AI Insight
            </span>
          </div>
          
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white rounded-lg px-3 py-2 border border-cyan-200">
              <p className="text-gray-900 text-sm font-medium">{currentInsight.from}</p>
            </div>
            <ArrowRight className="w-5 h-5 text-cyan-600" />
            <div className="bg-white rounded-lg px-3 py-2 border border-cyan-200">
              <p className="text-gray-900 text-sm font-medium">{currentInsight.to}</p>
            </div>
          </div>

          <p className="text-gray-700 text-sm mb-3">
            {currentInsight.connection}
          </p>

          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-600">Transfer Strength:</span>
            <div className="flex-1 h-2 bg-cyan-200 rounded-full overflow-hidden max-w-32">
              <div className="h-full bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full" style={{ width: '75%' }} />
            </div>
            <span className="text-xs text-cyan-700 font-medium">{currentInsight.strength}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
