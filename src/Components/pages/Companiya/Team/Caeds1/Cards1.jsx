import React from 'react';
import { Link } from 'react-router-dom';
import r9 from '../../../../../assets/Image/Rectangle 136.png'
import rt from "../../../../../assets/Image/Rectangle 92 (5).png"
import { useTranslation } from '../../../../../../node_modules/react-i18next';
const Team = () => {
   const { t, i18n } = useTranslation();

  const managers = [
    { id: 4, name: "РАСУЛ МУХАРЯМОВ", pos: (t("text172")), img: rt },
    { id: 5, name: "ДМИТРИЙ ВАГАНОВ", pos: (t("text172")), img: rt },
  ];

  return (
    <div className="bg-white min-h-screen font-sans mt-10">

      <section className="max-w-7xl mx-auto px-4 py-36 flex flex-col lg:flex-row gap-12">
        <div className="lg:w-1/3">
          <img src={r9} alt="Win Dom House" className="w-full h-[330px] object-cover" />
        </div>
        <div className="lg:w-2/3">
          <p className="text-gray-700 mb-10 text-lg">
            {t("text173")}
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {managers.map((m) => (
              <div key={m.id} className="flex gap-4 items-end">
                <img src={m.img} alt={m.name} className="w-32 h-44 object-cover" />
                <div>
                  <h4 className="font-bold text-lg leading-tight mb-2 uppercase">{m.name.replace(' ', '\n')}</h4>
                  <div className="bg-[#f2a96b] text-white text-[10px] p-2 uppercase">{m.pos}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <footer className="max-w-7xl mx-auto px-4 py-12 border-t border-gray-100">
        <Link 
          to="/" 
          className="flex items-center gap-2 text-[#f2a96b] text-lg font-medium hover:translate-x-[-5px] transition-transform"
        >
          <span className="text-2xl">‹</span> {t("text174")}
        </Link>
      </footer>
    </div>
  );
};

export default Team;