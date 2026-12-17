import Approach from "@/components/Approach";
import ConditionExplorer from "@/components/ConditionExplorer";
import Facilities from "@/components/Facilities";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import PatientStories from "@/components/PatientStories";
import Reviews from "@/components/Reviews";
import Technologies from "@/components/Technologies";
import WhatWeTreat from "@/components/WhatWeTreat";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhatWeTreat />
        <ConditionExplorer />
        <PatientStories />
        <Approach />
        <Technologies />
        <Facilities />
        <Reviews />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}