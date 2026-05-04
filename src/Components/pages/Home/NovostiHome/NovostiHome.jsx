import React from 'react';

import tr95 from "../../../../assets/Image/Rectangle 95.png"
import rt100 from "../../../../assets/Image/Rectangle 100.png"
import { useTranslation } from '../../../../../node_modules/react-i18next';



export default function NewsSection() {
    const { t, i18n } = useTranslation();
  const news = [
    {
      id: 1,
      title: (t("text129")),
      date: "01.06.2023",
      image: tr95,
      size: "large" 
    },
    {
      id: 2,
      title: (t("text130")),
      date: "26.05.2023",
      image: rt100,
      size: "medium"
    },
    {
      id: 3,
      title: (t("text131")),
      date: "21.05.2023",
      image: rt100,
      size: "small"
    },
    {
      id: 4,
      title: (t("text132")),
      date: "12.05.2023",
      image: rt100,
      size: "small"
    },
    {
      id: 5,
      title: (t("text133")),
      date: "02.05.2023",
      image: rt100,
      size: "small"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold uppercase">
            {t("text134")} <span className="font-light">{t("text135")}</span>
          </h2>
          <button className="border border-gray-300 px-6 py-2 text-sm hover:bg-gray-50 transition flex items-center gap-2">
            {t("text136")} <span className="text-xs">›</span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 auto-rows-[250px]">
          {news.map((item, index) => {
            let gridClass = "lg:col-span-4"; 
            if (index === 0) gridClass = "lg:col-span-8 md:col-span-6";
            if (index === 1) gridClass = "lg:col-span-4 md:col-span-6"; 
            if (index > 1) gridClass = "lg:col-span-4 md:col-span-6";   
            return (
              <div 
                key={item.id} 
                className={`relative group overflow-hidden cursor-pointer ${gridClass}`}
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 text-white w-full">
                  <h3 className="text-lg font-medium mb-2 leading-snug group-hover:text-[#EEA25B] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-mono">{item.date}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}