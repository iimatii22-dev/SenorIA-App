import { PlayCircle, CheckCircle2, ChevronRight, Trophy, ChevronLeft, Video } from 'lucide-react';
import { useState, useEffect } from 'react';
import { lessons } from './data';
import { ViewState, AppState } from './types';
import { Crown } from 'lucide-react';
import { TopHat } from './components';

export function Home({ setView, appState, greeting, setCurrentLesson }: { setView: (v: ViewState) => void, appState: AppState, greeting: string, setCurrentLesson: (id: number, replace?: boolean) => void }) {
  const progress = Math.round((appState.completedLessonIds.length / lessons.length) * 100);
  const nextLessonId = appState.lastLessonId;
  const nextLesson = nextLessonId ? lessons.find(l => l.id === nextLessonId) : null;


  return (
    <div className="p-6 animate-in fade-in duration-300 pb-8 font-sans">
      <div className="mb-8">
        <h2 className="font-serif text-2xl font-bold uppercase tracking-wide text-gold-500 drop-shadow-[0_0_5px_rgba(212,175,55,0.2)]">Hola, {appState.userName || 'Creador'}</h2>
        <p className="font-sans text-text-sec mt-2 font-light text-sm leading-relaxed">Tu camino para crear con inteligencia artificial.</p>
      </div>

      {nextLesson && progress < 100 && (
        <div className="mb-8">
          <div className="p-5 bg-black-surface border border-gold-500/20 rounded-2xl relative overflow-hidden shadow-[0_0_15px_rgba(212,175,55,0.05)]">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-3">Continuar donde quedaste</h3>
            <p className="text-sm text-text-main font-semibold mb-4">{nextLesson.title}</p>
            <button
              onClick={() => setCurrentLesson(nextLesson.id)}
              className="w-full flex items-center justify-between p-3 bg-black-card border border-gold-500/30 rounded-xl hover:bg-gold-500/10 transition-colors"
            >
              <span className="text-gold-500 text-xs font-bold uppercase tracking-widest">Continuar con la clase</span>
              <PlayCircle className="text-gold-500 w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      <div className="p-6 bg-black-card border border-text-muted/10 rounded-2xl mb-10 relative overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.5)]">
        <div className="absolute top-0 left-0 w-1 h-full bg-gold-500 shadow-[0_0_10px_rgba(212,175,55,0.4)]"></div>
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-4">Cada lección te acerca a tu primera mini-app.</h3>
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-1.5 bg-black-base rounded-full overflow-hidden">
            <div className="h-full bg-gold-500 shadow-[0_0_10px_rgba(212,175,55,0.8)] rounded-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
          </div>
          <span className="font-bold text-sm text-gold-500">{progress}%</span>
        </div>
        {progress === 100 ? (
          <button
            onClick={() => setView('skool')}
            className="w-full min-h-[48px] py-4 border border-gold-500 text-gold-500 font-bold uppercase tracking-widest text-xs rounded-xl transition-all hover:bg-gold-500/10 active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <Trophy className="w-4 h-4" /> Ver siguiente paso
          </button>
        ) : (
          <button
            onClick={() => setView('courses')}
            className="w-full min-h-[48px] py-4 bg-gold-500 hover:bg-gold-400 text-black-base font-bold uppercase tracking-widest text-xs rounded-xl transition-all shadow-[0_0_15px_rgba(212,175,55,0.1)] active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <PlayCircle className="w-4 h-4" /> Continuar curso
          </button>
        )}
      </div>

      <h3 className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-4">Módulos destacados</h3>
      <div className="space-y-4">
        {lessons.slice(0, 2).map((lesson) => (
          <div key={lesson.id} onClick={() => setView('courses')} className="flex gap-4 items-center bg-black-card border border-text-muted/10 p-3 rounded-xl hover:border-gold-500/30 transition-colors cursor-pointer">
            <div className="w-20 h-20 rounded-lg bg-black-base overflow-hidden shrink-0 relative">
              <img src={lesson.thumbnail} alt={lesson.title} className="w-full h-full object-cover opacity-80 saturate-50 mix-blend-luminosity" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <PlayCircle className="text-gold-500 w-6 h-6 opacity-90" />
              </div>
            </div>
            <div className="flex-1 min-w-0 pr-2">
              <h4 className="font-sans font-semibold text-text-main text-sm truncate mb-1">{lesson.title}</h4>
              <p className="text-[10px] text-text-sec flex items-center gap-1.5 font-medium"><Video className="w-3 h-3" /> {lesson.duration} minutos</p>
            </div>
          </div>
        ))}
        <button
          onClick={() => setView('courses')}
          className="w-full text-center text-xs font-bold uppercase tracking-widest text-gold-500 py-4 mt-2 hover:bg-black-card rounded-xl transition-colors border border-transparent hover:border-gold-500/20 min-h-[48px]"
        >
          Ver todos los módulos
        </button>
      </div>
    </div>
  );
}

export function CourseList({ setView, watched, setCurrentLesson }: { setView: (v: ViewState) => void, watched: number[], setCurrentLesson: (id: number, replace?: boolean) => void }) {
  return (
    <div className="p-6 animate-in fade-in duration-300 pb-8 font-sans">
      <div className="mb-6">
        <span className="block text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2">CREACIÓN DE MINI-APPS CON IA</span>
        <h2 className="font-serif text-2xl font-bold uppercase tracking-wide text-gold-500 drop-shadow-[0_0_5px_rgba(212,175,55,0.2)]">Curso Básico</h2>
      </div>
      <div className="space-y-4">
        {lessons.map((lesson) => {
          const isWatched = watched.includes(lesson.id);
          return (
            <button
              key={lesson.id}
              onClick={() => {
                setCurrentLesson(lesson.id);
                setView('video');
              }}
              className={`w-full text-left flex gap-4 items-center p-3 rounded-xl transition-all active:scale-[0.98] ${isWatched ? 'bg-black-surface border border-gold-500/20 hover:bg-black-surface' : 'bg-black-card border border-text-muted/10 hover:border-gold-500/50'}`}
            >
              <div className="w-24 h-24 rounded-lg bg-black-base overflow-hidden shrink-0 relative">
                <img src={lesson.thumbnail} alt={lesson.title} className="w-full h-full object-cover opacity-80 saturate-50 mix-blend-luminosity" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <PlayCircle className={`w-8 h-8 ${isWatched ? 'text-gold-500/50' : 'text-gold-500 drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]'}`} />
                </div>
              </div>
              <div className="flex-1 min-w-0 py-1">
                <div className="flex justify-between items-start mb-1 gap-2">
                  <h4 className="font-semibold text-text-main text-sm leading-snug line-clamp-2">{lesson.title}</h4>
                  {isWatched && <CheckCircle2 className="text-gold-500 w-5 h-5 shrink-0" />}
                </div>
                <p className="text-xs text-text-sec mb-3 font-medium flex items-center gap-1.5"><Video className="w-3.5 h-3.5" /> {lesson.duration} minutos</p>
                <span className={`text-[9px] font-bold tracking-widest uppercase px-2 py-1 rounded border ${isWatched ? 'text-gold-500 bg-gold-500/5 border-gold-500/20' : 'text-text-muted bg-black-surface border-text-muted/10'}`}>
                  {isWatched ? 'Completado' : 'Pendiente'}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function VideoPlayer({ lessonId, setView, markWatched, watched, setCurrentLesson }: { lessonId: number | null, setView: (v: ViewState) => void, markWatched: (id: number) => void, watched: number[], setCurrentLesson: (id: number, replace?: boolean) => void }) {
  const lesson = lessons.find(l => l.id === lessonId) || lessons[0];
  const currentIndex = lessons.findIndex(l => l.id === lesson.id);
  const isLast = currentIndex === lessons.length - 1;
  const isWatched = watched.includes(lesson.id);
  const progress = Math.round((watched.length / lessons.length) * 100);

  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeError, setIframeError] = useState(false);

  useEffect(() => {
    setIframeLoaded(false);
    setIframeError(false);
  }, [lesson.id]);

  const handleNext = () => {
    markWatched(lesson.id);
    if (isLast) {
      setView('skool');
    } else {
      setCurrentLesson(lessons[currentIndex + 1].id, true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentLesson(lessons[currentIndex - 1].id, true);
    }
  };

  const handleRetry = () => {
    setIframeLoaded(false);
    setIframeError(false);
    // Force re-render of iframe by tricking React with a tiny delay or just relying on state toggle
    setTimeout(() => {
      setIframeError(false); // Should re-trigger src load if we do it right, but standard iframe doesn't reload on state change unless key changes.
    }, 10);
  };

  return (
    <div className="flex flex-col h-full bg-black-base animate-in fade-in duration-300 font-sans">
      <div className="sticky top-0 z-20 bg-black-surface/95 backdrop-blur-md border-b border-black-card pt-safe">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3 overflow-hidden">
            <button
              onClick={() => setView('courses')}
              className="text-gold-500/80 hover:text-gold-500 p-2 -ml-2 rounded-full hover:bg-black-card transition-colors shrink-0"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <h2 className="text-text-main text-sm font-semibold truncate">{lesson.title}</h2>
          </div>
          <TopHat className="text-gold-500 w-5 h-5 shrink-0 ml-4 drop-shadow-[0_0_5px_rgba(212,175,55,0.4)]" />
        </div>
      </div>

      <div 
        className="w-[calc(100%-1.5rem)] mx-auto mt-4 bg-black rounded-2xl border border-gold-500/10 overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.5)] shrink-0 relative aspect-video"
      >
        {/* Error State */}
        {iframeError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black-base p-4 text-center z-20">
            <Video className="w-8 h-8 text-gold-500 mb-2 opacity-80" />
            <h3 className="font-sans font-bold text-text-main text-sm mb-1">No pudimos cargar esta clase</h3>
            <p className="text-xs text-text-sec mb-3">Verificá tu conexión y volvé a intentarlo.</p>
            <button 
              onClick={() => setIframeError(false)} // resets error to try loading again
              className="px-4 py-2 border border-text-muted/20 text-gold-500 text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-black-surface transition-colors"
            >
              Reintentar
            </button>
          </div>
        )}

        {/* Loading Skeleton */}
        {!iframeLoaded && !iframeError && (
          <div className="absolute inset-0 bg-black-surface animate-pulse z-10 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-black-card border border-gold-500/10 flex items-center justify-center">
              <Video className="w-5 h-5 text-gold-500/30" />
            </div>
          </div>
        )}

        {/* Video Player */}
        {!iframeError && (
          <iframe
            key={lesson.id} // Ensures iframe fully reloads when lesson changes
            className={`w-full h-full absolute top-0 left-0 transition-opacity duration-500 ${iframeLoaded ? 'opacity-100' : 'opacity-0'}`}
            src={`https://player.vimeo.com/video/${lesson.videoId}?badge=0&autopause=0&player_id=0&app_id=58479`}
            title={`CLASE ${lesson.id}`}
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            allowFullScreen
            webkitAllowFullScreen
            mozAllowFullScreen
            frameBorder="0"
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => setIframeLoaded(true)}
            onError={() => setIframeError(true)}
          ></iframe>
        )}
      </div>

      <div className="flex-1 bg-black-base relative z-10 px-5 py-6 overflow-y-auto">
        <div className="mb-6">
          <span className="block text-[10px] font-bold uppercase tracking-widest text-text-muted mb-3">
            Módulo 1 · Lección {currentIndex + 1} de {lessons.length}
          </span>
          <h1 className="font-serif text-2xl font-bold text-gold-500 drop-shadow-[0_0_5px_rgba(212,175,55,0.2)] leading-tight mb-2 flex items-center gap-2">
            {lesson.title}
            {isWatched && <CheckCircle2 className="text-gold-500 w-5 h-5 shrink-0" />}
          </h1>
          <p className="text-[11px] font-bold uppercase tracking-widest text-gold-500/80 mb-4 flex items-center gap-1.5">
            <Video className="w-3.5 h-3.5" />
            Duración: {lesson.duration} minutos
          </p>
          <p className="text-text-sec text-sm leading-relaxed">
            {lesson.description}
          </p>
        </div>

        <div className="p-5 bg-black-card border border-text-muted/10 rounded-xl mb-8">
          <div className="flex justify-between items-end mb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Progreso del curso</span>
            <span className="text-xs font-bold text-gold-500">{progress}%</span>
          </div>
          <div className="w-full h-1.5 bg-black-base rounded-full overflow-hidden">
            <div className="h-full bg-gold-500 shadow-[0_0_10px_rgba(212,175,55,0.8)] rounded-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className="space-y-4 mt-auto pb-6">
          <button
            onClick={handleNext}
            className="w-full min-h-[48px] py-4 bg-gold-500 hover:bg-gold-400 text-black-base font-bold uppercase tracking-widest text-xs rounded-xl transition-all shadow-[0_0_15px_rgba(212,175,55,0.1)] active:scale-[0.98]"
          >
            {isLast ? 'Finalizar curso' : 'Marcar como vista y continuar'}
          </button>
          
          {currentIndex > 0 && (
            <button
              onClick={handlePrev}
              className="w-full min-h-[48px] py-4 border border-text-muted/20 text-gold-500 hover:bg-black-surface hover:border-gold-500/50 font-bold uppercase tracking-widest text-xs rounded-xl transition-all active:scale-[0.98]"
            >
              Lección anterior
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
