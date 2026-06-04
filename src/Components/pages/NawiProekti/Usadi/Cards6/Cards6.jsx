import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useTranslation } from '../../../../../../node_modules/react-i18next';

const customIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png', 
  iconSize: [38, 38],
});

const SalesOfficeMap = () => {
  const position = [55.7441, 49.2045];

  const {t} = useTranslation();

  return (
    <section className="py-16 px-4  max-w-7xl mx-auto font-sans">
      <h2 className="text-3xl font-bold mb-10 uppercase tracking-tight">
        <span className="text-[#f2a96b] font-light italic">{t("text252")}</span> {t("text253")}
      </h2>

      <div className="relative h-[500px] w-full rounded-sm overflow-hidden shadow-lg border border-gray-100">
        <MapContainer 
          center={position} 
          zoom={15} 
          scrollWheelZoom={false} 
          className="h-full w-full z-0"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <Marker position={position} icon={customIcon}>
            <Popup>
              <strong>Win Dom</strong> <br /> {t("text254")}
            </Popup>
          </Marker>
        </MapContainer>
        <div className="absolute top-10 left-10 z-[1000] bg-white p-8 shadow-2xl max-w-sm hidden md:block border-t-4 border-[#f2a96b]">
          <h3 className="text-2xl font-bold mb-2 text-gray-900 leading-tight">
            {t("text254")}
          </h3>
          <p className="text-gray-500 text-sm mb-6">
            {t("text255")}
          </p>
          <div className="space-y-4 text-gray-800">
            <div className="flex items-start gap-3">
              <span className="text-[#f2a96b] text-xl">📍</span>
              <p>{t("text256")}</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-[#f2a96b] text-xl">🕒</span>
              <p>{t("text257")}</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-[#f2a96b] text-xl">📞</span>
              <p className="font-bold">+7 (962) 555-25-25</p>
            </div>
          </div>
          <button className="mt-8 w-full bg-[#f2a96b] text-white py-3 font-bold uppercase text-xs tracking-widest hover:bg-[#e0985a] transition-colors">
            {t("text258")}
          </button>
        </div>
      </div>
    </section>
  );
};

export default SalesOfficeMap;