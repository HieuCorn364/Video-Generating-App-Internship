export type VideoContentItem = {
  imagePrompt: string
  contextText: string
}

export type TranscriptSegment = {
  confidence: number
  start: number
  end: number
  text: string
  channel: string | null
  speaker: string | null
}

export type VideoData = {
  id?: number
  videoContent: VideoContentItem[]
  audioFileUrl: string
  captions: TranscriptSegment[]
  images: string[]
  outputFile?: string
  renderId?: string
}


export interface User {
  id: string;  // JWT identity (user.id as string)
  username?: string;  // Optional: from user profile
  email?: string;     // Optional: from user profile
  exp?: number;       // JWT expiration
  iat?: number;       // JWT issued at
  sub?: string;       // JWT subject
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, refreshToken?: string) => void;
  logout: () => void;
}