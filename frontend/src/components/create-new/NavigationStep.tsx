import React from "react";
import { ChevronLeft, ChevronRight, Check, Loader2, AlertCircle } from "lucide-react";

interface NavigationStepProps {
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onBack: () => void;
  onFinish: () => void;
  nextLabel?: string;
  backLabel?: string;
  finishLabel?: string;
  isNextDisabled?: boolean;
  isBackDisabled?: boolean;
  isLoading?: boolean;
  showProgress?: boolean;
  disabledReason?: string; // Reason why button is disabled
}

const NavigationStep: React.FC<NavigationStepProps> = ({
  currentStep,
  totalSteps,
  onNext,
  onBack,
  onFinish,
  nextLabel = "Continue",
  backLabel = "Back",
  finishLabel = "Finish",
  isNextDisabled = false,
  isBackDisabled = false,
  isLoading = false,
  showProgress = true,
  disabledReason,
}) => {
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;
  
  return (
    <div className="w-full">
      {/* Navigation Buttons */}
      <div className="flex justify-between items-center">
        {/* Back Button */}
        {!isFirstStep ? (
          <button
            type="button"
            onClick={onBack}
            disabled={isBackDisabled || isLoading}
            className={`
              inline-flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-200
              ${isBackDisabled || isLoading
                ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400 hover:shadow-sm'
              }
            `}
          >
            <ChevronLeft size={16} />
            {backLabel}
          </button>
        ) : (
          <div /> // Spacer to maintain layout
        )}

        {/* Next/Finish Button */}
        <div className="flex items-center gap-3">
          {/* Skip Button (optional) */}
          {!isLastStep && (
            <button
              type="button"
              onClick={onNext}
              className="px-3 py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              Skip
            </button>
          )}

          {/* Main Action Button */}
          {!isLastStep ? (
            <div className="relative">
              <button
                type="button"
                onClick={onNext}
                disabled={isNextDisabled || isLoading}
                className={`
                  inline-flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-all duration-200
                  ${isNextDisabled || isLoading
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg transform hover:scale-105'
                  }
                `}
              >
                {isLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    {nextLabel}
                    <ChevronRight size={16} />
                  </>
                )}
              </button>
              
              {/* Tooltip when button is disabled */}
              {isNextDisabled && disabledReason && (
                <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg shadow-lg whitespace-nowrap z-10">
                  <div className="flex items-center gap-2">
                    <AlertCircle size={14} />
                    {disabledReason}
                  </div>
                  {/* Arrow */}
                  <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={onFinish}
              disabled={isNextDisabled || isLoading}
              className={`
                inline-flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-all duration-200
                ${isNextDisabled || isLoading
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-green-600 text-white hover:bg-green-700 hover:shadow-lg transform hover:scale-105'
                }
              `}
            >
                              {isLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Processing...
                  </>
                ) : (
                <>
                  <Check size={16} />
                  {finishLabel}
                </>
              )}
            </button>
          )}
        </div>
      </div>

    </div>
  );
};

export default NavigationStep;