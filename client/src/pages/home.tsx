import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Search, User, Loader2 } from "lucide-react";
import { getTrendingRooms } from "@/lib/firebase-rooms";
import { useAuth } from "@/lib/firebase-auth";
import { RoomCard } from "@/components/room-card";
import { type Room } from "@shared/schema";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    setLoading(true);
    try {
      const trendingRooms = await getTrendingRooms(20);
      setRooms(trendingRooms);
    } catch (error) {
      console.error("Error loading rooms:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredRooms = rooms.filter((room) =>
    room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    room.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold font-poppins bg-gradient-to-r from-[#7B61FF] to-[#00C4FF] bg-clip-text text-transparent">
            🌀 Roomsyy
          </h1>
          <div className="flex items-center gap-2">
            {user && (
              <div className="hidden sm:flex items-center gap-2 text-sm">
                <span className="text-2xl">{user.avatar}</span>
                <span className="font-medium">{user.nickname}</span>
              </div>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLocation("/profile")}
              data-testid="button-profile"
            >
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search rooms..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search-rooms"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card
            className="p-6 hover-elevate active-elevate-2 cursor-pointer transition-all"
            onClick={() => setLocation("/create-room")}
            data-testid="card-create-room"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#7B61FF] to-[#00C4FF] flex items-center justify-center">
                <Plus className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold font-poppins">Create Room</h3>
                <p className="text-sm text-muted-foreground">Start your own chat room</p>
              </div>
            </div>
          </Card>

          <Card
            className="p-6 hover-elevate active-elevate-2 cursor-pointer transition-all"
            onClick={() => setLocation("/join-room")}
            data-testid="card-join-room"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#00C4FF] to-[#7B61FF] flex items-center justify-center">
                <Search className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold font-poppins">Join Room</h3>
                <p className="text-sm text-muted-foreground">Enter a room code</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Trending Rooms */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold font-poppins">Trending Rooms</h2>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="p-4 space-y-3">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <div className="flex gap-2">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-16" />
                  </div>
                  <Skeleton className="h-4 w-full" />
                </Card>
              ))}
            </div>
          ) : filteredRooms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredRooms.map((room) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  onClick={() => setLocation(`/room/${room.id}`)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Card className="p-8 max-w-md mx-auto">
                <div className="text-4xl mb-4">🏠</div>
                <p className="text-muted-foreground">
                  {searchQuery
                    ? "No rooms found. Try a different search."
                    : "No rooms available yet. Create one to get started!"}
                </p>
              </Card>
            </div>
          )}
        </div>
      </main>

      {/* Floating Action Button */}
      <Button
        size="lg"
        className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-lg bg-gradient-to-r from-[#7B61FF] to-[#00C4FF]"
        onClick={() => setLocation("/create-room")}
        data-testid="button-fab-create"
      >
        <Plus className="h-6 w-6" />
      </Button>
    </div>
  );
}
