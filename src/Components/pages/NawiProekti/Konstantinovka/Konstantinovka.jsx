import { useTranslation } from "../../../../../node_modules/react-i18next";
import { Cards1 } from "./Cards1/Cards1";
import AboutProject from "./Cards2/Cards2";
import IzumrudnyBanner from "./Cards3/Cards3";
import GallerySlider from "./Cards4/Cards4";
import OtherProjects from "./Cards5/Cards5";
import SalesOfficeMap from "./Cards6/Cards6";

import img1 from "../../../../assets/Image/img16.png"
export default function Konstantinovka() {
  const { t } = useTranslation();
  return (
    <>
          <div className="relative w-full">
                            <section 
                                className="relative h-screen min-h-[600px] flex items-center bg-cover bg-center bg-no-repeat"
                                style={{ 
                                backgroundImage: `url(${img1})`,
                            }}
                          ></section>
        
        <AboutProject/>
        <GallerySlider/>
        <IzumrudnyBanner/>
        <OtherProjects/>
        <SalesOfficeMap/>
      </div>    
    </>
  );
}