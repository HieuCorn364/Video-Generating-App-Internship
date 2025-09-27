import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import { uploadImage, UploadImageResponse } from '@/lib/api';

export function useUploadImage(options?: UseMutationOptions<UploadImageResponse, unknown, File>) {
  return useMutation({
    mutationFn: uploadImage,
    ...options,
  });
} 