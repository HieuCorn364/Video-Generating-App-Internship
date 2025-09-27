import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import { signup, SignupRequest, SignupResponse } from '@/lib/api';

export function useSignup(options?: UseMutationOptions<SignupResponse, unknown, SignupRequest>) {
  return useMutation({
    mutationFn: signup,
    ...options,
  });
} 