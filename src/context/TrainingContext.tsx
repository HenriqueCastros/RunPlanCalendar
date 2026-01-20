import React, { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import { Workout, TrainingProgram, ProgramMetrics, calculateTotalDistance } from '@/types/workout';

const STORAGE_KEY = 'runtracker-program';

interface StoredProgram {
  programName: string;
  workouts: Workout[];
}

const loadFromStorage = (): StoredProgram | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to load from localStorage:', e);
  }
  return null;
};

const saveToStorage = (data: StoredProgram) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
};

interface TrainingContextType {
  programName: string;
  workouts: Workout[];
  importProgram: (program: TrainingProgram) => void;
  completeWorkout: (workoutId: string) => void;
  getWorkoutsForDate: (date: Date) => Workout[];
  metrics: ProgramMetrics;
  hasProgram: boolean;
  clearProgram: () => void;
}

const TrainingContext = createContext<TrainingContextType | undefined>(undefined);

export const TrainingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [programName, setProgramName] = useState<string>(() => {
    const stored = loadFromStorage();
    return stored?.programName || '';
  });
  const [workouts, setWorkouts] = useState<Workout[]>(() => {
    const stored = loadFromStorage();
    return stored?.workouts || [];
  });

  // Persist to localStorage whenever data changes
  useEffect(() => {
    if (programName || workouts.length > 0) {
      saveToStorage({ programName, workouts });
    }
  }, [programName, workouts]);

  const importProgram = useCallback((program: TrainingProgram) => {
    setProgramName(program.programName);
    const workoutsWithCompletion: Workout[] = program.workouts.map((w) => ({
      ...w,
      completed: false,
    }));
    setWorkouts(workoutsWithCompletion);
  }, []);

  const clearProgram = useCallback(() => {
    setProgramName('');
    setWorkouts([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const completeWorkout = useCallback((workoutId: string) => {
    setWorkouts((prev) =>
      prev.map((w) => (w.id === workoutId ? { ...w, completed: true } : w))
    );
  }, []);

  const getWorkoutsForDate = useCallback(
    (date: Date): Workout[] => {
      const dateStr = date.toISOString().split('T')[0];
      return workouts.filter((w) => w.date === dateStr);
    },
    [workouts]
  );

  const metrics = useMemo((): ProgramMetrics => {
    const totalWorkouts = workouts.filter(w => w.type !== 'rest').length;
    const completedWorkouts = workouts.filter((w) => w.completed && w.type !== 'rest').length;
    const remainingWorkouts = totalWorkouts - completedWorkouts;
    const completionPercentage = totalWorkouts > 0 ? (completedWorkouts / totalWorkouts) * 100 : 0;
    
    // Calculate distance from steps or legacy distance field
    const getWorkoutDistance = (w: Workout): number => {
      if (w.steps && w.steps.length > 0) {
        return calculateTotalDistance(w.steps);
      }
      return w.distance || 0;
    };
    
    const totalDistance = workouts.reduce((acc, w) => acc + getWorkoutDistance(w), 0);
    const completedDistance = workouts
      .filter((w) => w.completed)
      .reduce((acc, w) => acc + getWorkoutDistance(w), 0);

    const today = new Date().toISOString().split('T')[0];
    const upcomingWorkout = workouts
      .filter((w) => !w.completed && w.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date))[0] || null;

    return {
      totalWorkouts,
      completedWorkouts,
      remainingWorkouts,
      completionPercentage,
      totalDistance,
      completedDistance,
      upcomingWorkout,
    };
  }, [workouts]);

  const hasProgram = workouts.length > 0;

  return (
    <TrainingContext.Provider
      value={{
        programName,
        workouts,
        importProgram,
        completeWorkout,
        getWorkoutsForDate,
        metrics,
        hasProgram,
        clearProgram,
      }}
    >
      {children}
    </TrainingContext.Provider>
  );
};

export const useTraining = () => {
  const context = useContext(TrainingContext);
  if (!context) {
    throw new Error('useTraining must be used within a TrainingProvider');
  }
  return context;
};
