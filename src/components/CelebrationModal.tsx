import React, { useMemo } from 'react';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Confetti } from './Confetti';
import { Trophy, Flame, Star, Heart, Sparkles, Music } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

interface CelebrationModalProps {
  open: boolean;
  onClose: () => void;
  workoutTitle?: string;
}

const defaultMessages = [
  "You're crushing it! 🔥",
  "Another one in the bag! 💪",
  "Champions train, losers complain! 🏆",
  "Every step counts! 👟",
  "You're unstoppable! ⚡",
];

// Taylor Swift quotes for inspiration
const taylorSwiftQuotes = [
  "Just be yourself, there is no one better.",
  "Fearless is getting back up and fighting for what you want over and over again.",
  "If you're lucky enough to be different, don't ever change.",
  "You are not the opinion of someone who doesn't know you.",
  "No matter what happens in life, be good to people.",
  "In a world where you can be anything, be kind.",
  "Life isn't how to survive the storm, it's about how to dance in the rain.",
  "The lesson I've learned the most often in life is that you're always going to know more in the future than you know now.",
  "I think fearless is having fears but jumping anyway.",
  "If you're horrible to me, I'm going to write a song about it.",
  "We don't need to share the same opinions as others, but we need to be respectful.",
  "I've wanted one thing my whole life and I'm not going to be that girl who wants one thing her whole life then gets it and complains.",
];

// Running-inspired messages playing on Taylor Swift song titles with song recommendations
const taylorSwiftCelebrations = [
  {
    message: "You just shook off that workout! 💖",
    songRec: "Shake It Off",
    album: "1989"
  },
  {
    message: "Running fearlessly into your fitness goals! 🦋",
    songRec: "Fearless",
    album: "Fearless"
  },
  {
    message: "You're in your running Era now! ✨",
    songRec: "Anti-Hero",
    album: "Midnights"
  },
  {
    message: "Long story short, you crushed it! 💜",
    songRec: "Long Story Short",
    album: "Evermore"
  },
  {
    message: "Running through the midnight rain! 🌙",
    songRec: "Midnight Rain",
    album: "Midnights"
  },
  {
    message: "You belong with the champions! 💕",
    songRec: "You Belong With Me",
    album: "Fearless"
  },
  {
    message: "This workout was enchanting! ✨",
    songRec: "Enchanted",
    album: "Speak Now"
  },
  {
    message: "Begin again tomorrow, but today you're a star! 🌟",
    songRec: "Begin Again",
    album: "Red"
  },
  {
    message: "Running like a wildest dream! 💫",
    songRec: "Wildest Dreams",
    album: "1989"
  },
  {
    message: "You're golden like daylight! ☀️",
    songRec: "Daylight",
    album: "Lover"
  },
  {
    message: "Nothing new here, just you being amazing! 💖",
    songRec: "Nothing New",
    album: "Red (Taylor's Version)"
  },
  {
    message: "Cardigan weather called, you answered with cardio! 🧶",
    songRec: "Cardigan",
    album: "Folklore"
  },
];

export const CelebrationModal: React.FC<CelebrationModalProps> = ({
  open,
  onClose,
  workoutTitle,
}) => {
  const { theme } = useTheme();
  const isTaylorSwift = theme === 'taylor-swift';

  const celebration = useMemo(() => {
    if (isTaylorSwift) {
      return taylorSwiftCelebrations[Math.floor(Math.random() * taylorSwiftCelebrations.length)];
    }
    return null;
  }, [open, isTaylorSwift]);

  const taylorQuote = useMemo(() => {
    if (isTaylorSwift) {
      return taylorSwiftQuotes[Math.floor(Math.random() * taylorSwiftQuotes.length)];
    }
    return null;
  }, [open, isTaylorSwift]);

  const defaultMessage = useMemo(() => {
    return defaultMessages[Math.floor(Math.random() * defaultMessages.length)];
  }, [open]);

  return (
    <>
      <Confetti show={open} />
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-md text-center">
          <div className="py-6">
            <div className="relative inline-flex items-center justify-center mb-6">
              <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping" />
              <div className="relative bg-primary text-primary-foreground p-6 rounded-full">
                {isTaylorSwift ? (
                  <Sparkles className="w-12 h-12" />
                ) : (
                  <Trophy className="w-12 h-12" />
                )}
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-2">
              {isTaylorSwift ? "You Did It, Bestie!" : "Workout Complete!"}
            </h2>
            {workoutTitle && (
              <p className="text-lg text-muted-foreground mb-4">
                {workoutTitle}
              </p>
            )}

            <div className="flex items-center justify-center gap-2 text-xl font-semibold text-primary mb-4">
              {isTaylorSwift && celebration ? (
                <>
                  <Heart className="w-6 h-6" />
                  <span>{celebration.message}</span>
                  <Heart className="w-6 h-6" />
                </>
              ) : (
                <>
                  <Flame className="w-6 h-6" />
                  <span>{defaultMessage}</span>
                  <Star className="w-6 h-6" />
                </>
              )}
            </div>

            {isTaylorSwift && taylorQuote && (
              <div className="bg-secondary/30 rounded-lg p-4 mb-4 border border-primary/20">
                <p className="text-sm italic text-foreground">"{taylorQuote}"</p>
                <p className="text-xs text-muted-foreground mt-1">— Taylor Swift</p>
              </div>
            )}

            {isTaylorSwift && celebration && (
              <div className="bg-secondary/50 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-1">
                  <Music className="w-4 h-4" />
                  <span>Song Recommendation</span>
                </div>
                <p className="font-semibold text-foreground">{celebration.songRec}</p>
                <p className="text-xs text-muted-foreground">from {celebration.album}</p>
              </div>
            )}

            <Button onClick={onClose} size="lg" className="w-full">
              {isTaylorSwift ? "Enchanted to Continue! ✨" : "Keep Going!"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
