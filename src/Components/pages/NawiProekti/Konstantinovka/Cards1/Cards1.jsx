import { useTranslation } from "react-i18next";
import img from "../../../../../assets/Image/Rectangle 37 (4).png";

export function Cards1() {
  const { t } = useTranslation();

  return (
    <div className="relative w-full">
      <section
        className="relative h-screen min-h-[600px] flex items-end bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{
          backgroundImage: `url(${img})`,
        }}
      >
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="container mx-auto px-6 relative z-10 text-white pb-20">
          <div className="max-w-4xl">
            <h2 className="text-xl md:text-3xl font-medium tracking-tight mb-0 uppercase drop-shadow-lg">
              {t("text37")}
            </h2>
            
            <h1 className="text-[80px] md:text-[160px] font-black leading-[0.8] mb-10 tracking-tighter drop-shadow-2xl">
              <span className="text-[#f1a35b]">WIN</span>
            </h1>

            <div className="flex flex-col gap-6">
              <p className="text-lg md:text-xl font-light max-w-md leading-relaxed drop-shadow-md">
                {t("text38")}
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button className="bg-[#f1a35b] hover:bg-[#d49652] text-white px-10 py-4 text-sm font-bold transition-all uppercase shadow-lg">
                  {t("text39")}
                </button>
                <button className="border border-white/50 hover:border-white bg-white/10 hover:bg-white/20 text-white px-10 py-4 text-sm font-bold transition-all uppercase backdrop-blur-sm">
                  {t("text40")}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-20 right-10 md:right-20 z-10 flex items-center gap-4 cursor-pointer group">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-white/30 flex items-center justify-center bg-[#f1a35b]/20 group-hover:bg-[#f1a35b]/40 transition-all backdrop-blur-md">
            <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[15px] border-l-white border-b-[8px] border-b-transparent ml-1"></div>
          </div>
          <span className="text-white text-xs font-bold tracking-widest uppercase drop-shadow-md">
            {t("text41")}
          </span>
        </div>
      </section>
    </div>
  );
}