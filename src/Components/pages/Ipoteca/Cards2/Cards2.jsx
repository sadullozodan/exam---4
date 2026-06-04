import React, { useState } from 'react';
import rt from "../../../../assets/Image/Rectangle 164.png";
import { useTranslation } from '../../../../../node_modules/react-i18next';


export const BankCard = ({ bank, rate, payment, program, active = false }) => {
  const { t } = useTranslation(); 

  return (
    <div className={`p-6 border ${active ? 'bg-gray-50 border-gray-200' : 'border-gray-100'} flex flex-col gap-4`}>
      <h4 className="font-bold border-b pb-2 uppercase text-sm tracking-tight">{bank}</h4>
      <div>
        <p className="text-[10px] text-gray-400 uppercase">{t("text229")}</p>
        <p className="text-2xl font-black">{rate}</p>
      </div>
      <div>
        <p className="text-[10px] text-gray-400 uppercase">от {payment} ₽ / мес</p>
      </div>
      <div>
        <p className="text-[10px] text-gray-400 uppercase">{t("text230")}</p>
        <p className="text-sm font-medium">{program}</p>
      </div>
    </div>
  );
};


const MortgageCalculator = () => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const toggleModal = () => setIsModalOpen(!isModalOpen);
  
  return (
    <section className="max-w-7xl mx-auto p-6 bg-white">
      <h2 className="text-3xl font-bold mb-8 uppercase">{t("text219")}</h2>
      
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/3 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-1">{t("text220")}</label>
            <select className="w-full bg-gray-50 border-none p-3 focus:ring-2 focus:ring-orange-200">
              <option>{t("text221")}</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">{t("text222")}</label>
            <div className="relative">
              <input type="text" value="3 000 000 ₽" className="w-full bg-gray-50 border-none p-3 font-bold" readOnly />
              <input type="range" className="absolute -bottom-1 left-0 w-full h-1 accent-[#f2a96b]" />
            </div>
          </div>

          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full bg-[#f2a96b] text-white py-4 font-bold uppercase hover:bg-[#d98a4f] transition-all"
          >
            {t("text223")}
          </button>
        </div>
        
        <div className="lg:w-2/3 grid md:grid-cols-2 gap-4">
          <BankCard bank="АО «Альфа банк»" rate="4,1 %" payment="4 000" program="Семейная" />
          <BankCard bank="Банк ВТБ (ПАО)" rate="6 %" payment="4 000" program="Господдержка" />
          <BankCard bank="ПАО Сбербанк" rate="4 %" payment="4 000" program="IT специалистам" active={true} />
          <BankCard bank="ПАО «Совкомбанк»" rate="4 %" payment="4 000" program="Семейная" />
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white max-w-[500px] w-full relative animate-in fade-in zoom-in duration-300">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-md hover:bg-gray-100"
            >
              <span className="text-2xl leading-none">×</span>
            </button>
            <div className="h-64 w-full">
              <img 
                src={rt}
                alt="House" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-6">{t("text224")}</h3>
              
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="text-left">
                  <label className="text-sm font-medium ml-1">{t("text225")}</label>
                  <input type="text" className="w-full border border-gray-200 p-3 mt-1 focus:border-[#f2a96b] outline-none" required />
                </div>
                <div className="text-left">
                  <label className="text-sm font-medium ml-1">{t("text226")}</label>
                  <input type="tel" className="w-full border border-gray-200 p-3 mt-1 focus:border-[#f2a96b] outline-none" required />
                </div>

                <div className="text-left">
                  <label className="text-sm font-medium ml-1">E-mail *</label>
                  <input type="email" className="w-full border border-gray-300 p-3 mt-1 focus:border-[#f2a96b] outline-none" required />
                </div>

                <button type="submit" className="w-full bg-[#f2a96b] text-white py-4 font-bold uppercase mt-4 shadow-lg hover:shadow-orange-200 transition-all">
                  {t("text227")}
                </button>

                <div className="flex items-start gap-2 mt-4 text-[10px] text-gray-500 text-left">
                  <input type="checkbox" className="mt-1 accent-[#f2a96b]" id="policy" required />
                  <label htmlFor="policy">{t("text228")}</label>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default MortgageCalculator;