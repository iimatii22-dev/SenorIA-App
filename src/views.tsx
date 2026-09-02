import { CheckCircle2, ArrowRight, HelpCircle, Crown, Layers, Megaphone, MessageCircle, Wrench, RefreshCcw, ChevronLeft, Plus, Minus, Database, Rocket, Users, Download } from 'lucide-react';
import { useState, useEffect } from 'react';
import { lessons } from './data';
import { TopHat, GoldParticles } from './components';
import { ViewState, GreetingPreference, AppState } from './types';

// Add type for beforeinstallprompt event
interface BeforeInstallPromptEvent extends Event {
  readonly platforms: Array<string>;
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed',
    platform: string
  }>;
  prompt(): Promise<void>;
}

export function Onboarding({ onComplete }: { onComplete: (name: string, pref: GreetingPreference) => void }) {
  const [name, setName] = useState('');
  const [pref, setPref] = useState<GreetingPreference>('neutral');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) onComplete(name.trim(), pref);
  };

  return (
    <div className="flex flex-col items-center justify-center h-[100dvh] bg-black-base p-6 text-text-main text-center relative overflow-hidden">
      <GoldParticles />
      <div className="flex-1 flex flex-col items-center justify-center w-full relative z-10 max-w-sm">
        <div className="mb-8 relative">
           <div className="absolute inset-0 bg-gold-500/10 blur-[20px] rounded-full w-16 h-16 mx-auto"></div>
           <TopHat className="w-12 h-12 text-gold-500 drop-shadow-[0_0_10px_rgba(212,175,55,0.3)] relative z-10" />
        </div>
        <h1 className="font-serif text-3xl font-bold mb-3 uppercase text-gold-500 drop-shadow-[0_0_5px_rgba(212,175,55,0.2)]">
          ¿CÓMO TE LLAMÁS?
        </h1>
        <p className="font-sans text-text-sec text-sm mb-8 font-light leading-relaxed">
          Tu primer paso dentro de SeñorIA.
        </p>
        <form onSubmit={handleSubmit} className="w-full flex flex-col items-center">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-black-surface border-b-2 border-gold-500/30 text-center text-xl font-sans text-text-main p-4 focus:outline-none focus:border-gold-500 transition-colors placeholder:text-text-muted/30 mb-8"
            placeholder="Tu nombre"
            required
            autoFocus
          />

          {name.trim() && (
            <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-300">
              <p className="font-sans text-text-sec text-xs mb-4">¿Cómo preferís que te saludemos?</p>
              <div className="flex flex-col gap-2 mb-10 w-full">
                {[
                  { id: 'masculine', label: 'Bienvenido' },
                  { id: 'feminine', label: 'Bienvenida' },
                  { id: 'neutral', label: 'Prefiero no decirlo' }
                ].map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setPref(option.id as GreetingPreference)}
                    className={`w-full p-3 border rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                      pref === option.id
                        ? 'border-gold-500 text-gold-500 bg-gold-500/10'
                        : 'border-text-muted/20 text-text-muted hover:border-gold-500/50 hover:text-text-main'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <button
                type="submit"
                className="w-full bg-gold-500 text-black-base font-bold font-sans p-4 rounded-xl shadow-[0_0_15px_rgba(212,175,55,0.1)] hover:bg-gold-400 active:scale-[0.98] transition-all uppercase tracking-widest text-sm flex items-center justify-center gap-2"
              >
                Comenzar <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export function Splash({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-[100dvh] bg-black-base p-6 text-text-main text-center relative overflow-hidden">
      <GoldParticles />
      <div className="flex-1 flex flex-col items-center justify-center w-full relative z-10">
        <div className="w-20 h-20 bg-black-card border border-gold-500/20 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.05)] mb-8">
          <TopHat className="w-10 h-10 text-gold-500 drop-shadow-[0_0_5px_rgba(212,175,55,0.3)]" />
        </div>
        <h1 className="font-serif text-4xl font-bold mb-3 tracking-widest uppercase text-gold-500">SeñorIA</h1>
        <h2 className="font-serif text-text-sec text-lg mb-8 max-w-[280px] font-light">
          El arte de crear aplicaciones con Inteligencia Artificial.
        </h2>
      </div>
      <div className="w-full pb-8 relative z-10">
        <button
          onClick={onStart}
          className="w-full min-h-[48px] py-4 bg-gold-500 hover:bg-gold-400 text-black-base font-sans font-bold uppercase tracking-widest rounded-xl transition-all shadow-[0_0_15px_rgba(212,175,55,0.1)] active:scale-[0.98] flex items-center justify-center gap-3"
        >
          Acceder al Club <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

export function SkoolUpsell({ setView, userName }: { setView: (v: ViewState) => void, userName: string }) {
  return (
    <div className="min-h-full pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500 bg-black-base relative flex flex-col">
      <GoldParticles />
      
      <div className="flex-1 px-6 pt-12 pb-6 relative z-10 flex flex-col max-w-md mx-auto w-full">
        {/* Header Icon */}
        <div className="flex justify-center mb-8 relative">
           <div className="absolute inset-0 bg-gold-500/10 blur-[30px] rounded-full w-24 h-24 mx-auto"></div>
           <TopHat className="w-16 h-16 text-gold-500 drop-shadow-[0_0_10px_rgba(212,175,55,0.4)] relative z-10" />
        </div>

        {/* Titles */}
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl font-bold uppercase tracking-wide text-gold-500 mb-4 leading-tight drop-shadow-[0_0_5px_rgba(212,175,55,0.2)]">
            EL CLUB ESTÁ ABIERTO
          </h2>
          <p className="font-sans text-text-sec text-sm font-light leading-relaxed max-w-[300px] mx-auto">
            Ya creaste tu primera app con IA. Ahora aprendé a construir proyectos más completos, lanzarlos y llevarlos al mundo.
          </p>
        </div>

        {/* Benefits */}
        <div className="space-y-3 mb-10">
          {[
            { icon: Layers, text: 'Apps más avanzadas con IA.' },
            { icon: Database, text: 'Bases de datos, usuarios y funciones reales.' },
            { icon: Megaphone, text: 'Cómo crear anuncios y contenido con IA.' },
            { icon: Rocket, text: 'Cómo lanzar y vender tus aplicaciones.' },
            { icon: RefreshCcw, text: 'Nuevas clases, prompts y herramientas cada mes.' },
            { icon: Users, text: 'Comunidad privada y acompañamiento.' },
          ].map((benefit, i) => (
            <div key={i} className="flex items-center gap-4 bg-black-card border border-gold-500/10 p-4 rounded-xl shadow-[0_0_10px_rgba(212,175,55,0.02)]">
              <benefit.icon className="w-5 h-5 text-gold-500 shrink-0" />
              <span className="text-sm font-sans text-text-main">{benefit.text}</span>
            </div>
          ))}
        </div>

        {/* Price & CTA */}
        <div className="mt-auto text-center space-y-4">
          <div className="mb-8">
            <p className="font-serif text-[40px] font-bold text-gold-500 mb-1 leading-none drop-shadow-[0_0_5px_rgba(212,175,55,0.1)]">USD 9 <span className="text-xl">/ mes</span></p>
            <p className="text-[10px] uppercase tracking-widest text-text-muted font-bold">Cancelás cuando quieras</p>
          </div>

          <a
            href="https://www.skool.com/ia-builders-8873/plans"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-full min-h-[48px] py-4 bg-gold-500 hover:bg-gold-400 text-black-base font-sans font-bold uppercase tracking-widest text-xs rounded-xl shadow-[0_0_15px_rgba(212,175,55,0.1)] hover:scale-[1.02] transition-transform active:scale-[0.98]"
          >
            QUIERO UNIRME A SEÑORIA PRO
          </a>
        </div>
      </div>
    </div>
  );
}

export function Profile({ appState, updateState, setView }: { appState: AppState, updateState: (updates: Partial<AppState>) => void, setView: (v: ViewState) => void }) {
  const progress = Math.round((appState.completedLessonIds.length / lessons.length) * 100);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSModal, setShowIOSModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  useEffect(() => {
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
    if (isStandalone) {
      return;
    }
    const isIosDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    setIsIOS(isIosDevice);
    if (isIosDevice) {
      setIsInstallable(true);
    }
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setIsInstallable(true);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleInstallClick = async () => {
    if (isIOS) {
      setShowIOSModal(true);
      return;
    }
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
        setIsInstallable(false);
      }
    }
  };

  const handleReset = () => {
    updateState({
      completedLessonIds: [],
      lastLessonId: null,
      clubUnlocked: false
    });
    setShowResetModal(false);
    setView('home');
  };

  return (
    <div className="p-6 animate-in fade-in duration-300 font-sans pb-24">
      <h2 className="font-serif text-2xl font-bold uppercase tracking-wide text-gold-500 mb-6 drop-shadow-[0_0_5px_rgba(212,175,55,0.2)]">Mi Perfil</h2>
      
      <div className="bg-black-card border border-text-muted/10 rounded-2xl p-6 mb-6">
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-5">Progreso del Curso</h3>
        <div className="flex items-center gap-6">
          <div className="relative w-20 h-20 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-black-base"
                strokeWidth="3"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-gold-500 transition-all duration-1000 ease-out"
                strokeWidth="3"
                strokeDasharray={`${progress}, 100`}
                stroke="currentColor"
                fill="none"
                strokeLinecap="round"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute text-sm font-bold text-text-main">{progress}%</span>
          </div>
          <div>
            <p className="text-xs text-text-sec mb-1">Lecciones completadas</p>
            <p className="font-bold text-lg text-text-main">{appState.completedLessonIds.length} <span className="text-text-muted text-sm font-normal">de {lessons.length}</span></p>
          </div>
        </div>
      </div>

      <div className="bg-black-card border border-text-muted/10 rounded-2xl p-6 mb-6">
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-5">Datos de aprendizaje</h3>
        
        <div className="mb-6">
          <p className="text-xs text-text-sec mb-3">¿Cómo preferís que te saludemos?</p>
          <div className="flex gap-2">
            {[
              { id: 'masculine', label: 'Bienvenido' },
              { id: 'feminine', label: 'Bienvenida' },
              { id: 'neutral', label: 'Neutral' }
            ].map((option) => (
              <button
                key={option.id}
                onClick={() => updateState({ greetingPreference: option.id as GreetingPreference })}
                className={`flex-1 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                  appState.greetingPreference === option.id
                    ? 'border border-gold-500 text-gold-500 bg-gold-500/10'
                    : 'border border-text-muted/20 text-text-muted hover:border-gold-500/50 hover:text-text-main'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <button 
          onClick={() => setShowResetModal(true)} 
          className="w-full flex items-center justify-center p-3 rounded-xl border border-text-muted/20 text-text-muted hover:text-text-main hover:bg-black-surface hover:border-text-muted/40 transition-colors text-xs font-bold uppercase tracking-widest"
        >
          Reiniciar mi progreso
        </button>
      </div>

      <div className="bg-black-card border border-text-muted/10 rounded-2xl p-6 mb-6">
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-5">Soporte Ejecutivo</h3>
        <div className="space-y-3">
          <a href="https://wa.link/qldgpc" target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-black-surface transition-colors border border-text-muted/10 bg-black-surface">
            <div className="flex items-center gap-4">
              <MessageCircle className="text-text-main w-5 h-5" />
              <span className="text-sm font-medium text-text-main">Contactar soporte</span>
            </div>
            <ArrowRight className="text-text-muted w-4 h-4" />
          </a>
          <button onClick={() => setView('faq')} className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-black-surface transition-colors border border-text-muted/10 bg-black-surface">
            <div className="flex items-center gap-4">
              <HelpCircle className="text-text-main w-5 h-5" />
              <span className="text-sm font-medium text-text-main">Preguntas frecuentes</span>
            </div>
            <ArrowRight className="text-text-muted w-4 h-4" />
          </button>
        </div>
      </div>
      
      {isInstallable && (
        <div className="bg-black-card border border-gold-500/10 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-gold-500 shadow-[0_0_10px_rgba(212,175,55,0.4)]"></div>
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-4">Aplicación Nativa</h3>
          <p className="text-xs text-text-sec leading-relaxed mb-5">
            Instalá SeñorIA en tu dispositivo para acceder más rápido a tus clases.
          </p>
          <button 
            onClick={handleInstallClick}
            className="w-full flex items-center justify-center gap-2 p-4 rounded-xl hover:bg-black-surface transition-colors border border-gold-500/20 text-gold-500 font-bold uppercase tracking-widest text-xs"
          >
            <Download className="w-4 h-4" />
            Instalar SeñorIA App
          </button>
        </div>
      )}

      {showIOSModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-black-card border border-gold-500/30 rounded-2xl p-6 max-w-sm w-full text-center shadow-[0_0_30px_rgba(0,0,0,0.8)] relative">
            <div className="mx-auto w-16 h-16 bg-black-base rounded-full flex items-center justify-center border border-gold-500/20 mb-4">
              <TopHat className="w-8 h-8 text-gold-500" />
            </div>
            <h3 className="font-serif text-lg text-gold-500 font-bold mb-3 uppercase tracking-wide">Instalar SeñorIA</h3>
            <p className="font-sans text-sm text-text-sec leading-relaxed mb-6">
              Para instalar SeñorIA App en tu dispositivo iOS: tocá <strong>Compartir</strong> en el navegador y elegí <strong>"Agregar a pantalla de inicio"</strong>.
            </p>
            <button 
              onClick={() => setShowIOSModal(false)}
              className="w-full py-4 bg-gold-500 hover:bg-gold-400 text-black-base font-bold uppercase tracking-widest text-xs rounded-xl transition-all"
            >
              Entendido
            </button>
          </div>
        </div>
      )}

      {showResetModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-black-card border border-gold-500/30 rounded-2xl p-6 max-w-sm w-full text-center shadow-[0_0_30px_rgba(0,0,0,0.8)] relative">
            <h3 className="font-serif text-lg text-gold-500 font-bold mb-3 uppercase tracking-wide">¿Reiniciar el curso?</h3>
            <p className="font-sans text-sm text-text-sec leading-relaxed mb-6">
              Se borrará tu progreso, se volverá a bloquear el Club y vas a empezar desde la primera lección.
            </p>
            <div className="flex gap-3">
              <button 
                onClick={() => setShowResetModal(false)}
                className="flex-1 py-3 border border-text-muted/20 text-text-muted hover:text-text-main hover:bg-black-surface rounded-xl font-bold uppercase tracking-widest text-xs transition-all"
              >
                Cancelar
              </button>
              <button 
                onClick={handleReset}
                className="flex-1 py-3 bg-red-900/40 border border-red-500/30 text-red-500 hover:bg-red-900/60 rounded-xl font-bold uppercase tracking-widest text-xs transition-all"
              >
                Sí, reiniciar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function FAQ({ setView }: { setView: (v: ViewState) => void }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  const faqs = [
    {
      q: "¿Necesito saber programar para hacer este curso?",
      a: "No. El curso está diseñado para personas sin experiencia en programación. Vas a usar herramientas de IA que generan el código por ti, paso a paso."
    },
    {
      q: "¿Cuánto tiempo tarda en verse el curso básico completo?",
      a: "El curso está pensado para completarse en pocas horas, a tu ritmo. Podés verlo de una sola vez o dividirlo en varios días."
    },
    {
      q: "¿La app funciona sin internet?",
      a: "No, necesitás conexión a internet para ver los videos, ya que están alojados en la nube."
    },
    {
      q: "¿Voy a poder crear una app real después de este curso?",
      a: "Sí. El curso básico te enseña el proceso completo para crear tu primera app funcional con IA, desde la idea hasta tenerla lista."
    },
    {
      q: "¿Qué diferencia hay entre esta app y la comunidad de Skool?",
      a: "Esta app tiene el curso básico para que aprendas los fundamentos. La comunidad de Skool es el siguiente nivel: contenido avanzado, creación de anuncios con IA, comunidad privada y soporte continuo por una suscripción mensual."
    },
    {
      q: "¿Estoy obligado a suscribirme a Skool después del curso?",
      a: "No, es totalmente opcional. Podés quedarte solo con el curso básico de la app si lo prefieres."
    },
    {
      q: "¿Puedo cancelar la suscripción de Skool cuando quiera?",
      a: "Sí, la suscripción es mensual y podés cancelarla en el momento que quieras, sin compromisos a largo plazo."
    },
    {
      q: "¿Qué pasa si tengo un problema técnico con la app o los videos?",
      a: "Podés contactarnos directamente por WhatsApp desde el botón de Soporte y te ayudamos a resolverlo lo antes posible."
    },
    {
      q: "¿Sirve este curso si quiero crear apps para mi propio negocio, no para vender?",
      a: "Sí. Las herramientas y el proceso que enseñamos aplican tanto si querés crear apps para vender como si querés resolver un problema de tu propio negocio o el de un cliente."
    },
    {
      q: "¿Necesito comprar herramientas o software adicional para seguir el curso?",
      a: "El curso te muestra qué herramientas usar, incluyendo opciones gratuitas para empezar. Si más adelante querés escalar, te recomendamos alternativas, pero no es obligatorio pagar nada extra para completar el curso básico."
    }
  ];

  return (
    <div className="flex flex-col h-full bg-black-base animate-in fade-in duration-300 font-sans pb-safe">
      <div className="sticky top-0 z-20 bg-black-base/95 backdrop-blur-md border-b border-black-card">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3 overflow-hidden">
            <button
              onClick={() => setView('profile')}
              className="text-gold-500/80 hover:text-gold-500 p-2 -ml-2 rounded-full hover:bg-black-surface transition-colors shrink-0"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <h2 className="font-serif text-gold-500 font-bold uppercase tracking-widest text-sm truncate drop-shadow-[0_0_5px_rgba(212,175,55,0.2)]">Preguntas Frecuentes</h2>
          </div>
        </div>
      </div>

      <div className="flex-1 px-5 py-6 overflow-y-auto">
         <div className="space-y-4 mb-8">
           {faqs.map((faq, i) => (
             <div key={i} className="bg-black-card border border-text-muted/10 rounded-xl overflow-hidden">
               <button 
                 onClick={() => toggle(i)} 
                 className="w-full flex items-center justify-between p-4 min-h-[48px] text-left hover:bg-black-surface transition-colors"
               >
                 <span className="font-sans font-bold text-text-main text-sm pr-4 leading-snug">{faq.q}</span>
                 {openIndex === i ? (
                   <Minus className="w-5 h-5 text-gold-500 shrink-0" />
                 ) : (
                   <Plus className="w-5 h-5 text-gold-500 shrink-0" />
                 )}
               </button>
               <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === i ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                 <p className="p-4 pt-0 text-sm text-text-sec leading-relaxed font-sans">{faq.a}</p>
               </div>
             </div>
           ))}
         </div>

         <a
           href="https://wa.link/qldgpc"
           target="_blank"
           rel="noopener noreferrer"
           className="w-full min-h-[48px] py-4 border border-gold-500 hover:bg-gold-500/10 text-gold-500 font-bold uppercase tracking-widest text-xs rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2 mb-6"
         >
           <MessageCircle className="w-4 h-4" /> ¿Tenés otra duda? Escribinos
         </a>
      </div>
    </div>
  );
}
