
import React, { useState, useEffect } from 'react';

const LandingContent: React.FC = () => {
  const [revealedCount, setRevealedCount] = useState(0);
  const [isRevealing, setIsRevealing] = useState(false);
  const codeDigits = ['7', '2', '8']; // Código de 3 cifras
  const currentYear = new Date().getFullYear();

  // URL del logo de Box optimizada para carga directa
  const logoUrl = "https://elitemagnetica.box.com/shared/static/2szbg0pxtxndvedvzr1ra5sz1vui00s4.png";

  const startReveal = () => {
    if (isRevealing || revealedCount === codeDigits.length) return;
    setIsRevealing(true);
  };

  useEffect(() => {
    if (isRevealing && revealedCount < codeDigits.length) {
      const timer = setTimeout(() => {
        setRevealedCount(prev => prev + 1);
      }, 850);
      return () => clearTimeout(timer);
    } else if (revealedCount === codeDigits.length) {
      setIsRevealing(false);
    }
  }, [isRevealing, revealedCount]);

  return (
    <div className="relative z-10 text-center px-6 transition-all duration-1000 flex flex-col items-center py-10 md:py-20 max-w-4xl mx-auto w-full">
      
      {/* Logo Sección - Más refinado y con pulso sutil */}
      <div className="mb-12 md:mb-16 flex justify-center items-center relative">
        <img 
          src={logoUrl} 
          alt="Logo" 
          className="w-full h-auto max-w-[200px] md:max-w-[320px] object-contain logo-entrance brightness-[1.15]"
        />
        <div className="absolute inset-0 bg-[#D4AF37] rounded-full blur-[80px] opacity-[0.08] pointer-events-none -z-10 animate-pulse"></div>
      </div>

      <header className="mb-14 md:mb-20">
        <h1 className="font-cinzel text-xl md:text-3xl lg:text-4xl mb-8 tracking-[0.6em] text-[#D4AF37] flicker uppercase font-bold leading-tight">
          Te damos la bienvenida
        </h1>

        <div className="max-w-xl mx-auto space-y-6">
          <p className="text-sm md:text-base font-light text-gray-400 leading-relaxed italic opacity-80 tracking-widest">
            "Puede que lo abras tú o puede que llegues tarde."
          </p>
          <p className="text-base md:text-lg font-medium tracking-[0.3em] text-white/90 uppercase pt-4">
            El regalo está dentro. El acceso es este.
          </p>
        </div>
      </header>

      <div className="relative group w-full max-w-3xl">
        {/* Magnetismo dinámico */}
        <div 
          className="absolute inset-0 bg-[#D4AF37] blur-[120px] transition-all duration-1000 pointer-events-none -z-10"
          style={{ 
            opacity: isRevealing ? 0.2 : (revealedCount === codeDigits.length ? 0.25 : 0.05),
            transform: `scale(${1 + (revealedCount * 0.1)})`
          }}
        ></div>
        
        <div className="relative flex flex-col items-center">
          {/* Marco de Código Estilizado (Glassmorphism) */}
          <div className="w-full font-cinzel text-5xl md:text-8xl tracking-[0.3em] text-[#D4AF37] border-y border-[#D4AF37]/15 py-8 md:py-14 px-4 md:px-12 mb-12 bg-white/[0.02] backdrop-blur-sm shadow-[0_0_50px_rgba(0,0,0,0.5)] flex justify-center items-center">
            <span className="opacity-10 mr-4 md:mr-10 select-none text-white/20">[</span>
            <div className="flex justify-center min-w-[200px] md:min-w-[400px]">
              {codeDigits.map((digit, index) => (
                <span 
                  key={index} 
                  className={`inline-block mx-2 md:mx-6 transition-all duration-1000 transform ${
                    index < revealedCount 
                      ? 'opacity-100 translate-y-0 scale-100 blur-0' 
                      : 'opacity-0 -translate-y-8 scale-125 blur-xl'
                  }`}
                  style={{ 
                    transitionDelay: `${index * 100}ms`,
                    textShadow: index < revealedCount ? '0 0 30px rgba(212, 175, 55, 0.8)' : 'none'
                  }}
                >
                  {digit}
                </span>
              ))}
              {revealedCount === 0 && !isRevealing && (
                <span className="text-[#D4AF37]/5 animate-pulse text-2xl md:text-4xl tracking-tighter self-center absolute">
                  •••
                </span>
              )}
            </div>
            <span className="opacity-10 ml-4 md:ml-10 select-none text-white/20">]</span>
          </div>
          
          {revealedCount < codeDigits.length ? (
            <button 
              onClick={startReveal}
              disabled={isRevealing}
              className={`group/btn relative px-16 py-5 font-cinzel text-[11px] md:text-sm tracking-[0.7em] uppercase border-2 border-[#D4AF37] text-black transition-all duration-500 bg-[#D4AF37] overflow-hidden shadow-[0_0_25px_rgba(212,175,55,0.4)] animate-button-glow-pulse ${isRevealing ? 'opacity-50 cursor-wait' : 'opacity-100 cursor-pointer hover:bg-[#FFD700] hover:scale-105 active:scale-95 hover:shadow-[0_0_45px_rgba(212,175,55,0.7)]'}`}
            >
              <span className="relative z-10 font-bold">{isRevealing ? 'Descifrando' : 'Revelar Código'}</span>
              
              {/* Efecto de luz metálica blanca barriendo sobre el oro */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover/btn:animate-shimmer-metal pointer-events-none"></div>
              
              {/* Brillo en las esquinas - Invertido a negro para elegancia */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-black/30 opacity-0 group-hover/btn:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-black/30 opacity-0 group-hover/btn:opacity-100 transition-opacity"></div>
            </button>
          ) : (
            <div className="py-2">
              <p className="font-cinzel text-[#D4AF37] tracking-[0.8em] text-xs md:text-sm uppercase font-bold animate-pulse text-shadow-glow">
                Acceso Concedido
              </p>
            </div>
          )}
        </div>
      </div>

      <footer className="mt-24 md:mt-32 w-full border-t border-white/5 pt-10">
        <p className="text-[9px] md:text-[10px] tracking-[1.5em] text-[#D4AF37]/50 uppercase font-light text-center">
          Élite Magnética © {currentYear}
        </p>
      </footer>

      <style>{`
        @keyframes shimmerMetal {
          100% { transform: translateX(100%); }
        }
        @keyframes buttonGlowPulse {
          0%, 100% { 
            box-shadow: 0 0 15px rgba(212, 175, 55, 0.4);
            filter: brightness(1);
          }
          50% { 
            box-shadow: 0 0 35px rgba(212, 175, 55, 0.6);
            filter: brightness(1.15);
          }
        }
        .animate-shimmer-metal {
          animation: shimmerMetal 1.8s infinite;
        }
        .animate-button-glow-pulse {
          animation: buttonGlowPulse 4s ease-in-out infinite;
        }
        .flicker {
          animation: textFlicker 7s linear infinite;
        }
        .logo-entrance {
          animation: logoIn 2.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .text-shadow-glow {
          text-shadow: 0 0 20px rgba(212, 175, 55, 0.6);
        }
        @keyframes logoIn {
          from { opacity: 0; transform: scale(0.95); filter: blur(15px) brightness(0.5); }
          to { opacity: 1; transform: scale(1); filter: blur(0) brightness(1.15); }
        }
        @keyframes textFlicker {
          0%, 15%, 25%, 50%, 60%, 100% { 
            opacity: 1; 
            text-shadow: 0 0 12px rgba(212, 175, 55, 0.3); 
          }
          20%, 55% { 
            opacity: 0.85; 
            text-shadow: none; 
          }
        }
      `}</style>
    </div>
  );
};

export default LandingContent;
