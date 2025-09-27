import api from './axios';

// -------------------- AUTH TYPES --------------------
export interface SignupRequest {
  username: string;
  email: string;
  password: string;
}
export interface SignupResponse {
  message: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}
export interface LoginResponse {
  access_token: string;
  refresh_token: string;
}

export interface RefreshTokenResponse {
  access_token: string;
}

export interface ProfileResponse {
  id: number;
  username: string;
  email: string;
}

// -------------------- TOPIC TYPES --------------------
export interface TopicSuggestionsRequest {
  keyword: string;
}
export interface TopicSuggestionsResponse {
  suggested_topics: string[];
}

// -------------------- SCRIPT TYPES --------------------
export interface GenerateScriptRequest {
  topic: string;
  tone?: string;
  length?: number;
}
export interface GenerateScriptResponse {
  script: string;
}

// -------------------- AUDIO TYPES --------------------
export interface GenerateAudioRequest {
  script: string;
}
export interface GenerateAudioResponse {
  audio_url: string;
}

// -------------------- IMAGE TYPES --------------------
export interface UploadImageResponse {
  image_path: string;
}

// -------------------- VIDEO TYPES --------------------
export interface GenerateVideoRequest {
  script: string;
  audio_path: string;
  image_path: string;
}
export interface GenerateVideoResponse {
  video_url: string;
}

export interface ConfirmVideoUploadRequest {
  video_path: string;
  title?: string;
  description?: string;
}
export interface ConfirmVideoUploadResponse {
  message: string;
  video_url: string;
}

export interface MyVideo {
  id: number;
  title: string;
  description: string;
  cloudinary_url: string;
  duration_seconds: number;
  created_at: string;
}

// -------------------- AUTH --------------------
export const signup = (data: SignupRequest) =>
  api.post<SignupResponse>('/api/auth/signup', data).then(res => res.data);

export const login = (data: LoginRequest) =>
  api.post<LoginResponse>('/api/auth/login', data).then(res => res.data);

export const refreshToken = () => {
  const refreshToken = typeof window !== 'undefined' ? localStorage.getItem('refresh_token') : null;
  return api.post<RefreshTokenResponse>('/api/auth/refresh', {}, {
    headers: {
      Authorization: `Bearer ${refreshToken}`,
    },
  }).then(res => res.data);
};

export const getProfile = () =>
  api.get<ProfileResponse>('/me').then(res => res.data);

// -------------------- TOPIC --------------------
export const getTopicSuggestions = (keyword: string) =>
  api.post<TopicSuggestionsResponse>('/api/topic/suggestions', { keyword }).then(res => res.data);

// -------------------- SCRIPT --------------------
export const generateScript = (data: GenerateScriptRequest) =>
  api.post<GenerateScriptResponse>('/api/script/generate', data).then(res => res.data);

// -------------------- AUDIO --------------------
export const generateAudio = (script: string) =>
  api.post<GenerateAudioResponse>('/api/audio/generate', { script }).then(res => res.data);

// -------------------- IMAGE --------------------
export const uploadImage = (image: File) => {
  const formData = new FormData();
  formData.append('image', image);
  return api.post<UploadImageResponse>('/api/image/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }).then(res => res.data);
};

// -------------------- VIDEO --------------------
export const generateVideo = (data: GenerateVideoRequest) =>
  api.post<GenerateVideoResponse>('/api/video/generate', data).then(res => res.data);

export const confirmVideoUpload = (data: ConfirmVideoUploadRequest) =>
  api.post<ConfirmVideoUploadResponse>('/api/video/confirm-upload', data).then(res => res.data);

export const getMyVideos = () =>
  api.get<MyVideo[]>('/api/video/').then(res => res.data);
