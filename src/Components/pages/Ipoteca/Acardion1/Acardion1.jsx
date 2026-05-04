import React, { useState } from 'react';

const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState(0); // Саволи аввал кушода мемонад

  const questions = [
    {
      id: 1,
      question: "Можно ли использовать материнский капитал для первоначального взноса?",
      answer: "Да, возможно. Если средств материнского капитала не хватает для первоначального взноса, то вы можете добавить собственные средства. После рассмотрения пакета документов банк рассчитывает сумму кредита, который он может выдать на данных условиях. После этого возможны два варианта:\n\n— увеличение максимальной суммы кредита на величину материнского капитала с автоматическим уменьшением первоначального взноса;\n\n— использование материнского капитала для первоначального взноса без увеличения суммы кредита."
    },
    {
      id: 2,
      question: "Нужно ли привозить бумажные документы или все можно отправить электронно?",
      answer: "Для подачи заявки на ипотеку достаточно сканов или фото всех документов. Анкета на кредит также можно подписать дистанционно."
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