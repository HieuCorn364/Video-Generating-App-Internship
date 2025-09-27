'use client'

import { useState } from 'react'
import { Play, Clock } from 'lucide-react'
import type { MyVideo } from '@/lib/api'
import { Card, CardContent } from '@/components/common'

interface VideoCardProps {
  video: MyVideo
  onClick?: (video: MyVideo) => void
}

export default function VideoCard({ video, onClick }: VideoCardProps) {
  const [imageError, setImageError] = useState(false)

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  // Generate thumbnail URL from video URL
  const getThumbnailUrl = (videoUrl: string, second = 3) => {
    if (!videoUrl.includes('/video/upload/')) {
      throw new Error('Invalid Cloudinary video URL');
    }

    // Insert the `so_X` (second offset) transformation
    const parts = videoUrl.split('/video/upload/');
    const transformation = `so_${second}`;

    // Replace .mp4 (or any video extension) with .jpg
    const imagePath = parts[1].replace(/\.(mp4|webm|mov)$/, '.jpg');

    return `${parts[0]}/video/upload/${transformation}/${imagePath}`;
  }

  return (
    <Card
      className="group relative aspect-square h-[450px] w-[300px] overflow-hidden transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer"
      onClick={() => onClick?.(video)}
    >
      <CardContent className="p-0 h-full">
        {/* Thumbnail */}
        <div className="relative h-full w-full">
          {!imageError && video.cloudinary_url ? (
            <img
              src={getThumbnailUrl(video.cloudinary_url)}
              alt={video.title}
              className="h-full w-full object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <div />
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-0 transition-all duration-300 group-hover:bg-opacity-30">
            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white bg-opacity-90">
                <Play className="h-8 w-8 text-gray-800" fill="currentColor" />
              </div>
            </div>

            {/* Bottom info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/50 to-transparent p-4 text-white">
              <h3 className="mb-1 text-sm font-semibold line-clamp-2">{video.title}</h3>
              <p className="mb-2 text-xs text-gray-300 line-clamp-1">{video.description}</p>

              {/* Stats */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>{formatDuration(video.duration_seconds)}</span>
                </div>
                <span className="text-gray-300">{formatDate(video.created_at)}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}