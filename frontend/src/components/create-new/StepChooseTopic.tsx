import React, { useState } from 'react';
import { Button } from '../common/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../common';
import GenerateTopic from './GenerateTopic';

interface StepChooseTopicProps {
  onNext: () => void; // Callback to move to next step
  onTopicGenerated: (topic: string) => void; // Callback when topic is generated
}

/**
 * Step 1: Generate and choose topic for video
 * Displays topic generation button, suggested topics list, allows selecting one topic
 */
const StepChooseTopic: React.FC<StepChooseTopicProps> = ({ onNext, onTopicGenerated }) => {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  // Handle topic selection from GenerateTopic component
  const handleTopicGenerated = (topic: string) => {
    setSelectedTopic(topic);
    onTopicGenerated(topic);
  };

  return (
    <div className="space-y-6">
      {/* Step header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Step 1: Choose Topic</h2>
        <p className="text-muted-foreground">
          Generate or select a topic for your video content
        </p>
      </div>

      {/* Topic generation and selection component */}
      <Card>
        <CardHeader>
          <CardTitle>Video Topic</CardTitle>
          <CardDescription>
            Generate AI-powered topic suggestions or create your own
          </CardDescription>
        </CardHeader>
        <CardContent>
          <GenerateTopic onTopicGenerated={handleTopicGenerated} />
        </CardContent>
      </Card>

      {/* Selected topic display */}
      {selectedTopic && (
        <Card className="border-green-200 bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-200 dark:border-green-700">
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 dark:bg-green-400 rounded-full"></div>
              <span className="font-medium">Selected Topic:</span>
              <span>{selectedTopic}</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Continue button - only enabled when topic is selected */}
      <div className="flex justify-end">
        <Button
          onClick={onNext}
          disabled={!selectedTopic}
          className="px-8"
        >
          Continue
        </Button>
      </div>
    </div>
  );
};

export default StepChooseTopic; 