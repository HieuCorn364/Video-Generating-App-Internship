'use client'
import React, { useRef, useState } from 'react';
import TextOverlay from './TextOverlay';
import StickerOverlay from './StickerOverlay';
import MusicOverlay from './MusicOverlay';
import Toolbar from './Toolbar';

export default function VideoEditor({ videoFile: propVideoFile }: { videoFile?: File | null }) {
  const [videoFile, setVideoFile] = useState<File | null>(propVideoFile || null);
  const [textOverlays, setTextOverlays] = useState<any[]>([]);
  const [stickerOverlays, setStickerOverlays] = useState<any[]>([]);
  const [musicFile, setMusicFile] = useState<File | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null!);

  // Cập nhật videoFile khi prop thay đổi
  React.useEffect(() => {
    if (propVideoFile) setVideoFile(propVideoFile);
  }, [propVideoFile]);

  // TODO: Thêm logic upload, overlay, đồng bộ nhạc

  return (
    <div className="w-full max-w-3xl mx-auto p-4">
      <Toolbar
        onVideoSelect={setVideoFile}
        onAddText={() => {}}
        onAddSticker={() => {}}
        onMusicSelect={setMusicFile}
      />
      <div className="relative mt-4">
        {videoFile ? (
          <video ref={videoRef} src={URL.createObjectURL(videoFile)} controls className="w-full rounded-lg shadow" />
        ) : (
          <div className="border-2 border-dashed rounded-lg p-8 text-center text-gray-400">Chọn video để bắt đầu chỉnh sửa</div>
        )}
        {/* Overlay components */}
        <TextOverlay overlays={textOverlays} setOverlays={setTextOverlays} />
        <StickerOverlay overlays={stickerOverlays} setOverlays={setStickerOverlays} />
        <MusicOverlay musicFile={musicFile} videoRef={videoRef} />
      </div>
    </div>
  );
} 