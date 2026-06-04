import { FaYoutube, FaVk, FaLinkedinIn, FaTumblr } from "react-icons/fa";
import React, { useState } from 'react';

import { useTranslation } from '../../../../node_modules/react-i18next';
import rtn from "../../../assets/Image/Rectangle 64.png"
import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';
import dayImage from '../../../assets/Image/Rectangle 68.png'; 
import nightImage from '../../../assets/Image/Rectangle 69.png';
import ProjectCarousel from "./SwipperCards/SwipperCards";
import ProjectsFilter from "./FilterDome/FilterDom";

import DownloadCatalog from "./InputKatalog/InputKatalog";
import MortgageSection from "./PodbiryomReweni/PodbiryomReweni";
import TeamSection from "./NawaComanda/NawaComanda";
import MediaSection from "./Smi/Smi";
import ReviewsSection from "./Komenti/Komenti";
import NewsSection from "./NovostiHome/NovostiHome";
import ProjectCards from "./Komenti/KvartalHome/KvartalHome";
import HeroSection from "./herosection/herosection";
export default function Home() {
const [isModalOpen, setIsModalOpen] = useState(false);
const [isSuccessOpen, setIsSuccessOpen] = useState(false);
const [formData, setFormData] = useState({ name: '', phone: '' });
const { t, i18n } = useTranslation();
  return (
    <>
    <HeroSection/>
    {/* <div className="relative w-full">
      <section 
        className="relative h-screen min-h-[600px] flex items-center bg-cover bg-center bg-no-repeat"
        style={{ 
            backgroundImage: `url(${img})`,
        }}
            >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container mx-auto px-6 relative z-10 text-white">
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
        <div className="absolute bottom-20 right-10 md:right-20 z-10 flex items-center gap-4 cursor-pointer group">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-white/30 flex items-center justify-center bg-[#E8A862]/20 group-hover:bg-[#E8A862]/40 transition-all">
            <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[15px] border-l-white border-b-[8px] border-b-transparent ml-1"></div>
          </div>
          <span className="text-white text-xs font-bold tracking-widest uppercase">{t("text41")}</span>
        </div>
      </section>
    </div> */}
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
          <div className="text-center border-t-2 border-[#D4A373] pt-6">
            <h2 className="text-6xl font-light text-[#D4A373] mb-2">10</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
            {t("text42")} <br /> {t("text43")}
            </p>
          </div>
          <div className="text-center border-t-2 border-[#D4A373] pt-6">
            <h2 className="text-6xl font-light text-[#D4A373] mb-2">1051</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              {t("text44")} <br /> {t("text45")}
            </p>
          </div>
          <div className="text-center border-t-2 border-[#D4A373] pt-6">
            <h2 className="text-6xl font-light text-[#D4A373] mb-2">5063</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              {t("text46")} <br /> {t("text47")}
            </p>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/2">
            <h3 className="text-[#D4A373] text-2xl font-bold uppercase tracking-widest mb-8 flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-[#D4A373] rounded-full"></span>
                {t("text22")}
            </h3>
            <p className="text-black font-semibold mb-4">
              {t("text48")} <span className="text-[#D4A373]">Win Dom</span>{t("text49")}
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              {t("text50")} 
            </p>
            <p className="text-gray-700 mb-10 leading-relaxed">
                {t("text51")}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-gray-400 flex items-center justify-center text-gray-600 hover:text-[#D4A373] hover:border-[#D4A373] transition">
                <FaYoutube size={20} />
              </a>
              <a href="#" className="w-10 h-10 border border-gray-400 flex items-center justify-center text-gray-600 hover:text-[#D4A373] hover:border-[#D4A373] transition">
                <FaVk size={20} />
              </a>
              <a href="#" className="w-10 h-10 border border-gray-400 flex items-center justify-center text-gray-600 hover:text-[#D4A373] hover:border-[#D4A373] transition">
                <FaLinkedinIn size={20} />
              </a>
              <a href="#" className="w-10 h-10 border border-gray-400 flex items-center justify-center text-gray-600 hover:text-[#D4A373] hover:border-[#D4A373] transition">
                <FaTumblr size={20} />
              </a>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
             <div className="absolute -bottom-4 -left-4 w-full h-full border border-[#D4A373] z-0"></div>
             <img 
               src={rtn} 
               alt="Modern House" 
               className="relative z-10 w-full object-cover shadow-xl"
             />
          </div>
        </div>

      </div>
    </section>
     <section className="py-20 bg-white font-sans">
      <div className="container mx-auto px-4">
        <div className="mb-12 relative">
          <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter">
            {t("text52")} <span className="text-[#D4A373] font-light">{t("text53")}</span>
          </h2>
          <div className="absolute top-4 right-0 w-1/3 h-[1px] bg-[#D4A373]/30 hidden md:block"></div>
        </div>
        <div className="relative max-w-5xl mx-auto rounded-sm overflow-hidden shadow-2xl">
          <ReactCompareSlider
            itemOne={<ReactCompareSliderImage src={dayImage} alt="Day view" />}
            itemTwo={<ReactCompareSliderImage src={nightImage} alt="Night view" />}
            style={{ width: '100%', height: 'auto', aspectRatio: '16/9' }}
          />
        </div>
        <div className="mt-12 flex justify-end">
          <div className="max-w-2xl text-right md:text-left">
            <p className="text-lg md:text-xl text-gray-800 leading-relaxed">
            {t("text54")} <span className="text-[#D4A373] font-bold">{t("text55")}</span>
             {t("text56")} <span className="text-[#D4A373]">{t("text57")}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
 
  
      <ProjectCarousel/>
      <ProjectsFilter/>
      <ProjectCards/>
      <DownloadCatalog/>
      <MortgageSection/>
      <TeamSection/>
      <MediaSection/>
      <ReviewsSection/>
      <NewsSection/>







     </>
  );
}