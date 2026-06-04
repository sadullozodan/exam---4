import React, { useState } from 'react';
import { FaPhoneAlt, FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';
import { useTranslation } from "../../../node_modules/react-i18next"; 
import logo from "../../assets/Image/windom logo 4 (1).png"
import { Link } from 'react-router-dom';

export function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openSubMenu, setOpenSubMenu] = useState(null); 
  
  const { t, i18n } = useTranslation();

  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
    localStorage.setItem("i18nextLng", lang);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsModalOpen(false);
    setIsSuccessOpen(true);
  };

  const toggleSubMenu = (menu) => {
    setOpenSubMenu(openSubMenu === menu ? null : menu);
  };

  const NavItem = ({ title, links }) => (
    <div className="group relative cursor-pointer py-4">
      <div className="flex items-center gap-1 hover:text-[#8B5E3C] transition-colors font-medium">
        <span>{title}</span>
        {links && <FaChevronDown className="text-[10px]" />}
      </div>
      {links && (
        <div className="absolute top-full left-0 hidden group-hover:block bg-white shadow-xl border-t-2 border-[#8B5E3C] min-w-[220px] z-50">
          {links.map((link, idx) => (
            <Link 
              key={idx} 
              to={link.path} 
              className="block px-4 py-3 hover:bg-gray-50 text-sm border-b border-gray-100 last:border-0 text-gray-700"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <>
      <header className="sticky top-0 w-full bg-white shadow-sm z-[100] font-sans">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link to="/">
              <img src={logo} alt="Windom" className="h-12 w-auto" />
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-gray-800">
            <NavItem title={t("text19")} links={[
              {name: t("text28"), path: '/nawi-proekti/izumrudni-village'}, 
              {name: t("text30"), path: '/nawi-proekti/usadi'}, 
              {name: t("text31"), path: '/nawi-proekti/zimnaya-gorka'}, 
              {name: t("text32"), path: '/nawi-proekti/konstantinovka'}
            ]} />
            
            <NavItem title={t("text20")} links={[
              {name: t("text33"), path: '/doma/odna-etag'}, 
              {name: t("text34"), path: '/doma/dvuh-etag'},
              {name: t("text35"), path: '/doma/taunxaus'}, 
              {name: t("text36"), path: '/doma/vse-doma'},
            ]} />

            <Link to="/Ipoteca" className="hover:text-[#8B5E3C] transition-colors">{t("text21")}</Link>

            <NavItem title={t("text22")} links={[
              { name: t("text23"), path: '/companiya/team' },
              { name: t("text24"), path: '/companiya/news' }, 
              { name: t("text25"), path: '/companiya/media' },
            ]} />

            <Link to="/contacts" className="hover:text-[#8B5E3C] transition-colors">{t("text26")}</Link>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-[#8B5E3C]">
              <FaPhoneAlt size={14} />
              <span className="font-bold text-black text-sm lg:text-base">+7 (962) 555-25-25</span>
            </div>
            
            <select 
              className="bg-transparent border border-gray-200 rounded px-2 py-1 text-xs outline-none cursor-pointer font-bold"
              value={i18n.language}
              onChange={(e) => TranslateClick(e.target.value)}
            >
              <option value="ru">RU</option>
              <option value="en">EN</option>
              <option value="tj">TJ</option>
            </select>

            <button 
              onClick={() => setIsModalOpen(true)}
              className="hidden sm:block border-2 border-[#D4A373] text-[#8B5E3C] px-5 py-2 hover:bg-[#D4A373] hover:text-white transition-all duration-300 font-bold text-sm"
            >
              {t("text27")}
            </button>

            <div className="lg:hidden flex items-center gap-4">
              <a href="tel:+79625552525" className="text-[#8B5E3C]"><FaPhoneAlt size={20} /></a>
              <button onClick={() => setIsMobileMenuOpen(true)} className="text-gray-800">
                <FaBars size={26} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[200] lg:hidden">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="fixed right-0 top-0 h-full w-[300px] bg-white shadow-2xl flex flex-col">
            
            <div className="p-6 flex justify-between items-center border-b">
              <img src={logo} alt="Logo" className="h-8" />
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-500">
                <FaTimes size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="flex flex-col gap-2">
                
                <div className="border-b border-gray-100">
                  <button 
                    onClick={() => toggleSubMenu('projects')}
                    className="flex items-center justify-between w-full py-4 text-lg font-bold"
                  >
                    {t("text19")} <FaChevronDown className={`text-sm transition-transform ${openSubMenu === 'projects' ? 'rotate-180' : ''}`} />
                  </button>
                  {openSubMenu === 'projects' && (
                    <div className="pl-4 pb-4 flex flex-col gap-3">
                      <Link to="/nawi-proekti/izumrudni-village" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600">{t("text28")}</Link>
                      <Link to="/nawi-proekti/usadi" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600">{t("text30")}</Link>
                      <Link to="/nawi-proekti/zimnaya-gorka" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600">{t("text31")}</Link>
                      <Link to="/nawi-proekti/konstantinovka" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600">{t("text32")}</Link>
                    </div>
                  )}
                </div>

                <div className="border-b border-gray-100">
                  <button 
                    onClick={() => toggleSubMenu('houses')}
                    className="flex items-center justify-between w-full py-4 text-lg font-bold"
                  >
                    {t("text20")} <FaChevronDown className={`text-sm transition-transform ${openSubMenu === 'houses' ? 'rotate-180' : ''}`} />
                  </button>
                  {openSubMenu === 'houses' && (
                    <div className="pl-4 pb-4 flex flex-col gap-3">
                      <Link to="/doma/odna-etag" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600">{t("text33")}</Link>
                      <Link to="/doma/dvuh-etag" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600">{t("text34")}</Link>
                      <Link to="/doma/taunxaus" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600">{t("text35")}</Link>
                      <Link to="/doma/vse-doma" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600">{t("text36")}</Link>
                    </div>
                  )}
                </div>

                <Link to="/Ipoteca" onClick={() => setIsMobileMenuOpen(false)} className="py-4 text-lg font-bold border-b border-gray-100">{t("text21")}</Link>

                <div className="border-b border-gray-100">
                  <button 
                    onClick={() => toggleSubMenu('company')}
                    className="flex items-center justify-between w-full py-4 text-lg font-bold"
                  >
                    {t("text22")} <FaChevronDown className={`text-sm transition-transform ${openSubMenu === 'company' ? 'rotate-180' : ''}`} />
                  </button>
                  {openSubMenu === 'company' && (
                    <div className="pl-4 pb-4 flex flex-col gap-3">
                      <Link to="/companiya/team" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600">{t("text23")}</Link>
                      <Link to="/companiya/news" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600">{t("text24")}</Link>
                      <Link to="/companiya/media" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600">{t("text25")}</Link>
                    </div>
                  )}
                </div>

                <Link to="/contacts" onClick={() => setIsMobileMenuOpen(false)} className="py-4 text-lg font-bold border-b border-gray-100">{t("text26")}</Link>
              </div>
              
              <button 
                onClick={() => { setIsModalOpen(true); setIsMobileMenuOpen(false); }} 
                className="w-full bg-[#D4A373] text-white py-4 rounded-sm font-bold mt-8 uppercase shadow-lg shadow-[#D4A373]/30"
              >
                {t("text27")}
              </button>
              
              <div className="mt-8 text-center">
                <p className="text-gray-400 text-sm mb-2">Наш телефон:</p>
                <a href="tel:+79625552525" className="text-xl font-bold">+7 (962) 555-25-25</a>
              </div>
            </div>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-md p-8 shadow-2xl rounded-sm">
            <h2 className="text-2xl font-bold mb-6 text-center">Заказать звонок</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input type="text" placeholder="Ваше имя" required className="border p-3 outline-none focus:border-[#8B5E3C]" />
              <input type="tel" placeholder="Номер телефона" required className="border p-3 outline-none focus:border-[#8B5E3C]" />
              <button type="submit" className="bg-[#8B5E3C] text-white py-4 font-bold hover:bg-[#6b482e] transition uppercase">ОТПРАВИТЬ</button>
            </form>
          </div>
        </div>
      )}

      {isSuccessOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60" onClick={() => setIsSuccessOpen(false)}></div>
          <div className="relative bg-white w-full max-w-sm p-10 text-center shadow-2xl">
            <div className="text-green-500 mb-4 flex justify-center text-5xl">✓</div>
            <h2 className="text-xl font-bold mb-2">Ваш запрос принят!</h2>
            <p className="text-gray-500 mb-6 text-sm">Мы свяжемся с вами в ближайшее время.</p>
            <button onClick={() => setIsSuccessOpen(false)} className="text-[#8B5E3C] font-bold underline">Закрыть</button>
          </div>
        </div>
      )}
    </>
  );
}






























// import { useNavigate } from "react-router-dom";
// import Navlists from "../Navlists/Navlists";
// import fofto from "../../assets/Image/Group 42 (1).png";

// export function Header() {
  // const { t, i18n } = useTranslation();
  // const navigate = useNavigate();

  // function TranslateClick(lang) {
  //   i18n.changeLanguage(lang);
  //   localStorage.setItem("i18nextLng", lang);
//   }

//   return (
//     <header className="sticky top-0 z-50 bg-[#FFFFFF] shadow-sm border-b border-gray-100">
//  <div className="flex justify-between items-center sticky top-0 z-50 bg-white px-5 md:px-5 py-3">
//     <div className="flex items-center gap-20">
//         <img src={fofto} alt="logo" className="h-10" />
//         <h1 className="hidden lg:block w-[300px]">{t('text')}</h1>
//     </div>
    
//     <div className="flex items-center gap-4 md:gap-10">
//    <Navlists />
//     </div>
//         <div className="flex items-center shrink-0">
//           <select
//             className="w-[90px] md:w-[110px] h-10 rounded-2xl border border-[#C7C7C7] text-[#707070] px-2 md:px-3 text-sm focus:outline-none"
//             value={i18n.language}
//             onChange={(e) => TranslateClick(e.target.value)}
//           >
//             <option className="text-black" value="ru">Русский</option>
//             <option className="text-black" value="en">English</option>
//           </select>
//         </div>
//       </div>

//       <div className="md:hidden border-t border-gray-50 flex justify-center py-2">
//          <Navlists />
//       </div>
//     </header>
//   );
// }




// const { t, i18n } = useTranslation();
//   const navigate = useNavigate();

//   function TranslateClick(lang) {
//     i18n.changeLanguage(lang);
//     localStorage.setItem("i18nextLng", lang);
