"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, Button, Textarea } from '@/components/common'
import { Wand2, Sparkles, Copy, Download } from "lucide-react"

export default function ScriptGeneratorPage() {
  const [customPrompt, setCustomPrompt] = useState("")
  const [generatedScript, setGeneratedScript] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerateScript = async () => {
    if (!customPrompt.trim()) return
    
    setIsGenerating(true)
    // TODO: Implement actual API call here
    setTimeout(() => {
      setGeneratedScript("Generated script will appear here...")
      setIsGenerating(false)
    }, 2000)
  }

  const handleCopyScript = () => {
    if (generatedScript) {
      navigator.clipboard.writeText(generatedScript)
    }
  }

  const handleDownloadScript = () => {
    if (generatedScript) {
      const blob = new Blob([generatedScript], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'video-script.txt'
      a.click()
      URL.revokeObjectURL(url)
    }
  }

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <Wand2 className="h-8 w-8 text-primary" />
          <h1 className="text-4xl font-bold">Video Script Generator</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Create engaging video content with structured, dynamic descriptions that captivate your audience
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Panel */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Enter Your Prompt</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Describe your video content, topic, style, or any specific requirements..."
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                className="min-h-[200px]"
                disabled={isGenerating}
              />
              
              <Button 
                onClick={handleGenerateScript}
                disabled={!customPrompt.trim() || isGenerating}
                className="w-full h-12 text-lg"
                size="lg"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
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
        </div>

        {/* Preview Panel */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Generated Script</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {isGenerating ? (
                <div className="flex items-center justify-center h-64">
                  <div className="text-center space-y-4">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                    <p className="text-muted-foreground">Generating your script...</p>
                  </div>
                </div>
              ) : generatedScript ? (
                <div className="space-y-4">
                  <div className="bg-muted p-4 rounded-lg min-h-[200px] whitespace-pre-wrap">
                    {generatedScript}
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      onClick={handleCopyScript}
                      variant="outline"
                      size="sm"
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      Copy
                    </Button>
                    <Button 
                      onClick={handleDownloadScript}
                      variant="outline"
                      size="sm"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-64 text-muted-foreground">
                  <p>Your generated script will appear here</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}