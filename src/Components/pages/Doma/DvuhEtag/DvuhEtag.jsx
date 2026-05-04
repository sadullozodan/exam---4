import img1 from "../../../../assets/Image/img10.png"
import PropertyHeader from "../OdnaEtag/Filter/Filter";
import HouseCard from "./Cards/Cards"

import BookingBanner from "./Cards3/Cards3";
import {ScrollToTop} from "../../../../ScrollTop/ScrollTop"


export default function DvuhEtag() {
  return (
    <>
      <div className="relative w-full">
            <section 
                className="relative h-screen min-h-[600px] flex items-center bg-cover bg-center bg-no-repeat"
                style={{ 
                backgroundImage: `url(${img1})`,
            }}
          ></section>
          
          
          <PropertyHeader/>
          <HouseCard/>
          <HouseCard/>
          <BookingBanner/>
          <ScrollToTop/>
      </div>    
    </>
  );
}