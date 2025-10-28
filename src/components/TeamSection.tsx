import { Card, CardContent } from "@/components/ui/card";
import team1 from "@/assets/team-member-1.jpg";
import team2 from "@/assets/team-member-2.jpg";
import team3 from "@/assets/team-member-3.jpg";
import team4 from "@/assets/team-member-4.jpg";

const team = [
  {
    image: team1,
    name: "Mauricio del Castillo call",
    title: "Socio Ejecutivo",
  },
  {
    image: team2,
    name: "Marcellino TMI Recoletta",
    title: "Director de Cuentas",
  },
  {
    image: team3,
    name: "Dionisio Out int aseed trial",
    title: "Gerente de Estrategia",
  },
  {
    image: team4,
    name: "Camilia para había del blicad",
    title: "Directora Creativa",
  },
];

const TeamSection = () => {
  return (
    <section className="container px-8 py-20">
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-3xl font-bold">Certificates</h2>
        <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
          Ver todos →
        </a>
      </div>

      <div className="grid md:grid-cols-4 gap-8">
        {team.map((member, index) => (
          <Card
            key={index}
            className="border-none overflow-hidden group hover:shadow-lg transition-all duration-300 animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="aspect-[3/4] overflow-hidden bg-muted">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <CardContent className="p-4 space-y-1">
              <h3 className="font-semibold text-sm">{member.name}</h3>
              <p className="text-xs text-muted-foreground">{member.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
