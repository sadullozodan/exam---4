import React from 'react';
import { FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa'; // Font Awesome
import { IoTime } from 'react-icons/io5'; // Ionicons
import {ScrollToTop} from "../../../../../ScrollTop/ScrollTop"
const OfficeLocation = () => {
    
  return (
    <section className="bg-white py-12 px-4">
    
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <h2 className="text-3xl font-bold uppercase">
            <span className="text-[#f1a35b]">ОФИС</span> ПРОДАЖ
          </h2>
          <div className="flex-grow h-[1px] bg-[#f1a35b]/30"></div>
        </div>

        <div className="relative w-full h-[500px] bg-gray-100 rounded-sm overflow-hidden flex items-center shadow-inner">
          <div className="absolute inset-0 bg-[#e5e7eb]">
            <div className="w-full h-full flex items-center justify-center text-gray-400 italic">
              Место для карты
            </div>
          </div>
          

          <div className="relative z-10 ml-4 md:ml-12 bg-white p-8 md:p-12 w-full max-w-[450px] shadow-2xl">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Центральный офис
            </h3>
            <p className="text-gray-600 mb-10 text-sm">
              вы можете обратиться к нашим менеджерам по любому вопросу
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-[#f1a35b] text-xl shrink-0" />
                <span className="text-lg font-medium text-gray-800">
                  г. Казань, ул. Яркая 31 Б
                </span>
              </div>

              <div className="flex items-center gap-4">
                <IoTime className="text-[#f1a35b] text-2xl shrink-0" />
                <span className="text-lg font-medium text-gray-800">
                  Пн-Сб: с 9:00 до 18:00
                </span>
              </div>
              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-[#f1a35b] text-xl shrink-0" />
                <a href="tel:+79625552525" className="text-lg font-medium hover:text-[#f1a35b] transition-colors">
                  +7 (962) 555-25-25
                </a>
              </div>
            </div>

            <button className="mt-10 w-full bg-[#f1a35b] hover:bg-[#e0924a] text-white font-bold py-4 uppercase tracking-wider transition-all">
              Проложить маршрут
            </button>
          </div>
        </div>
      </div>
      <ScrollToTop/>
    </section>
  );
};

export default OfficeLocation;