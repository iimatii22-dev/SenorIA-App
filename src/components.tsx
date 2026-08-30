import { Home, PlayCircle, User, Crown, Lock } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { ViewState } from './types';

export function TopHat({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 14V4h10v10H7zm-4 1h18v2H3v-2z" fill="currentColor" />
    </svg>
  );
}

export function GoldParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute top-[15%] left-[10%] w-32 h-32 bg-gold-500/10 rounded-full blur-[40px]"></div>
      <div className="absolute bottom-[20%] right-[10%] w-48 h-48 bg-gold-500/5 rounded-full blur-[50px]"></div>
    </div>
  );
}

export function TopBar({ onProfileClick, view }: { onProfileClick: () => void, view: ViewState }) {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-black-card bg-black-surface/95 backdrop-blur-md sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <TopHat className="text-gold-500 w-8 h-8 drop-shadow-[0_0_8px_rgba(212,175,55,0.2)]" />
        <h1 className="font-serif text-xl font-bold tracking-widest uppercase text-text-main">SeñorIA</h1>
      </div>
      {view !== 'profile' && (
        <button onClick={onProfileClick} className="w-10 h-10 rounded-full border border-text-muted/20 bg-black-card flex items-center justify-center hover:border-gold-500/50 transition-colors">
          <User className="text-gold-500 w-5 h-5" />
        </button>
      )}
    </header>
  );
}

export function BottomNav({ view, setView, isClubUnlocked }: { view: ViewState, setView: (v: ViewState) => void, isClubUnlocked: boolean }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const [justUnlocked, setJustUnlocked] = useState(false);
  const prevUnlocked = useRef(isClubUnlocked);

  useEffect(() => {
    if (isClubUnlocked && !prevUnlocked.current) {
      setJustUnlocked(true);
      const timer = setTimeout(() => setJustUnlocked(false), 2000);
      return () => clearTimeout(timer);
    }
    prevUnlocked.current = isClubUnlocked;
  }, [isClubUnlocked]);

  const handleClubClick = () => {
    if (isClubUnlocked) {
      setView('skool');
    } else {
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 4000);
    }
  };

  return (
    <nav className="h-20 border-t border-black-card bg-black-surface/95 backdrop-blur-xl flex justify-around items-center sticky bottom-0 z-40">
      <button
        onClick={() => setView('home')}
        className={`flex flex-col items-center justify-center w-full h-full gap-1 ${view === 'home' ? 'text-gold-500 drop-shadow-[0_0_8px_rgba(212,175,55,0.2)]' : 'text-text-muted hover:text-text-sec transition-colors'}`}
      >
        <Home className="w-5 h-5" />
        <span className="text-[10px] font-sans font-bold uppercase tracking-widest">Inicio</span>
      </button>
      <button
        onClick={() => setView('courses')}
        className={`flex flex-col items-center justify-center w-full h-full gap-1 ${(view === 'courses' || view === 'video') ? 'text-gold-500 drop-shadow-[0_0_8px_rgba(212,175,55,0.2)]' : 'text-text-muted hover:text-text-sec transition-colors'}`}
      >
        <PlayCircle className="w-5 h-5" />
        <span className="text-[10px] font-sans font-bold uppercase tracking-widest">Cursos</span>
      </button>
      
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        {showTooltip && (
          <div className="absolute bottom-full mb-4 w-64 bg-black-card border border-gold-500/20 p-4 rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.8)] z-50 animate-in fade-in slide-in-from-bottom-2">
            <p className="text-text-sec text-xs font-sans text-center leading-relaxed">
              Completá el curso básico de creación de apps con IA para desbloquear la puerta hacia El Salón Privado.
            </p>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 border-t-8 border-x-8 border-t-gold-500/20 border-x-transparent w-0 h-0"></div>
            <div className="absolute -bottom-[7px] left-1/2 -translate-x-1/2 border-t-[7px] border-x-[7px] border-t-black-card border-x-transparent w-0 h-0"></div>
          </div>
        )}
        <button
          onClick={handleClubClick}
          className={`relative flex flex-col items-center justify-center w-full h-full gap-1 transition-all ${isClubUnlocked ? (view === 'skool' ? 'text-gold-500 drop-shadow-[0_0_8px_rgba(212,175,55,0.2)]' : 'text-text-muted hover:text-text-sec') : 'text-text-muted/50 grayscale'}`}
        >
          <div className="relative">
            {justUnlocked && <div className="absolute inset-0 bg-gold-500 blur-md rounded-full animate-pulse opacity-30 scale-150"></div>}
            <Crown className={`relative z-10 w-5 h-5 ${!isClubUnlocked ? 'opacity-50' : ''}`} />
            {!isClubUnlocked && (
              <div className="absolute -bottom-1 -right-1 bg-black-surface rounded-full p-[2px] border border-black-card z-20">
                <Lock className="w-3 h-3 text-gold-500/80" />
              </div>
            )}
          </div>
          <span className="text-[10px] font-sans font-bold uppercase tracking-widest relative z-10">Salón</span>
        </button>
      </div>
    </nav>
  );
}
