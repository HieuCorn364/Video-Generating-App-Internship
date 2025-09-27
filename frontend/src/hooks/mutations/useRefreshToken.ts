import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import { refreshToken, RefreshTokenResponse } from '@/lib/api';

export function useRefreshToken(options?: UseMutationOptions<RefreshTokenResponse, unknown, void>) {
  return useMutation({
    mutationFn: refreshToken,
    ...options,
  });
}
