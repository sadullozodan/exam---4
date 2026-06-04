
import { useTranslation } from "../../../../../node_modules/react-i18next";
import img from "../../../../assets/Image/Rectangle 37 (1).png"
import AboutProject from "./Proekte/Proekte";
import PopularProjects from "./PopelarProject/PopularProject";
import CurrentOffers from "./Currents/Curents";
import TownhouseLayout from "./TowerHouse/TowerHouse";
import BookingBanner from "./CallTo/CallTo";
import OtherProjects from "./OtherProject/OtherProject";
import SalesOfficeMap from "./Oficepr/Oficepr";
import {ScrollToTop} from "../../../../ScrollTop/ScrollTop"

export default function IzumrudniVillage() {
  const { t, i18n } = useTranslation();
  return (
    <>
    <section className="relative h-[500px] w-full overflow-hidden">
      <img 
        src={img}
        alt="Izumrudny Village" 
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/20 flex flex-col justify-center px-10 lg:px-20">
        <p className="text-white text-lg font-medium mb-2 uppercase tracking-wide">
          {t('text137')}
        </p>
        <h1 className="text-5xl lg:text-7xl font-bold italic">
          <span className="text-orange-500">{t("text331")}</span>
          <span className="text-white uppercase">Village</span>
        </h1>
      </div>
    </section>
    <AboutProject/>
    <PopularProjects/>
    <CurrentOffers/>
    <TownhouseLayout/>
    <BookingBanner/>
    <OtherProjects/>
    <SalesOfficeMap/>
    <ScrollToTop/>
</>
)
}