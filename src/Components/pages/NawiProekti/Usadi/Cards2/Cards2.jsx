import React from 'react';
import { BsHouseHeart } from 'react-icons/bs'; 
import { HiOutlineAdjustmentsHorizontal } from 'react-icons/hi2'; 


import img1 from "../../../../../assets/Image/Rectangle 189 (5).png";
import img2 from "../../../../../assets/Image/Rectangle 190 (3).png";
import { FaHome, FaTools, FaShieldAlt } from 'react-icons/fa';

export const AboutProject = () => {
  return (
    <section className="w-full py-20 px-6 bg-white">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-start gap-16">
        <div className="relative w-full md:w-1/2 flex items-start pt-10">
          <div className="absolute top-0 left-12 w-[80%] h-[90%] border-t border-l border-[#f1a35b]/40 -z-0"></div>
          <div className="relative z-10 w-[55%] mt-12 shadow-lg">
            <img 
              src={img1} 
              alt="Project view" 
              className="w-full aspect-[3/4] object-cover rounded-sm"
            />
          </div>
          <div className="relative z-20 w-[55%] -ml-[15%] shadow-2xl">
            <img 
              src={img2} 
              alt="Project view 2" 
              className="w-full aspect-[3/4] object-cover rounded-sm border-[10px] border-white"
            />
          </div>
        </div>
        <div className="w-full md:w-1/2 pt-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-4 h-4 rounded-full border-2 border-[#f1a35b]"></div>
            <h2 className="text-[#f1a35b] text-3xl font-extrabold uppercase tracking-widest">
              О ПРОЕКТЕ
            </h2>
          </div>

          <p className="text-gray-900 text-xl font-bold leading-snug mb-12 max-w-md">
            Усады - это проектное строительство частных домов на территории поселка Усады (г. Казань)
          </p>
          <div className="space-y-10">
            <div className="flex items-center gap-6">
              <div className="text-4xl text-gray-800"><FaHome /></div>
              <p className="text-gray-900 font-bold uppercase text-sm md:text-base tracking-tight">
                Строительство домов под ключ
              </p>
            </div>

            <div className="flex items-center gap-6">
              <div className="text-4xl text-gray-800"><FaTools /></div>
              <p className="text-gray-900 font-bold uppercase text-sm md:text-base tracking-tight">
                Подвод всех коммуникаций
              </p>
            </div>

            <div className="flex items-center gap-6">
              <div className="text-4xl text-gray-800"><FaShieldAlt /></div>
              <p className="text-gray-900 font-bold uppercase text-sm md:text-base tracking-tight leading-tight">
                Закрытая территория с пропускной <br /> системой безопасности
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutProject;