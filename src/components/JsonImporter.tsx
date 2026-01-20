import React, { useCallback, useState } from 'react';
import { useTraining } from '@/context/TrainingContext';
import { TrainingProgram } from '@/types/workout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Upload, FileJson, AlertCircle, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

const sampleProgram: TrainingProgram = {
  programName: "5K Training Plan",
  athleteName: "Runner",
  startDate: "2026-01-20",
  workouts: [
    { 
      id: "1", 
      date: "2026-01-20", 
      title: "Easy Run", 
      description: "Light jog to warm up your legs", 
      type: "easy", 
      steps: [
        { type: "run", distance: 3, pace: "easy" }
      ]
    },
    { id: "2", date: "2026-01-21", title: "Rest Day", description: "Recovery and stretching", type: "rest" },
    { 
      id: "3", 
      date: "2026-01-22", 
      title: "Tempo Run", 
      description: "Moderate pace with focus on form", 
      type: "tempo", 
      steps: [
        { type: "run", distance: 4, pace: "moderate" }
      ]
    },
    { 
      id: "4", 
      date: "2026-01-23", 
      title: "Easy Run", 
      description: "Light recovery run", 
      type: "easy", 
      steps: [
        { type: "run", distance: 3, pace: "easy" }
      ]
    },
    { 
      id: "5", 
      date: "2026-01-24", 
      title: "Interval Training", 
      description: "Mixed intervals with walk/run", 
      type: "interval", 
      steps: [
        { type: "run", distance: 1, pace: "easy", description: "Warmup" },
        { reps: 3, segments: [
          { type: "walk", duration: 30 },
          { type: "run", duration: 30, pace: "hard" }
        ]},
        { type: "rest", duration: 60 },
        { reps: 5, segments: [
          { type: "walk", duration: 30 },
          { type: "run", duration: 30, pace: "hard" }
        ]},
        { type: "run", distance: 1, pace: "easy", description: "Cooldown" }
      ],
      notes: "Focus on maintaining consistent pace across all intervals" 
    },
    { id: "6", date: "2026-01-25", title: "Rest Day", description: "Active recovery - light stretching", type: "rest" },
    { 
      id: "7", 
      date: "2026-01-26", 
      title: "Long Run", 
      description: "Steady pace, focus on endurance", 
      type: "long", 
      steps: [
        { type: "run", distance: 8, pace: "easy" }
      ]
    },
    { 
      id: "8", 
      date: "2026-01-27", 
      title: "Easy Run", 
      description: "Recovery jog", 
      type: "easy", 
      steps: [
        { type: "jog", distance: 3, pace: "easy" }
      ]
    },
    { 
      id: "9", 
      date: "2026-01-28", 
      title: "Tempo Run", 
      description: "Comfortably hard pace", 
      type: "tempo", 
      steps: [
        { type: "run", distance: 1, pace: "easy", description: "Warmup" },
        { type: "run", distance: 3, pace: "moderate" },
        { type: "run", distance: 1, pace: "easy", description: "Cooldown" }
      ]
    },
    { id: "10", date: "2026-01-29", title: "Rest Day", description: "Rest and hydrate", type: "rest" },
    { 
      id: "11", 
      date: "2026-01-30", 
      title: "Interval Training", 
      description: "Sprint intervals", 
      type: "interval", 
      steps: [
        { type: "jog", distance: 1, pace: "easy", description: "Warmup" },
        { reps: 8, segments: [
          { type: "sprint", distance: 0.2, pace: "sprint" },
          { type: "walk", duration: 60 }
        ]},
        { type: "jog", distance: 1, pace: "easy", description: "Cooldown" }
      ]
    },
    { 
      id: "12", 
      date: "2026-01-31", 
      title: "Easy Run", 
      description: "Light jog", 
      type: "easy", 
      steps: [
        { type: "run", distance: 3, pace: "easy" }
      ]
    },
    { 
      id: "13", 
      date: "2026-02-01", 
      title: "Long Run", 
      description: "Build endurance", 
      type: "long", 
      steps: [
        { type: "run", distance: 10, pace: "easy" }
      ]
    },
    { 
      id: "14", 
      date: "2026-02-02", 
      title: "Race Day 5K", 
      description: "Give it your all!", 
      type: "tempo", 
      steps: [
        { type: "run", distance: 5, pace: "hard" }
      ],
      notes: "Taper properly before race day" 
    },
  ],
};

interface JsonImporterProps {
  onImportSuccess?: () => void;
}

export const JsonImporter: React.FC<JsonImporterProps> = ({ onImportSuccess }) => {
  const [jsonInput, setJsonInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { importProgram } = useTraining();

  const handleImport = useCallback(() => {
    setError(null);
    try {
      const parsed = JSON.parse(jsonInput) as TrainingProgram;
      
      if (!parsed.programName || !parsed.workouts || !Array.isArray(parsed.workouts)) {
        throw new Error('Invalid format: must include programName and workouts array');
      }

      importProgram(parsed);
      toast.success('Training program imported successfully!');
      setJsonInput('');
      onImportSuccess?.();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Invalid JSON format');
    }
  }, [jsonInput, importProgram, onImportSuccess]);

  const handleLoadSample = useCallback(() => {
    setJsonInput(JSON.stringify(sampleProgram, null, 2));
    setError(null);
  }, []);

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setJsonInput(content);
      setError(null);
    };
    reader.readAsText(file);
  }, []);

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
          <FileJson className="w-10 h-10 text-primary" />
        </div>
        <CardTitle className="text-2xl">Import Training Program</CardTitle>
        <CardDescription>
          Paste your JSON training schedule or upload a file to get started
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" asChild>
            <label className="cursor-pointer">
              <Upload className="w-4 h-4 mr-2" />
              Upload File
              <input
                type="file"
                accept=".json"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </Button>
          <Button variant="outline" className="flex-1" onClick={handleLoadSample}>
            <Sparkles className="w-4 h-4 mr-2" />
            Load Sample
          </Button>
        </div>

        <Textarea
          placeholder={`{
  "programName": "5K Training Plan",
  "workouts": [{
    "id": "1",
    "date": "2026-01-20",
    "title": "Interval Training",
    "type": "interval",
    "steps": [
      { "type": "run", "distance": 1, "pace": "easy" },
      { "reps": 3, "segments": [
        { "type": "walk", "duration": 30 },
        { "type": "run", "duration": 30, "pace": "hard" }
      ]},
      { "type": "rest", "duration": 60 },
      { "type": "run", "distance": 1, "pace": "easy" }
    ]
  }]
}`}
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          className="min-h-[250px] font-mono text-sm"
        />

        {error && (
          <div className="flex items-center gap-2 text-destructive text-sm">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}

        <Button
          onClick={handleImport}
          disabled={!jsonInput.trim()}
          className="w-full"
          size="lg"
        >
          Import Program
        </Button>
      </CardContent>
    </Card>
  );
};
