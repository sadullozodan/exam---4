import React from 'react';
import mt from "../../../../../assets/Image/Rectangle 125.png"
import mt1 from "../../../../../assets/Image/Rectangle 126.png"
import mt2 from "../../../../../assets/Image/Rectangle 135.png"
import { useTranslation } from '../../../../../../node_modules/react-i18next';

const TeamMembers = () => {
  const { t, i18n } = useTranslation();
  const staff = [
    {
      id: 1,
      name: "ИГОРЬ ЗАХАРОВ",
      position: (t("text180")),
      img: mt
    },
    {
      id: 2,
      name: "ЛУИЗА НАЗИПОВА",
      position:(t("text181")),
      img: mt1
    }
  ];

  return (
    <section className="max-w-7xl mx-auto py-16 px-4 font-sans">
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:w-2/3">
          <p className="text-gray-700 text-lg mb-12 max-w-2xl leading-relaxed">
            (t{"text182"})
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {staff.map((person) => (
              <div key={person.id} className="flex items-start gap-4">
                <div className="w-40 h-56 flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-500">
                  <img src={person.img} alt={person.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col justify-end h-56 pb-4">
                  <h3 className="text-xl font-bold leading-tight mb-2 uppercase w-32">
                    {person.name.split(' ').map((word, i) => (
                      <span key={i} className="block">{word}</span>
                    ))}
                  </h3>
                  <div className="bg-[#f2a96b] text-white text-xs py-2 px-4 whitespace-nowrap">
                    {person.position}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:w-1/3">
          <div className="h-full min-h-[400px]">
            <img 
              src={mt2} 
              alt="Win Dom Project" 
              className="w-full h-[400px] object-cover shadow-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamMembers;