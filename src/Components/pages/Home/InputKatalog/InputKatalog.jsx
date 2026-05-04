import React, { useState } from 'react';
import gr from "../../../../assets/Image/Img9.png"
import { useTranslation } from '../../../../../node_modules/react-i18next';
export default function DownloadCatalog() {
  const { t, i18n } = useTranslation();
  const [formData, setFormData] = useState({ name: '', email: '' });
  const handleDownload = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      alert("{t('text66')}");
      return;
    }
    alert(`{t('text67')}, ${formData.name}! {t('text68')} ${formData.email}.`);
    setFormData({ name: '', email: '' });
  };
  return (
    <section className="py-10 mt-20">
      <div className="container mx-auto px-4">
        <div 
          className="relative overflow-hidden bg-cover bg-center py-20 px-6 md:px-20 text-white shadow-2xl rounded-lg"
          style={{ 
            backgroundImage: `url(${gr})`,
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>

          <div className="relative z-10 flex flex-col items-center">
            <h2 className="text-3xl md:text-5xl font-extrabold uppercase mb-12 text-center tracking-tighter">
              {t('text69')} <span className="text-[#EEA25B]">{t('text70')}</span>{t('text71')}
            </h2>
            <form 
              onSubmit={handleDownload}
              className="w-full max-w-5xl flex flex-col md:flex-row gap-5"
            >
              <input 
                type="text" 
                placeholder={t('text72')}
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 p-5 outline-none focus:border-[#EEA25B] focus:bg-white/20 transition-all placeholder:text-gray-300 text-lg"
              />
              <input 
                type="email" 
                placeholder={t('text73')}
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 p-5 outline-none focus:border-[#EEA25B] focus:bg-white/20 transition-all placeholder:text-gray-300 text-lg"
              />
              <button 
                type="submit"
                className="bg-[#EEA25B] hover:bg-[#d88d46] active:scale-95 text-white font-black py-5 px-14 transition-all uppercase tracking-widest shadow-lg"
              >
                {t('text74')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}