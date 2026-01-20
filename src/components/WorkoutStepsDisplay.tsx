import React from 'react';
import { WorkoutStep, isIntervalBlock, formatDuration, formatDistance } from '@/types/workout';
import { cn } from '@/lib/utils';
import { Repeat, Footprints, Timer, Pause } from 'lucide-react';

interface WorkoutStepsDisplayProps {
  steps: WorkoutStep[];
  className?: string;
}

const segmentTypeIcons: Record<string, React.ReactNode> = {
  run: <Footprints className="w-4 h-4" />,
  walk: <Footprints className="w-4 h-4" />,
  jog: <Footprints className="w-4 h-4" />,
  sprint: <Footprints className="w-4 h-4" />,
  rest: <Pause className="w-4 h-4" />,
};

const segmentTypeLabels: Record<string, string> = {
  run: 'Run',
  walk: 'Walk',
  jog: 'Jog',
  sprint: 'Sprint',
  rest: 'Rest',
};

const paceColors: Record<string, string> = {
  easy: 'text-[hsl(var(--success))]',
  moderate: 'text-[hsl(var(--tempo))]',
  hard: 'text-[hsl(var(--interval))]',
  sprint: 'text-destructive',
};

export const WorkoutStepsDisplay: React.FC<WorkoutStepsDisplayProps> = ({ steps, className }) => {
  const renderSegment = (segment: WorkoutStep, index: number, isNested = false) => {
    if (isIntervalBlock(segment)) {
      return (
        <div
          key={index}
          className={cn(
            'rounded-lg border bg-muted/30 p-3 space-y-2',
            !isNested && 'my-2'
          )}
        >
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Repeat className="w-4 h-4 text-primary" />
            <span>{segment.reps}x</span>
          </div>
          <div className="pl-4 border-l-2 border-primary/30 space-y-1">
            {segment.segments.map((seg, i) => renderSegment(seg, i, true))}
          </div>
        </div>
      );
    }

    const parts: string[] = [];
    
    if (segment.pace) {
      parts.push(segment.pace);
    }
    
    parts.push(segmentTypeLabels[segment.type] || segment.type);
    
    if (segment.distance) {
      parts.push(formatDistance(segment.distance));
    }
    
    if (segment.duration) {
      parts.push(formatDuration(segment.duration));
    }

    return (
      <div
        key={index}
        className={cn(
          'flex items-center gap-2 py-1.5 px-2 rounded-md',
          isNested ? 'bg-background/50' : 'bg-muted/50',
          segment.type === 'rest' && 'text-muted-foreground'
        )}
      >
        <span className={cn(
          'flex-shrink-0',
          segment.pace ? paceColors[segment.pace] : 'text-muted-foreground'
        )}>
          {segmentTypeIcons[segment.type]}
        </span>
        <span className="text-sm">
          <span className="font-medium capitalize">{parts.join(' ')}</span>
          {segment.description && (
            <span className="text-muted-foreground ml-1">- {segment.description}</span>
          )}
        </span>
      </div>
    );
  };

  return (
    <div className={cn('space-y-1', className)}>
      {steps.map((step, index) => (
        <div key={index} className="flex items-start gap-2">
          <span className="text-xs text-muted-foreground font-mono w-5 flex-shrink-0 pt-2">
            {index + 1}.
          </span>
          <div className="flex-1">
            {renderSegment(step, index)}
          </div>
        </div>
      ))}
    </div>
  );
};
