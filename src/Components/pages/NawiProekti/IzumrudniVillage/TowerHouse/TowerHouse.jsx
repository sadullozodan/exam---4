import React, { useState } from 'react';
import tw from "../../../../../assets/Image/Rectangle 195 (1).png"
import tw1 from "../../../../../assets/Image/Rectangle 196 (1).png"
import { useTranslation } from '../../../../../../node_modules/react-i18next';

const TownhouseLayout = () => {
  const [activeFloor, setActiveFloor] = useState(1);
  const {t}= useTranslation()
  const features = [
    { id: 1, text: t("text314") },
    { id: 2, text: t("text315") },
    { id: 3, text: t("text316") },
    { id: 4, text: t("text317") },
  ];
  return (
    <section className="bg-white py-36 px-6 font-sans max-w-7xl mx-auto text-[#222]">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold uppercase tracking-wider mb-8">
            {t("text307")}<span className="text-[#f2a96b] font-light italic">{t("text308")}</span>
          </h2>
          
          <div className="text-gray-700 space-y-4 mb-8 text-lg leading-snug">
            <p>
              {t("text309")}
            </p>
            <p>
              {t("text310")}
            </p>
          </div>

          <div className="mb-10">
            <h3 className="font-bold text-sm tracking-widest mb-6 uppercase">{t("text311")}</h3>
            <ul className="space-y-4">
              {features.map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 text-gray-800">
                  <span className="text-[#f2a96b] text-xl">✓</span> {item.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setActiveFloor(1)}
              className={`flex-1 py-4 border transition-all duration-300 ${
                activeFloor === 1 
                ? 'border-[#f2a96b] text-black shadow-sm' 
                : 'border-gray-200 text-gray-400'
              }`}
            >
              <div className="font-bold">{t("text312")}</div>
              <div className="text-sm">75 м2</div>
            </button> 
            <button 
              onClick={() => setActiveFloor(2)}
              className={`flex-1 py-4 transition-all duration-300 text-white ${
                activeFloor === 2 
                ? 'bg-[#f2a96b]' 
                : 'bg-[#e5e5e5] text-gray-500'
              }`}
            >
              <div className="font-bold">{t("text313")}</div>
              <div className="text-sm opacity-90">75 м2</div>
            </button>
          </div>
        </div>
        <div className="relative flex justify-center">
          <div className="relative w-full max-w-lg transition-all duration-500">
            <img 
              src={activeFloor === 1 ? tw : tw1} 
              alt="Планировка" 
              className="w-full h-auto drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TownhouseLayout;