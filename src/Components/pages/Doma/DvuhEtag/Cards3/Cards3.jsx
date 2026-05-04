import React from 'react';
import img5 from "../../../../../assets/Image/Rectangle 189.png"
import { useTranslation } from '../../../../../../node_modules/react-i18next';


const BookingBanner = () => {
  const { t, i18n } = useTranslation();
  return (
    <section className="relative w-full h-[400px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${img5})`,
          filter: "brightness(0.4)" 
        }}
      ></div>
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h2 className="text-white text-2xl md:text-4xl font-bold uppercase tracking-widest leading-tight mb-6">
          {t("text193")} <br />
          {t("text194")}  <span className="text-[#f2a96b]">ИЗУМРУДНЫЙ VILLAGE</span>
        </h2>
        <div className="flex items-center justify-center mb-6">
          <div className="h-[1px] w-full bg-gray-400 opacity-50"></div>
        </div>

        <p className="text-white text-lg md:text-xl font-medium mb-10">
          {t("text195")}  <span className="text-2xl font-bold">12</span>
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-[#f2a96b] text-white px-8 py-4 uppercase font-bold text-sm tracking-wider hover:bg-[#e0985a] transition-colors w-full sm:w-auto">
            {t("text196")} 
          </button>
          <button className="bg-white/80 hover:bg-white text-black px-8 py-4 uppercase font-bold text-sm tracking-wider transition-colors w-full sm:w-auto">
          {t("text197")} 
          </button>
        </div>
      </div>
    </section>
  );
};

export default BookingBanner;