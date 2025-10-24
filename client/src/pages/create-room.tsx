import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, Loader2 } from "lucide-react";
import { RoomGender, RoomTag, type RoomGenderType, type RoomTagType } from "@shared/schema";
import { createRoom, joinRoom } from "@/lib/firebase-rooms";
import { useAuth } from "@/lib/firebase-auth";
import { useToast } from "@/hooks/use-toast";

export default function CreateRoom() {
  const [, setLocation] = useLocation();
  const [roomName, setRoomName] = useState("");
  const [gender, setGender] = useState<RoomGenderType>(RoomGender.MIXED);
  const [selectedTags, setSelectedTags] = useState<RoomTagType[]>([]);
  const [isPublic, setIsPublic] = useState(true);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const tags: { value: RoomTagType; label: string; icon: string }[] = [
    { value: "random", label: "Random", icon: "💬" },
    { value: "crush", label: "Crush", icon: "❤️" },
    { value: "gaming", label: "Gaming", icon: "🎮" },
    { value: "study", label: "Study", icon: "📚" },
    { value: "music", label: "Music", icon: "🎵" },
    { value: "fun", label: "Fun", icon: "🎉" },
    { value: "friendship", label: "Friendship", icon: "🤝" },
  ];

  const toggleTag = (tag: RoomTagType) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleCreate = async () => {
    if (!user || roomName.length < 3 || selectedTags.length === 0) return;

    setLoading(true);
    try {
      const room = await createRoom(user.id, {
        name: roomName,
        creatorId: user.id,
        gender,
        tags: selectedTags,
        isPublic,
      });

      toast({
        title: "Room created!",
        description: `Room code: ${room.code}`,
      });

      setLocation(`/room/${room.id}`);
    } catch (error) {
      console.error("Error creating room:", error);
      toast({
        title: "Error",
        description: "Failed to create room. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/home")}
            disabled={loading}
            data-testid="button-back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold font-poppins">Create Room</h1>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        <Card className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="room-name">Room Name</Label>
            <Input
              id="room-name"
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              placeholder="Enter room name"
              maxLength={50}
              disabled={loading}
              data-testid="input-room-name"
            />
            <p className="text-xs text-muted-foreground">3-50 characters</p>
          </div>

          <div className="space-y-2">
            <Label>Gender Type</Label>
            <RadioGroup value={gender} onValueChange={(v) => setGender(v as RoomGenderType)} disabled={loading}>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: RoomGender.BOYS, label: "Boys" },
                  { value: RoomGender.GIRLS, label: "Girls" },
                  { value: RoomGender.MIXED, label: "Mixed" },
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`flex items-center gap-2 p-4 rounded-lg border-2 cursor-pointer transition-all hover-elevate ${
                      gender === option.value
                        ? "border-primary bg-primary/10"
                        : "border-border"
                    } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
                    data-testid={`radio-gender-${option.value}`}
                  >
                    <RadioGroupItem value={option.value} />
                    <span className="font-medium">{option.label}</span>
                  </label>
                ))}
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label>Tags (select at least one)</Label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {tags.map((tag) => (
                <button
                  key={tag.value}
                  onClick={() => toggleTag(tag.value)}
                  disabled={loading}
                  className={`flex items-center gap-2 p-3 rounded-lg border transition-all hover-elevate active-elevate-2 ${
                    selectedTags.includes(tag.value)
                      ? "border-primary bg-primary/10"
                      : "border-border"
                  } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
                  data-testid={`button-tag-${tag.value}`}
                >
                  <span className="text-xl">{tag.icon}</span>
                  <span className="text-sm font-medium">{tag.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Room Type</Label>
            <RadioGroup value={isPublic ? "public" : "private"} onValueChange={(v) => setIsPublic(v === "public")} disabled={loading}>
              <div className="grid grid-cols-2 gap-3">
                <label
                  className={`flex items-center gap-2 p-4 rounded-lg border-2 cursor-pointer transition-all hover-elevate ${
                    isPublic ? "border-primary bg-primary/10" : "border-border"
                  } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
                  data-testid="radio-public"
                >
                  <RadioGroupItem value="public" />
                  <div>
                    <div className="font-medium">Public</div>
                    <div className="text-xs text-muted-foreground">Anyone can join</div>
                  </div>
                </label>
                <label
                  className={`flex items-center gap-2 p-4 rounded-lg border-2 cursor-pointer transition-all hover-elevate ${
                    !isPublic ? "border-primary bg-primary/10" : "border-border"
                  } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
                  data-testid="radio-private"
                >
                  <RadioGroupItem value="private" />
                  <div>
                    <div className="font-medium">Private</div>
                    <div className="text-xs text-muted-foreground">Code required</div>
                  </div>
                </label>
              </div>
            </RadioGroup>
          </div>

          <Button
            size="lg"
            className="w-full bg-gradient-to-r from-[#7B61FF] to-[#00C4FF]"
            onClick={handleCreate}
            disabled={roomName.length < 3 || selectedTags.length === 0 || loading}
            data-testid="button-create-room"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Creating Room...
              </>
            ) : (
              "Create Room"
            )}
          </Button>
        </Card>
      </main>
    </div>
  );
}
