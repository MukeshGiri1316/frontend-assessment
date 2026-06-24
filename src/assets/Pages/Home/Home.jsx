import React from "react";
import Hero from "./sections/Hero";
import Award from "./sections/Award";
import Work from "./sections/Work";
import ServicesSection from "./sections/Service";
import EngagementModels from "./sections/Engagement";

function Home() {
  return (
    <>
      <Hero />
      <Award />
      <Work />
      <ServicesSection />
      <EngagementModels />
    </>
  );
}

export default Home;
