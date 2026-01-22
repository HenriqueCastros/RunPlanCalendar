import React, { useCallback, useState } from 'react';
import { useTraining } from '@/context/TrainingContext';
import { TrainingProgram } from '@/types/workout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Upload, FileJson, AlertCircle, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

const sampleProgram = {
  "programName": "Sedentary to 5K: 8-Week Build",
  "goal": "5K in 35-40 minutes",
  "workouts": [
    {
      "id": "1",
      "date": "2026-01-14",
      "title": "Week 1 - Session 1",
      "type": "interval",
      "distance": 0,
      "steps": [
        {
          "reps": 6,
          "segments": [
            { "type": "run", "duration": 60, "pace": "easy" },
            { "type": "walk", "duration": 120 }
          ]
        }
      ]
    },
    {
      "id": "2",
      "date": "2026-01-16",
      "title": "Week 1 - Session 2",
      "type": "interval",
      "steps": [
        {
          "reps": 6,
          "segments": [
            { "type": "run", "duration": 60, "pace": "easy" },
            { "type": "walk", "duration": 120 }
          ]
        }
      ]
    },
    {
      "id": "3",
      "date": "2026-01-18",
      "title": "Week 1 - Session 3",
      "type": "interval",
      "steps": [
        {
          "reps": 8,
          "segments": [
            { "type": "run", "duration": 60, "pace": "easy" },
            { "type": "walk", "duration": 120 }
          ]
        }
      ]
    },
    {
      "id": "4",
      "date": "2026-01-21",
      "title": "Week 2 - Session 1",
      "type": "interval",
      "steps": [
        {
          "reps": 5,
          "segments": [
            { "type": "run", "duration": 120, "pace": "easy" },
            { "type": "walk", "duration": 120 }
          ]
        }
      ]
    },
    {
      "id": "5",
      "date": "2026-01-23",
      "title": "Week 2 - Session 2",
      "type": "interval",
      "steps": [
        {
          "reps": 5,
          "segments": [
            { "type": "run", "duration": 120, "pace": "easy" },
            { "type": "walk", "duration": 120 }
          ]
        }
      ]
    },
    {
      "id": "6",
      "date": "2026-01-25",
      "title": "Week 2 - Session 3",
      "type": "interval",
      "steps": [
        {
          "reps": 6,
          "segments": [
            { "type": "run", "duration": 120, "pace": "easy" },
            { "type": "walk", "duration": 120 }
          ]
        }
      ]
    },
    {
      "id": "7",
      "date": "2026-01-27",
      "title": "Week 3 - Session 1",
      "type": "interval",
      "steps": [
        {
          "reps": 5,
          "segments": [
            { "type": "run", "duration": 180, "pace": "easy" },
            { "type": "walk", "duration": 60 }
          ]
        }
      ]
    },
    {
      "id": "8",
      "date": "2026-01-29",
      "title": "Week 3 - Session 2",
      "type": "interval",
      "steps": [
        {
          "reps": 5,
          "segments": [
            { "type": "run", "duration": 180, "pace": "easy" },
            { "type": "walk", "duration": 60 }
          ]
        }
      ]
    },
    {
      "id": "9",
      "date": "2026-02-01",
      "title": "Week 3 - Session 3",
      "type": "interval",
      "steps": [
        {
          "reps": 6,
          "segments": [
            { "type": "run", "duration": 180, "pace": "easy" },
            { "type": "walk", "duration": 60 }
          ]
        }
      ]
    },
    {
      "id": "10",
      "date": "2026-02-03",
      "title": "Week 4 - Session 1",
      "type": "interval",
      "steps": [
        {
          "reps": 3,
          "segments": [
            { "type": "run", "duration": 300, "pace": "steady" },
            { "type": "walk", "duration": 120 }
          ]
        }
      ]
    },
    {
      "id": "11",
      "date": "2026-02-05",
      "title": "Week 4 - Session 2",
      "type": "interval",
      "steps": [
        {
          "reps": 3,
          "segments": [
            { "type": "run", "duration": 300, "pace": "steady" },
            { "type": "walk", "duration": 120 }
          ]
        }
      ]
    },
    {
      "id": "12",
      "date": "2026-02-08",
      "title": "Week 4 - Session 3",
      "type": "interval",
      "steps": [
        {
          "reps": 2,
          "segments": [
            { "type": "run", "duration": 480, "pace": "steady" },
            { "type": "walk", "duration": 180 }
          ]
        }
      ]
    },
    {
      "id": "13",
      "date": "2026-02-10",
      "title": "Week 5 - Session 1",
      "type": "interval",
      "steps": [
        {
          "reps": 2,
          "segments": [
            { "type": "run", "duration": 480, "pace": "target" },
            { "type": "walk", "duration": 120 }
          ]
        }
      ]
    },
    {
      "id": "14",
      "date": "2026-02-12",
      "title": "Week 5 - Session 2",
      "type": "interval",
      "steps": [
        {
          "reps": 2,
          "segments": [
            { "type": "run", "duration": 600, "pace": "target" },
            { "type": "walk", "duration": 180 }
          ]
        }
      ]
    },
    {
      "id": "15",
      "date": "2026-02-15",
      "title": "Week 5 - Long Run",
      "type": "steady",
      "steps": [
        { "type": "run", "duration": 900, "pace": "easy" }
      ]
    },
    {
      "id": "16",
      "date": "2026-02-17",
      "title": "Week 6 - Session 1",
      "type": "interval",
      "steps": [
        {
          "reps": 2,
          "segments": [
            { "type": "run", "duration": 720, "pace": "target" },
            { "type": "walk", "duration": 120 }
          ]
        }
      ]
    },
    {
      "id": "17",
      "date": "2026-02-19",
      "title": "Week 6 - Session 2",
      "type": "interval",
      "steps": [
        {
          "reps": 2,
          "segments": [
            { "type": "run", "duration": 900, "pace": "target" },
            { "type": "walk", "duration": 120 }
          ]
        }
      ]
    },
    {
      "id": "18",
      "date": "2026-02-22",
      "title": "Week 6 - Long Run",
      "type": "steady",
      "steps": [
        { "type": "run", "duration": 1200, "pace": "easy" }
      ]
    },
    {
      "id": "19",
      "date": "2026-02-24",
      "title": "Week 7 - Session 1",
      "type": "interval",
      "steps": [
        {
          "reps": 2,
          "segments": [
            { "type": "run", "duration": 900, "pace": "target" },
            { "type": "walk", "duration": 120 }
          ]
        }
      ]
    },
    {
      "id": "20",
      "date": "2026-02-26",
      "title": "Week 7 - Session 2",
      "type": "steady",
      "steps": [
        { "type": "run", "duration": 1200, "pace": "target" }
      ]
    },
    {
      "id": "21",
      "date": "2026-03-01",
      "title": "Week 7 - Long Run",
      "type": "steady",
      "steps": [
        { "type": "run", "duration": 1800, "pace": "easy" }
      ]
    },
    {
      "id": "22",
      "date": "2026-03-03",
      "title": "Week 8 - Taper 1",
      "type": "steady",
      "steps": [
        { "type": "run", "duration": 600, "pace": "easy" }
      ]
    },
    {
      "id": "23",
      "date": "2026-03-05",
      "title": "Week 8 - Taper 2",
      "type": "steady",
      "steps": [
        { "type": "run", "duration": 900, "pace": "easy" }
      ]
    },
    {
      "id": "24",
      "date": "2026-03-08",
      "title": "RACE DAY",
      "type": "race",
      "steps": [
        { "type": "run", "distance": 5, "unit": "km", "pace": "target" }
      ]
    }
  ]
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
