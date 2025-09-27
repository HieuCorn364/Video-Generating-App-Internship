import React from "react";

interface SimplePreviewProps {
  imageUrl: string;
  script: string;
  audioUrl: string;
  onCreateVideo: () => void;
  topic: string; // Add topic to props
}

const SimplePreview: React.FC<SimplePreviewProps> = ({ imageUrl, script, audioUrl, onCreateVideo, topic }) => {
  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-white rounded-lg shadow-md max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-2">Video Preview</h2>
      {/* Display topic */}
      <div className="w-full flex flex-col items-center gap-2">
        <span className="text-base font-semibold text-blue-700">Topic: {topic}</span>
      </div>
      <div className="w-full flex flex-col items-center gap-4">
        {/* Image */}
        <img src={imageUrl} alt="Preview" className="w-64 h-36 object-cover rounded" />
        {/* Script */}
        <div className="w-full bg-gray-100 p-3 rounded text-gray-800 text-center">
          <p>{script}</p>
        </div>
        {/* Audio */}
        <audio controls src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/${audioUrl}`} className="w-full">
          Your browser does not support audio.
        </audio>
      </div>
      {/* Create video button */}
      <button
        onClick={onCreateVideo}
        className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Create Video
      </button>
    </div>
  );
};

export default SimplePreview; 