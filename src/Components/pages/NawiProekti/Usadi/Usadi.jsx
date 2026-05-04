import EstatesHero from "./Cards1/Cards1";
import {ScrollToTop} from "../../../../ScrollTop/ScrollTop"
import AboutProject from "./Cards2/Cards2";
import GallerySlider from "./Cards3/Cards3";
import IzumrudnyBanner from "./Cards4/Cards4";
import OtherProjects from "./Cards5/Cards5";
import SalesOfficeMap from "./Cards6/Cards6";
import img from "../../../../assets/Image/img15.png"
export default function Usadi() {
  return (
    <>

         <div className="relative w-full">
          <section 
        className="relative h-screen min-h-[600px] flex items-center bg-cover bg-center bg-no-repeat"
         style={{ 
          backgroundImage: `url(${img})`,
               }}
           ></section>
        <ScrollToTop/>
        <AboutProject/>
        <GallerySlider/>
        <IzumrudnyBanner/>
        <OtherProjects/>
        <SalesOfficeMap/>
      </div>    
    </>
  );
}