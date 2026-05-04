import { Link } from 'react-router-dom';
import React from 'react';
import img3 from "../../../../../assets/Image/image 3 (2).png"
import { useTranslation } from '../../../../../../node_modules/react-i18next';



export default function Cards1() {
   const { t, i18n } = useTranslation();
  return (
    <section className="py-16 px-4 max-w-7xl mx-auto font-sans">
      <h1 className="text-4xl font-bold mb-12 uppercase">
        <span className="text-[#f2a96b] font-light">{t("text158")}</span>{t("text159")}
      </h1>
      <div className="relative w-full min-h-[500px] overflow-hidden group border border-gray-100">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ 
            backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.9) 30%, rgba(0,0,0,0.3) 100%), url('${img3}')` 
          }}
        />
        <div className="relative z-10 p-8 md:p-16 flex flex-col justify-center h-full max-w-2xl text-white">
          <h2 className="text-3xl font-bold mb-8 leading-tight">
            {t("text160")}
          </h2>
          <p className="text-gray-300 text-lg mb-10 leading-relaxed italic border-l-2 border-[#f2a96b] pl-6">
            {t("text161")}
          </p>
          <Link 
            to="/companiya/smiOnas/statya" 
            className="bg-[#f2a96b] text-white px-10 py-4 w-max font-bold uppercase tracking-widest hover:bg-[#e0985a] transition-all text-center"
          >
            {t("text162")}
          </Link>
        </div>
        <div className="absolute top-8 right-8 bg-white/90 p-4 rounded-sm">
          <span className="text-black font-bold">{t("text163")}<span className="text-orange-500">ONLINE</span></span>
        </div>
      </div>
    </section>
  );
};