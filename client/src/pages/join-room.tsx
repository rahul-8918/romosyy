import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Loader2 } from "lucide-react";
import { getRoomByCode, joinRoom } from "@/lib/firebase-rooms";
import { useAuth } from "@/lib/firebase-auth";
import { useToast } from "@/hooks/use-toast";

export default function JoinRoom() {
  const [, setLocation] = useLocation();
  const [roomCode, setRoomCode] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const handleJoin = async () => {
    if (!user || roomCode.length !== 6) return;

    setLoading(true);
    try {
      const room = await getRoomByCode(roomCode);
      
      if (!room) {
        toast({
          title: "Room not found",
          description: "No room exists with this code. Please check and try again.",
          variant: "destructive",
        });
        return;
      }

      // Check if user is banned
      if (user.banned) {
        toast({
          title: "Access denied",
          description: "You have been banned from using Roomsyy.",
          variant: "destructive",
        });
        return;
      }

      // Join the room
      await joinRoom(room.id, user.id);

      toast({
        title: "Joined room!",
        description: `Welcome to ${room.name}`,
      });

      setLocation(`/room/${room.id}`);
    } catch (error) {
      console.error("Error joining room:", error);
      toast({
        title: "Error",
        description: "Failed to join room. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
    setRoomCode(value);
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
          <h1 className="text-xl font-bold font-poppins">Join Room</h1>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-12">
        <Card className="p-8 space-y-6 text-center">
          <div className="space-y-2">
            <div className="text-6xl mb-4">🔑</div>
            <h2 className="text-2xl font-bold font-poppins">Enter Room Code</h2>
            <p className="text-sm text-muted-foreground">
              Ask your friend for the 6-digit room code
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="room-code" className="sr-only">Room Code</Label>
            <Input
              id="room-code"
              value={roomCode}
              onChange={handleCodeChange}
              placeholder="000000"
              className="text-center text-2xl font-mono tracking-widest"
              maxLength={6}
              disabled={loading}
              data-testid="input-room-code"
            />
            <p className="text-xs text-muted-foreground">
              {roomCode.length}/6 digits
            </p>
          </div>

          <Button
            size="lg"
            className="w-full bg-gradient-to-r from-[#7B61FF] to-[#00C4FF]"
            onClick={handleJoin}
            disabled={roomCode.length !== 6 || loading}
            data-testid="button-join-room"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Joining...
              </>
            ) : (
              "Join Room"
            )}
          </Button>
        </Card>
      </main>
    </div>
  );
}
