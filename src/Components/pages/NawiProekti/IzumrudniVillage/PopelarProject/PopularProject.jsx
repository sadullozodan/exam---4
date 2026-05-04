import React from 'react';
import img5 from "../../../../../assets/Image/img5.png"
import img6 from "../../../../../assets/Image/img6.png"
import img7 from "../../../../../assets/Image/img7.png"
const PopularProjects = () => {
  const projects = [
    {
      title: "Townhouse 130 sq.m.",
      type: "Visualization",
      image: img5,
    },
    {
      title: "Project WIN10",
      type: "Visualization",
      image: img6,
    },
    {
      title: "Project WIN16",
      type: "Visualization",
      image: img7,
    }
  ];
  return (
    <section className="py-16 px-6 bg-white max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold uppercase tracking-tight">
          POPULAR <span className="text-orange-400 font-light italic">PROJECTS</span>
        </h2>
        
        <div className="flex gap-2">
          <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-orange-400 hover:text-orange-400 transition-all">
            <span className="text-xl">{"<"}</span>
          </button>
          <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-orange-400 hover:text-orange-400 transition-all text-orange-400">
            <span className="text-xl">{">"}</span>
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div key={index} className="group cursor-pointer">
            <div className="overflow-hidden mb-4 rounded-sm">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-[450px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-1 italic">
              {project.title}
            </h3>
            <p className="text-gray-500 text-sm italic">
              {project.type}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularProjects;