import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Image, Video, FileText, X, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface MediaUploadProps {
  onUpload: (file: File, type: "image" | "video" | "file") => void;
  maxImageSize?: number;
  maxVideoSize?: number;
  maxFileSize?: number;
}

export function MediaUpload({
  onUpload,
  maxImageSize = 10 * 1024 * 1024, // 10MB
  maxVideoSize = 25 * 1024 * 1024, // 25MB
  maxFileSize = 25 * 1024 * 1024, // 25MB
}: MediaUploadProps) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "image" | "video" | "file",
    maxSize: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > maxSize) {
      toast({
        title: "File too large",
        description: `Maximum file size is ${Math.round(maxSize / 1024 / 1024)}MB`,
        variant: "destructive",
      });
      return;
    }

    // Validate video duration for videos
    if (type === "video") {
      const video = document.createElement("video");
      video.preload = "metadata";
      video.onloadedmetadata = () => {
        window.URL.revokeObjectURL(video.src);
        if (video.duration > 20) {
          toast({
            title: "Video too long",
            description: "Maximum video length is 20 seconds",
            variant: "destructive",
          });
          return;
        }
        onUpload(file, type);
      };
      video.src = URL.createObjectURL(file);
    } else {
      onUpload(file, type);
    }
  };

  return (
    <div className="flex gap-2">
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFileSelect(e, "image", maxImageSize)}
      />
      <input
        ref={videoInputRef}
        type="file"
        accept="video/*"
        className="hidden"
        onChange={(e) => handleFileSelect(e, "video", maxVideoSize)}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx"
        className="hidden"
        onChange={(e) => handleFileSelect(e, "file", maxFileSize)}
      />

      <Button
        variant="ghost"
        size="icon"
        onClick={() => imageInputRef.current?.click()}
        data-testid="button-upload-image"
      >
        <Image className="h-5 w-5" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => videoInputRef.current?.click()}
        data-testid="button-upload-video"
      >
        <Video className="h-5 w-5" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => fileInputRef.current?.click()}
        data-testid="button-upload-file"
      >
        <FileText className="h-5 w-5" />
      </Button>
    </div>
  );
}

interface MediaPreviewProps {
  file: File;
  type: "image" | "video" | "file";
  onRemove: () => void;
}

export function MediaPreview({ file, type, onRemove }: MediaPreviewProps) {
  const [preview, setPreview] = useState<string>("");

  useState(() => {
    if (type === "image" || type === "video") {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  });

  return (
    <Card className="relative p-2 inline-block">
      <Button
        variant="destructive"
        size="icon"
        className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
        onClick={onRemove}
        data-testid="button-remove-media"
      >
        <X className="h-3 w-3" />
      </Button>
      
      {type === "image" && preview && (
        <img
          src={preview}
          alt="Preview"
          className="w-32 h-32 object-cover rounded-lg"
        />
      )}
      
      {type === "video" && preview && (
        <video
          src={preview}
          className="w-32 h-32 object-cover rounded-lg"
          controls
        />
      )}
      
      {type === "file" && (
        <div className="w-32 h-32 flex flex-col items-center justify-center gap-2 bg-muted rounded-lg">
          <FileText className="h-8 w-8 text-muted-foreground" />
          <p className="text-xs text-center px-2 truncate w-full">
            {file.name}
          </p>
          <p className="text-xs text-muted-foreground">
            {(file.size / 1024).toFixed(1)} KB
          </p>
        </div>
      )}
    </Card>
  );
}
