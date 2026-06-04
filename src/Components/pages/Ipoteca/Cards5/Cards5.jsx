import React, { useState } from 'react';
import MortgageModal from '../Cards4/Cards4'; 
import img from "../../../../assets/Image/Rectangle 147.png"
import img1 from "../../../../assets/Image/Rectangle 147 (1).png"
import { useTranslation } from '../../../../../node_modules/react-i18next';


const MortgageTypes = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const {t} = useTranslation();
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="flex bg-[#f5f5f5] overflow-hidden min-h-[400px]">
        <div className="w-3/5 p-8 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-6 uppercase leading-tight">
              {t("text237")}<br />{t("text238")}
            </h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              {t("text239")}
            </p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="border border-orange-200 px-6 py-3 w-max text-xs font-bold uppercase hover:bg-[#f2a96b] hover:text-white transition-all"
          >
            {t("text240")}
          </button>
        </div>
        <div className="w-2/5">
          <img src={img} alt="Family" className="w-full h-full object-cover" />
        </div>
      </div>
      <div className="flex bg-[#f5f5f5] overflow-hidden min-h-[400px]">
        <div className="w-3/5 p-8 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-6 uppercase leading-tight">
              {t("text241")}<br />2023
            </h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              {t("text242")}
            </p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="border border-orange-200 px-6 py-3 w-max text-xs font-bold uppercase hover:bg-[#f2a96b] hover:text-white transition-all"
          >
            {t("text243")}
          </button>
        </div>
        <div className="w-2/5">
          <img src={img1} alt="Support" className="w-full h-full object-cover" />
        </div>
      </div>
      <MortgageModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </section>
  );
};

export default MortgageTypes;