import { Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Certifications</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="max-w-3xl mx-auto mb-5">
          <Card className="border-0 shadow-lg animate-fade-in">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-xl mb-2">
                    Certification of Excellence in English
                  </CardTitle>
                  <CardDescription className="text-base">
                    Calicut University • 2024
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Recognized for outstanding proficiency in English language skills, demonstrating
                excellent communication abilities essential for professional environments.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card className="border-0 shadow-lg animate-fade-in">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-xl mb-2">
                    Full Stack Development — National Council for Technology and Training (NACTET)
                  </CardTitle>
                  <CardDescription className="text-base">
                    Luminat Technolab • 2025
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Recognized for exceptional proficiency in full stack development, demonstrating strong technical expertise and practical application skills essential for modern software development environments.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
      
    </section>
    
  );
};

export default Certifications;
