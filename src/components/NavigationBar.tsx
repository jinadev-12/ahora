const NavigationBar = () => {
  return (
    <nav className="bg-muted/30 border-y">
      <div className="container px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-12">
            <a href="#magazines" className="text-sm font-medium hover:text-primary transition-colors">
              Magazines
            </a>
            <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">
              Services
            </a>
            <a href="#agencies" className="text-sm font-medium hover:text-primary transition-colors">
              Agencies
            </a>
            <a href="#services2" className="text-sm font-medium hover:text-primary transition-colors">
              Services
            </a>
          </div>
          <span className="text-sm text-muted-foreground">Herramientas Digitales</span>
        </div>
      </div>
    </nav>
  );
};

export default NavigationBar;
