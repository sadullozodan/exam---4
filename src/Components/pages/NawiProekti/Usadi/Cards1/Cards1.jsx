import React from 'react';
import {useTranslation} from '../../../../../../node_modules/react-i18next'
import img from "../../../../../assets/Image/Rectangle 37 (3).png"
const EstatesHero = () => {
  const {t} = useTranslation();
  return (
    <section className="w-full py-10 px-4 bg-white">
      <div className="max-w-[1200px] mx-auto relative h-[500px] md:h-[600px] rounded-sm overflow-hidden shadow-2xl">
           <div className="relative w-full">
                             <section 
                                 className="relative h-screen min-h-[600px] flex items-center bg-cover bg-center bg-no-repeat"
                                 style={{ 
                                 backgroundImage: `url(${img})`,
                             }}
                           ></section>
          <div className="absolute inset-0 bg-black/30 md:bg-black/20"></div>
        </div>
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-16">
          <div className="max-w-4xl">
            <p className="text-white text-lg md:text-2xl font-medium mb-1 md:mb-2 tracking-wide drop-shadow-md">
              {t("text354")}
            </p>
            <h1 className="text-[#f1a35b] text-6xl md:text-[150px] font-black leading-[0.8] uppercase tracking-tighter drop-shadow-2xl select-none">
              {t("text355")}
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EstatesHero;