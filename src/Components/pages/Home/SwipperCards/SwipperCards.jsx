import React from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';


import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import img from "../../../../assets/Image/Rectangle 72.png"
import '../../../pages/Home/SwipperCards/SwipperStyle/SwipperStyle.css'; 

export default function ProjectCarousel() {
  const images = [
    img,
    img,
    img,
    img,
    img,
  ];
  return (
    <section className="py-16 bg-gray-50">
      <div className="w-full max-w-[1440px] mx-auto">
        <Swiper
          modules={[Pagination, Navigation, Autoplay]}
          spaceBetween={30}
          slidesPerView={1.5} 
          centeredSlides={true} 
          loop={true}
          autoplay={{ delay: 3000 }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1.5 },
            1024: { slidesPerView: 1.8 },
          }}
          className="project-swiper"
        >
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <div className="slide-content">
                <img src={img} alt={`Project ${index}`} className="rounded-sm shadow-lg" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}