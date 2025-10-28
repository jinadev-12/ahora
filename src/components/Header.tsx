import { Button } from "@/components/ui/button";
import { Flower2 } from "lucide-react";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-8">
        <div className="flex items-center gap-2">
          <Flower2 className="h-6 w-6" />
          <span className="font-semibold text-lg">Digital Marketing</span>
        </div>

        <Button size="sm" className="rounded-full bg-foreground text-background hover:bg-foreground/90">
          Contactar Ahora
        </Button>
      </div>
    </header>
  );
};

export default Header;
