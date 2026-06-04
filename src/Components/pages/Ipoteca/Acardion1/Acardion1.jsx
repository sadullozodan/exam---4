import React, { useState } from 'react';
import { useTranslation } from '../../../../../node_modules/react-i18next';
const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const { t } = useTranslation();

  const questions = [
    {
      id: 1,
      question: t("text203"),
      answer: t("text205"),
    },
    {
      id: 2,
      question: t("text205"),
      answer: t("text206"),
    }
  ];

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 space-y-4">
      {questions.map((item, index) => (
        <div key={item.id} className="bg-[#f5f5f5] transition-all duration-300">
          <button 
            onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            className="w-full p-8 flex justify-between items-center text-left"
          >
            <span className="text-xl md:text-2xl font-bold uppercase tracking-tight max-w-[90%]">
              {item.question}
            </span>
            <div className={`bg-white rounded-full p-3 shadow-sm transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 15l-6-6-6 6"/>
              </svg>
            </div>
          </button>
          
          <div 
            className={`px-8 overflow-hidden transition-all duration-300 ${openIndex === index ? 'pb-8 max-h-[500px]' : 'max-h-0'}`}
          >
            <p className="text-gray-700 leading-relaxed whitespace-pre-line text-lg">
              {item.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQAccordion;