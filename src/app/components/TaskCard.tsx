import React from 'react';
import { Clock, ExternalLink, CheckCircle2, XCircle } from 'lucide-react';

export interface Task {
  id: string;
  timeSlot: string;
  title: string;
  resourceLink?: string;
  status: 'pending' | 'completed' | 'skipped';
}

interface TaskCardProps {
  task: Task;
  onComplete: (id: string) => void;
  onSkip: (id: string) => void;
}

export function TaskCard({ task, onComplete, onSkip }: TaskCardProps) {
  const isPending = task.status === 'pending';
  const isCompleted = task.status === 'completed';
  const isSkipped = task.status === 'skipped';

  return (
    <div
      className={`bg-white/70 backdrop-blur-xl border rounded-2xl p-5 transition-all duration-300 shadow-lg shadow-gray-900/5 ${
        isCompleted
          ? 'border-green-300/50 bg-gradient-to-r from-green-50 to-emerald-50 shadow-green-500/10'
          : isSkipped
          ? 'border-gray-200 bg-gray-50/50 opacity-60'
          : 'border-white/50 hover:border-blue-300/50 hover:shadow-xl hover:shadow-blue-500/10'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          {/* Time Slot */}
          <div className="flex items-center gap-2 text-gray-600 text-sm mb-3">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
              isCompleted ? 'bg-green-100' : 'bg-blue-100'
            }`}>
              <Clock className="w-4 h-4 text-gray-700" />
            </div>
            <span className="font-medium">{task.timeSlot}</span>
          </div>

          {/* Task Title */}
          <h3
            className={`text-lg mb-3 ${
              isSkipped ? 'line-through text-gray-500' : 'text-gray-900'
            }`}
          >
            {task.title}
          </h3>

          {/* Resource Link */}
          {task.resourceLink && (
            <a
              href={task.resourceLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-all duration-200 border border-blue-200/50"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Resource</span>
            </a>
          )}
        </div>

        {/* Status / Actions */}
        <div className="flex flex-col gap-2">
          {isPending && (
            <>
              <button
                onClick={() => onComplete(task.id)}
                className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-xl text-sm transition-all duration-200 shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/40"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Done</span>
              </button>
              <button
                onClick={() => onSkip(task.id)}
                className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-sm transition-all duration-200 border border-gray-200"
              >
                <XCircle className="w-4 h-4" />
                <span>Skip</span>
              </button>
            </>
          )}
          {isCompleted && (
            <div className="flex items-center gap-2 text-green-700 text-sm bg-green-100 px-4 py-2 rounded-xl border border-green-200">
              <CheckCircle2 className="w-4 h-4" />
              <span className="font-medium">Completed</span>
            </div>
          )}
          {isSkipped && (
            <div className="flex items-center gap-2 text-gray-500 text-sm bg-gray-100 px-4 py-2 rounded-xl border border-gray-200">
              <XCircle className="w-4 h-4" />
              <span>Skipped</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}