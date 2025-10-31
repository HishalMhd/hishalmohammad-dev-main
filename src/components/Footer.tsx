const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-secondary via-secondary/95 to-secondary py-12 border-t border-border/50 relative overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center">
          <p className="text-sm text-muted-foreground/80">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
