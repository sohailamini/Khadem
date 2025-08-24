"use client";

import Hero from "./views/Hero";
import { Box } from "@chakra-ui/react";
import Services from "./views/Services";
import HowItWorks from "./views/HowItWorks";
import Footer from "./views/Footer";
import CTASection from "./views/CTASection";
import ServiceProviders from "./views/ServiceProviders";

export const Main = () => {
  return (
    <Box>
      <Hero />
      <Services />
      <HowItWorks />
      <ServiceProviders />
      <CTASection />
      <Footer />
    </Box>
  );
};
