import { Card, CardContent, CardDescription, CardHeader, CardTitle, Button, Badge } from '@/components/common'
import { Copy, Download, FileText } from "lucide-react"

interface ScriptPreviewProps {
  script: string
  isGenerating: boolean
  onCopy: () => void
  onDownload: () => void
}

export function ScriptPreview({ script, isGenerating, onCopy, onDownload }: ScriptPreviewProps) {
  if (isGenerating) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Generating Script...</CardTitle>
          <CardDescription>
            Creating your structured video script
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!script) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Generated Script</CardTitle>
          <CardDescription>
            Your structured video script will appear here
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center text-muted-foreground py-8">
            <FileText className="mx-auto h-12 w-12 mb-4 opacity-50" />
            <p>Configure your settings and click "Generate Script" to create your video script</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Generated Script</CardTitle>
            <CardDescription>
              Your structured video script is ready
            </CardDescription>
          </div>
          <Badge variant="secondary">Ready</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted p-4 rounded-lg max-h-96 overflow-y-auto">
          <pre className="whitespace-pre-wrap text-sm font-mono">{script}</pre>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onCopy}>
            <Copy className="h-4 w-4 mr-2" />
            Copy Script
          </Button>
          <Button variant="outline" size="sm" onClick={onDownload}>
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}