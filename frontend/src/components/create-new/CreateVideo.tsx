import React, { useEffect, useRef, useState } from 'react';
import { Button } from '../common/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../common';
import { Loader2, CheckCircle, AlertCircle, Volume2, Image, Play } from 'lucide-react';
import { useUploadImage } from '@/hooks/mutations/useUploadImage';
import { useGenerateVideo } from '@/hooks/mutations/useGenerateVideo';

interface CreateVideoProps {
  image: File;
  script: string;
  audioUrl: string; // Audio URL được truyền từ props
  onSuccess: (video: string) => void;
  onError: (error: string) => void;
  onCancel?: () => void;
}

type CreationStep = 'uploading' | 'generating-video' | 'success' | 'error';

const CreateVideo: React.FC<CreateVideoProps> = ({ 
  image, 
  script, 
  audioUrl,
  onSuccess, 
  onError,
  onCancel 
}) => {
  const [currentStep, setCurrentStep] = useState<CreationStep>('uploading');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [imagePath, setImagePath] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  // Hook để upload image
  const uploadImageMutation = useUploadImage({
    onSuccess: (data) => {
      setImagePath(`${process.env.NEXT_PUBLIC_API_BASE_URL}/${data.image_path}`);
      setProgress(50);
      setCurrentStep('generating-video');
      // Tạo video với audio có sẵn
      generateVideoMutation.mutate({
        script: script,
        audio_path: audioUrl,
        image_path: data.image_path,
      });
    },
    onError: () => {
      const errorMsg = 'Unable to upload image. Please try again.';
      setError(errorMsg);
      setCurrentStep('error');
      onError(errorMsg);
    },
  });

  // Hook để tạo video
  const generateVideoMutation = useGenerateVideo({
    onSuccess: (data) => {
      setProgress(90);
      setVideoUrl(`${process.env.NEXT_PUBLIC_API_BASE_URL}/${data.video_url}`);
      setProgress(100);
      setCurrentStep('success');
      onSuccess(`${data.video_url}`);
    },
    onError: () => {
      const errorMsg = 'Unable to create video. Please try again.';
      setError(errorMsg);
      setCurrentStep('error');
      onError(errorMsg);
    },
  });

  const hasStarted = useRef(false);

  useEffect(() => {
    if (!hasStarted.current) {
      hasStarted.current = true;
      uploadImageMutation.mutate(image);
    }
  }, [image]);

  const handleRetry = () => {
    setCurrentStep('uploading');
    setProgress(0);
    setError(null);
    setImagePath(null);
    setVideoUrl(null);
    // Bắt đầu lại từ đầu
    uploadImageMutation.mutate(image);
  };

  const getProgressMessage = (step: CreationStep, progress: number) => {
    switch (step) {
      case 'uploading':
        return 'Uploading image...';
      case 'generating-video':
        return 'Generating video...';
      default:
        return 'Processing...';
    }
  };

  const renderContent = () => {
    switch (currentStep) {
      case 'uploading':
      case 'generating-video':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Create Video</CardTitle>
              <CardDescription>
                Please wait while we create your video
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-4">
                <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
                <div>
                  <h3 className="font-semibold">Processing...</h3>
                  <p className="text-sm text-muted-foreground">
                    {getProgressMessage(currentStep, progress)}
                  </p>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300" 
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-muted-foreground">{Math.round(progress)}%</p>
                
                {/* Cancel button if available */}
                {onCancel && (
                  <Button onClick={onCancel} variant="outline" className="mt-4">
                    Cancel
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        );

      case 'error':
        return (
          <Card className="border-destructive">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-destructive">
                <AlertCircle className="h-5 w-5" />
                <span>Error</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-4">
                <p className="text-destructive">{error}</p>
                <div className="flex space-x-2 justify-center">
                  <Button onClick={handleRetry} variant="outline">
                    Retry
                  </Button>
                  {onCancel && (
                    <Button onClick={onCancel}>
                      Cancel
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        );

      case 'success':
        return (
          <Card className="border-green-200 bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-200 dark:border-green-700">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-green-600 dark:text-green-300">
                <CheckCircle className="h-5 w-5" />
                <span>Video created successfully!</span>
              </CardTitle>
              <CardDescription>
                Your video is ready to use
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center space-x-2 text-green-700 dark:text-green-200">
                  <CheckCircle className="h-5 w-5 dark:text-green-300" />
                  <span className="font-medium">Video has been created successfully!</span>
                </div>
              </div>
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  return renderContent();
};

export default CreateVideo;