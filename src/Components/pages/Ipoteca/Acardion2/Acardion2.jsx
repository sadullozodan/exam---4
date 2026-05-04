import React, { useState } from 'react';

const FAQAccordion2 = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const questions = [
    {
      id: 1,
      question: "Есть ли требование к гражданству?",
      answer: "По стандартным программам требования к гражданству нет. Ипотека с Господдержкой и Семейная ипотека распространяется только на граждан РФ."
    },
    {
      id: 2,
      question: "Я работаю неофициально. У меня есть шанс получить ипотеку?",
      answer: "Да, ипотеку получить возможно. Практические все наши банки-партнеры могут рассмотреть заявку на ипотечный кредит по двум документам, без предоставления документов о трудоустройстве. Для этого необходимо заполнить анкету, паспорт и СНИЛС."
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
            <p className="text-gray-700 leading-relaxed text-lg">
              {item.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQAccordion2;