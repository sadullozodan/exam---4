import { AiFillInstagram  } from "react-icons/ai"; 
import { BsTelegram } from "react-icons/bs"; 
import { FaVk } from "react-icons/fa";  
import { AiFillYoutube } from "react-icons/ai"; 
import { useTranslation } from "../../../node_modules/react-i18next";
import React from "react";
import vek1 from "../../assets/Image/Vector (31).png";



   export  function Footer() {
    const { t, i18n } = useTranslation();
    return(
      <>
    <footer class="bg-[#2D2D2D] text-white py-12 px-6">
     <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
      <div>
      <h3 class="text-xl font-bold border-b-2 border-[#8B5E3C] pb-2 mb-6 inline-block uppercase tracking-wider">{t("text0")}</h3>
      <ul class="space-y-3 text-gray-300">
        <li><a href="/" class="hover:text-white transition">{t("text")}</a></li>
        <li><a href="/about/team" class="hover:text-white transition">{t("text1")}</a></li>
        <li><a href="/about/media" class="hover:text-white transition">{t("text2")}</a></li>
        <li><a href="/reviews" class="hover:text-white transition">{t("text3")}</a></li>
        <li><a href="/news" class="hover:text-white transition">{t("text4")}</a></li>
        <li><a href="/contacts" class="hover:text-white transition">{t("text5")}</a></li>
      </ul>
    </div>
    <div>
      <h3 class="text-xl font-bold border-b-2 border-[#8B5E3C] pb-2 mb-6 inline-block uppercase tracking-wider">{t("text6")}</h3>
      <ul class="space-y-3 text-gray-300">
        <li><a href="/projects/izumrudnyi" class="hover:text-white transition">{t("text7")}</a></li>
        <li><a href="/projects/zimnyaya-gorka" class="hover:text-white transition">{t("text8")}</a></li>
        <li><a href="/projects/konstantinovka" class="hover:text-white transition">{t("text9")}</a></li>
        <li><a href="/projects/usady" class="hover:text-white transition">{t("text10")}</a></li>
        <li><a href="/projects/iq-club" class="hover:text-white transition">{t("text11")}</a></li>
      </ul>
    </div>
    <div>
      <h3 class="text-xl font-bold border-b-2 border-[#8B5E3C] pb-2 mb-6 inline-block uppercase tracking-wider">{t("text12")}</h3>
      <ul class="space-y-3 text-gray-300">
        <li><a href="/mortgage/loans" class="hover:text-white transition">{t("text13")}</a></li>
        <li><a href="/mortgage/families" class="hover:text-white transition">{t("text14")}</a></li>
        <li><a href="/mortgage/military" class="hover:text-white transition">{t("text15")}</a></li>
        <li><a href="/mortgage/support-2023" class="hover:text-white transition">{t("text16")}</a></li>
      </ul>
    </div>
    <div class="flex flex-col items-center lg:items-end">
      <div class="mb-4 text-center lg:text-right">
        <div class="mb-2">
          <img src={vek1} alt="" />
            <span class="text-4xl font-serif tracking-[0.3em] font-bold">WINDOM</span>
            <p class="text-[10px] tracking-[0.2em] uppercase mt-2 text-gray-400">{t("text17")}</p>
        </div>
      </div>
      <div class="flex space-x-4 mb-8">
        <a href="#" class="border p-2 hover:bg-white hover:text-black transition"><i class="fab fa-youtube"><AiFillYoutube /></i></a>
        <a href="#" class="border p-2 hover:bg-white hover:text-black transition"><i class="fab fa-vk"><FaVk /></i></a>
        <a href="#" class="border p-2 hover:bg-white hover:text-black transition"><i class="fab fa-linkedin-in"><AiFillInstagram /></i></a>
        <a href="#" class="border p-2 hover:bg-white hover:text-black transition"><i class="fab fa-telegram-plane"><BsTelegram /></i></a>
      </div>
      <a href="mailto:windom.kazan@gmail.com" class="border border-gray-500 px-6 py-3 flex items-center gap-3 hover:border-white transition">
        <i class="far fa-envelope"></i>
        <span class="text-sm">windom.kazan@gmail.com</span>
      </a>
    </div>
  </div>
     <div class="max-w-7xl mx-auto mt-12 pt-6 border-t border-gray-700">
        <a href="/privacy-policy" class="text-xs text-gray-500 hover:text-white">{t("text18")}</a>
     </div>
  </footer>
     </>
  );
}