import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Settings, Award, Zap } from "lucide-react";
import { getLevelFromXP, getXPForNextLevel, BADGE_LEVELS } from "@shared/schema";
import { useAuth } from "@/lib/firebase-auth";

export default function Profile() {
  const [, setLocation] = useLocation();
  const { user, loading } = useAuth();

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-card/50 backdrop-blur sticky top-0 z-10">
          <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
            <Button variant="ghost" size="icon" onClick={() => setLocation("/home")}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-xl font-bold font-poppins">Profile</h1>
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </header>
        <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
          <Card className="p-6 space-y-4">
            <div className="flex flex-col items-center">
              <Skeleton className="w-24 h-24 rounded-full" />
              <Skeleton className="h-8 w-32 mt-4" />
            </div>
          </Card>
        </main>
      </div>
    );
  }

  const level = user.level;
  const xp = user.xp;
  const nextLevelXP = getXPForNextLevel(xp);
  const progress = nextLevelXP > 0 ? (xp / nextLevelXP) * 100 : 0;
  
  const earnedBadges = BADGE_LEVELS.filter((badgeLevel) => level >= badgeLevel);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/home")}
            data-testid="button-back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold font-poppins">Profile</h1>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/settings")}
            data-testid="button-settings"
          >
            <Settings className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {/* Profile Header */}
        <Card className="p-6">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-[#7B61FF] to-[#00C4FF] flex items-center justify-center text-5xl relative">
              {user.avatar}
              {level >= 10 && (
                <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-xs font-bold border-2 border-background">
                  {level}
                </div>
              )}
            </div>
            <div>
              <h2 className="text-2xl font-bold font-poppins" data-testid="text-nickname">
                {user.nickname}
              </h2>
              <p className="text-sm text-muted-foreground">Anonymous Roomsyyer</p>
              {user.bio && (
                <p className="text-sm text-muted-foreground mt-2 max-w-md">
                  {user.bio}
                </p>
              )}
            </div>
          </div>
        </Card>

        {/* XP & Level */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              <span className="font-semibold">Level {level}</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {xp} / {nextLevelXP} XP
            </span>
          </div>
          <Progress value={progress} className="h-2" data-testid="progress-xp" />
          <p className="text-xs text-muted-foreground text-center">
            Send messages (+2 XP) and media (+5 XP) to level up!
          </p>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{xp}</div>
            <div className="text-xs text-muted-foreground">Total XP</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{level}</div>
            <div className="text-xs text-muted-foreground">Level</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{earnedBadges.length}</div>
            <div className="text-xs text-muted-foreground">Badges</div>
          </Card>
        </div>

        {/* Badges */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">Badges</h3>
          </div>
          {earnedBadges.length > 0 ? (
            <div className="grid grid-cols-3 gap-4">
              {BADGE_LEVELS.map((badgeLevel) => {
                const earned = level >= badgeLevel;
                return (
                  <div
                    key={badgeLevel}
                    className={`p-4 rounded-lg border-2 text-center transition-all ${
                      earned
                        ? "border-primary bg-primary/10"
                        : "border-border opacity-50"
                    }`}
                  >
                    <Award className={`h-8 w-8 mx-auto mb-2 ${earned ? "text-primary" : "text-muted-foreground"}`} />
                    <div className="text-sm font-semibold">Level {badgeLevel}</div>
                    <div className="text-xs text-muted-foreground">
                      {earned ? "Unlocked" : "Locked"}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <p className="text-sm">No badges yet. Reach level 10 to unlock your first badge!</p>
            </div>
          )}
        </Card>

        {user.strikes > 0 && (
          <Card className="p-4 border-destructive/20 bg-destructive/5">
            <p className="text-sm text-center">
              <span className="font-semibold text-destructive">Warning:</span> You have {user.strikes} strike{user.strikes > 1 ? "s" : ""}. 3 strikes result in a permanent ban.
            </p>
          </Card>
        )}
      </main>
    </div>
  );
}
