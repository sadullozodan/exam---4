import React from 'react';
import {useTranslation} from '../../../../../../node_modules/react-i18next';
const IzumrudnyBanner = () => {
  const {t} = useTranslation();
  return (
    <section className="w-full py-10 px-4 bg-white">
      <div 
        className="relative max-w-[1200px] mx-auto h-[450px] md:h-[500px] flex flex-col items-center justify-center text-center overflow-hidden rounded-sm shadow-xl"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 px-4 w-full max-w-4xl">
         
          <h2 className="text-white text-2xl md:text-4xl font-bold tracking-wider leading-tight uppercase">
            {t("text338")}
            <br />
            <span className="text-[#f1a35b]">{t("text339")}</span>
          </h2>

          <div className="w-full h-[1px] bg-white/30 my-8"></div>

          <p className="text-white text-lg md:text-xl font-medium mb-10">
            {t("text340")}: <span className="text-[#f1a35b] text-2xl ml-2">12</span>
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button className="w-full md:w-auto bg-[#f1a35b] hover:bg-[#e0924a] text-white font-bold py-4 px-8 uppercase transition-all duration-300">
              {t("text341")}
            </button>
            
            <button className="w-full md:w-auto bg-white/30 hover:bg-white/40 text-white font-bold py-4 px-8 uppercase backdrop-blur-sm border border-white/20 transition-all duration-300">
              {t("text342")}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IzumrudnyBanner;