import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import { confirmVideoUpload, ConfirmVideoUploadRequest, ConfirmVideoUploadResponse } from '@/lib/api';

export function useConfirmVideoUpload(
  options?: UseMutationOptions<ConfirmVideoUploadResponse, unknown, ConfirmVideoUploadRequest, unknown>
) {
  return useMutation({
    mutationFn: confirmVideoUpload,
    ...options,
  });
} 