import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { getProfile, ProfileResponse } from '@/lib/api';

export function useProfile(options?: UseQueryOptions<ProfileResponse>) {
  return useQuery({
    queryKey: ['profile'],
    queryFn: getProfile,
    ...options,
  });
}