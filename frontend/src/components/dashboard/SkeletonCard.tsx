import { Skeleton } from '@/components/common'
import { Card, CardContent } from '@/components/common'

interface SkeletonCardProps {
  count?: number
}

export function SkeletonCard({ count = 10 }: SkeletonCardProps) {
  return (
    <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'>
      {Array.from({ length: count }).map((_, i) => (
        <Card 
          key={i} 
          className="aspect-square h-[450px] w-[300px] overflow-hidden"
        >
          <CardContent className="p-0 h-full">
            <div className="relative h-full w-full">
              {/* Thumbnail skeleton */}
              <Skeleton className='h-full w-full rounded-none' />
              
              {/* Overlay skeleton */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent">
                {/* Bottom info skeleton */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                  {/* Title skeleton */}
                  <Skeleton className='h-4 w-3/4 mb-2 bg-white/20' />
                  
                  {/* Description skeleton */}
                  <Skeleton className='h-3 w-1/2 mb-3 bg-white/20' />
                  
                  {/* Stats skeleton */}
                  <div className="flex items-center justify-between">
                    <Skeleton className='h-3 w-12 bg-white/20' />
                    <Skeleton className='h-3 w-16 bg-white/20' />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}