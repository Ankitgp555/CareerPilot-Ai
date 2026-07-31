import FeatureGrid from "@/components/home/feature-grid";
import Footer from "@/components/home/footer";
import Hero from "@/components/home/hero";
import HowItWorks from "@/components/home/how-it-works";
import Navbar from "@/components/home/navbar";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeatureGrid />
      <HowItWorks />
      <Footer />
    </>
  );
}