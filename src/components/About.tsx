import { MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">About Me</h2>
            <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
          </div>

          <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 animate-fade-in bg-gradient-to-br from-card to-card/50 hover:scale-[1.01] group overflow-hidden relative">
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <CardContent className="p-8 md:p-12 relative z-10">
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Enthusiastic and detail-oriented Full Stack Developer with a solid foundation in
                  the MERN stack, acquired through hands-on projects and an internship at Luminar
                  Technolab. Skilled in building responsive web applications, developing RESTful
                  APIs, and managing MongoDB databases.
                </p>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span className="font-medium">Feroke, Calicut</span>
                </div>
                <div className="pt-6 border-t border-border">
                  <p className="text-foreground font-medium mb-3">Core Competencies:</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "MERN Stack Development",
                      "RESTful API Design",
                      "Responsive Web Design",
                      "Database Management",
                      "Problem Solving",
                    ].map((competency, idx) => (
                      <span
                        key={competency}
                        className="bg-gradient-to-r from-secondary to-secondary/80 text-secondary-foreground px-4 py-2 rounded-full text-sm font-medium border border-border/50 hover:border-primary hover:scale-110 transition-all duration-300 cursor-default shadow-sm animate-fade-in"
                        style={{ animationDelay: `${idx * 100}ms` }}
                      >
                        {competency}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
