import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Download, Eye, File as FileIcon } from "lucide-react";
import { type Message } from "@shared/schema";

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
  onReply?: () => void;
  onReport?: () => void;
}

export function MessageBubble({ message, isOwn }: MessageBubbleProps) {
  const [imageRevealed, setImageRevealed] = useState(false);

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div
      className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
      data-testid={`message-${message.id}`}
    >
      <div className={`flex gap-2 max-w-[70%] ${isOwn ? "flex-row-reverse" : "flex-row"}`}>
        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm flex-shrink-0">
          {message.senderAvatar}
        </div>

        <div className="space-y-1">
          {/* Sender name */}
          {!isOwn && (
            <p className="text-xs text-muted-foreground px-3">
              {message.senderNickname}
            </p>
          )}

          {/* Message content */}
          <div
            className={`rounded-2xl ${
              isOwn
                ? "bg-gradient-to-r from-[#7B61FF] to-[#00C4FF] text-white"
                : "bg-card"
            }`}
          >
            {/* Text message */}
            {message.mediaType === "text" && message.text && (
              <div className="px-4 py-2">
                <p className="text-sm break-words">{message.text}</p>
              </div>
            )}

            {/* Image */}
            {message.mediaType === "image" && message.mediaUrl && (
              <div className="relative">
                {!imageRevealed && message.flagged ? (
                  <div className="w-64 h-48 flex items-center justify-center bg-muted/50 backdrop-blur rounded-2xl">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setImageRevealed(true)}
                      data-testid="button-reveal-image"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      Tap to reveal
                    </Button>
                  </div>
                ) : (
                  <img
                    src={message.mediaUrl}
                    alt="Shared image"
                    className="max-w-full rounded-2xl"
                    style={{ maxHeight: "300px" }}
                  />
                )}
                {message.text && (
                  <div className="px-4 py-2">
                    <p className="text-sm break-words">{message.text}</p>
                  </div>
                )}
              </div>
            )}

            {/* Video */}
            {message.mediaType === "video" && message.mediaUrl && (
              <div>
                <video
                  src={message.mediaUrl}
                  controls
                  className="max-w-full rounded-t-2xl"
                  style={{ maxHeight: "300px" }}
                />
                {message.text && (
                  <div className="px-4 py-2">
                    <p className="text-sm break-words">{message.text}</p>
                  </div>
                )}
              </div>
            )}

            {/* Voice note */}
            {message.mediaType === "voice" && message.mediaUrl && (
              <div className="px-4 py-3 flex items-center gap-3 min-w-[200px]">
                <Button variant="ghost" size="icon" className="flex-shrink-0">
                  <Play className="h-4 w-4" />
                </Button>
                <div className="flex-1">
                  <div className="h-1 bg-background/20 rounded-full">
                    <div className="h-full w-0 bg-background/40 rounded-full" />
                  </div>
                </div>
                <span className="text-xs opacity-80">0:00</span>
              </div>
            )}

            {/* File */}
            {message.mediaType === "file" && message.mediaUrl && (
              <div className="px-4 py-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-background/20 flex items-center justify-center flex-shrink-0">
                  <FileIcon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {message.mediaName || "Document"}
                  </p>
                  <p className="text-xs opacity-80">
                    {message.mediaSize
                      ? `${(message.mediaSize / 1024).toFixed(1)} KB`
                      : "File"}
                  </p>
                </div>
                <Button variant="ghost" size="icon" className="flex-shrink-0">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>

          {/* Timestamp */}
          <p className="text-xs text-muted-foreground px-3">
            {formatTime(message.createdAt)}
          </p>
        </div>
      </div>
    </div>
  );
}
