
import AppointmentForm from "@/components/AppointmentForm";
import GeneralBreakdown from "@/components/GeneralBreakdown";
import Hero from "@/components/Hero";
import ServicesPreview from "@/components/ServicesPreview";


export default function HomePage() {
  return (
    <>
      <Hero />
 
      <GeneralBreakdown/>
      <ServicesPreview/>
      <AppointmentForm/>
    </>
  );
}
