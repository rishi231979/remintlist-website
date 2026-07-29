import Hero from "@/components/sections/Hero";
import ProprietarySoftware from "@/components/sections/ProprietarySoftware";
import ProvenPatterns from "@/components/sections/ProvenPatterns";
import CalculatorTeaser from "@/components/sections/CalculatorTeaser";
import LeadCaptureForm from "@/components/sections/LeadCaptureForm";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProprietarySoftware />
      <ProvenPatterns />
      <CalculatorTeaser />
      <LeadCaptureForm />
    </main>
  );
}
