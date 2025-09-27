import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { getTopicSuggestions, TopicSuggestionsResponse } from '@/lib/api';

export function useTopicSuggestions(keyword: string, options?: UseQueryOptions<TopicSuggestionsResponse>) {
  return useQuery({
    queryKey: ['topicSuggestions', keyword],
    queryFn: () => getTopicSuggestions(keyword),
    enabled: !!keyword,
    ...options,
  });
}