export interface Lesson {
  id: number;
  title: string;
  description: string;
  videoId: string;
  duration: string;
  thumbnail: string;
}

export type ViewState = 'onboarding' | 'splash' | 'home' | 'courses' | 'video' | 'skool' | 'profile' | 'faq';

export type GreetingPreference = 'masculine' | 'feminine' | 'neutral';

export interface AppState {
  userName: string;
  greetingPreference: GreetingPreference;
  completedLessonIds: number[];
  clubUnlocked: boolean;
  lastLessonId: number | null;
  onboardingCompleted: boolean;
}
