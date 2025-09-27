'use client'

import { useState } from 'react'
import { PlusCircle } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/common'
import { SkeletonCard } from './SkeletonCard'
import VideoCard from './VideoCard'
import VideoPlayerDialog from './VideoPlayerDialog'
import { useMyVideos } from '@/hooks/queries/useMyVideos'
import type { MyVideo } from '@/lib/api'

export default function ShortVideoGrid() {
  const { data: videos = [], isLoading, error } = useMyVideos()
  const [selectedVideo, setSelectedVideo] = useState<MyVideo | null>(null)

  const handleVideoClick = (video: MyVideo) => {
    setSelectedVideo(video)
  }

  const handleCloseDialog = () => {
    setSelectedVideo(null)
  }

  if (isLoading) {
    return <SkeletonCard count={10} />
  }

  if (error) {
    return (
      <div className='flex h-64 flex-col items-center justify-center'>
        <p className='mb-4 text-xl text-red-600'>Error loading videos</p>
        <p className='text-gray-600'>Please try again later</p>
      </div>
    )
  }

  if (videos.length === 0) {
    return (
      <div className='flex h-64 flex-col items-center justify-center'>
        <p className='mb-4 text-xl'>No short videos yet</p>
        <Link href={'/dashboard/create-new'}>
          <Button>
            <PlusCircle className='mr-2 size-4' /> Create New Short Video
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <>
      <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'>
        {videos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            onClick={handleVideoClick}
          />
        ))}
      </div>
      
      <VideoPlayerDialog
        isOpen={!!selectedVideo}
        onClose={handleCloseDialog}
        video={selectedVideo}
      />
    </>
  )
}