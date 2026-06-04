import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import rt from "../../../../../assets/Image/Rectangle 72.png"
import { useTranslation } from '../../../../../../node_modules/react-i18next';
import 'swiper/css';
import 'swiper/css/pagination';

const ProjectsGallery = () => {
  const {t}= useTranslation()
  const projects = [
    {
      id: 1,
      image: rt,
      title: "Проект WIN20",
      year: t("text294"),
    },
    {
      id: 2,
      image: rt,
      title: "Проект WIN15",
      year: t("text295"),
    },
    {
      id: 3,
      image: rt,
      title: "Проект WIN30",
      year: t("text296"),
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 uppercase tracking-tight">
          {t("text298")} <span className="text-orange-400 font-light italic">{t("text297")}</span>
        </h2>
        <Swiper
          modules={[Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          centeredSlides={true}
          loop={true}
          pagination={{
            clickable: true,
            bulletClass: 'swiper-pagination-bullet !bg-gray-300 !opacity-100',
            bulletActiveClass: '!bg-orange-400 !w-8 !rounded-sm transition-all',
          }}
          breakpoints={{
            640: { slidesPerView: 1.5 },
            1024: { slidesPerView: 2.2 },
          }}
          className="pb-12"
        >
          {projects.map((project) => (
            <SwiperSlide key={project.id}>
              <div className="relative group overflow-hidden rounded-sm shadow-lg">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                <div className="absolute bottom-8 left-8 bg-white p-6 shadow-md max-w-[280px]">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {project.title}
                  </h3>
                  <p className="text-gray-500 text-sm italic">
                    {project.year}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <style jsx global>{`
        .swiper-pagination {
          position: relative !important;
          margin-top: 2rem;
        }
        .swiper-pagination-bullet {
          height: 4px !important;
          width: 40px !important;
          border-radius: 0 !important;
          margin: 0 4px !important;
        }
      `}</style>
    </section>
  );
};

export default ProjectsGallery;