import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import { generateVideo, GenerateVideoRequest, GenerateVideoResponse } from '@/lib/api';

export function useGenerateVideo(options?: UseMutationOptions<GenerateVideoResponse, unknown, GenerateVideoRequest>) {
  return useMutation({
    mutationFn: generateVideo,
    ...options,
  });
} 