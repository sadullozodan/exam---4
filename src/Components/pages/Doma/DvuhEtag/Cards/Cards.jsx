import React from 'react';
const HomeIcon = () => (
  <svg className="w-5 h-5 text-[#EFA35D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);
import img1 from "../../../../../assets/Image/Rectangle 122 (2).png"
import { useTranslation } from '../../../../../../node_modules/react-i18next';

const HouseCard = ({ image, title }) => {
  const { t } = useTranslation();
  return (
    <div className="bg-white border border-gray-100 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
          <span className="text-[#EFA35D] text-xl font-semibold">13 800 000 ₽</span>
        </div>

        <div className="space-y-4 mb-8 text-gray-700">
          <div className="flex items-center gap-3">
            <HomeIcon />
            <span className="text-sm">{t("text186")} - 139,8 м2</span>
          </div>
          <div className="flex items-center gap-3">
            <HomeIcon />
            <span className="text-sm">{t("text187")} - 5,1 сот.</span>
          </div>
          <div className="flex items-center gap-3">
            <HomeIcon />
            <span className="text-sm">{t("text188")} - ИЖС</span>
          </div>
          <div className="flex items-center gap-3">
            <HomeIcon />
            <span className="text-sm">{t("text189")} - 2</span>
          </div>
          <div className="flex items-center gap-3">
            <HomeIcon />
            <span className="text-sm">{t("text190")} - 5</span>
          </div>
        </div>
        <button className="mt-auto w-full py-3 border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors uppercase tracking-wider">
          {t("text191")}
        </button>
      </div>
    </div>
  );
};
const HouseList = () => {
  const houses = [
    { id: 1, title: 'Win-1', image: img1, },
    { id: 2, title: 'Win-2', image: img1, },
    { id: 3, title: 'Win-3', image: img1, },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-gray-50">
      {houses.map((house) => (
        <HouseCard key={house.id} image={house.image} title={house.title} />
      ))}
    </div>
  );
};

export default HouseList;