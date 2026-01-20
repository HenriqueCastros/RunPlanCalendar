import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { WorkoutBadge } from './WorkoutBadge';
import { WorkoutStepsDisplay } from './WorkoutStepsDisplay';
import { Workout, calculateTotalDistance, calculateTotalDuration, formatDuration } from '@/types/workout';
import { CheckCircle2, Clock, Route, Calendar } from 'lucide-react';
import { format, parseISO } from 'date-fns';

interface WorkoutDetailModalProps {
  workout: Workout | null;
  open: boolean;
  onClose: () => void;
  onComplete: (workoutId: string) => void;
}

export const WorkoutDetailModal: React.FC<WorkoutDetailModalProps> = ({
  workout,
  open,
  onClose,
  onComplete,
}) => {
  if (!workout) return null;

  const handleComplete = () => {
    onComplete(workout.id);
    onClose();
  };

  // Calculate totals from steps if available, otherwise use legacy fields
  const hasSteps = workout.steps && workout.steps.length > 0;
  const totalDistance = hasSteps 
    ? calculateTotalDistance(workout.steps!) 
    : workout.distance;
  const totalDurationSeconds = hasSteps 
    ? calculateTotalDuration(workout.steps!) 
    : undefined;
  const totalDurationMinutes = workout.duration;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <WorkoutBadge type={workout.type} />
            {workout.completed && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[hsl(var(--success))]">
                <CheckCircle2 className="w-4 h-4" />
                Completed
              </span>
            )}
          </div>
          <DialogTitle className="text-2xl">{workout.title}</DialogTitle>
          <DialogDescription className="text-base">
            {workout.description}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-4 py-4">
          <div className="flex flex-col items-center p-3 bg-muted rounded-lg">
            <Calendar className="w-5 h-5 text-muted-foreground mb-1" />
            <span className="text-sm font-medium">
              {format(parseISO(workout.date), 'MMM d')}
            </span>
            <span className="text-xs text-muted-foreground">Date</span>
          </div>

          {totalDistance && totalDistance > 0 && (
            <div className="flex flex-col items-center p-3 bg-muted rounded-lg">
              <Route className="w-5 h-5 text-muted-foreground mb-1" />
              <span className="text-sm font-medium">
                {totalDistance < 1 ? `${Math.round(totalDistance * 1000)}m` : `${totalDistance.toFixed(1)} km`}
              </span>
              <span className="text-xs text-muted-foreground">Distance</span>
            </div>
          )}

          {(totalDurationSeconds || totalDurationMinutes) && (
            <div className="flex flex-col items-center p-3 bg-muted rounded-lg">
              <Clock className="w-5 h-5 text-muted-foreground mb-1" />
              <span className="text-sm font-medium">
                {totalDurationSeconds 
                  ? formatDuration(totalDurationSeconds) 
                  : `${totalDurationMinutes} min`}
              </span>
              <span className="text-xs text-muted-foreground">Duration</span>
            </div>
          )}
        </div>

        {hasSteps && (
          <div className="bg-muted/30 rounded-lg p-4">
            <p className="text-sm font-medium mb-3">Workout Structure</p>
            <WorkoutStepsDisplay steps={workout.steps!} />
          </div>
        )}

        {workout.notes && (
          <div className="bg-muted/50 rounded-lg p-4">
            <p className="text-sm text-muted-foreground font-medium mb-1">Notes</p>
            <p className="text-sm">{workout.notes}</p>
          </div>
        )}

        {!workout.completed && workout.type !== 'rest' && (
          <Button
            onClick={handleComplete}
            className="w-full mt-4"
            size="lg"
          >
            <CheckCircle2 className="w-5 h-5 mr-2" />
            Mark as Completed
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
};
