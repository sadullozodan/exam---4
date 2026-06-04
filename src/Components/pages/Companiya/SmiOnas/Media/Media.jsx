import React from 'react';
import { Link } from 'react-router-dom';
import img from "../../../../../assets/Image/image 3 (3).png"
import img1 from "../../../../../assets/Image/image 3 (4).png"
import { useTranslation } from '../../../../../../node_modules/react-i18next';


const Card = () => {
   const { t, i18n } = useTranslation();
  const articles = [
    {
      id: "statya-1",
      title: (t("text164")),
      text: (t("text165")),
      img: img
    },
    {
      id: "statya-2",
      title: (t("text166")),
      text: (t("text167")),
      img: img1
    }
  ];

  return (
    <div className="max-w-7xl mx-auto py-16 px-4 font-sans">
      <div className="flex flex-col gap-12">
        {articles.map((article) => (
          <div key={article.id} className="flex flex-col md:flex-row border border-orange-200 overflow-hidden group">
            <div className="md:w-1/2 h-[300px] overflow-hidden">
              <img 
                src={article.img} 
                alt={article.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="md:w-1/2 p-8 flex flex-col justify-center bg-white relative">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gray-800 md:-left-4 hidden md:block" />
              
              <h2 className="text-2xl font-bold mb-4 text-gray-900 leading-tight">
                {article.title}
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed line-clamp-4">
                {article.text}
              </p>
              <Link 
                to={`/companiya/media/statya`} 
                className="border border-gray-300 px-6 py-2 w-max text-sm hover:bg-[#f2a96b] hover:border-[#f2a96b] hover:text-white transition-all duration-300"
              >
                {t("text168")},
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;