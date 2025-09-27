import React, { useState, useEffect } from 'react';
import { useTopicSuggestions } from '@/hooks/queries/useTopicSuggestions';

interface GenerateTopicProps {
  onTopicGenerated: (topic: string) => void;
}

const GenerateTopic: React.FC<GenerateTopicProps> = ({ onTopicGenerated }) => {
  const [prompt, setPrompt] = useState('');
  const [topics, setTopics] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { data, isLoading, error: queryError, refetch } = useTopicSuggestions(prompt, {
    queryKey: ['topicSuggestions', prompt],
    enabled: false, // chỉ fetch khi bấm Generate
  });

  useEffect(() => {
    if (data && data.suggested_topics) {
      setTopics(data.suggested_topics);
    }
  }, [data]);

  useEffect(() => {
    if (queryError) {
      setError('An error occurred, please try again.');
    }
  }, [queryError]);

  const handleGenerate = () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt');
      return;
    }
    setError(null);
    setSelected(null);
    setTopics([]);
    refetch();
  };

  const handleSelect = (topic: string) => {
    setSelected(topic);
    onTopicGenerated(topic);
  };

  return (
    <div>
      <div className="mb-4">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter a description of the topic you want to create..."
          className="w-full p-3 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 bg-background text-foreground"
          rows={3}
        />
      </div>
      <button
        onClick={handleGenerate}
        disabled={isLoading || !prompt.trim()}
        className={`mb-4 px-6 py-2 rounded-lg font-semibold ${
          isLoading || !prompt.trim()
            ? 'bg-muted text-muted-foreground cursor-not-allowed'
            : 'bg-blue-500 text-white hover:bg-blue-600'
        }`}
      >
        {isLoading ? 'Generating topics...' : 'Generate'}
      </button>
      {error && <div className="text-red-500 mb-2">{error}</div>}
      <ul className="space-y-2">
        {topics.map((topic) => (
          <li key={topic}>
            <button
              className={`w-full text-left px-4 py-2 rounded border transition-colors
                ${selected === topic
                  ? 'bg-primary/10 border-primary text-primary'
                  : 'bg-card text-card-foreground border-border hover:bg-accent hover:text-accent-foreground'}
              `}
              onClick={() => handleSelect(topic)}
            >
              {topic}
            </button>
          </li>
        ))}
      </ul>
      {selected && (
        <div className="mt-4 text-green-600 font-semibold">Selected: {selected}</div>
      )}
    </div>
  );
};

export default GenerateTopic; 