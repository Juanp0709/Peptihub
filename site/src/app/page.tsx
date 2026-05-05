import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Blog from "@/components/Blog";
import Distributors from "@/components/Distributors";
import MedicalConsultation from "@/components/MedicalConsultation";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import DisclaimerPopup from "@/components/DisclaimerPopup";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Blog />
        <Distributors />
        <MedicalConsultation />
        <Testimonials />
      </main>
      <Footer />
      <DisclaimerPopup />
    </>
  );
}
