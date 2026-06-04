import React from 'react';
import rt from "../../../../assets/Image/Rectangle 157 (1).png"

import { useTranslation } from '../../../../../node_modules/react-i18next';

const ConsultationModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
   const {t} = useTranslation();
  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white max-w-[800px] w-full flex flex-col md:flex-row relative animate-in fade-in zoom-in duration-300 shadow-2xl">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 z-20 text-3xl text-gray-800 hover:rotate-90 transition-transform"
        >
          ×
        </button>
        <div className="md:w-1/2 bg-gray-100">
          <img 
            src={rt} 
            alt="Manager" 
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="md:w-1/2 p-10 flex flex-col justify-center text-center">
          <h3 className="text-2xl font-bold mb-2">{t("text244")}</h3>
          <p className="text-sm text-gray-600 mb-8">{t("text245")}</p>
          
          <form className="space-y-6 text-left" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
            <div>
              <label className="text-xs font-bold uppercase mb-1 block">Имя *</label>
              <input 
                type="text" 
                className="w-full border border-gray-300 p-3 focus:border-[#f2a96b] outline-none transition-colors" 
                required 
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase mb-1 block">Телефон *</label>
              <input 
                type="tel" 
                className="w-full border border-gray-300 p-3 focus:border-[#f2a96b] outline-none transition-colors" 
                required 
              />
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#f2a96b] text-white py-4 font-bold uppercase hover:bg-[#d98a4f] transition-all"
            >
              {t("text246")}
            </button>

            <div className="flex items-start gap-2 mt-4 text-[10px] text-gray-400">
              <input type="checkbox" className="mt-1 accent-[#f2a96b]" required />
              <span>{t("text247")}</span>
            </div>
            <p className="text-[10px] text-gray-400 mt-2">* - {t("text248")}</p>
          </form>
        </div>
      </div>
    </div>
  );
};
export default ConsultationModal;