import ScrollProgress from "@/components/ScrollProgress";
import CoffeeBeanCursor from "@/components/CoffeeBeanCursor";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MenuSection from "@/components/MenuSection";
import StorySection from "@/components/StorySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <ScrollProgress />
      <CoffeeBeanCursor />
      <Navbar />
      <HeroSection />
      <MenuSection />
      <StorySection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
};

export default Index;
