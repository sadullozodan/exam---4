import img1 from "../../../../assets/Image/img11.png"
import SalesOfficeMap from "../OdnaEtag/Cards3/Cards3";
import BookingBanner from "../DvuhEtag/Cards3/Cards3";
import PropertyHeader from "../OdnaEtag/Filter/Filter";
import HouseCard from "./Cards/Cards"


export default function SmiOnas() {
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
               <SalesOfficeMap/>
      </div>    
    </>
  );
}