import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Lock } from "lucide-react";
import { type Room } from "@shared/schema";

interface RoomCardProps {
  room: Room;
  onClick: () => void;
}

export function RoomCard({ room, onClick }: RoomCardProps) {
  const getGenderIcon = (gender: string) => {
    if (gender === "boys") return "👦";
    if (gender === "girls") return "👧";
    return "👥";
  };

  const getTagIcon = (tag: string) => {
    const icons: Record<string, string> = {
      random: "💬",
      crush: "❤️",
      gaming: "🎮",
      study: "📚",
      music: "🎵",
      fun: "🎉",
      friendship: "🤝",
    };
    return icons[tag] || "✨";
  };

  return (
    <Card
      className="p-4 hover-elevate active-elevate-2 cursor-pointer transition-all"
      onClick={onClick}
      data-testid={`room-card-${room.id}`}
    >
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold font-poppins truncate" data-testid="text-room-name">
              {room.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm">{getGenderIcon(room.gender)}</span>
              <span className="text-xs text-muted-foreground capitalize">
                {room.gender}
              </span>
            </div>
          </div>
          {!room.isPublic && (
            <Lock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {room.tags.slice(0, 3).map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="text-xs"
              data-testid={`badge-tag-${tag}`}
            >
              <span className="mr-1">{getTagIcon(tag)}</span>
              {tag}
            </Badge>
          ))}
          {room.tags.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{room.tags.length - 3}
            </Badge>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            <span data-testid="text-participant-count">
              {room.participants.length} online
            </span>
          </div>
          <span data-testid="text-message-count">
            {room.messageCount} messages
          </span>
        </div>
      </div>
    </Card>
  );
}
