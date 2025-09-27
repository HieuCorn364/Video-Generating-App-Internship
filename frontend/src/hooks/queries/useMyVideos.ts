import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { getMyVideos, MyVideo } from '@/lib/api';

export function useMyVideos(options?: UseQueryOptions<MyVideo[]>) {
  return useQuery({
    queryKey: ['myVideos'],
    queryFn: getMyVideos,
    ...options,
  });
}