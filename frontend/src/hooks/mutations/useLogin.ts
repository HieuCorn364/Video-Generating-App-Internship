import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import { login, LoginRequest, LoginResponse } from '@/lib/api';

export function useLogin(options?: UseMutationOptions<LoginResponse, unknown, LoginRequest>) {
  return useMutation({
    mutationFn: login,
    ...options,
  });
}