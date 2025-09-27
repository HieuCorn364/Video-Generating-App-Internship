import React from 'react';
import { Button } from '../common/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../common';
import { Download, Play } from 'lucide-react';

interface StepReviewProps {
  videoFile: File | null;
  onDownload?: () => void; // Optional callback for video download
}

/**
 * Step 7: Review final video
 * Displays the completed video for final review and download
 */
const StepReview: React.FC<StepReviewProps> = ({ videoFile, onDownload }) => {
  const handleDownload = () => {
    if (!videoFile) return;
    
    if (onDownload) {
      onDownload();
    } else {
      // Default download behavior
      const url = URL.createObjectURL(videoFile);
      const a = document.createElement('a');
      a.href = url;
      a.download = videoFile.name || 'final-video.mp4';
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="space-y-6">
      {/* Step header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Step 7: Review Video</h2>
        <p className="text-muted-foreground">
          Preview your final video before downloading
        </p>
      </div>

      {videoFile ? (
        <Card>
          <CardHeader>
            <CardTitle>Final Video</CardTitle>
            <CardDescription>
              Your video is ready! Watch the preview below
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Video player */}
            <div className="relative">
              <video
                src={URL.createObjectURL(videoFile)}
                controls
                className="w-full rounded-lg shadow-lg"
                poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f3f4f6'/%3E%3C/svg%3E"
              />
            </div>
            
            {/* Video info */}
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>File: {videoFile.name}</span>
              <span>Size: {(videoFile.size / 1024 / 1024).toFixed(2)} MB</span>
            </div>

            {/* Download button */}
            <div className="flex justify-center">
              <Button onClick={handleDownload} className="px-8">
                <Download className="h-4 w-4 mr-2" />
                Download Video
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No Video Available</CardTitle>
            <CardDescription>
              No video file found for review
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center text-muted-foreground py-8">
              <Play className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Please complete the previous steps to generate a video</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default StepReview; 