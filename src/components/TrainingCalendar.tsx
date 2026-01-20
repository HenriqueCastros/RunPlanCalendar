import React, { useState } from 'react';
import { useTraining } from '@/context/TrainingContext';
import { Workout } from '@/types/workout';
import { WorkoutBadge } from './WorkoutBadge';
import { WorkoutDetailModal } from './WorkoutDetailModal';
import { CelebrationModal } from './CelebrationModal';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  addMonths,
  subMonths,
  getDay,
} from 'date-fns';
import { cn } from '@/lib/utils';

export const TrainingCalendar: React.FC = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebratedWorkout, setCelebratedWorkout] = useState<string>('');

  const { getWorkoutsForDate, completeWorkout } = useTraining();

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const startDay = getDay(monthStart);
  const paddingDays = Array.from({ length: startDay }, (_, i) => i);

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const handleDayClick = (date: Date) => {
    const workouts = getWorkoutsForDate(date);
    if (workouts.length > 0) {
      setSelectedWorkout(workouts[0]);
      setShowDetail(true);
    }
  };

  const handleComplete = (workoutId: string) => {
    const workout = selectedWorkout;
    completeWorkout(workoutId);
    setCelebratedWorkout(workout?.title || '');
    setShowDetail(false);
    setTimeout(() => setShowCelebration(true), 300);
  };

  return (
    <div className="bg-card rounded-2xl shadow-sm border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">
          {format(currentMonth, 'MMMM yyyy')}
        </h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center text-sm font-medium text-muted-foreground py-2"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {paddingDays.map((_, i) => (
          <div key={`padding-${i}`} className="aspect-square" />
        ))}

        {days.map((day) => {
          const workouts = getWorkoutsForDate(day);
          const hasWorkout = workouts.length > 0;
          const workout = workouts[0];
          const isCompleted = workout?.completed;

          return (
            <button
              key={day.toISOString()}
              onClick={() => handleDayClick(day)}
              disabled={!hasWorkout}
              className={cn(
                'aspect-square p-1 rounded-lg transition-all duration-200 relative flex flex-col items-center justify-center gap-1',
                !isSameMonth(day, currentMonth) && 'opacity-30',
                isToday(day) && 'ring-2 ring-primary ring-offset-2',
                hasWorkout && 'hover:bg-muted cursor-pointer',
                !hasWorkout && 'cursor-default'
              )}
            >
              <span
                className={cn(
                  'text-sm font-medium',
                  isToday(day) && 'text-primary font-bold'
                )}
              >
                {format(day, 'd')}
              </span>

              {hasWorkout && (
                <div className="relative">
                  <WorkoutBadge type={workout.type} className="text-[10px] px-1.5 py-0" />
                  {isCompleted && (
                    <CheckCircle2 className="absolute -top-1 -right-1 w-3 h-3 text-[hsl(var(--success))] bg-card rounded-full" />
                  )}
                </div>
              )}
            </button>
          );
        })}
      </div>

      <WorkoutDetailModal
        workout={selectedWorkout}
        open={showDetail}
        onClose={() => setShowDetail(false)}
        onComplete={handleComplete}
      />

      <CelebrationModal
        open={showCelebration}
        onClose={() => setShowCelebration(false)}
        workoutTitle={celebratedWorkout}
      />
    </div>
  );
};
