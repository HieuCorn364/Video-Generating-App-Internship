'use client'

import React, { useState } from 'react';
import Stepper from '@/components/create-new/Stepper';
import StepChooseTopic from '@/components/create-new/StepChooseTopic';
import StepSelectImage from '@/components/create-new/StepSelectImage';
import StepScriptGenerator from '@/components/create-new/StepScriptGenerator';
import StepSelectVoice from '@/components/create-new/StepSelectVoice';
import StepCreateVideo from '@/components/create-new/StepCreateVideo';
import NavigationStep from '@/components/create-new/NavigationStep';

// List of step names
const steps = [
  'Topic',
  'Script',
  'Voice',
  'Select Image',
  'Create Video',
  // 'Edit',
  // 'Review'
];

export default function CreateNewPage() {
  // State to manage current step
  const [currentStep, setCurrentStep] = useState(0);

  // State to store data from each step
  const [topic, setTopic] = useState<string>('');
  const [image, setImage] = useState<File | null>(null);
  const [script, setScript] = useState<string>('');
  const [audioUrl, setAudioUrl] = useState<string>(''); // URL for preview
  const [voice, setVoice] = useState<string>('');
  const [videoUrl, setVideoUrl] = useState<string>('');
  const [editedVideo, setEditedVideo] = useState<File | null>(null);
  const [selectedVoice, setSelectedVoice] = useState('');

  // State to track completion status of each step
  const [completedSteps, setCompletedSteps] = useState<boolean[]>(new Array(steps.length).fill(false));

  // Function to check if can proceed to next step
  const canGoToNextStep = (stepIndex: number) => {
    // First step is always accessible
    if (stepIndex === 0) return true;
    
    // Other steps can only be accessed if the previous step is completed
    //return completedSteps[stepIndex - 1];
    return true;
    
  };

  // Function to mark step as completed
  const markStepAsCompleted = (stepIndex: number) => {
    setCompletedSteps(prev => {
      const newCompleted = [...prev];
      newCompleted[stepIndex] = true;
      return newCompleted;
    });
  };

  // Function to go to next step (only when possible)
  const goNext = () => {
    if (canGoToNextStep(currentStep + 1)) {
      setCurrentStep((s) => Math.min(s + 1, steps.length - 1));
    }
  };

  // Function to go to previous step
  const goBack = () => {
    setCurrentStep((s) => Math.max(s - 1, 0));
  };

  // Function to go to specific step (only when possible)
  const goToStep = (stepIndex: number) => {
    if (canGoToNextStep(stepIndex)) {
      setCurrentStep(stepIndex);
    }
  };

  // Function to create disabled reason message
  const getDisabledReason = () => {
    if (currentStep === 0) return undefined; // First step can always continue
    
    // Check if previous step is completed
    if (!completedSteps[currentStep - 1]) {
      const stepNames = ['Topic', 'Script', 'Select Image', 'Voice', 'Create Video'];
      return `Please complete the "${stepNames[currentStep - 1]}" step first`;
    }
    
    return undefined;
  };

  // Render component based on current step
  let stepComponent = null;
  switch (currentStep) {
    case 0:
      stepComponent = (
        <StepChooseTopic
          onNext={() => {
            markStepAsCompleted(0);
            goNext();
          }}
          onTopicGenerated={setTopic}
        />
      );
      break;
    case 1:
      stepComponent = (
        <StepScriptGenerator
          onNext={() => {
            markStepAsCompleted(1);
            goNext();
          }}
          onScriptGenerated={setScript}
          topic={topic}
        />
      );
      break;
    case 2:
      stepComponent = (
        <StepSelectVoice
        onNext={() => {
          markStepAsCompleted(3);
          goNext();
        }}
        script={script}
        onAudioGenerated={setAudioUrl}
      />
      );
      break;
    case 3:
      stepComponent = (
        <StepSelectImage
          onNext={() => {
            markStepAsCompleted(2);
            goNext();
          }}
          onImageSelected={setImage}
        />
      );
      break;
    case 4:
      stepComponent = (
        <StepCreateVideo
          onNext={() => {
            markStepAsCompleted(4);
            goNext();
          }}
          onVideoCreated={setVideoUrl}
          topic={topic}
          image={image}
          script={script}
          audioUrl={audioUrl} // Pass audioUrl to CreateVideo component
        />
      );
      break;
    default:
      stepComponent = null;
  }

  return (
    <main className="min-h-screen bg-background text-foreground py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Create New Video</h1>
      
      {/* Display Stepper for step navigation */}
      <Stepper 
        steps={steps} 
        currentStep={currentStep} 
        onStepChange={goToStep}
        completedSteps={completedSteps}
      />
      {/* Display component for current step */}
      <div className="max-w-full mx-2 bg-card text-card-foreground rounded-lg shadow-lg p-6">
        {stepComponent}
      </div>

      {/* Navigation controls */}
      <div className="max-w-full mx-2 mt-6">
        <NavigationStep
          currentStep={currentStep}
          totalSteps={steps.length}
          onNext={goNext}
          onBack={goBack}
          onFinish={() => alert("Completed!")}
          isNextDisabled={!canGoToNextStep(currentStep + 1)}
          isBackDisabled={currentStep === 0}
          disabledReason={getDisabledReason()}
        />
      </div>
    </main>
  );
}
