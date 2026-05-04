import React, { useState } from 'react';
import rt from "../../../../../assets/Image/image 6 (1).png"
import { useTranslation } from '../../../../../../node_modules/react-i18next';
const VillagePlan = () => {
  const { t, i18n } = useTranslation();
  const [activeMarker, setActiveMarker] = useState(null);
  const markers = [
    { id: 1, top: '61%', left: '49%', title: 'КПП №1', description: 'Нуқтаи назорати гузаргоҳ' },
    { id: 2, top: '53%', left: '69%', title: 'Истгоҳ', description: 'Ҷойи таваққуфи меҳмонон' },
    { id: 3, top: '28%', left: '52%', title: 'Минтақаи истиқоматӣ', description: 'Хонаҳои типи таунхаус' },
    { id: 4, top: '21%', left: '49%', title: 'Майдончаи варзишӣ', description: 'Минтақа барои бозиҳои беруна' },
    { id: 5, top: '70%', left: '33%', title: 'Минтақаи сабз', description: 'Парк ва ҷойи истироҳат' },
  ];
  return (
    <div className="flex flex-col items-center p-4 bg-gray-100 min-h-screen mt-30">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 uppercase tracking-widest">{t("text149")}</h2>
      <div className="relative w-full max-w-5xl overflow-hidden rounded-lg shadow-2xl">
        <img 
          src={rt} 
          alt="Village Plan" 
          className="w-full h-auto block"
        />
        {markers.map((marker) => (
          <div
            key={marker.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
            style={{ top: marker.top, left: marker.left }}
          >
            <button
              onClick={() => setActiveMarker(activeMarker === marker.id ? null : marker.id)}
              className="w-6 h-6 md:w-8 md:h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold text-xs md:text-sm border-2 border-white shadow-lg hover:bg-orange-600 transition-colors focus:outline-none"
            >
              {marker.id}
            </button>
            {(activeMarker === marker.id) && (
              <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 w-48 bg-white p-3 rounded shadow-xl z-10 border border-gray-200">
                <p className="font-bold text-gray-900 text-sm">{marker.title}</p>
                <p className="text-gray-600 text-xs mt-1">{marker.description}</p>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-8 border-transparent border-t-white"></div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-8 p-4 bg-white rounded-lg shadow w-full max-w-5xl">
        <h3 className="font-semibold text-lg border-b pb-2 mb-3 text-gray-700">{t("text150")}</h3>
        <p className="text-gray-600 italic text-sm">
          {t("text151")}
        </p>
      </div>
    </div>
  );
};
export default VillagePlan;