'use client'

import { PlusCircle } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/common'
import ShortVideoGrid from '@/components/dashboard/ShortVideoGrid'


export default function DashboardPage() {
  return (
    <div className='p-6'>
      <div className='flex justify-between'>
        <h1 className='mb-6 text-2xl font-bold'>Dashboard</h1>
        <Link href={'/create-new'}>
          <Button>
            <PlusCircle className='mr-2 size-4' /> Create New Video
          </Button>
        </Link>
      </div>

      {/* Video List Placeholder */}
      <ShortVideoGrid />
    </div>
  )
}
