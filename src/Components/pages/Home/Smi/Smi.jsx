import React from 'react';
import businessOnlineImg from "../../../../assets/Image/image 3 (1).png";
import { t } from 'i18next';
import { useTranslation } from '../../../../../node_modules/react-i18next';

export default function MediaSection() {
    const { t, i18n } = useTranslation();
  return (
    <>
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="relative flex flex-col lg:flex-row items-stretch bg-[#222] overflow-hidden rounded-sm shadow-xl">
          <div className="relative z-20 w-full lg:w-1/2 p-8 md:p-16 flex flex-col justify-center">
            <div className="absolute inset-0 bg-gradient-to-r from-[#222] via-[#222]/90 to-transparent pointer-events-none"></div>
            <div className="relative z-10">
              <h2 className="text-[#EEA25B] text-2xl md:text-3xl font-bold uppercase mb-8 tracking-wider">
                {t("text113")}
              </h2>
              <h3 className="text-white text-xl md:text-2xl font-semibold mb-6 leading-snug">
                {t("text114")} <br /> {t("text115")}
              </h3>
              <blockquote className="text-gray-300 text-lg italic mb-10 leading-relaxed border-l-2 border-[#EEA25B] pl-6">
                {t("text116")}
              </blockquote>
              <button className="bg-[#EEA25B] text-white px-10 py-4 font-bold uppercase text-sm hover:bg-[#d88d46] transition-all w-fit shadow-lg">
                {t("text117")}
              </button>
            </div>
          </div>
          <div className="w-full lg:w-1/2 relative h-[400px] lg:h-auto">
            <img 
              src={businessOnlineImg} 
              alt="Бизнес Online news" 
              className="w-full h-full object-cover object-left"/>
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}