import { ScrollToTop } from "../ScrollTop/ScrollTop";
import { Link } from "react-router-dom";
import { useTranslation } from "../../node_modules/react-i18next";
export default function NotFound() {
  const { t } = useTranslation();
  return (
    <div className="h-screen flex items-center justify-center bg-[#0F0F0F] relative overflow-hidden font-sans">
      
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#E8A862]/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#8B5E3C]/10 rounded-full blur-[120px]" />

      <div className="absolute inset-0 opacity-[0.03]" 
           style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: '50px 50px' }} 
      />

      <div className="relative z-10 flex flex-col items-center text-center px-4">
        
        <div className="relative">
          <h1 className="text-[120px] md:text-[200px] font-black leading-none tracking-tighter text-transparent stroke-text select-none">
            404
          </h1>
          <style>{`
            .stroke-text {
              -webkit-text-stroke: 2px rgba(232, 168, 98, 0.3);
            }
          `}</style>
          <div className="absolute inset-0 flex items-center justify-center">
             <h1 className="text-[120px] md:text-[200px] font-black leading-none tracking-tighter text-white/90 drop-shadow-2xl">
               404
             </h1>
          </div>
        </div>

        <div className="max-w-md space-y-6 -mt-4">
          <div className="space-y-2">
            <h2 className="text-[#E8A862] text-sm md:text-base font-bold tracking-[0.4em] uppercase">
              Page not found
            </h2>
            <h3 className="text-white text-3xl md:text-4xl font-light">
              {t("text378")}
            </h3>
          </div>

          <p className="text-gray-500 text-sm md:text-base leading-relaxed font-light">
            {t("text379")}
          </p>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/" 
              className="w-full sm:w-auto px-10 py-4 bg-[#E8A862] text-black font-bold uppercase text-xs tracking-widest hover:bg-white transition-all duration-500 shadow-[0_10px_30px_rgba(232,168,98,0.2)]"
            >
              {t("text380")}
            </Link>
            
            <Link 
              to="/contacts" 
              className="w-full sm:w-auto px-10 py-4 border border-white/10 text-white font-bold uppercase text-xs tracking-widest hover:bg-white/5 transition-all duration-500"
            >
              {t("text381")}
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 hidden md:block">
        <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase rotate-90 origin-right">
          Win Dom Development
        </p>
      </div>

      <ScrollToTop />
    </div>
  );
}