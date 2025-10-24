import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { Card } from "@/components/ui/card";
import { Zap, Award } from "lucide-react";

interface LevelUpAnimationProps {
  level: number;
  onComplete: () => void;
}

export function LevelUpAnimation({ level, onComplete }: LevelUpAnimationProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Fire confetti
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#7B61FF", "#00C4FF", "#FFFFFF"],
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#7B61FF", "#00C4FF", "#FFFFFF"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    // Hide after 3 seconds
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 300);
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in">
      <Card className="p-8 text-center space-y-4 max-w-sm mx-4 animate-in zoom-in-50">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[#7B61FF] to-[#00C4FF] blur-2xl opacity-50 animate-pulse" />
          <div className="relative text-6xl">
            <Zap className="w-16 h-16 mx-auto text-primary" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h2 className="text-3xl font-bold font-poppins bg-gradient-to-r from-[#7B61FF] to-[#00C4FF] bg-clip-text text-transparent">
            Level Up!
          </h2>
          <p className="text-5xl font-bold">{level}</p>
          <p className="text-sm text-muted-foreground">
            Keep chatting to earn more XP!
          </p>
        </div>

        {[10, 25, 50].includes(level) && (
          <div className="flex items-center justify-center gap-2 text-primary">
            <Award className="h-5 w-5" />
            <span className="font-semibold">New Badge Unlocked!</span>
          </div>
        )}
      </Card>
    </div>
  );
}
