import React, { useState } from 'react';
import { TrainingProvider, useTraining } from '@/context/TrainingContext';
import { ThemeProvider, useTheme, eraConfig, TaylorEra } from '@/context/ThemeContext';
import { MetricsDashboard } from '@/components/MetricsDashboard';
import { TrainingCalendar } from '@/components/TrainingCalendar';
import { JsonImporter } from '@/components/JsonImporter';
import { Activity, Settings, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const TrainingApp: React.FC = () => {
  const { hasProgram } = useTraining();
  const { theme, setTheme, era, setEra } = useTheme();
  const [showConfig, setShowConfig] = useState(false);

  const isTaylorSwift = theme === 'taylor-swift';
  const currentEraConfig = eraConfig[era];

  const handleThemeToggle = (checked: boolean) => {
    setTheme(checked ? 'taylor-swift' : 'default');
  };

  const appName = isTaylorSwift ? currentEraConfig.appName : "RunTracker";

  const HeaderContent = () => (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="bg-primary text-primary-foreground p-2 rounded-lg">
          {isTaylorSwift ? <Sparkles className="w-6 h-6" /> : <Activity className="w-6 h-6" />}
        </div>
        <h1 className="text-xl font-bold">{appName}</h1>
      </div>
      <Button variant="ghost" size="icon" onClick={() => setShowConfig(true)}>
        <Settings className="w-5 h-5" />
      </Button>
    </div>
  );

  const SettingsContent = () => (
    <div className="space-y-6">
      {/* Theme Section */}
      <div className="space-y-4">
        <h3 className="font-semibold">Theme</h3>
        <div className="flex items-center justify-between p-4 rounded-lg border bg-card">
          <div className="space-y-0.5">
            <Label htmlFor="taylor-mode-main" className="text-base font-medium flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              Taylor Swift Mode
            </Label>
            <p className="text-sm text-muted-foreground">
              Enable Eras-inspired theme with special celebrations
            </p>
          </div>
          <Switch
            id="taylor-mode-main"
            checked={isTaylorSwift}
            onCheckedChange={handleThemeToggle}
          />
        </div>

        {isTaylorSwift && (
          <div className="p-4 rounded-lg border bg-card space-y-3">
            <Label className="text-base font-medium">Choose Your Era</Label>
            <Select value={era} onValueChange={(value) => setEra(value as TaylorEra)}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select an era" />
              </SelectTrigger>
              <SelectContent>
                {(Object.entries(eraConfig) as [TaylorEra, typeof currentEraConfig][]).map(([key, config]) => (
                  <SelectItem key={key} value={key}>
                    <span className="flex items-center gap-2">
                      <span>{config.emoji}</span>
                      <span>{config.name}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Each era has its own unique color palette
            </p>
          </div>
        )}
      </div>
    </div>
  );

  if (!hasProgram) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b">
          <div className="container mx-auto px-4 py-4">
            <HeaderContent />
          </div>
        </header>
        
        <main className="container mx-auto px-4 py-12">
          <JsonImporter />
        </main>

        <Dialog open={showConfig} onOpenChange={setShowConfig}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Settings</DialogTitle>
              <DialogDescription>
                Customize your RunTracker experience
              </DialogDescription>
            </DialogHeader>
            <SettingsContent />
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-10">
        <div className="container mx-auto px-4 py-4">
          <HeaderContent />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        <MetricsDashboard />
        <TrainingCalendar />
      </main>

      <Dialog open={showConfig} onOpenChange={setShowConfig}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Settings</DialogTitle>
            <DialogDescription>
              Customize your experience and manage your training plan
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            <SettingsContent />

            <Separator />

            {/* Import Section */}
            <div className="space-y-4">
              <h3 className="font-semibold">Import New Training Plan</h3>
              <p className="text-sm text-muted-foreground">
                Upload a new training plan to replace your current program. This will overwrite all existing data.
              </p>
              <JsonImporter onImportSuccess={() => setShowConfig(false)} />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

const Index: React.FC = () => {
  return (
    <ThemeProvider>
      <TrainingProvider>
        <TrainingApp />
      </TrainingProvider>
    </ThemeProvider>
  );
};

export default Index;
