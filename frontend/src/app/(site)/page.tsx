'use client'

import Link from 'next/link'
import { Button } from '@/components/common/button'
import { ConditionalRender } from '@/components/common'

export default function Home() {
  return (
    <div className='flex min-h-screen flex-col items-center justify-center px-4 text-center'>
      <div className='w-full max-w-3xl'>
        <h1 className='text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl'>
          Create Stunning AI-Generated Shorts in Seconds
        </h1>
        <p className='mt-4 text-lg text-muted-foreground sm:text-xl'>
          Transform your content with AI-powered short videos that engage and
          captivate your audience. No video editing skills required!
        </p>
        
        <ConditionalRender 
          requireAuth={true}
          fallback={
            <div className="mt-8 space-y-4">
              <Button asChild className='w-full sm:w-auto'>
                <Link href='/sign-in'>Sign In to Start</Link>
              </Button>
              <div className="text-sm text-muted-foreground">
                Already have an account? <Link href="/sign-up" className="text-primary hover:underline">Sign Up</Link>
              </div>
            </div>
          }
        >
          <Button asChild className='mt-8 w-full sm:w-auto'>
            <Link href='/create-new'>Start Generating Shorts</Link>
          </Button>
        </ConditionalRender>
        
        <p className='mt-4 text-sm text-muted-foreground'>
          Save time and boost engagement with AI technology.
        </p>
      </div>
    </div>
  )
}