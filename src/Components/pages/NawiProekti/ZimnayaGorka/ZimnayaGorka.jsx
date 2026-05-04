import WinterGorkaBanner from "./Cards1/Cards1";
import AboutProject from "./Cards2/Cards2";
import GallerySection from "./Cards3/Cards3";
import IzumrudnyBanner from "./Cards5/Cards5";
import OtherProjects from "./Cards6/Cards6";
import OfficeLocation from "./Cards7/Cards7";
import {ScrollToTop} from "../../../../ScrollTop/ScrollTop"

export default function ZimnayaGorka() {     
    return (
        <>  
            <div>
                <WinterGorkaBanner/>
                <AboutProject/>
                <GallerySection/>
                <IzumrudnyBanner/>
                <OtherProjects/>
                <OfficeLocation/>
                <ScrollToTop/>
            </div>    
        </>
    );
}