import React, { useState } from 'react';
import { Button } from '../common/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../common';

interface StepSelectImageProps {
  onNext: () => void; // Callback to move to next step
  onImageSelected: (image: File) => void; // Callback when image is selected
}

/**
 * Step 2: Select or generate image for video
 * Allows uploading custom image or generating AI image based on topic
 */
const StepSelectImage: React.FC<StepSelectImageProps> = ({ onNext, onImageSelected }) => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Handle image selection from file input
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file);
      setImagePreview(URL.createObjectURL(file));
      onImageSelected(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Step header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Step 2: Select Image</h2>
        <p className="text-muted-foreground">
          Upload your own image
        </p>
      </div>

      {/* Image upload section */}
      <Card>
        <CardHeader>
          <CardTitle>Upload Image</CardTitle>
          <CardDescription>
            Choose an image file from your device
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
            />
            <p className="text-xs text-muted-foreground">
              Supported formats: JPG, PNG, GIF (Max 10MB)
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Image preview */}
      {imagePreview && (
        <Card>
          <CardHeader>
            <CardTitle>Selected Image</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-card rounded-lg p-2">
                <img
                  src={imagePreview}
                  alt="Selected"
                  className="w-full h-64 object-cover rounded-lg border border-border"
                />
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-green-500 dark:bg-green-400 rounded-full"></div>
                <span>Image selected successfully</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Continue button - only enabled when image is selected */}
      <div className="flex justify-end">
        <Button
          onClick={onNext}
          disabled={!selectedImage}
          className="px-8"
        >
          Continue
        </Button>
      </div>
    </div>
  );
};

export default StepSelectImage; 