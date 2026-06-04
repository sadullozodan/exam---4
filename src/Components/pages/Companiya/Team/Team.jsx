import React from 'react';
import TeamMembers from './Person/Person';
import TeamCards from './Cards/Cards';
import Team from './Caeds1/Cards1';
import {ScrollToTop} from "../../../../ScrollTop/ScrollTop"
import { useTranslation } from '../../../.././../node_modules/react-i18next';
const OurTeamHeader = () => {
  const { t } = useTranslation();
  return (
    <section className="w-full bg-white pt-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold tracking-wider mb-8 uppercase">
          {t("text183")}<span className="text-[#f2a96b] font-light">{t("text184")}</span>
        </h2>
        <div className="bg-[#f2a96b] w-full py-6 px-8 flex items-center">
          <p className="text-white text-lg md:text-xl font-medium tracking-wide italic">
            <span className="font-bold not-italic mr-2">WIN DOM —</span> 
            {t("text185")}
          </p>
        </div>
      </div>
      <TeamMembers/>
      <TeamCards/>
      <TeamCards/>
      <TeamCards/>
      <Team/>
      <ScrollToTop/>
    </section>
  );
};

export default OurTeamHeader;