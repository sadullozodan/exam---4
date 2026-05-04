import React, { useState } from 'react';
import tr from "../../../../assets/Image/Rectangle 144.png"
 
import MortgageModal from '../Cards4/Cards4';

export default function MortgageBanner() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="max-w-7xl mx-auto my-10 flex flex-col md:flex-row bg-[#f5f5f5]">
      <div className="md:w-1/2 p-10 flex flex-col justify-center">
        <h2 className="text-4xl font-bold mb-6 uppercase tracking-tight">
          Ипотечные кредиты
        </h2>
        <p className="text-gray-700 text-lg mb-8 leading-relaxed">
          Выгодная ипотечная программы и специальные условия. Просто заполните анкету и получите одобрение. 
          Всего один шаг, и дом — ваш. Ставка действует весь срок до 30 лет при сумме кредита до 100 млн рублей и первом взносе от 13,7%.
        </p>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="border border-orange-300 px-10 py-3 w-max text-sm font-bold uppercase hover:bg-[#f2a96b] hover:text-white transition-all"
        >
          Рассчитать платёж
        </button>
      </div>
      <div className="md:w-1/2 h-[450px]">
        <img 
          src={tr}
          alt="Mortgage Keys" 
          className="w-full h-full object-cover"
        />
      </div>
      <MortgageModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
};

