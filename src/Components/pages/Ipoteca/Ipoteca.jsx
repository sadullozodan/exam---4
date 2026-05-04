import FAQAccordion from "./Acardion1/Acardion1";
import FAQAccordion2 from "./Acardion2/Acardion2";
import MortgageSection from "./Cards1.jsx/Cards1";
import MortgageCalculator from "./Cards2/Cards2"
import MortgageBanner from "./Cards3/Cards3";
import MortgageTypes from "./Cards5/Cards5";
import FAQSection from "./Cards7/Cards7"
import {ScrollToTop} from "../../../ScrollTop/ScrollTop"
export default function Ipoteca() {
  return (
    <>
      <div>
        <MortgageSection/>
        <MortgageCalculator/>
        <MortgageBanner/>
        <MortgageTypes/>
        <MortgageBanner/>
       <FAQSection/>
       <FAQAccordion/>
       <FAQAccordion2/>
       <ScrollToTop/>
      </div>    
    </>
  );
}