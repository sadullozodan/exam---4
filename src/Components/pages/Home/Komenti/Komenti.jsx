import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import lp from '../../../../assets/Image/Ellipse 8 (1).png'
import "../Komenti/Koment.css";
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { useTranslation } from '../../../../../node_modules/react-i18next';

export default function ReviewsSection() {
    const { t, i18n } = useTranslation();
  const reviews = [
    {
      id: 1,
      name: (t("text118")),
      meta: (t("text119")),
      text: (t("text120")),
      image: lp,
    },
    {
      id: 2,
      name: (t("text121")),
      meta: (t("text122")),
      text: (t("text123")),
      image: lp,
    },
    {
      id: 3,
      name: (t("text124")),
      meta: (t("text125")),
      text: (t("text126")),
      image: lp,
    }
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        
        <h2 className="text-3xl md:text-4xl font-bold uppercase mb-12">
          <span className="text-[#EEA25B]">{t("text127")}</span>{t("text128")}
        </h2>

        <div className="relative group">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              nextEl: '.next-btn',
              prevEl: '.prev-btn',
            }}
            pagination={{ 
              clickable: true,
              el: '.custom-pagination'
            }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-16"
          >
            {reviews.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="h-[285px] border border-[#EEA25B]/20 p-8 flex flex-col bg-white hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4 mb-6">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-16 h-16 rounded-full object-cover border border-gray-100"
                    />
                    <div>
                      <h4 className="font-bold text-lg leading-tight">{item.name}</h4>
                      <p className="text-xs text-gray-500 mt-1">{item.meta}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed italic">
                    {item.text}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <button className="prev-btn absolute left-[-20px] md:left-[-50px] top-1/2 -translate-y-1/2 z-10 p-2 text-3xl hover:text-[#EEA25B] transition-colors">
            ←
          </button>
          <button className="next-btn absolute right-[-20px] md:right-[-50px] top-1/2 -translate-y-1/2 z-10 p-2 text-3xl hover:text-[#EEA25B] transition-colors">
            →
          </button>
          <div className="custom-pagination flex justify-center gap-2 mt-8"></div>
        </div>
      </div>
    </section>
  );
}