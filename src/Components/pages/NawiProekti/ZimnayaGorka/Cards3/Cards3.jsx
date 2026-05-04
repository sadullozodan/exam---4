import React from 'react';

const GallerySection = () => {
  const projects = [
    {
      id: 1,
      title: 'Проект WIN8',
      year: 'дом сдан в 2020 году',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    },
  ];
  return (
    <section className="py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 uppercase tracking-wide">
          Галерея <span className="text-[#e6a15c]">построенных домов</span>
        </h2>
        <div className="relative flex items-center justify-center gap-4">
          <div className="hidden md:block w-1/4 h-[400px] opacity-40 blur-[2px] transition-all duration-500">
            <img 
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80" 
              className="w-full h-full object-cover rounded-sm"
              alt="Previous project"
            />
          </div>
          <div className="relative w-full md:w-1/2 h-[450px] shadow-2xl transition-transform duration-500 hover:scale-[1.01]">
            <img 
              src={projects[0].image} 
              className="w-full h-full object-cover rounded-sm"
              alt="Main project"
            />
            <div className="absolute bottom-6 left-6 bg-white p-6 min-w-[250px] shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-1">
                {projects[0].title}
              </h3>
              <p className="text-gray-600 italic text-sm">
                {projects[0].year}
              </p>
            </div>
          </div>
          <div className="hidden md:block w-1/4 h-[400px] opacity-40 blur-[2px] transition-all duration-500">
            <img 
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80" 
              className="w-full h-full object-cover rounded-sm"
              alt="Next project"
            />
          </div>
        </div>
        <div className="flex justify-center gap-2 mt-8">
          <div className="h-1 w-8 bg-gray-300 rounded-full cursor-pointer transition-colors hover:bg-[#e6a15c]"></div>
          <div className="h-1 w-12 bg-[#e6a15c] rounded-full cursor-pointer"></div>
          <div className="h-1 w-8 bg-gray-300 rounded-full cursor-pointer transition-colors hover:bg-[#e6a15c]"></div>
          <div className="h-1 w-8 bg-gray-300 rounded-full cursor-pointer transition-colors hover:bg-[#e6a15c]"></div>
          <div className="h-1 w-8 bg-gray-300 rounded-full cursor-pointer transition-colors hover:bg-[#e6a15c]"></div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;