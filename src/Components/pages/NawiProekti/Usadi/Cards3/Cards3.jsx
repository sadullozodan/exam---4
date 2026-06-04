import React from 'react';
import {useTranslation} from '../../../../../../node_modules/react-i18next';
import ImgLeft from "../../../../../assets/Image/Rectangle 72 (3).png";
import ImgMain from "../../../../../assets/Image/Rectangle 72 (2).png";
import ImgRight from "../../../../../assets/Image/Rectangle 73.png";

const GallerySlider = () => {
  const {t} = useTranslation();
  return (
    <section className="w-full py-12 bg-white font-sans">
      <div className="max-w-[1400px] mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 uppercase tracking-wide">
          {t("text362")} <span className="text-[#e6a15c]">{t("text363")}</span>
        </h2>
        <div className="relative flex items-end justify-center gap-2 overflow-hidden">
          <div className="relative w-1/4 h-[400px] flex-shrink-0">
            <img src={ImgLeft} className="w-full h-full object-cover" alt="prev" />
            <div className="absolute inset-0 bg-white/70 backdrop-blur-[1px]"></div>
          </div>
          <div className="relative w-full md:w-1/2 h-[500px] flex-shrink-0 shadow-lg">
            <img src={ImgMain} className="w-full h-full object-cover" alt="main" />
            <div className="absolute bottom-10 left-6 bg-white p-8 min-w-[280px]">
              <h3 className="text-xl font-bold text-black mb-1">
                {t("text364")}
              </h3>
              <p className="text-gray-700 italic text-sm">
                {t("text365")}
              </p>
            </div>
          </div>
          <div className="relative w-1/4 h-[400px] flex-shrink-0">
            <img src={ImgRight} className="w-full h-full object-cover" alt="next" />
            <div className="absolute inset-0 bg-white/70 backdrop-blur-[1px]"></div>
          </div>
        </div>
        <div className="flex justify-center gap-3 mt-10">
          <div className="h-1.5 w-10 bg-[#e0e0e0] rounded-sm cursor-pointer"></div>
          <div className="h-1.5 w-10 bg-[#f1a35b] rounded-sm cursor-pointer"></div>
          <div className="h-1.5 w-10 bg-[#e0e0e0] rounded-sm cursor-pointer"></div>
          <div className="h-1.5 w-10 bg-[#e0e0e0] rounded-sm cursor-pointer"></div>
          <div className="h-1.5 w-10 bg-[#e0e0e0] rounded-sm cursor-pointer"></div>
        </div>
      </div>
    </section>
  );
};

export default GallerySlider;