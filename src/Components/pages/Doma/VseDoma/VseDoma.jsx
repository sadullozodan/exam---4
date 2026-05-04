import img1 from "../../../../assets/Image/img14.png"
import PropertyHeader from "./Filter/Filter"
import HouseCard from "../OdnaEtag/Cards5/Cards5"
import PopularProjects from "./Cards/Cards"
import BookingBanner from "../DvuhEtag/Cards3/Cards3";
import SalesOfficeMap from "../OdnaEtag/Cards3/Cards3";
import  {ScrollToTop} from "../../../../ScrollTop/ScrollTop"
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
                  <PopularProjects/>
                  <HouseCard/>
                  <HouseCard/>
                  <BookingBanner/>
                  <SalesOfficeMap/>
                   <ScrollToTop/>
      </div>    
    </>
  );
}