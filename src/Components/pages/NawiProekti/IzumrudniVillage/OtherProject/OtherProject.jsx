import React from 'react';
import img from "../../../../../assets/Image/Rectangle 88 (1).png"
import {useTranslation} from "../../../../../../node_modules/react-i18next";
const OtherProjects = () => {
  const {t} = useTranslation  ();
  const projects = [
    {
      title: "IQ CLUB",
      location: t("text300"),
      status: t("text301"),
      image: img,
    },
    {
      title: t("text302"),
      location: t("text303"),
      status: t("text304"),
      image: img,
    }
  ];

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto font-sans">
      <h2 className="text-3xl font-bold uppercase tracking-tight mb-12">
       {t("text305")}  <span className="text-[#f2a96b] font-light italic">{t("text306")}</span>
      </h2>
      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((project, index) => (
          <div key={index} className="group cursor-pointer">
            <div className="overflow-hidden rounded-sm mb-6">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-[350px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-gray-900 uppercase">
                {project.title}
              </h3>
              
              <div className="flex items-start gap-2 text-sm md:text-base">
                <svg 
                  className="w-5 h-5 text-[#f2a96b] mt-0.5 shrink-0" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg> 
                <p className="text-gray-700">
                  {project.location} — <span className="text-[#f2a96b]">{project.status}</span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OtherProjects;