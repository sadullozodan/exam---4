import React from 'react';
import tr from "../../../../../assets/Image/Rectangle 92 (5).png"
import tr1 from "../../../../../assets/Image/Rectangle 92 (6).png"
import tr2 from "../../../../../assets/Image/Rectangle 92 (7).png"
import { useTranslation } from '../../../../../../node_modules/react-i18next';

const TeamCards = () => {
  const { t, i18n } = useTranslation();
  const leaders = [
    {
      id: 1,
      name: "Анфиса Давыдова",
      position: (t("text177")),
      img: tr,
    },
    {
      id: 2,
      name: "Евгений Кабаков",
      position: (t("text178")),
      img: tr1
    },
    {
      id: 3,
      name: "Эльвира Сергеева",
      position: (t("text179")),
      img: tr2
    }
  ];
  return (
    <section className="max-w-7xl mx-auto py-12 px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {leaders.map((member) => (
          <div key={member.id} className="flex flex-col items-center">
            <div className="relative w-full h-[400px] mb-4 overflow-hidden">
              <img 
                src={member.img} 
                alt={member.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] bg-white p-4 text-center shadow-lg">
                <h3 className="font-bold text-lg text-gray-900">{member.name}</h3>
                <p className="text-sm text-gray-600 leading-tight mt-1">
                  {member.position}
                </p>
              </div>
            </div>
            <div className="flex w-[90%] gap-2 mt-2">
              <button className="flex-1 bg-[#f2a96b] text-white py-2 text-sm font-medium hover:bg-[#d98a4f] transition-colors">
                {t("text175")}
              </button>
              <button className="flex-1 border border-gray-300 text-gray-800 py-2 text-sm font-medium hover:bg-gray-50 transition-colors">
                {t("text176")}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamCards;