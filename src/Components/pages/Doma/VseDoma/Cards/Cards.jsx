import React from 'react';
import rt from "../../../../../assets/Image/Rectangle 86 (1).png"
import rt1 from "../../../../../assets/Image/Rectangle 88 (4).png"
import { useTranslation } from '../../../../../../node_modules/react-i18next';
const PopularProjects = ({ projects }) => {
  const {t} = useTranslation();

  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-12 font-sans">
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-3xl md:text-4xl font-light uppercase tracking-wider whitespace-nowrap">
          {t("text279")} <span className="text-[#EFA35D] font-normal">{t("text280")}</span>
        </h2>
        <div className="w-full h-[1px] bg-[#EFA35D] opacity-30"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div key={project.id} className="group">
            <div className="relative aspect-[16/10] overflow-hidden mb-4">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="border border-gray-100 p-6 bg-white shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 uppercase">
                  {project.title}
                </h3>
                <span className="text-[#EFA35D] text-xl font-semibold">
                  {project.price.toLocaleString()} ₽
                </span>
              </div>
              <button className="w-full md:w-auto px-10 py-3 border border-[#EFA35D] text-gray-800 text-sm font-medium uppercase tracking-widest hover:bg-[#EFA35D] hover:text-white transition-all duration-300">
                {t("text281")}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
const App = () => {
  const popularData = [
    {
      id: 1,
      title: 'WIN-1',
      price: 13800000,
      image: rt1,
    },
    {
      id: 6,
      title: 'WIN-6',
      price: 15500000,
      image: rt,
    },
  ];

  return <PopularProjects projects={popularData} />;
};

export default App;