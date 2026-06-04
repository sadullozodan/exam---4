import React, { useState, useEffect } from 'react';

export default function Loader() {
  const [progress, setProgress] = useState(0);

 
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const increment = Math.random() * 15;
        return Math.min(prev + increment, 100);
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0F0F0F] font-sans overflow-hidden">
      
  
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ 
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, 
          backgroundSize: '60px 60px' 
        }} 
      />

    
      <div className="absolute w-[300px] h-[300px] bg-[#E8A862]/10 rounded-full blur-[100px] animate-pulse" />

      <div className="relative z-10 flex flex-col items-center max-w-xs w-full px-4">
        
    
        <div className="mb-8 relative flex flex-col items-center">
          <h2 className="text-4xl font-black tracking-[0.3em] text-white select-none animate-pulse">
            WIN<span className="text-[#E8A862]">DOM</span>
          </h2>
          <div className="text-[9px] uppercase tracking-[0.6em] text-gray-500 mt-1 mr-[-0.6em]">
            Development
          </div>
        </div>

 
        <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden relative mb-3">
   
          <div 
            className="h-full bg-gradient-to-r from-[#8B5E3C] to-[#E8A862] transition-all duration-300 ease-out shadow-[0_0_10px_#E8A862]"
            style={{ width: `${progress}%` }}
          />
        </div>


        <div className="w-full flex justify-between items-center text-xs tracking-widest text-gray-400 uppercase font-light">
          <span className="animate-pulse">Загрузка лоиҳа...</span>
          <span className="font-bold text-[#E8A862] min-w-[35px] text-right">
            {Math.round(progress)}%
          </span>
        </div>

      </div>


      <div className="absolute bottom-8 text-[10px] tracking-[0.4em] text-white/20 uppercase font-light">
        Интизор шавед
      </div>
    </div>
  );
}