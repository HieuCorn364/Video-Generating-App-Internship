import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import { generateScript, GenerateScriptRequest, GenerateScriptResponse } from '@/lib/api';

export function useGenerateScript(options?: UseMutationOptions<GenerateScriptResponse, unknown, GenerateScriptRequest>) {
  return useMutation({
    mutationFn: generateScript,
    ...options,
  });
} 