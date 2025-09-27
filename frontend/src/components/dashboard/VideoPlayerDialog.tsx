'use client'

import { Download } from 'lucide-react'
import { useState } from 'react'
import type { MyVideo } from '@/lib/api'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/common'
import { Button } from '@/components/common'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common'

interface VideoPlayerDialogProps {
  isOpen: boolean
  onClose: () => void
  video: MyVideo | null
}

export default function VideoPlayerDialog({ isOpen, onClose, video }: VideoPlayerDialogProps) {
  const [isLoading, setIsLoading] = useState(false)

  if (!video) return null

  const handleDownload = async () => {
    if (!video.cloudinary_url) return

    setIsLoading(true)
    try {
      const response = await fetch(video.cloudinary_url)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${video.title || 'video'}.mp4`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Download failed:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <DialogTitle>{video.title}</DialogTitle>
          <DialogDescription>{video.description}</DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {/* Video Player */}
          <div className="w-full">
            {video.cloudinary_url ? (
              <video
                controls
                className="w-full rounded-lg shadow-lg"
                src={video.cloudinary_url}
                key={video.cloudinary_url}
              >
                <source src={video.cloudinary_url} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <div className="flex h-64 w-full items-center justify-center bg-gray-100 rounded-lg">
                <p className="text-gray-500">No video available</p>
              </div>
            )}
          </div>

          {/* Video Info */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{video.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{video.description}</p>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              {/* Actions Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={handleDownload}
                    disabled={isLoading || !video.cloudinary_url}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    {isLoading ? 'Downloading...' : 'Download Video'}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}