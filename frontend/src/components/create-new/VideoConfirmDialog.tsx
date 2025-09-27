import React, { useState } from 'react';
import { Button } from '../common/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../common';
import { Input } from '../common/input';
import { Label } from '../common/label';
import { Textarea } from '../common/textarea';
import { CheckCircle, Upload, X } from 'lucide-react';
import { useConfirmVideoUpload } from '@/hooks/mutations/useConfirmVideoUpload';
import { useRouter } from 'next/navigation';

interface VideoConfirmDialogProps {
  videoPath: string;
  topic: string;
  script: string;
  image: File | null;
  onClose: () => void;
  onSuccess?: () => void;
}

const VideoConfirmDialog: React.FC<VideoConfirmDialogProps> = ({
  videoPath,
  topic,
  script,
  image,
  onClose,
  onSuccess
}) => {
  const router = useRouter();
  const [videoTitle, setVideoTitle] = useState<string>(`Video about ${topic}`);
  const [videoDescription, setVideoDescription] = useState<string>(script.substring(0, 100) + '...');
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [confirmedVideoUrl, setConfirmedVideoUrl] = useState<string>('');

  // Hook for confirming video upload
  const { mutate: confirmUpload, isPending: isConfirming } = useConfirmVideoUpload({
    onSuccess: (data) => {
      setConfirmedVideoUrl(data.video_url);
      setIsConfirmed(true);
      if (onSuccess) {
        onSuccess();
      }
    },
    onError: (error) => {
      console.error('Failed to confirm video upload:', error);
    },
  });

  const handleConfirmUpload = () => {
    if (!videoPath || !videoTitle.trim()) return;
    
    confirmUpload({
      video_path: videoPath,
      title: videoTitle,
      description: videoDescription
    });
  };

  const handleGoToDashboard = () => {
    router.push('/dashboard');
  };

  if (isConfirmed) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
        <Card className="w-full max-w-2xl my-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-green-700 dark:text-green-300">
              <CheckCircle className="h-5 w-5" />
              <span>Video Saved Successfully!</span>
            </CardTitle>
            <CardDescription>
              Your video has been saved to your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center space-x-2 text-green-700 dark:text-green-200">
                <CheckCircle className="h-5 w-5 dark:text-green-300" />
                <span className="font-medium">Video uploaded and saved!</span>
              </div>
              <p className="text-sm text-muted-foreground">
                You can now access this video from your dashboard
              </p>
              
              {/* Display confirmed video */}
              {confirmedVideoUrl && (
                <div className="mt-6 w-full max-w-2xl mx-auto">
                  <div className="flex items-center space-x-3 mb-4">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Your Saved Video</h3>
                  </div>
                  <div className="relative w-full max-w-2xl mx-auto">
                    <video
                      controls
                      className="w-full rounded-lg shadow-lg"
                      poster={image ? URL.createObjectURL(image) : undefined}
                      key={confirmedVideoUrl}
                    >
                      <source src={confirmedVideoUrl} type="video/mp4" />
                    </video>
                  </div>
                </div>
              )}

              <div className="flex gap-3 justify-center">
                <Button onClick={handleGoToDashboard} className="flex-1 max-w-xs">
                  Go to Dashboard
                </Button>
                <Button onClick={onClose} variant="outline" className="flex-1 max-w-xs">
                  Create Another Video
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <Card className="w-full max-w-2xl max-h-[90vh] my-8 overflow-hidden flex flex-col">
        <CardHeader className="flex-shrink-0">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2 text-blue-700 dark:text-blue-300">
              <Upload className="h-5 w-5" />
              <span>Confirm Video Upload</span>
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <CardDescription>
            Save your video to your account for future access
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto">
          <div className="space-y-6">
            {/* Video information form */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="video-title">Video Title *</Label>
                <Input
                  id="video-title"
                  value={videoTitle}
                  onChange={(e) => setVideoTitle(e.target.value)}
                  placeholder="Enter video title..."
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="video-description">Video Description</Label>
                <Textarea
                  id="video-description"
                  value={videoDescription}
                  onChange={(e) => setVideoDescription(e.target.value)}
                  placeholder="Enter video description..."
                  className="w-full min-h-[80px]"
                  rows={3}
                />
              </div>
            </div>
            
            {/* Display video preview */}
            {videoPath && (
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Video Preview</h3>
                </div>
                <div className="relative w-full">
                  <video
                    controls
                    className="w-full rounded-lg shadow-lg"
                    poster={image ? URL.createObjectURL(image) : undefined}
                    key={videoPath}
                  >
                    <source src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/${videoPath}`} type="video/mp4" />
                  </video>
                </div>
              </div>
            )}

            <div className="flex gap-3 justify-center pt-4">
              <Button 
                onClick={handleConfirmUpload} 
                disabled={isConfirming || !videoTitle.trim()}
                className="flex-1 max-w-xs"
              >
                {isConfirming ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4 mr-2" />
                    Save Video
                  </>
                )}
              </Button>
              <Button 
                onClick={onClose} 
                variant="outline"
                className="flex-1 max-w-xs"
              >
                Cancel
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VideoConfirmDialog; 