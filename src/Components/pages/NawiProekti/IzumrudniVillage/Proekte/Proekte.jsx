import React from 'react';
import rt from "../../../../../assets/Image/Rectangle 189.png"
import rt1 from "../../../../../assets/Image/Rectangle 190 (1).png"
import { useTranslation } from '../../../../../../node_modules/react-i18next';
import VillagePlan from '../PlanPosiyolka/Posiyolka';
import TransportAccessibility from '../Transport/Transport';
import ProjectsGallery from '../Galeriya/Galeriya';



const AboutProject = () => {
     const { t, i18n } = useTranslation();
  return (
    <section className="bg-white py-30 px-4 md:px-10 lg:px-20 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="relative flex justify-center lg:justify-start pt-10">
          <div className="absolute top-0 left-4 w-[80%] h-[90%] border border-orange-200 z-0 hidden md:block"></div>
          <div className="relative z-10 flex gap-4">
            <div className="mt-8">
              <img 
                src={rt} 
                alt="Townhouse View 1" 
                className="w-48 md:w-64 lg:w-72 shadow-xl object-cover"
              />
            </div>
            <div className="mt-0">
              <img 
                src={rt1}
                alt="Townhouse View 2" 
                className="w-48 md:w-64 lg:w-72 shadow-xl object-cover"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col space-y-8">
          <div>
            <h2 className="text-orange-500 text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-orange-500 rounded-full inline-block"></span>
             {t("text139")}
            </h2>
            <p className="text-gray-800 leading-relaxed text-lg">
              <span className="text-orange-500 font-bold uppercase italic">{t("text138")} VILLAGE</span> 
              {" "}{t("text140")}
            </p>
          </div>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="mt-1">
                <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <p className="text-gray-700 font-medium">{t("text141")} <br/>{t("text142")}</p>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-1">
                <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7h8m0 4H8m8 4H8m11 0a2 2 0 11-4 0 2 2 0 014 0zM7 15a2 2 0 11-4 0 2 2 0 014 0z" />
                  <rect x="3" y="5" width="18" height="12" rx="2" strokeWidth="1.5" />
                </svg>
              </div>
              <p className="text-gray-700 font-medium">{t("text143")} <br/>{t("text144")}</p>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-1">
                <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <p className="text-gray-700 font-medium">{t("text145")}<br/>{t("text146")}</p>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-1">
                <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <p className="text-gray-700 font-medium">{t("text147")}<br/>{t("text148")}</p>
            </div>
          </div>
        </div>
      </div>
      <VillagePlan/>
      <TransportAccessibility/>
      <ProjectsGallery/>
    </section>
    




     
    








  );
};

export default AboutProject;