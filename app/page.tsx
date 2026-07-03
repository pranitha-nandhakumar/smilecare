import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Doctors from "@/components/Doctors";
import Footer from "@/components/Footer";
import Stats from "@/components/Stats";
import SmileScanSimulator from "@/components/SmileScanSimulator";
import DentalXRayViewer from "@/components/DentalXRayViewer";
import TreatmentPlanner from "@/components/TreatmentPlanner";
import CostCalculator from "@/components/CostCalculator";
import EmergencyAssistant from "@/components/EmergencyAssistant";
import DentalTimeline from "@/components/DentalTimeline";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <SmileScanSimulator />
      <DentalXRayViewer />
      <TreatmentPlanner />
      <CostCalculator />
      <EmergencyAssistant />
      <DentalTimeline />
      <Services />
      <Doctors />
      <Footer />
    </>
  );
}