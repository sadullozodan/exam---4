import React, { useState } from 'react';
import ConsultationModal from '../Cards6/Cards6';


export default function FAQSection  ()  {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="max-w-7xl mx-auto p-6 bg-white">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-4xl font-bold uppercase">
          Ответы на <span className="text-[#f2a96b]">вопросы</span>
        </h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#f2a96b] text-white px-8 py-3 text-sm font-bold hover:bg-[#d98a4f] transition-all"
        >
          Перезвоните мне
        </button>
      </div>
      <div className="bg-[#f5f5f5] p-10">
        
      </div>

      <ConsultationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </section>
  );
};