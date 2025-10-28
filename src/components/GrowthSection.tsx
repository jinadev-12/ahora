import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroGrowth from "@/assets/hero-woman-curly.jpg";

const GrowthSection = () => {
  return (
    <section className="container px-8 py-20">
      <div className="relative rounded-3xl overflow-hidden h-[500px] animate-fade-in">
        <img
          src={heroGrowth}
          alt="Let's grow your brand together"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        
        <div className="relative h-full flex flex-col justify-center px-12 lg:px-20">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-8 max-w-xl">
            Let's grow your brand together!
          </h2>
          <Button variant="secondary" size="lg" className="w-fit rounded-full group">
            Contactar ahora
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default GrowthSection;
