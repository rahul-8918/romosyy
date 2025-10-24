import { useState, useRef, useEffect } from "react";
import { useLocation, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Send, Paperclip, Mic, MoreVertical, Copy, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { getRoom, leaveRoom, incrementMessageCount } from "@/lib/firebase-rooms";
import { sendMessage, subscribeToRoomMessages } from "@/lib/firebase-messages";
import { subscribeToTypingIndicators, setTyping } from "@/lib/firebase-typing";
import { uploadImage, uploadVideo, uploadVoiceNote, uploadFile } from "@/lib/firebase-storage";
import { awardMessageXP, awardMediaXP } from "@/lib/firebase-users";
import { useAuth } from "@/lib/firebase-auth";
import { MediaUpload } from "@/components/media-upload";
import { VoiceRecorder } from "@/components/voice-recorder";
import { MessageBubble } from "@/components/message-bubble";
import { TypingIndicator } from "@/components/typing-indicator";
import { LevelUpAnimation } from "@/components/level-up-animation";
import { useToast } from "@/hooks/use-toast";
import { type Room, type Message, type TypingIndicator as TypingIndicatorType } from "@shared/schema";

export default function ChatRoom() {
  const [, setLocation] = useLocation();
  const params = useParams();
  const roomId = params.roomId;
  
  const [room, setRoom] = useState<Room | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [message, setMessage] = useState("");
  const [typingUsers, setTypingUsers] = useState<TypingIndicatorType[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [newLevel, setNewLevel] = useState(1);
  const [codeCopied, setCodeCopied] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (!roomId || !user) return;

    loadRoom();
    
    const unsubMessages = subscribeToRoomMessages(roomId, (newMessages) => {
      setMessages(newMessages);
    });

    const unsubTyping = subscribeToTypingIndicators(roomId, user.id, (typing) => {
      setTypingUsers(typing);
    });

    return () => {
      unsubMessages();
      unsubTyping();
      if (user) {
        leaveRoom(roomId, user.id);
      }
    };
  }, [roomId, user]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, typingUsers]);

  const loadRoom = async () => {
    if (!roomId) return;
    
    setLoading(true);
    try {
      const roomData = await getRoom(roomId);
      if (roomData) {
        setRoom(roomData);
      } else {
        toast({
          title: "Room not found",
          description: "This room may have been deleted.",
          variant: "destructive",
        });
        setLocation("/home");
      }
    } catch (error) {
      console.error("Error loading room:", error);
      toast({
        title: "Error",
        description: "Failed to load room.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleTyping = () => {
    if (!user || !roomId) return;

    setTyping(roomId, user.id, user.nickname);

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      // Typing indicator auto-removes in firebase-typing.ts
    }, 2000);
  };

  const handleSend = async () => {
    if (!user || !roomId || !message.trim() || sending) return;

    setSending(true);
    try {
      await sendMessage({
        roomId,
        senderId: user.id,
        senderNickname: user.nickname,
        senderAvatar: user.avatar,
        text: message,
        mediaType: "text",
      });

      await incrementMessageCount(roomId);
      
      const xpResult = await awardMessageXP(user.id);
      if (xpResult.leveledUp) {
        setNewLevel(xpResult.newLevel);
        setShowLevelUp(true);
      }

      setMessage("");
    } catch (error) {
      console.error("Error sending message:", error);
      toast({
        title: "Error",
        description: "Failed to send message.",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  const handleMediaUpload = async (file: File, type: "image" | "video" | "file") => {
    if (!user || !roomId) return;

    setSending(true);
    try {
      let mediaUrl = "";
      
      if (type === "image") {
        mediaUrl = await uploadImage(file, roomId);
      } else if (type === "video") {
        mediaUrl = await uploadVideo(file, roomId);
      } else {
        mediaUrl = await uploadFile(file, roomId);
      }

      await sendMessage({
        roomId,
        senderId: user.id,
        senderNickname: user.nickname,
        senderAvatar: user.avatar,
        text: "",
        mediaType: type,
        mediaUrl,
        mediaName: file.name,
        mediaSize: file.size,
      });

      await incrementMessageCount(roomId);
      
      const xpResult = await awardMediaXP(user.id);
      if (xpResult.leveledUp) {
        setNewLevel(xpResult.newLevel);
        setShowLevelUp(true);
      }

      toast({
        title: "Media uploaded!",
        description: `Your ${type} has been shared.`,
      });
    } catch (error) {
      console.error("Error uploading media:", error);
      toast({
        title: "Error",
        description: "Failed to upload media.",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  const handleVoiceSend = async (audioBlob: Blob, duration: number) => {
    if (!user || !roomId) return;

    setSending(true);
    try {
      const mediaUrl = await uploadVoiceNote(audioBlob, roomId);

      await sendMessage({
        roomId,
        senderId: user.id,
        senderNickname: user.nickname,
        senderAvatar: user.avatar,
        text: "",
        mediaType: "voice",
        mediaUrl,
        mediaSize: audioBlob.size,
      });

      await incrementMessageCount(roomId);
      
      const xpResult = await awardMediaXP(user.id);
      if (xpResult.leveledUp) {
        setNewLevel(xpResult.newLevel);
        setShowLevelUp(true);
      }

      toast({
        title: "Voice note sent!",
      });
    } catch (error) {
      console.error("Error sending voice note:", error);
      toast({
        title: "Error",
        description: "Failed to send voice note.",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleCopyCode = () => {
    if (room) {
      navigator.clipboard.writeText(room.code);
      setCodeCopied(true);
      setTimeout(() => setCodeCopied(false), 2000);
      toast({
        title: "Code copied!",
        description: "Room code copied to clipboard.",
      });
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex flex-col bg-background">
        <header className="border-b border-border bg-card/50 backdrop-blur">
          <div className="px-4 py-3 flex items-center justify-between">
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-10 w-10 rounded-full" />
          </div>
        </header>
        <div className="flex-1 p-4 space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-2">
              <Skeleton className="w-8 h-8 rounded-full" />
              <Skeleton className="h-16 w-64 rounded-2xl" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!room) return null;

  return (
    <div className="h-screen flex flex-col bg-background">
      {showLevelUp && (
        <LevelUpAnimation level={newLevel} onComplete={() => setShowLevelUp(false)} />
      )}

      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur sticky top-0 z-10">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLocation("/home")}
              data-testid="button-back"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="min-w-0 flex-1">
              <h1 className="font-semibold font-poppins truncate" data-testid="text-room-name">
                {room.name}
              </h1>
              <div className="flex items-center gap-2">
                <p className="text-xs text-muted-foreground">
                  <span data-testid="text-participant-count">{room.participants.length} online</span>
                </p>
                <button
                  onClick={handleCopyCode}
                  className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
                  data-testid="button-copy-code"
                >
                  Code: {room.code}
                  {codeCopied ? (
                    <Check className="h-3 w-3 text-primary" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </button>
              </div>
            </div>
          </div>
          <Button variant="ghost" size="icon" data-testid="button-menu">
            <MoreVertical className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <Card className="p-6 text-center max-w-sm">
              <div className="text-4xl mb-2">💬</div>
              <p className="text-sm text-muted-foreground">
                No messages yet. Start the conversation!
              </p>
            </Card>
          </div>
        ) : (
          messages.map((msg) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              isOwn={msg.senderId === user?.id}
            />
          ))
        )}
        
        {typingUsers.map((typingUser) => (
          <TypingIndicator key={typingUser.userId} nickname={typingUser.nickname} />
        ))}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <div className="border-t border-border bg-card/50 backdrop-blur p-4">
        <div className="flex items-end gap-2">
          <MediaUpload onUpload={handleMediaUpload} />
          <Input
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              handleTyping();
            }}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            className="flex-1"
            disabled={sending}
            data-testid="input-message"
          />
          <VoiceRecorder onSend={handleVoiceSend} />
          <Button
            size="icon"
            className="flex-shrink-0 bg-gradient-to-r from-[#7B61FF] to-[#00C4FF]"
            onClick={handleSend}
            disabled={!message.trim() || sending}
            data-testid="button-send"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
