import { CiLocationOn } from "react-icons/ci"; 
import React from 'react';
import { useTranslation } from '../../../../../../node_modules/react-i18next';

const OtherProjects = () => {
  const {t} = useTranslation();
  const projects = [
    {
      id: 1,
      title: t("text371"),
      location: t("text372"),
      status: t("text373"),
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 2,
      title: 'IQ CLUB',
      location: t("text374"),
      status: t("text375"),
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    }
  ];
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 uppercase tracking-tight text-gray-900">
          {t("text376")} <span className="text-[#f1a35b]">{t("text377")}</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-sm mb-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-[300px] md:h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 uppercase">
                  {project.title}
                </h3>     
                <div className="flex items-start gap-2">
                  <CiLocationOn className="w-5 h-5 text-[#f1a35b] shrink-0 mt-0.5" />
                  <p className="text-sm md:text-base text-gray-800">
                    {project.location} 
                    <span className="text-[#f1a35b] ml-1">{project.status}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OtherProjects;