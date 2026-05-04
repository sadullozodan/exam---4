import React from 'react';
import tr from "../../../../../assets/Image/Rectangle 37 (2).png"
const WinterGorkaBanner = () => {
  return (
    <section className="relative w-full h-[600px] overflow-hidden group">
      <img 
        src={tr} 
        alt="Построенные под ключ дома Зимняя Горка" 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
      <div className="absolute inset-0 flex flex-col justify-end p-12 md:p-20">
        <div className="max-w-7xl mx-auto w-full">
          <p className="text-white text-lg md:text-xl font-medium mb-2 tracking-wide drop-shadow-md">
            Построенные <span className="italic">"под ключ"</span> дома
          </p>
          <h2 className="flex flex-wrap items-baseline text-6xl md:text-9xl font-black uppercase tracking-tighter leading-none">
            <span className="text-[#f2a96b] drop-shadow-lg">ЗИМНЯЯ</span>
            <span className="text-white drop-shadow-lg ml-4">ГОРКА</span>
          </h2>
          
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-2 bg-[#f2a96b]" />
    </section>
  );
};

export default WinterGorkaBanner;