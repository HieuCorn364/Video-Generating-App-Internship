import React, { useState } from 'react';
import { Button } from '../common/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../common';
import { Sparkles, CheckCircle } from 'lucide-react';
import { Textarea } from '../common/textarea';
import { useGenerateScript } from '@/hooks/mutations/useGenerateScript';

interface StepScriptGeneratorProps {
  onNext: () => void; // Callback to move to next step
  onScriptGenerated: (script: string) => void; // Callback when script is generated
  topic: string; // Topic passed from previous step
}


const StepScriptGenerator: React.FC<StepScriptGeneratorProps> = ({ onNext, onScriptGenerated, topic }) => {
  const [script, setScript] = useState('');
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  // Use API hook
  const { mutate: generateScript, isPending } = useGenerateScript({
    onSuccess: (data) => {
      setScript(data.script);
      onScriptGenerated(data.script);
    },
  });

  // Generate script from API
  const handleGenerateScript = () => {
    if (!topic) return;
    generateScript({ topic });
  };

  // Copy script to clipboard
  const handleCopy = () => {
    if (script) {
      navigator.clipboard.writeText(script);
      setCopied(true);
      setTimeout(() => setCopied(false), 500);
    }
  };

  // Download script as text file
  const handleDownload = () => {
    if (!script) return;
    const blob = new Blob([script], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'script.txt';
    a.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 500);
  };

  // When continuing, send current script (may have been edited)
  const handleContinue = () => {
    onScriptGenerated(script);
    onNext();
  };

  return (
    <div className="space-y-6">
      {/* Step header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Step 3: Generate Script</h2>
        <p className="text-muted-foreground">
          Create a compelling video script using AI assistance
        </p>
      </div>

      {/* Display selected topic */}
      <Card>
        <CardHeader>
          <CardTitle>Selected Topic</CardTitle>
          <CardDescription>
            This is the topic you selected in the previous step:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="font-semibold text-lg text-primary">{topic || 'No topic selected'}</div>
        </CardContent>
      </Card>

      {/* Generate button */}
      <Card>
        <CardContent className="pt-6">
          <Button
            onClick={handleGenerateScript}
            disabled={!topic || isPending}
            className="w-full h-12 text-lg"
            size="lg"
          >
            {isPending ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-foreground mr-2"></div>
                Generating Script...
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5 mr-2" />
                Generate Video Script
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Script editable textarea + actions */}
      {script && (
        <Card>
          <CardHeader>
            <CardTitle>Script Editor</CardTitle>
            <CardDescription>
              You can edit the generated script below until you are satisfied.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Textarea
              value={script}
              onChange={e => setScript(e.target.value)}
              rows={10}
              className="w-full font-mono"
              disabled={isPending}
            />
            <div className="flex gap-2 justify-end items-end">
              <Button variant="outline" onClick={handleCopy} disabled={!script}>Copy</Button>
              <Button variant="outline" onClick={handleDownload} disabled={!script}>Download</Button>
            </div>
            {copied && (
              <span className="mt-1 text-green-600 text-sm whitespace-nowrap flex justify-end">Copied!</span>
            )}
            {downloaded && (
              <span className="mt-1 text-green-600 text-sm whitespace-nowrap flex justify-end">Downloaded!</span>
            )}
          </CardContent>
        </Card>
      )}

      {/* Success indicator and continue button */}
      {script && !isPending && (
        <div className="flex justify-end">
          <Button onClick={handleContinue} className="px-6">
            Continue
          </Button>
        </div>
      )}
    </div>
  );
};

export default StepScriptGenerator; 