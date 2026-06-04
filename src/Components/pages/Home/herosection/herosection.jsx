import React, { useState, useEffect } from 'react';
import img from "../../../../assets/Image/Rectangle 37.png";
import managerImg from "../../../../assets/Image/Rectangle 157 (1).png";
import { useTranslation } from "../../../../../node_modules/react-i18next";

const HeroSection = () => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  useEffect(() => {
    let timer;
    if (isPlayingVideo) {
      timer = setTimeout(() => {
        setIsPlayingVideo(false);
      }, 10000); 
    }
    return () => clearTimeout(timer);
  }, [isPlayingVideo]);

  return (
    <div className="relative w-full overflow-hidden">
      <style>
        {`
          @keyframes slowZoom {
            0% { transform: scale(1); }
            50% { transform: scale(1.1) translateX(10px); }
            100% { transform: scale(1); }
          }
          .animate-bg-video {
            animation: slowZoom 10s infinite ease-in-out;
          }
        `}
      </style>

      <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
        <div 
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ${
            isPlayingVideo ? 'animate-bg-video scale-110' : 'scale-100'
          }`}
          style={{ backgroundImage: `url(${img})` }}
        />

        <div className={`absolute inset-0 z-10 transition-colors duration-1000 ${
          isPlayingVideo ? 'bg-black/20' : 'bg-black/40'
        }`}></div>
        
        <div className="container mx-auto px-6 relative z-20 text-white">
          <div className="max-w-2xl">
            <h2 className="text-xl md:text-2xl font-light tracking-widest mb-2 uppercase">
                {t("text37")}
            </h2>
            <h1 className="text-7xl md:text-9xl font-bold leading-none mb-6">
              <span className="text-[#E8A862]">WIN</span>
            </h1>
            <p className="text-lg md:text-xl font-light max-w-md mb-10 leading-relaxed">
              {t("text38")}
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-[#E8A862] hover:bg-[#d49652] text-white px-8 py-4 text-sm font-bold transition-all uppercase">
                {t("text39")}
              </button>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="border border-white/50 hover:border-white bg-white/10 hover:bg-white/20 text-white px-8 py-4 text-sm font-bold transition-all uppercase backdrop-blur-sm"
              >
                {t("text40")}
              </button>
            </div>
          </div>
        </div>

        <div 
          onClick={() => setIsPlayingVideo(!isPlayingVideo)}
          className="absolute bottom-20 right-10 md:right-20 z-20 flex items-center gap-4 cursor-pointer group"
        >
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-white/30 flex items-center justify-center bg-[#E8A862]/20 group-hover:bg-[#E8A862]/40 transition-all">
            {isPlayingVideo ? (
              <div className="flex gap-1.5 animate-pulse">
                <div className="w-1.5 h-5 bg-white rounded-sm"></div>
                <div className="w-1.5 h-5 bg-white rounded-sm"></div>
              </div>
            ) : (
              <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[15px] border-l-white border-b-[8px] border-b-transparent ml-1"></div>
            )}
          </div>
          <span className="text-white text-xs font-bold tracking-widest uppercase">
            {isPlayingVideo ? "Эффект фаъол" : t("text41")}
          </span>
        </div>
      </section>

      {/* МОДАЛКАИ ИСЛОҲШУДА */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white max-w-[850px] w-full flex flex-col md:flex-row relative shadow-2xl overflow-hidden">
            
            {/* Тугмаи Х (Маҳкам кардан) */}
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 z-50 text-gray-400 hover:text-black transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Тарафи чап: Сурат */}
            <div className="hidden md:block md:w-1/2 bg-gray-100">
              <img src={managerImg} alt="Manager" className="w-full h-full object-cover" />
            </div>

            {/* Тарафи рост: Форма */}
            <div className="w-full md:w-1/2 p-8 md:p-10 text-black">
              <h3 className="text-xl font-bold mb-2">{t("text244")}</h3>
              <p className="text-sm text-gray-500 mb-6">{t("text245")}</p>
              
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="text" 
                  placeholder={t("text72")} 
                  className="w-full border-b border-gray-300 py-2 outline-none focus:border-[#E8A862]" 
                />
                <input 
                  type="tel" 
                  placeholder={t("text217")} 
                  className="w-full border-b border-gray-300 py-2 outline-none focus:border-[#E8A862]" 
                />
                <textarea 
                  placeholder="Ваши вопросы..." 
                  className="w-full border-b border-gray-300 py-2 outline-none focus:border-[#E8A862] resize-none"
                  rows="2"
                ></textarea>
                
                <button className="w-full bg-[#E8A862] text-white py-4 font-bold uppercase mt-4 hover:bg-[#d49652] transition-all">
                   {t("text40")}
                </button>
                
                <p className="text-[10px] text-gray-400 mt-4 leading-tight">
                  {t("text228")}
                </p>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroSection;