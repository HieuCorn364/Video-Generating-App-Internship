import React, { useState } from 'react';
import { Button } from '../common/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../common';
import { useGenerateAudio } from '@/hooks/mutations/useGenerateAudio';

interface StepSelectVoiceProps {
  script: string; // Script input for audio generation
  onAudioGenerated?: (audioUrl: string) => void; // Callback when audio is generated
  onNext?: () => void; // Optional callback to move to next step
}

const StepSelectVoice: React.FC<StepSelectVoiceProps> = ({ 
  script, 
  onAudioGenerated,
  onNext 
}) => {
  const [generatedAudioUrl, setGeneratedAudioUrl] = useState<string | null>(null);
  
  const generateAudioMutation = useGenerateAudio({
    onSuccess: (data) => {
      setGeneratedAudioUrl(`${process.env.NEXT_PUBLIC_API_BASE_URL}/${data.audio_url}`);
      onAudioGenerated?.(data.audio_url);
    },
    onError: (error) => {
      console.error('Failed to generate audio:', error);
    },
  });

  const handleGenerateAudio = () => {
    if (script.trim()) {
      generateAudioMutation.mutate(script);
    }
  };

  return (
    <div className="space-y-6">
      {/* Step header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Step 4: Generate Audio</h2>
        <p className="text-muted-foreground">
          Generate AI voice narration from your script
        </p>
      </div>

      {/* Script preview */}
      <Card>
        <CardHeader>
          <CardTitle>Script Preview</CardTitle>
          <CardDescription>
            Your script that will be converted to audio
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="p-4 bg-muted rounded-lg">
            <p className="text-sm whitespace-pre-wrap">{script}</p>
          </div>
        </CardContent>
      </Card>

      {/* Generate Audio Button */}
      <Card>
        <CardHeader>
          <CardTitle>Generate Audio</CardTitle>
          <CardDescription>
            Click the button below to generate AI voice narration
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center">
            <Button
              onClick={handleGenerateAudio}
              disabled={!script.trim() || generateAudioMutation.isPending}
              className="px-8 py-3"
              size="lg"
            >
              {generateAudioMutation.isPending ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Generating Audio...
                </>
              ) : (
                'Generate Audio'
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Generated Audio Preview */}
      {generatedAudioUrl && (
        <Card className="border-green-200 bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-200 dark:border-green-700">
          <CardHeader>
            <CardTitle>Generated Audio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 dark:bg-green-400 rounded-full"></div>
                <span className="font-medium">Audio generated successfully!</span>
              </div>
              <audio 
                controls 
                src={generatedAudioUrl} 
                className="w-full h-12"
                preload="none"
              >
                Your browser does not support audio playback.
              </audio>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Error message */}
      {generateAudioMutation.isError && (
        <Card className="border-red-200 bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-200 dark:border-red-700">
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-red-500 dark:bg-red-400 rounded-full"></div>
              <span className="font-medium">Failed to generate audio. Please try again.</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Continue button */}
      {onNext && generatedAudioUrl && (
        <div className="flex justify-end">
          <Button
            onClick={onNext}
            className="px-8"
          >
            Continue
          </Button>
        </div>
      )}
    </div>
  );
};

export default StepSelectVoice; 