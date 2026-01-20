import React from 'react';
import { useTraining } from '@/context/TrainingContext';
import { MetricsCard } from './MetricsCard';
import { ProgressRing } from './ProgressRing';
import { WorkoutBadge } from './WorkoutBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, CheckCircle2, Calendar, Route, Flame } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export const MetricsDashboard: React.FC = () => {
  const { metrics, programName } = useTraining();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{programName}</h1>
          <p className="text-muted-foreground">Track your progress</p>
        </div>
        <ProgressRing progress={metrics.completionPercentage} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricsCard
          title="Completed"
          value={metrics.completedWorkouts}
          subtitle={`of ${metrics.totalWorkouts} workouts`}
          icon={<CheckCircle2 className="w-6 h-6" />}
        />
        <MetricsCard
          title="Remaining"
          value={metrics.remainingWorkouts}
          subtitle="workouts to go"
          icon={<Target className="w-6 h-6" />}
        />
        <MetricsCard
          title="Distance"
          value={`${metrics.completedDistance} km`}
          subtitle={`of ${metrics.totalDistance} km total`}
          icon={<Route className="w-6 h-6" />}
        />
        <MetricsCard
          title="Streak"
          value={metrics.completedWorkouts}
          subtitle="workouts completed"
          icon={<Flame className="w-6 h-6" />}
          highlight
        />
      </div>

      {metrics.upcomingWorkout && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Calendar className="w-5 h-5 text-primary" />
              Next Workout
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-lg">{metrics.upcomingWorkout.title}</p>
                <p className="text-muted-foreground text-sm">
                  {format(parseISO(metrics.upcomingWorkout.date), 'EEEE, MMMM d')}
                </p>
              </div>
              <WorkoutBadge type={metrics.upcomingWorkout.type} />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
