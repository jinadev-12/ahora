import { Card, CardContent } from "@/components/ui/card";
import { Coffee, Users, Utensils } from "lucide-react";

const services = [
  {
    icon: Coffee,
    title: "Pacena",
    description: "We designed a full campaign with the intention of reaching the target audience and to leave the best aftertaste temtación.",
  },
  {
    icon: Coffee,
    title: "Nescafe",
    description: "We designed a full campaign with the intention of reaching the target audience and to leave the best aftertaste temtación.",
  },
  {
    icon: Utensils,
    title: "Restaurants",
    description: "We designed a full campaign with the intention of reaching the target audience and to leave the best aftertaste temtación.",
  },
];

const ServicesSection = () => {
  return (
    <section className="container px-8 py-20">
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <Card
              key={index}
              className="border-none shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in bg-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

export default ServicesSection;
