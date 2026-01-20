export type WorkoutType = 'easy' | 'tempo' | 'interval' | 'long' | 'rest' | 'steady' | 'race';

export type SegmentType = 'run' | 'walk' | 'rest' | 'jog' | 'sprint';
export type Pace = 'easy' | 'moderate' | 'hard' | 'sprint';

export interface WorkoutSegment {
  type: SegmentType;
  duration?: number; // in seconds
  distance?: number; // in km
  pace?: Pace;
  description?: string;
}

export interface IntervalBlock {
  reps: number;
  segments: WorkoutSegment[];
}

export type WorkoutStep = WorkoutSegment | IntervalBlock;

export function isIntervalBlock(step: WorkoutStep): step is IntervalBlock {
  return 'reps' in step && 'segments' in step;
}

export interface Workout {
  id: string;
  date: string;
  title: string;
  description: string;
  type: WorkoutType;
  steps?: WorkoutStep[];
  // Legacy fields for backward compatibility
  distance?: number;
  duration?: number;
  notes?: string;
  completed: boolean;
}

export interface TrainingProgram {
  programName: string;
  athleteName?: string;
  startDate: string;
  endDate?: string;
  workouts: Omit<Workout, 'completed'>[];
}

export interface ProgramMetrics {
  totalWorkouts: number;
  completedWorkouts: number;
  remainingWorkouts: number;
  completionPercentage: number;
  totalDistance: number;
  completedDistance: number;
  upcomingWorkout: Workout | null;
}

// Helper function to format duration
export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
}

// Helper function to format distance
export function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)}m`;
  return `${km}km`;
}

// Helper to calculate total estimated distance from steps
export function calculateTotalDistance(steps: WorkoutStep[]): number {
  return steps.reduce((total, step) => {
    if (isIntervalBlock(step)) {
      const blockDistance = step.segments.reduce((sum, seg) => sum + (seg.distance || 0), 0);
      return total + blockDistance * step.reps;
    }
    return total + (step.distance || 0);
  }, 0);
}

// Helper to calculate total estimated duration from steps
export function calculateTotalDuration(steps: WorkoutStep[]): number {
  return steps.reduce((total, step) => {
    if (isIntervalBlock(step)) {
      const blockDuration = step.segments.reduce((sum, seg) => sum + (seg.duration || 0), 0);
      return total + blockDuration * step.reps;
    }
    return total + (step.duration || 0);
  }, 0);
}
