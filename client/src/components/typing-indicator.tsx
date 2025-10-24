export function TypingIndicator({ nickname }: { nickname: string }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2" data-testid="typing-indicator">
      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
        <span className="text-xs">💬</span>
      </div>
      <div className="bg-card rounded-2xl px-4 py-3">
        <div className="flex items-center gap-1">
          <span className="text-xs text-muted-foreground mr-2">{nickname}</span>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
            <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
            <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
