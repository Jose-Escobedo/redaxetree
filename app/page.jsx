

import CallToBook from "@/components/CallToBook";
import GeneralBreakdown from "@/components/GeneralBreakdown";
import Hero from "@/components/Hero";
import ServicesPreview from "@/components/ServicesPreview";


export default function HomePage() {
  return (
    <>
      <Hero />
 
      <GeneralBreakdown/>
      <ServicesPreview/>
      <CallToBook/>
    </>
  );
}
