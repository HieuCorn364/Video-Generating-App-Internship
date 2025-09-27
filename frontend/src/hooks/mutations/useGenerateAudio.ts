import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import { generateAudio, GenerateAudioResponse } from '@/lib/api';

export function useGenerateAudio(options?: UseMutationOptions<GenerateAudioResponse, unknown, string>) {
  return useMutation({
    mutationFn: generateAudio,
    ...options,
  });
} 