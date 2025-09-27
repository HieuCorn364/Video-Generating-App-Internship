import React, { useState } from 'react';
import { Button } from '../common/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../common';
import { CheckCircle, Play } from 'lucide-react';
import SimplePreview from './SimplePreview';
import CreateVideo from './CreateVideo';
import VideoConfirmDialog from './VideoConfirmDialog';

interface StepCreateVideoProps {
  onNext: () => void;
  onVideoCreated: (video: string) => void;
  topic: string;
  image: File | null;
  script: string;
  audioUrl: string; // Add prop for audio URL
}

type StepState = 'preview' | 'creating' | 'success';

const StepCreateVideo: React.FC<StepCreateVideoProps> = ({
  onNext,
  onVideoCreated,
  topic,
  image,
  script,
  audioUrl
}) => {
  const [currentState, setCurrentState] = useState<StepState>('preview');
  const [createdVideo, setCreatedVideo] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const handleCreateVideo = () => {
    if (!image) {
      setError('No image to create video. Please select an image.');
      return;
    }
    setCurrentState('creating');
    setError(null);
  };

  const handleVideoSuccess = (video: string) => {
    setCreatedVideo(video);
    onVideoCreated(video);
    setCurrentState('success');
  };

  const handleVideoError = (errorMessage: string) => {
    setError(errorMessage);
    setCurrentState('preview');
  };

  const handleCancel = () => {
    setCurrentState('preview');
    setError(null);
  };

  const handleContinue = () => {
    if (createdVideo) {
      setShowConfirmDialog(true);
    }
  };

  const handleConfirmSuccess = () => {
    onVideoCreated(createdVideo);
    onNext();
  };

  const handleRetry = () => {
    setCurrentState('preview');
    setError(null);
    setCreatedVideo('');
  };

  const renderContent = () => {
    switch (currentState) {
      case 'preview':
        return (
          <>
            {error && (
              <Card className="border-destructive mb-4">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <p className="text-destructive mb-4">{error}</p>
                    <Button onClick={handleRetry} variant="outline">
                      Retry
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
            <SimplePreview
              imageUrl={image ? URL.createObjectURL(image) : ''}
              script={script}
              onCreateVideo={handleCreateVideo}
              topic={topic}
              audioUrl={audioUrl}
            />
          </>
        );

      case 'creating':
        return (
          <CreateVideo
            image={image!}
            script={script}
            onSuccess={handleVideoSuccess}
            onError={handleVideoError}
            onCancel={handleCancel}
            audioUrl={audioUrl}
          />
        );

      case 'success':
        return (
          <Card className="border-blue-200 bg-blue-50/50 text-blue-800 dark:bg-blue-950/30 dark:text-blue-200 dark:border-blue-700/50">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-blue-700 dark:text-blue-300">
                <CheckCircle className="h-5 w-5" />
                <span>Video created successfully!</span>
              </CardTitle>
              <CardDescription>
                Your video is ready to edit
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center space-x-2 text-blue-700 dark:text-blue-200">
                  <CheckCircle className="h-5 w-5 dark:text-blue-300" />
                  <span className="font-medium">Video has been created successfully!</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Your video is ready for the next step
                </p>
                <Button onClick={handleContinue} className="w-full">
                  Continue editing
                </Button>
              </div>
            </CardContent>


            {/* Display video player */}
            {createdVideo && (
              <div className="mt-8 w-full max-w-2xl mx-auto">
                <div className="flex items-center space-x-3 mb-4">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Your Video</h3>
                </div>
                <div className="relative w-full max-w-2xl mx-auto">
                  <video
                    controls
                    className="w-full rounded-lg shadow-lg"
                    poster={image ? URL.createObjectURL(image) : undefined}
                    key={createdVideo}
                  >
                    <source src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/${createdVideo}`} type="video/mp4" />
                  </video>
                </div>
              </div>
            )}
          </Card>
        );



      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Step header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Step 5: Create Video</h2>
        <p className="text-muted-foreground">
          Create a video from the selected content
        </p>
      </div>

      {renderContent()}

      {/* Video Confirm Dialog */}
      {showConfirmDialog && (
        <VideoConfirmDialog
          videoPath={createdVideo}
          topic={topic}
          script={script}
          image={image}
          onClose={() => setShowConfirmDialog(false)}
          onSuccess={handleConfirmSuccess}
        />
      )}
    </div>
  );
};

export default StepCreateVideo; 