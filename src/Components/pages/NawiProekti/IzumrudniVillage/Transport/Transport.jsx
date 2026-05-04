import React from 'react';

const TransportAccessibility = () => {
  const stats = [
    { time: "3 мин", label: "до автобусной остановки" },
    { time: "5 мин", label: "до детского сада и школы" },
    { time: "8 мин", label: "до лесопарка Дубрава" },
  ];

  const malls = [
    { id: 1, name: "ТЦ Южный", time: "26 минут" },
    { id: 2, name: "ТЦ Мега", time: "28 минут" },
    { id: 3, name: "ТЦ Кольцо", time: "32 минуты" },
    { id: 4, name: "ТЦ Парк Хаус", time: "45 минут" },
  ];

  return (
    <section className="bg-white py-36 px-4 font-sans">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-light mb-12 uppercase tracking-wider text-black">
          Транспортная <span className="text-orange-400 italic">доступность</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-12 mb-16 text-gray-700 leading-relaxed">
          <p>
            <span className="text-orange-400 font-medium">ИЗУМРУДНЫЙ VILLAGE</span> расположен в Приволжском районе 
            Казани, по соседству с жилым комплексом Изумрудный. Рядом с поселком есть все для комфортной жизни.
          </p>
          <p>
            Хорошая транспортная и пешеходная доступность, социальная и инженерная инфраструктура: детские сады, 
            школы, административные учреждения.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20 border-b border-gray-100 pb-12">
          {stats.map((item, index) => (
            <div key={index} className="text-center">
              <div className="text-7xl font-light text-orange-400 mb-4">{item.time}</div>
              <div className="h-px w-full bg-orange-200 mb-4"></div>
              <div className="text-lg text-gray-800">{item.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {malls.map((mall) => (
            <div key={mall.id} className="border border-orange-200 p-4 rounded-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">
                  {mall.id}
                </span>
                <span className="font-medium text-gray-800">{mall.name}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {mall.time}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TransportAccessibility;