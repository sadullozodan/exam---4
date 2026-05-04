import img from "../../../../assets/Image/Rectangle 117.png"  
import img1 from "../../../../assets/Image/Rectangle 117 (2).png"
import img2 from "../../../../assets/Image/Rectangle 117 (3).png"
import img3 from "../../../../assets/Image/Rectangle 117 (4).png"
import React, { useState } from 'react';
import Cards from './Cards.jsx/Cards.jsx';

import Pagination from "./Paginatsiya/Paginatsiya.jsx";
import { useTranslation } from "../../../../../node_modules/react-i18next";
export default function Novosti() {
   const { t, i18n } = useTranslation();
  const [activeYear, setActiveYear] = useState('2023');
 
const years = ['2017', '2018', '2019', '2020', '2021', '2022', '2023'];
  return (
    <>   
    <div className="max-w-7xl mx-auto px-6 py-12 font-sans">
     <h1 className="text-4xl font-bold uppercase tracking-wider mb-8 text-black">
        {t("text157")}
      </h1>
      <div className="flex flex-wrap gap-2 mb-12">
        {years.map((year) => (
          <button
            key={year}
            onClick={() => setActiveYear(year)}
            className={`px-8 py-2 border transition-all duration-300 ${
              activeYear === year
                ? 'bg-[#f2a96b] text-white border-[#f2a96b]'
                : 'bg-white text-gray-500 border-gray-200 hover:border-[#f2a96b]'}`}>
            {year}
          </button>
        ))}
      </div>
      </div>  
     <Cards img={img} />
     <Cards img={img1} />
     <Cards img={img3} />
     <Cards img={img1} />
     <Cards img={img2} />
     <Cards img={img} />
     <Cards img={img2} />
     <Cards img={img} />
     <Cards img={img} />
     <Pagination/>
    
    </>
  );
};

