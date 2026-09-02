import { useState, useEffect, useCallback } from 'react';
import { TopBar, BottomNav } from './components';
import { Onboarding, Splash, SkoolUpsell, Profile, FAQ } from './views';
import { Home, CourseList, VideoPlayer } from './course';
import { ViewState, AppState, GreetingPreference } from './types';
import { Crown } from 'lucide-react';
import { lessons } from './data';

const STATE_KEY = 'senoria_app_state_v1';

const defaultState: AppState = {
  userName: '',
  greetingPreference: 'neutral',
  completedLessonIds: [],
  clubUnlocked: false,
  lastLessonId: null,
  onboardingCompleted: false
};

export default function App() {
  const [appState, setAppState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STATE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Ensure all properties exist in case of old or corrupted data
        return { ...defaultState, ...parsed };
      }
    } catch {
      // Ignored
    }
    
    // Migration from old sessionStorage if exists
    try {
      const oldName = sessionStorage.getItem('userName');
      const oldWatched = sessionStorage.getItem('watchedLessons');
      if (oldName || oldWatched) {
        const parsedWatched = oldWatched ? JSON.parse(oldWatched) : [];
        return {
          ...defaultState,
          userName: oldName || '',
          completedLessonIds: parsedWatched,
          clubUnlocked: parsedWatched.length === lessons.length,
          lastLessonId: parsedWatched.length > 0 ? parsedWatched[parsedWatched.length - 1] : null,
          onboardingCompleted: !!oldName
        };
      }
    } catch {
      // Ignored
    }
    return defaultState;
  });

  const [currentHash, setCurrentHash] = useState(window.location.hash);
  const [showUnlockSnack, setShowUnlockSnack] = useState(false);
  const [prevUnlocked, setPrevUnlocked] = useState(appState.clubUnlocked);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem(STATE_KEY, JSON.stringify(appState));
  }, [appState]);

  // Handle routing
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Unlock snackbar
  useEffect(() => {
    if (appState.clubUnlocked && !prevUnlocked) {
      setShowUnlockSnack(true);
      setTimeout(() => setShowUnlockSnack(false), 4500);
    }
    setPrevUnlocked(appState.clubUnlocked);
  }, [appState.clubUnlocked, prevUnlocked]);

  // Helper to update app state
  const updateState = (updates: Partial<AppState>) => {
    setAppState(prev => ({ ...prev, ...updates }));
  };

  // Navigate helper
  const navigate = useCallback((hash: string) => {
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    }
  }, []);

  // Determine current view from hash
  let view: ViewState = 'splash';
  let lessonIdMatch = null;

  if (!appState.onboardingCompleted) {
    view = 'onboarding';
  } else if (!currentHash || currentHash === '#/' || currentHash === '#/splash') {
    // If onboarding is done, skip splash if we just loaded or show splash briefly?
    // Let's just treat empty hash as home if onboarding is done, 
    // but the prompt says "splash" was there. We will map empty to home for returning users.
    if (!currentHash || currentHash === '#/') {
      // replace state so back button doesn't go to empty
      window.history.replaceState(null, '', '#/home');
      view = 'home';
    } else {
      view = 'splash';
    }
  } else if (currentHash.startsWith('#/home')) {
    view = 'home';
  } else if (currentHash.startsWith('#/curso')) {
    view = 'courses';
  } else if (currentHash.startsWith('#/leccion/')) {
    view = 'video';
    lessonIdMatch = parseInt(currentHash.split('#/leccion/')[1]);
  } else if (currentHash.startsWith('#/club')) {
    if (appState.clubUnlocked) {
      view = 'skool';
    } else {
      // Redirect to home if not unlocked
      window.history.replaceState(null, '', '#/home');
      view = 'home';
    }
  } else if (currentHash.startsWith('#/perfil')) {
    view = 'profile';
  } else if (currentHash.startsWith('#/faq')) {
    view = 'faq';
  } else {
    view = 'home';
  }

  // Handle navigation requests from components using setView pattern
  const handleSetView = (newView: ViewState) => {
    switch (newView) {
      case 'home': navigate('#/home'); break;
      case 'courses': navigate('#/curso'); break;
      case 'skool': navigate('#/club'); break;
      case 'profile': navigate('#/perfil'); break;
      case 'faq': navigate('#/faq'); break;
      case 'splash': navigate('#/splash'); break;
      case 'onboarding': navigate('#/onboarding'); break;
      case 'video': 
        if (lessonIdMatch) navigate(`#/leccion/${lessonIdMatch}`); 
        break;
    }
  };

  const handleSetLesson = (id: number, replaceState: boolean = false) => {
    if (replaceState) {
      window.history.replaceState(null, '', `#/leccion/${id}`);
      setCurrentHash(`#/leccion/${id}`);
    } else {
      navigate(`#/leccion/${id}`);
    }
  };

  const handleOnboardingComplete = (name: string, preference: GreetingPreference) => {
    updateState({ 
      userName: name, 
      greetingPreference: preference,
      onboardingCompleted: true 
    });
    window.history.replaceState(null, '', '#/home');
  };

  const markWatched = (id: number) => {
    setAppState(prev => {
      const newWatched = prev.completedLessonIds.includes(id) 
        ? prev.completedLessonIds 
        : [...prev.completedLessonIds, id];
        
      const currentIndex = lessons.findIndex(l => l.id === id);
      const isLast = currentIndex === lessons.length - 1;
      
      return {
        ...prev,
        completedLessonIds: newWatched,
        clubUnlocked: isLast ? true : prev.clubUnlocked,
        lastLessonId: isLast ? id : lessons[currentIndex + 1].id
      };
    });
  };

  const getGreeting = () => {
    if (appState.greetingPreference === 'masculine') return 'Bienvenido';
    if (appState.greetingPreference === 'feminine') return 'Bienvenida';
    return 'Hola';
  };

  if (view === 'onboarding') {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  if (view === 'splash') {
    return <Splash onStart={() => navigate('#/home')} />;
  }

  return (
    <div className="flex flex-col h-[100dvh] bg-black-base text-text-main font-sans max-w-md mx-auto relative overflow-hidden md:border-x md:border-gold-500/10 md:shadow-[0_0_50px_rgba(0,0,0,0.5)]">
      {view !== 'video' && <TopBar view={view} onProfileClick={() => handleSetView('profile')} />}
      
      {showUnlockSnack && (
        <div className="absolute bottom-24 left-4 right-4 bg-black-card border border-gold-500/30 text-text-main p-4 rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.8)] z-50 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <Crown className="w-6 h-6 text-gold-500 shrink-0 drop-shadow-md" />
          <p className="font-sans text-sm leading-tight">{appState.userName}, desbloqueaste el Club.</p>
        </div>
      )}

      <main className="flex-1 overflow-y-auto">
        {view === 'home' && <Home setView={handleSetView} appState={appState} greeting={getGreeting()} setCurrentLesson={handleSetLesson} />}
        {view === 'courses' && <CourseList setView={handleSetView} watched={appState.completedLessonIds} setCurrentLesson={handleSetLesson} />}
        {view === 'video' && <VideoPlayer lessonId={lessonIdMatch} setView={handleSetView} markWatched={markWatched} watched={appState.completedLessonIds} setCurrentLesson={handleSetLesson} />}
        {view === 'skool' && <SkoolUpsell setView={handleSetView} userName={appState.userName} />}
        {view === 'profile' && <Profile appState={appState} updateState={updateState} setView={handleSetView} />}
        {view === 'faq' && <FAQ setView={handleSetView} />}
      </main>

      {view !== 'video' && <BottomNav view={view} setView={handleSetView} isClubUnlocked={appState.clubUnlocked} />}
    </div>
  );
}
