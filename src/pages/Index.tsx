import Header from "@/components/Header";
import Hero from "@/components/Hero";
import NavigationBar from "@/components/NavigationBar";
import GrowthSection from "@/components/GrowthSection";
import ServicesSection from "@/components/ServicesSection";
import TeamSection from "@/components/TeamSection";
import SuccessStories from "@/components/SuccessStories";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <NavigationBar />
      <GrowthSection />
      <ServicesSection />
      <TeamSection />
      <SuccessStories />
      <Footer />
    </div>
  );
};

export default Index;
