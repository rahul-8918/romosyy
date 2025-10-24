import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shuffle, Loader2 } from "lucide-react";
import { generateRandomNickname, AVATAR_OPTIONS } from "@shared/schema";
import { useAuth } from "@/lib/firebase-auth";
import { createUser } from "@/lib/firebase-users";
import { useToast } from "@/hooks/use-toast";

export default function NicknameSetup() {
  const [, setLocation] = useLocation();
  const [nickname, setNickname] = useState(generateRandomNickname());
  const [selectedAvatar, setSelectedAvatar] = useState(AVATAR_OPTIONS[0]);
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const { toast } = useToast();

  const handleShuffle = () => {
    setNickname(generateRandomNickname());
  };

  const handleContinue = async () => {
    if (nickname.length < 3) return;

    setLoading(true);
    try {
      // Sign in anonymously to Firebase
      const firebaseUser = await signIn();
      
      // Create user profile in Firestore
      await createUser(firebaseUser.uid, {
        nickname,
        avatar: selectedAvatar,
        level: 1,
        xp: 0,
        bio: "",
        strikes: 0,
        banned: false,
        blockedUsers: [],
      });

      toast({
        title: "Profile created!",
        description: `Welcome to Roomsyy, ${nickname}!`,
      });

      setLocation("/home");
    } catch (error) {
      console.error("Error creating profile:", error);
      toast({
        title: "Error",
        description: "Failed to create profile. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="max-w-lg w-full p-8 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold font-poppins bg-gradient-to-r from-[#7B61FF] to-[#00C4FF] bg-clip-text text-transparent">
            Create Your Profile
          </h1>
          <p className="text-sm text-muted-foreground">
            Choose a nickname and avatar to get started
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nickname">Nickname</Label>
            <div className="flex gap-2">
              <Input
                id="nickname"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Enter nickname"
                maxLength={20}
                disabled={loading}
                data-testid="input-nickname"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={handleShuffle}
                disabled={loading}
                data-testid="button-shuffle-nickname"
              >
                <Shuffle className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              3-20 characters
            </p>
          </div>

          <div className="space-y-2">
            <Label>Choose Avatar</Label>
            <div className="grid grid-cols-8 gap-2">
              {AVATAR_OPTIONS.map((avatar) => (
                <button
                  key={avatar}
                  onClick={() => setSelectedAvatar(avatar)}
                  disabled={loading}
                  className={`text-3xl p-2 rounded-lg hover-elevate active-elevate-2 transition-all ${
                    selectedAvatar === avatar
                      ? "ring-2 ring-primary bg-primary/10"
                      : "bg-muted"
                  } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
                  data-testid={`button-avatar-${avatar}`}
                >
                  {avatar}
                </button>
              ))}
            </div>
          </div>
        </div>

        <Button
          size="lg"
          className="w-full bg-gradient-to-r from-[#7B61FF] to-[#00C4FF]"
          onClick={handleContinue}
          disabled={nickname.length < 3 || loading}
          data-testid="button-continue-setup"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Creating Profile...
            </>
          ) : (
            "Continue to Roomsyy"
          )}
        </Button>
      </Card>
    </div>
  );
}
