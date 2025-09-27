import React, { RefObject } from 'react';

type Props = {
  musicFile: File | null;
  videoRef: RefObject<HTMLVideoElement>;
};

export default function MusicOverlay({ musicFile, videoRef }: Props) {
  // TODO: Phát nhạc nền đồng bộ với video
  return null;
} 