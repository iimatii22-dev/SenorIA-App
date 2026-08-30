export interface Lesson {
  id: number;
  title: string;
  description: string;
  videoId: string;
  duration: string;
  thumbnail: string;
}

export type ViewState = 'onboarding' | 'splash' | 'home' | 'courses' | 'video' | 'skool' | 'profile' | 'faq';
