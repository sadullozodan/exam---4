import React, { useState } from 'react';
import MortgageModal from '../Cards4/Cards4'; 
import img from "../../../../assets/Image/Rectangle 147.png"
import img1 from "../../../../assets/Image/Rectangle 147 (1).png"



const MortgageTypes = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="flex bg-[#f5f5f5] overflow-hidden min-h-[400px]">
        <div className="w-3/5 p-8 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-6 uppercase leading-tight">
              Семейная<br />ипотека
            </h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              Воспользоваться программой «Семейная ипотека» возможно до 1 июля 2024 года при рождении первого ребенка или последующих детей.
            </p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="border border-orange-200 px-6 py-3 w-max text-xs font-bold uppercase hover:bg-[#f2a96b] hover:text-white transition-all"
          >
            Рассчитать платёж
          </button>
        </div>
        <div className="w-2/5">
          <img src={img} alt="Family" className="w-full h-full object-cover" />
        </div>
      </div>
      <div className="flex bg-[#f5f5f5] overflow-hidden min-h-[400px]">
        <div className="w-3/5 p-8 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-6 uppercase leading-tight">
              Господдержка<br />2023
            </h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              Ипотеку с господдержкой могут получить граждане России, у которых есть постоянная регистрация, официальная работа и стабильный доход.
            </p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="border border-orange-200 px-6 py-3 w-max text-xs font-bold uppercase hover:bg-[#f2a96b] hover:text-white transition-all"
          >
            Рассчитать платёж
          </button>
        </div>
        <div className="w-2/5">
          <img src={img1} alt="Support" className="w-full h-full object-cover" />
        </div>
      </div>
      <MortgageModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </section>
  );
};

export default MortgageTypes;