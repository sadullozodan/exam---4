import React from 'react';
import { Link } from 'react-router-dom';
import img2 from "../../../../../assets/Image/image 3 (5).png"
import img3 from "../../../../../assets/Image/image 3 (6).png"
import { useTranslation } from '../../../../../../node_modules/react-i18next';


const Cardinal = () => {
   const { t, i18n } = useTranslation();
  const articles = [
    {
      id: 1,
      title: (t("text168")),
      desc: (t("text169")),
      img: img2,
    },
    {
      id: 2,
      title: (t("text170")),
      desc: (t("text171")),
      img: img3,
    }
  ];

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 font-sans">
      <div className="space-y-10">
        {articles.map((item) => (
          <div key={item.id} className="flex flex-col md:flex-row border border-orange-100 bg-white group">
            <div className="md:w-5/12 h-[300px] overflow-hidden">
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="md:w-7/12 p-8 flex flex-col justify-center">
              <h2 className="text-2xl font-bold mb-4 text-gray-800 leading-tight">
                {item.title}
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed italic">
                {item.desc}
              </p>
              <Link 
                to="/companiya/media/statya" 
                className="border border-orange-200 px-6 py-2 w-max text-sm text-gray-700 hover:bg-[#f2a96b] hover:text-white transition-all"
              >
                {t("text168")},
              </Link>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-12">
        <button className="text-[#f2a96b] text-4xl hover:translate-x-2 transition-transform">
          →
        </button>
      </div>
    </div>
  );
};

export default Cardinal;