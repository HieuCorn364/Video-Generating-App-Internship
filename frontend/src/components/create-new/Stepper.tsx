import React from 'react';
import { Check } from 'lucide-react';

// Props for Stepper: list of steps, current step, step change callback
interface StepperProps {
  steps: string[]; // Step names
  currentStep: number; // Current step index
  onStepChange: (step: number) => void; // Callback when changing step
  completedSteps?: boolean[]; // Completion status of each step
}

/**
 * Stepper displays the progress of steps and allows step navigation
 * - Completed step: green color with check icon
 * - Current step: primary color
 * - Pending step: faded gray
 */
const Stepper: React.FC<StepperProps> = ({ steps, currentStep, onStepChange, completedSteps = [] }) => {
  const getStepStatus = (stepIndex: number) => {
    if (stepIndex < currentStep) return 'completed';
    if (stepIndex === currentStep) return 'current';
    return 'pending';
  };

  const getStepStyles = (stepIndex: number) => {
    const status = getStepStatus(stepIndex);
    
    switch (status) {
      case 'completed':
        return {
          button: 'bg-green-500 text-white border-green-500 hover:bg-green-600 shadow-lg',
          number: 'bg-green-500 text-white border-green-500',
          text: 'text-green-600 font-semibold'
        };
      case 'current':
        return {
          button: 'bg-blue-500 text-white border-blue-500 hover:bg-blue-600 shadow-lg ring-2 ring-blue-200',
          number: 'bg-blue-500 text-white border-blue-500',
          text: 'text-blue-600 font-semibold'
        };
      default:
        return {
          button: 'bg-gray-200 text-gray-400 border-gray-200 cursor-not-allowed',
          number: 'bg-gray-200 text-gray-400 border-gray-200',
          text: 'text-gray-400'
        };
    }
  };

  const getConnectorStyles = (stepIndex: number) => {
    if (stepIndex < currentStep) {
      return 'bg-green-500';
    }
    return 'bg-gray-200';
  };

  // Check if this step can be clicked
  const canClickStep = (stepIndex: number) => {
    // First step is always clickable
    if (stepIndex === 0) return true;
    
    // Other steps are clickable only if the previous step is completed
    return completedSteps[stepIndex - 1] || false;
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="flex items-center justify-between relative">
        {steps.map((step, idx) => {
          const styles = getStepStyles(idx);
          const status = getStepStatus(idx);
          const canClick = canClickStep(idx);
          
          return (
            <React.Fragment key={step}>
              <div className="flex flex-col items-center flex-1">
                {/* Step Circle */}
                <button
                  className={`
                    relative w-12 h-12 rounded-full border-2 flex items-center justify-center
                    transition-all duration-300 ease-in-out transform
                    ${styles.number}
                    ${canClick ? 'hover:scale-110' : ''}
                  `}
                  onClick={() => canClick && onStepChange(idx)}
                  disabled={!canClick}
                >
                  {status === 'completed' ? (
                    <Check size={20} className="text-white" />
                  ) : (
                    <span className="text-sm font-bold">{idx + 1}</span>
                  )}
                </button>
                
                {/* Step Label */}
                <div className="mt-2 text-center">
                  <span className={`text-sm transition-colors duration-300 ${styles.text}`}>
                    {step}
                  </span>
                </div>
              </div>
              
              {/* Connector Line */}
              {idx < steps.length - 1 && (
                <div className="flex-1 h-0.5 mx-4 relative">
                  <div className="absolute inset-0 bg-gray-200 rounded-full"></div>
                  <div 
                    className={`absolute inset-0 rounded-full transition-all duration-500 ${getConnectorStyles(idx)}`}
                  ></div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
      
      {/* Progress Bar */}
      <div className="mt-6 bg-gray-200 rounded-full h-2 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500 ease-out"
          style={{ 
            width: `${((currentStep + 1) / steps.length) * 100}%` 
          }}
        ></div>
      </div>

    </div>
  );
};

export default Stepper;