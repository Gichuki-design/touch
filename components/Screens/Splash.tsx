import React, { useEffect } from 'react';
import { Hexagon } from 'lucide-react';

interface SplashProps {
  onFinish: () => void;
}

export const Splash: React.FC<SplashProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2500); // 2.5 seconds splash
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center overflow-hidden">
      <div className="relative">
        {/* Animated Background Blob */}
        <div className="absolute -inset-10 bg-indigo-600/30 rounded-full blur-3xl animate-pulse-slow"></div>
        
        {/* Logo Icon */}
        <div className="relative flex items-center justify-center w-24 h-24 bg-gray-900 rounded-2xl border border-gray-800 shadow-2xl mb-8 animate-[bounce_2s_infinite]">
          <Hexagon size={48} className="text-indigo-500" strokeWidth={1.5} />
          <div className="absolute text-2xl font-bold text-white">D</div>
        </div>
      </div>

      {/* Text Reveal */}
      <h1 className="text-4xl font-black text-white tracking-tighter mb-2 animate-[pulse_2s_ease-in-out]">
        Dev<span className="text-indigo-500">Folio</span>
      </h1>
      <p className="text-gray-400 text-sm tracking-widest uppercase animate-pulse">
        Loading Experience...
      </p>

      {/* Progress Bar */}
      <div className="w-48 h-1 bg-gray-900 rounded-full mt-8 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 w-full origin-left animate-[grow_2.5s_ease-out_forwards]" style={{ animationName: 'grow', animationDuration: '2.5s', animationTimingFunction: 'ease-out', animationFillMode: 'forwards', width: '100%' }}></div>
      </div>
      
      <style>{`
        @keyframes grow {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
};
