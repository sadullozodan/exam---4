import { BiMapAlt } from "react-icons/bi"; 
import React from 'react';

import { useTranslation } from '../../../../../../node_modules/react-i18next';
const ProjectsHeader = () => {
  const {t} = useTranslation();
  const categories = [
    { name: '1-х этажные', active: false },
    { name: '2-х этажные', active: false },
    { name: 'Таунхаусы', active: false },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-10 font-sans bg-white">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
        <h1 className="text-4xl md:text-5xl font-light tracking-wide uppercase text-gray-900">
          {t("text282")} <span className="text-[#EFA35D] italic font-normal">{t("text283")}</span>
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.name}
              className="px-5 py-3 border border-gray-100 bg-white shadow-sm hover:shadow-md transition-all text-sm text-gray-700 min-w-[120px]"
            >
              {cat.name}
            </button>
          ))}
          
          <button className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-800 bg-white hover:bg-gray-50 transition-colors text-sm min-w-[120px]">
          {t("text284")}<BiMapAlt size={16} />
          </button>
          
          <button className="px-8 py-3 bg-[#EFA35D] text-white hover:bg-[#e89245] transition-colors text-sm font-medium min-w-[120px]">
            {t("text285")}
          </button>
        </div>
      </div>
      <nav className="flex items-center gap-3 text-2xl text-gray-800 mb-5">
        <a href="/" className="hover:text-gray-500 transition-colors">{t("text286")}</a>
        <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
        <span className="text-gray-900">{t("text287")}</span>
      </nav>
      <div className="w-full h-[1px] bg-[#EFA35D] opacity-50"></div>
    </div>
  );
};

export default ProjectsHeader;