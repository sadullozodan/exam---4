import React from 'react';

import img1 from "../../../../assets/Image/img1.png"
import img2 from "../../../../assets/Image/img2.png"
import img3 from "../../../../assets/Image/img3.png"
import img4 from "../../../../assets/Image/img4.png"
import { t } from 'i18next';
import { useTranslation } from '../../../../../node_modules/react-i18next';
import { ScrollToTop } from '../../../../ScrollTop/ScrollTop';

export default function TeamSection() {
    const { t, i18n } = useTranslation();
  const team = [
    {
      name: (t("text102")),
      position: (t("text103")),
      image: img1
    },
    {
      name: (t("text104")),
      position: (t("text105")),
      image: img2,
    },
    {
      name: (t("text106")),
      position: (t("text107")),
      image: img3,
    },
    {
      name: (t("text108")),
      position: (t("text107")),
      image: img4,
    }
  ];
  return (
    <>
    <ScrollToTop />
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">

        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl font-bold uppercase tracking-tighter">
            {t("text109")} <span className="text-[#EEA25B]">{t("text110")}</span>
          </h2>
          <div className="hidden md:block">
            <svg width="60" height="20" viewBox="0 0 60 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 10H58M58 10L50 2M58 10L50 18" stroke="#EEA25B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16 text-gray-700 leading-relaxed">
          <p>
            {t("text111")}
          </p>
          <p>
            {t("text112")}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <div key={index} className="flex flex-col">
              <div className="aspect-[3/4] overflow-hidden mb-4 shadow-md">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="text-center">
                <h4 className="font-bold text-lg leading-tight">{member.name}</h4>
                <p className="text-xs text-gray-500 uppercase mt-1 tracking-wider">
                  {member.position}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}