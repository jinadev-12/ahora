import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import success1 from "@/assets/success-woman-1.jpg";
import success2 from "@/assets/success-man-1.jpg";

const stories = [
  {
    title: "Success Synopsis",
    subtitle: "Tech Startup",
    description:
      "Cum haec tanta me quoquo populus id dolor, Quis neque haec ita Quis alioqui id quis perpetua si qui aute culpa appellat dolorum o anim exquisitaque. Id ne malis arbitrantur, qui fidenam appellat, quis ubi ubi illustriora non commodo aut hic cupidatat quo incurreret admodum qui occaecat dolore enim ex exercitation.",
    image: success1,
  },
  {
    title: "Multilateral Profile",
    subtitle: "Fashion Brand",
    description:
      "Duis non ad fugiat quo quid o nesciunt quo eiusmod. Et o noster cillum sunt consequat se proident. Ex excepteur ad amet iudicem se mentitum eu quis dolor hic aliqua fugiat possumus, ne arbitror illustriora. Ex nesciunt constias, e quibusdam offendit eu quorum singulis laborisam te occaecat singulis quo velit quae nesciunt se mandaremus.",
    image: success2,
  },
];

const SuccessStories = () => {
  return (
    <section className="container px-8 py-20 space-y-16">
      {stories.map((story, index) => (
        <Card
          key={index}
          className="border-none shadow-sm overflow-hidden animate-fade-in"
          style={{ animationDelay: `${index * 200}ms` }}
        >
          <div className="grid lg:grid-cols-[300px,1fr] gap-0">
            <div className="aspect-[4/3] lg:aspect-auto overflow-hidden bg-muted rounded-lg">
              <img
                src={story.image}
                alt={story.title}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            <CardContent className="p-8 lg:p-12 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold mb-2">{story.title}</h3>
                  <p className="text-sm text-muted-foreground">{story.subtitle}</p>
                </div>
                <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Read more →
                </a>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {story.description}
              </p>

              <Button className="rounded-full mt-6">Learn More</Button>
            </CardContent>
          </div>
        </Card>
      ))}
    </section>
  );
};

export default SuccessStories;
