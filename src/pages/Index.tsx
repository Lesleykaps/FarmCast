import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import WeatherDashboard from "@/components/WeatherDashboard";
import AlertsSection from "@/components/AlertsSection";
import CropAdvisory from "@/components/CropAdvisory";
import PricingSection from "@/components/PricingSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesGrid />
        <WeatherDashboard />
        <AlertsSection />
        <CropAdvisory />
        <PricingSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
