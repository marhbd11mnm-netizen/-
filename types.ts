// Fix: Define and export all type interfaces used in the application.
// This resolves circular dependency and missing type export errors across the app.
export interface Video {
  id: string;
  title: string;
  creator: string;
  channelUrl: string;
  duration: string;
}

export interface LearningPath {
  id: string;
  title: string;
  description: string;
  videos: Video[];
  isPremium?: boolean;
}

export interface Grade {
    id: string;
    title: string;
    description: string;
    paths: LearningPath[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  timestamp: number;
}

export interface Note {
  time: number;
  text: string;
}
