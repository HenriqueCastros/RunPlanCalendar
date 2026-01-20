import React from 'react';
import { WorkoutType } from '@/types/workout';
import { cn } from '@/lib/utils';

interface WorkoutBadgeProps {
  type: WorkoutType;
  className?: string;
}

const typeLabels: Record<WorkoutType, string> = {
  easy: 'Easy',
  tempo: 'Tempo',
  interval: 'Interval',
  long: 'Long Run',
  rest: 'Rest',
  steady: 'Steady',
  race: 'Race'
};

export const WorkoutBadge: React.FC<WorkoutBadgeProps> = ({ type, className }) => {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
        `workout-badge-${type}`,
        className
      )}
    >
      {typeLabels[type]}
    </span>
  );
};
