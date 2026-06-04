import React, { useState } from 'react';
import img from "../../../../assets/Image/Rectangle 139.png"
import { useTranslation } from '../../../../../node_modules/react-i18next';

const MortgageSection = () => {
  const [isOpen, setIsOpen] = useState(false); 
   const { t } = useTranslation();
  const toggleModal = () => setIsOpen(!isOpen);

  return (
    <div className="relative h-[500px] flex flex-col items-center justify-center text-white text-center px-4" 
         style={{ backgroundImage: `url(${img})`, backgroundSize: 'cover' }}>
      
      <h1 className="text-6xl font-bold mb-4 uppercase">{t("text211")}<span className="bg-white text-[#f2a96b] px-2">4%</span></h1>
      <p className="text-lg max-w-2xl mb-8">
            {t("text212")}
      </p>

      <button 
        onClick={toggleModal}
        className="bg-[#f2a96b] hover:bg-[#d98a4f] text-white py-3 px-10 transition-all font-medium"
      >
        {t("text213")}
      </button>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
          <div className="bg-white text-gray-900 p-8 rounded-sm max-w-md w-full relative shadow-2xl">
            <button onClick={toggleModal} className="absolute top-4 right-4 text-2xl text-gray-400 hover:text-gray-600">×</button>
            <h2 className="text-2xl font-bold mb-6 text-center uppercase tracking-wider">{t("text214")}</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-left">{t("text215")}</label>
                <input 
                  type="text" 
                  placeholder={t("text216")} 
                  className="w-full border border-gray-300 p-3 focus:outline-none focus:border-[#f2a96b]" 
                  required 
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-left">Email</label>
                <input 
                  type="email" 
                  placeholder="example@mail.com" 
                  className="w-full border border-gray-300 p-3 focus:outline-none focus:border-[#f2a96b]" 
                  required 
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-left">{t("text217")}</label>
                <input 
                  type="tel" 
                  placeholder="+7 (___) ___-__-__" 
                  className="w-full border border-gray-300 p-3 focus:outline-none focus:border-[#f2a96b]" 
                  required 
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#f2a96b] text-white py-4 mt-4 font-bold uppercase hover:bg-[#d98a4f] transition-colors"
              >
                {t("text218")}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MortgageSection;