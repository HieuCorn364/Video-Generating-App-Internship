import React from 'react';
import VideoEditor from '@/components/video-editor/VideoEditor';

export default function VideoEditorPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Chỉnh sửa Video</h1>
      <VideoEditor />
    </main>
  );
} 