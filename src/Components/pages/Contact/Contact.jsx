import React, { useState } from 'react';
import { useTranslation } from '../../../../node_modules/react-i18next';
import { Link } from 'react-router-dom';
import {ScrollToTop} from '../../../ScrollTop/ScrollTop';

export default function Contact() {
  const { t, i18n } = useTranslation();
  

  const [formData, setFormData] = useState({ name: '', phone: '' });
  const [isModalOpen, setIsModalOpen] = useState(true); 
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); 

   
    if (!formData.name.trim() || !formData.phone.trim()) {
      alert((t("text66")));
      return;
    }
    setIsModalOpen(false);   
    setIsSuccessOpen(true);   
    
  
    setFormData({ name: '', phone: '' });
  };

  return (
    <>
      <Link to="/" className="block px-4 py-3 hover:bg-gray-50">{t('text')}</Link>
    <div className="p-50 pb-60 text-center">

      
      <h1 className="text-3xl mb-4">{t('text95')}</h1>
      <button 
        onClick={() => setIsModalOpen(true)}
        className="bg-[#8B5E3C] text-white px-6 py-2 rounded"
      >
        {t('text96')}
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-md p-8 shadow-2xl rounded-sm">
            <h2 className="text-2xl font-bold mb-6 text-center text-black">{t('text97')}</h2>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input 
                type="text" 
                placeholder="Ваше имя" 
                required 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="border p-3 outline-none focus:border-[#8B5E3C] text-black" 
                />
              <input 
                type="tel" 
                placeholder="Номер телефона" 
                required 
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="border p-3 outline-none focus:border-[#8B5E3C] text-black" 
              />
              <button 
                type="submit" 
                className="bg-[#8B5E3C] text-white py-4 font-bold hover:bg-[#6b482e] transition"
                >
                {t('text98')}
              </button>
            </form>
          </div>
        </div>
      )}
      <ScrollToTop />
      {isSuccessOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60" onClick={() => setIsSuccessOpen(false)}></div>
          <div className="relative bg-white w-full max-w-sm p-10 text-center shadow-2xl">
            <div className="text-green-500 text-4xl mb-4">✓</div>
            <h2 className="text-xl font-bold mb-2 text-black">{t('text99')}</h2>
            <p className="text-gray-500 mb-6 text-sm">{t('text100')}</p>
            <button 
              onClick={() => setIsSuccessOpen(false)} 
              className="text-[#8B5E3C] font-bold underline"
              >
              {t('text101')}
            </button>
          </div>
        </div>
      )}
    </div>
      </>
  );
}