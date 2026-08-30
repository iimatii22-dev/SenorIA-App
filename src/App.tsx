import { useState, useEffect } from 'react';
import { TopBar, BottomNav } from './components';
import { Onboarding, Splash, SkoolUpsell, Profile, FAQ } from './views';
import { Home, CourseList, VideoPlayer } from './course';
import { ViewState } from './types';
import { Crown } from 'lucide-react';
import { lessons } from './data';

export default function App() {
  const [userName, setUserName] = useState<string>(() => sessionStorage.getItem('userName') || '');
  const [view, setView] = useState<ViewState>(userName ? 'splash' : 'onboarding');
  const [currentLesson, setCurrentLesson] = useState<number | null>(null);
  
  const [watched, setWatched] = useState<number[]>(() => {
    try {
      const saved = sessionStorage.getItem('watchedLessons');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const isClubUnlocked = watched.length === lessons.length;
  const [showUnlockSnack, setShowUnlockSnack] = useState(false);
  const [prevUnlocked, setPrevUnlocked] = useState(isClubUnlocked);

  useEffect(() => {
    if (isClubUnlocked && !prevUnlocked) {
      setShowUnlockSnack(true);
      setTimeout(() => setShowUnlockSnack(false), 4500);
    }
    setPrevUnlocked(isClubUnlocked);
  }, [isClubUnlocked, prevUnlocked]);

  useEffect(() => {
    sessionStorage.setItem('watchedLessons', JSON.stringify(watched));
  }, [watched]);

  const handleSaveName = (name: string) => {
    setUserName(name);
    sessionStorage.setItem('userName', name);
    setView('splash');
  };

  const markWatched = (id: number) => {
    if (!watched.includes(id)) {
      setWatched([...watched, id]);
    }
  };

  if (view === 'onboarding') {
    return <Onboarding onComplete={handleSaveName} />;
  }

  if (view === 'splash') {
    return <Splash onStart={() => setView('home')} />;
  }

  return (
    <div className="flex flex-col h-[100dvh] bg-black-base text-text-main font-sans max-w-md mx-auto relative overflow-hidden md:border-x md:border-gold-500/10 md:shadow-[0_0_50px_rgba(0,0,0,0.5)]">
      {view !== 'video' && <TopBar view={view} onProfileClick={() => setView('profile')} />}
      
      {showUnlockSnack && (
        <div className="absolute bottom-24 left-4 right-4 bg-black-card border border-gold-500/30 text-text-main p-4 rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.8)] z-50 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <Crown className="w-6 h-6 text-gold-500 shrink-0 drop-shadow-md" />
          <p className="font-sans text-sm leading-tight">{userName}, desbloqueaste el Club.</p>
        </div>
      )}

      <main className="flex-1 overflow-y-auto">
        {view === 'home' && <Home setView={setView} watched={watched} userName={userName} />}
        {view === 'courses' && <CourseList setView={setView} watched={watched} setCurrentLesson={setCurrentLesson} />}
        {view === 'video' && <VideoPlayer lessonId={currentLesson} setView={setView} markWatched={markWatched} watched={watched} setCurrentLesson={setCurrentLesson} />}
        {view === 'skool' && <SkoolUpsell setView={setView} userName={userName} />}
        {view === 'profile' && <Profile watched={watched} setView={setView} />}
        {view === 'faq' && <FAQ setView={setView} />}
      </main>

      {view !== 'video' && <BottomNav view={view} setView={setView} isClubUnlocked={isClubUnlocked} />}
    </div>
  );
}
