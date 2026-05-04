import { BiMapAlt } from "react-icons/bi"; 
import React from 'react';


const PropertyHeader = () => {
  const categories = [
    { name: '1-х этажные', active: false },
    { name: '2-х этажные', active: false },
    { name: 'Таунхаусы', active: false },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 font-sans">
      {/* Сарлавҳаи асосӣ */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
        <h1 className="text-4xl md:text-5xl font-light tracking-tight uppercase">
          Одноэтажные <span className="text-[#EFA35D] font-normal">Дома</span>
        </h1>

        {/* Тугмаҳои филтр ва категория */}
        <div className="flex flex-wrap items-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat.name}
              className="px-6 py-3 border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow text-sm text-gray-700"
            >
              {cat.name}
            </button>
          ))}
          
          <button className="flex items-center gap-2 px-6 py-3 border border-gray-800 bg-white hover:bg-gray-50 transition-colors text-sm">
            На карте <BiMapAlt size={18} />
          </button>
          
          <button className="px-8 py-3 bg-[#EFA35D] text-white hover:bg-[#e89245] transition-colors text-sm font-medium">
            Все дома
          </button>
        </div>
      </div>

      {/* Breadcrumbs (Роҳи саҳифа) */}
      <nav className="flex items-center gap-3 text-lg md:text-xl text-gray-800 mb-4">
        <a href="/" className="hover:text-gray-500 transition-colors">Главная</a>
        <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
        <a href="/doma" className="hover:text-gray-500 transition-colors">Дома</a>
        <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
        <span className="text-gray-900 font-medium">Одноэтажные дома</span>
      </nav>

      {/* Хати ҷудокунанда */}
      <div className="w-full h-[1px] bg-[#EFA35D] opacity-40"></div>
    </div>
  );
};

export default PropertyHeader;