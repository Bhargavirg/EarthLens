import React, { useState, useEffect } from "react";
import { Button } from "../ui/button";

interface VideoUploadHandlerProps {
  videoUrl: string;
  setVideoUrl: (url: string) => void;
  videoType: "youtube" | "vimeo" | "mp4" | "other";
  setVideoType: (type: "youtube" | "vimeo" | "mp4" | "other") => void;
}

const VideoUploadHandler: React.FC<VideoUploadHandlerProps> = ({
  videoUrl,
  setVideoUrl,
  videoType,
  setVideoType,
}) => {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");

  useEffect(() => {
    if (videoFile) {
      const localUrl = URL.createObjectURL(videoFile);
      setPreviewUrl(localUrl);
      setVideoUrl(localUrl);
      setVideoType("mp4");
    }
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [videoFile]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setVideoFile(e.target.files[0]);
    }
  };

  const handleRemoveVideo = () => {
    setVideoFile(null);
    setPreviewUrl("");
    setVideoUrl("");
    setVideoType("other");
  };

  return (
    <div className="space-y-4">
      {previewUrl ? (
        <div className="relative">
          <video
            src={previewUrl}
            controls
            className="w-full max-h-64 rounded-md"
          />
          <Button
            variant="destructive"
            size="sm"
            className="mt-2"
            onClick={handleRemoveVideo}
          >
            Remove Video
          </Button>
        </div>
      ) : (
        <div>
          <input
            type="file"
            accept="video/*"
            onChange={handleFileChange}
            id="video-upload-input"
            className="hidden"
          />
          <label
            htmlFor="video-upload-input"
            className="cursor-pointer inline-block px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Upload Video
          </label>
        </div>
      )}
    </div>
  );
};

export default VideoUploadHandler;
