import { Link } from "react-router-dom";
import { FiMap } from "react-icons/fi";
import { useTranslation } from "../../../../../node_modules/react-i18next"; // Ислоҳи роҳи импорт

export default function ProjectsFilter() {
      const { t, i18n } = useTranslation();
  return (
    <section className="py-10 bg-white">
      <div className="container mx-auto px-4">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h2 className="text-4xl font-bold uppercase">
            {t("text58")} <span className="text-[#D4A373] font-light">{t("text59")}</span>
          </h2>

          
          <div className="flex flex-wrap gap-2">
            <Link 
              to="/doma/odna-etag" 
              className="px-6 py-2 border border-gray-200 hover:border-[#D4A373] transition text-sm"
            >
              {t("text60")}
            </Link>

            <Link 
              to="/doma/dvuh-etag" 
              className="px-6 py-2 border border-gray-200 hover:border-[#D4A373] transition text-sm"
            >
              {t("text61")}
            </Link>

            <Link 
              to="/nawi-proekti/iq-club" 
              className="px-6 py-2 border border-gray-200 hover:border-[#D4A373] transition text-sm"
            >
                {t("text62")}
            </Link>

            <Link 
              to="/map" 
              className="px-6 py-2 border border-black flex items-center gap-2 hover:bg-black hover:text-white transition text-sm"
            >
              {t("text63")} <FiMap />
            </Link>

            <Link 
              to="/nawi-proekti" 
              className="px-6 py-2 bg-[#EEA25B] text-white hover:bg-[#d88d46] transition text-sm"
            >
              {t("text64")}
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-6">
          <button className="flex items-center gap-2 text-xl font-bold">
            {t("text65")}
            <span className="text-xs">▼</span>
          </button>
        </div>

      </div>
    </section>
  );
}