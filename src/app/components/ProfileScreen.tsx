import React from 'react';
import { StudyDNAProfile } from './StudyDNAProfile';
import { TimeWarpProjection } from './TimeWarpProjection';
import { ExperimentMode } from './ExperimentMode';
import { BackgroundPattern } from './BackgroundPattern';

export function ProfileScreen({ userName }: { userName: string }) {
  return (
    <BackgroundPattern variant="default">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl text-white mb-2">
            {userName}'s <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Intelligence Profile</span>
          </h1>
          <p className="text-gray-300 text-lg">Personalized insights and experiments</p>
        </div>

        {/* Study DNA Profile */}
        <div className="mb-8">
          <StudyDNAProfile />
        </div>

        {/* Time Warp Projection */}
        <div className="mb-8">
          <TimeWarpProjection />
        </div>

        {/* Experiment Mode */}
        <div className="mb-8">
          <ExperimentMode />
        </div>
      </div>
    </BackgroundPattern>
  );
}