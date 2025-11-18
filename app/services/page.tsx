import React from 'react'
import ServicesHero from "../sections/ServicesHero";
import ServicesGrid from "../sections/ServicesGrid";
import ServicesProcess from "../sections/ServicesProcess";
import ServicesCTA from "../sections/ServicesCTA";

const page = () => {
  return (
    <main>
      <ServicesHero />
      <ServicesGrid />
      <ServicesProcess />
      <ServicesCTA />
    </main>
  )
}

export default page