import { Header } from "@/components/layout/Header";
import { DownloadSection } from "@/components/sections/DownloadSection";
import { Hero } from "@/components/sections/Hero";
import { Realizacao } from "@/components/sections/Realizacao";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Journeys } from "@/components/sections/Journeys";
import { Services } from "@/components/sections/Services";
import { DriverSection } from "@/components/sections/DriverSection";
import { DriverBenefits } from "@/components/sections/DriverBenefits";
import { Security } from "@/components/sections/Security";
import { HowToStart } from "@/components/sections/HowToStart";
import { ServicePoints } from "@/components/sections/ServicePoints";
import { Institutional } from "@/components/sections/Institutional";
import { FAQ } from "@/components/sections/FAQ";
import { Slogan } from "@/components/sections/Slogan";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyCTA } from "@/components/layout/MobileStickyCTA";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <DownloadSection />
        <Realizacao />
        <BeforeAfter />
        <Journeys />
        <Services />
        <DriverSection />
        <DriverBenefits />
        <Security />
        <HowToStart />
        <ServicePoints />
        <Institutional />
        <FAQ />
        <Slogan />
        <FinalCTA />
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
