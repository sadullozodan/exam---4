import React from 'react';
import rt from "../../.../../../../assets/Image/Rectangle 91.png"
import rt1 from "../../.../../../../assets/Image/Rectangle 91 (1).png"
import rt2 from "../../.../../../../assets/Image/Rectangle 91 (2).png"
import rt3 from "../../.../../../../assets/Image/Rectangle 91 (3).png"
import { useTranslation } from '../../../../../node_modules/react-i18next'; // Ислоҳи роҳи импорт




export default function MortgageSection() {
    const { t, i18n } = useTranslation();
  const mortgageTypes = [
    {
      title: (t("text80")),
      desc: (t("text81")), 
      rate: "13,7%",
      deposit: "10%",
      image: rt, 
    },
    {
        desc: (t("text83")),
      title: (t("text82")), 
      rate: "4%",
      deposit: "15%",
      image: rt1, 
    },
    {
      title: (t("text84")), 
      desc: (t("text85")), 
      rate: "4%",
      deposit: "15%",
      image: rt2, 
    },
    {
      title: (t("text86")), 
      desc: (t("text87")), 
      rate: "6%",
      deposit: "15%",
      image: rt3,
    }
  ];

  return (
    <section className="py-40 bg-white">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold uppercase mb-4 leading-tight">
            {t("text88")} <span className="text-[#EEA25B] font-light">{t("text89")}</span> {t("text90")}
          </h2>
          <p className="text-gray-600 text-lg">
            {t("text91")}
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {mortgageTypes.map((item, index) => (
            <div 
              key={index} 
              className="flex flex-col md:flex-row border border-[#EEA25B]/30 overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex-1 p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-4 uppercase tracking-wider">{item.title}</h3>
                  <p className="text-sm text-gray-500 mb-8 leading-relaxed h-12">
                    {item.desc}
                  </p>
                  <div className="flex gap-8 mb-8">
                    <div>
                      <div className="text-2xl font-bold">от {item.rate}</div>
                      <div className="text-[10px] text-gray-400 uppercase mt-1">{t("text92")}</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">от {item.deposit}</div>
                      <div className="text-[10px] text-gray-400 uppercase mt-1">{t("text93")}</div>
                    </div>
                  </div>
                </div>
                <button className="w-fit bg-[#EEA25B] text-white px-6 py-3 text-sm font-medium hover:bg-[#d88d46] transition-colors">
                {t("text94")}
                </button>
              </div>
              <div className="md:w-1/2 h-64 md:h-auto">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}