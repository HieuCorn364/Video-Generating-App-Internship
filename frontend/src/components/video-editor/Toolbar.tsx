import React from 'react';

type Props = {
  onVideoSelect: (file: File) => void;
  onAddText: () => void;
  onAddSticker: () => void;
  onMusicSelect: (file: File) => void;
};

export default function Toolbar({ onVideoSelect, onAddText, onAddSticker, onMusicSelect }: Props) {
  // TODO: Giao diện chọn video, thêm chữ, sticker, nhạc
  return null;
} 