import React from 'react';
import { HiOutlineLocationMarker } from "react-icons/hi"; // Иконкаи локатсия
import img86 from "../../../../../assets/Image/Rectangle 88.png"
import img88 from "../../../../../assets/Image/Rectangle 88.png"
import { useTranslation } from '../../../../../../node_modules/react-i18next'; // Ислоҳи роҳи импорт


export default function ProjectCards() {
  const { t, i18n } = useTranslation();
  const projects = [
    {
      id: 1,
      title: (t('text75')),
      location: (t('text76')),
      status: (t('text77')),
      image: img86, 
    },
    {
      id: 2,
      title: (t('text75')),
      location: (t('text76')),
      status: (t('text77')),
      image: img88, 
    },{
      id: 2,
      title: (t('text75')),
      location: (t('text76')),
      status: (t('text77')),
      image: img88, 
    },
    {
      id: 2,
      title: (t('text75')),
      location: (t('text76')),
      status: (t('text77')),
      image: img88, 
    }
  ];
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-black mb-2 uppercase">
                  {project.title}
                </h3>
                <div className="flex items-center gap-2 text-sm">
                  <HiOutlineLocationMarker className="text-[#D4A373] text-lg" />
                  <span className="text-gray-800">{project.location}</span>
                  <span className="text-[#D4A373] font-medium">{project.status}</span>
                </div>
              </div>
              <div className="overflow-hidden rounded-sm">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-[350px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}