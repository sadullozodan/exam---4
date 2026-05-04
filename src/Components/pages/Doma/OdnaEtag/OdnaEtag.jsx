import PropertyHeader from "./Filter/Filter";
import img from "../../../../assets/Image/Rectangle 214.png"
import BookingBanner from "./Cards2/Cards2";
import SalesOfficeMap from "./Cards3/Cards3";
import HomeIcon from "./Cards5/Cards5"
import {ScrollToTop} from "../../../../ScrollTop/ScrollTop"

import img1 from "../../../../assets/Image/Rectangle 122 (1).png"


export default function SmiOnas() {
  return (
    <>
      <div className="relative w-full">
         <section 
        className="relative h-screen min-h-[600px] flex items-center bg-cover bg-center bg-no-repeat"
        style={{ 
            backgroundImage: `url(${img})`,
        }}
        ></section>
        <PropertyHeader/>
        <HomeIcon image={img1}/>
        <HomeIcon image={img1}/>
        <BookingBanner/>
        <SalesOfficeMap/>
        <ScrollToTop/>
      </div>    
    </>
  );
}