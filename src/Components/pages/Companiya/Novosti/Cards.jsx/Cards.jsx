import { useTranslation } from "../../../../../../node_modules/react-i18next";




export default function Cards({img}) {
   const { t, i18n } = useTranslation();
  return (
     <div className="max-w-7xl mx-auto px-6 py-12 font-sans ">
      <div className="border border-gray-100 flex flex-col md:flex-row overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        <div className="md:w-1/2 lg:w-2/5">
          <img 
            src={img} 
            alt="Townhouse news" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="md:w-1/2 lg:w-3/5 p-8 flex flex-col justify-center">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4 leading-tight text-gray-900">
            {t("text153")} <br /> {t("text154")}
          </h2>
          <div className="flex items-center gap-2 text-gray-400 mb-4">
            <span>🕒</span>
            <span className="text-sm italic">01.06.2023</span>
          </div>
          <p className="text-gray-600 mb-8 leading-relaxed">
            {t("text155")}
          </p>
          <button className="text-[#f2a96b] font-bold border-b border-[#f2a96b] w-max uppercase text-sm tracking-widest hover:text-[#e0985a] transition-colors">
            {t("text156")}
          </button>
        </div>
      </div>
    </div>
    );
}