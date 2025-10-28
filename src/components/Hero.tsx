import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-woman-tablet.jpg";

const Hero = () => {
  return (
    <section className="relative h-[600px] overflow-hidden">
      <img
        src={heroImage}
        alt="Professional woman with tablet"
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      <div className="relative h-full container px-8 flex items-center">
        <div className="max-w-md space-y-6 animate-fade-in">
          <h1 className="text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-foreground">
            Digital Marketing
            <br />
            Services
          </h1>
          <p className="text-muted-foreground">
            Elevate your brand with comprehensive digital marketing solutions tailored to drive growth and engagement.
          </p>
          <Button size="lg" className="rounded-full bg-foreground text-background hover:bg-foreground/90">
            Contactar Ahora
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
