import React from 'react';
import img1 from "../../../../../assets/Image/img8.png"
import img2 from "../../../../../assets/Image/img8 (1).png"
import i1 from "../../../../../assets/Image/i1.png"
const AboutProject = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-20 bg-white">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
        <div className="relative w-full lg:w-1/2 flex justify-center">
          <div className="absolute top-[-20px] left-[10%] w-[80%] h-[110%] border border-orange-200 -z-10 hidden md:block" />
          <div className="flex gap-4 items-start">
            <div className="mt-12 shadow-xl">
              <img 
                src={img1} 
                alt="House View 1" 
                className="w-[240px] h-[350px] object-cover"
              />
            </div>
            <div className="shadow-2xl">
              <img 
                src={img2}
                alt="House View 2" 
                className="w-[240px] h-[380px] object-cover"
              />
            </div>
          </div>
        </div>
        <div className="w-full lg:w-1/2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-3 h-3 border-2 border-[#f2a96b] rounded-full" />
            <h2 className="text-[#f2a96b] text-xl font-bold uppercase tracking-widest">
              О проекте
            </h2>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold mb-10 leading-snug">
            Зимняя Горка - это проектное строительство частных домов на территории поселка Зимняя Горка (г. Казань)
          </h3>
          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 flex-shrink-0">
                <img src={i1} alt="Icon" className="w-full h-full opacity-70" />
              </div>
              <p className="text-lg font-medium text-gray-800">Строительство домов под ключ</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 flex-shrink-0">
                <img src={i1} alt="Icon" className="w-full h-full opacity-70" />
              </div>
              <p className="text-lg font-medium text-gray-800">Подвод всех коммуникаций</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 flex-shrink-0">
                <img src={i1} alt="Icon" className="w-full h-full opacity-70" />
              </div>
              <p className="text-lg font-medium text-gray-800">Закрытая территория с пропускной системой безопасности</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutProject;