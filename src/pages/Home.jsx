import React from "react";
import HeaderHero from "../components/HeaderHero";
import CompanyIntro from "../components/CompanyIntro";
import Services from "../components/Services";
import Projects from "../components/Projects";
import ClientFeedback from "../components/ClientFeedback";
import CounterSection from "../components/CounterSection";
import ChooseSection from "../components/ChooseSection";

export default function Home() {
  return (
    <div className="bg-white">
      <HeaderHero />
      <CompanyIntro />
      <Services />
      <Projects limit={6} />
      <ClientFeedback />
      <CounterSection />
      <ChooseSection />
    </div>
  );
}
