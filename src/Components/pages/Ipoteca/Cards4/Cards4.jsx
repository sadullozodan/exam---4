import React from 'react';
import { useTranslation } from '../../../../../node_modules/react-i18next';
const MortgageModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
 const {t} = useTranslation();
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white max-w-[450px] w-full relative shadow-2xl animate-in fade-in zoom-in duration-300">
        <button onClick={onClose} className="absolute top-4 right-4 z-20 bg-white/80 rounded-full p-2 hover:bg-white text-2xl">×</button>
        <div className="h-56 w-full overflow-hidden">
          <img src="/img/modal-house.jpg" alt="House" className="w-full h-full object-cover" />
        </div>
        <div className="p-8">
          <h3 className="text-2xl font-bold mb-6 text-center uppercase">{t("text234")}</h3>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Заявка отправлена!"); onClose(); }}>
            <input type="text" placeholder="Имя *" className="w-full border-b border-gray-300 py-3 outline-none focus:border-[#f2a96b]" required />
            <input type="tel" placeholder="Телефон *" className="w-full border-b border-gray-300 py-3 outline-none focus:border-[#f2a96b]" required />
            <input type="email" placeholder="E-mail *" className="w-full border-b border-gray-300 py-3 outline-none focus:border-[#f2a96b]" required />
            <button type="submit" className="w-full bg-[#f2a96b] text-white py-4 font-bold uppercase mt-6 hover:bg-[#d98a4f] transition-all">
              {t("text235")}
            </button>
            <div className="flex items-center gap-2 mt-4 text-[10px] text-gray-400">
              <input type="checkbox" className="accent-[#f2a96b]" required />
              <span>{t("text236")}</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MortgageModal;