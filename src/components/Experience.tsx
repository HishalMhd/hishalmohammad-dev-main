import { Briefcase, Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Experience</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card className="border-0 shadow-lg animate-fade-in">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-2xl mb-2">Full Stack Developer Intern</CardTitle>
                  <CardDescription className="text-base">
                    Luminar Technolab, Calicut
                  </CardDescription>
                  <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">August 2024 – Present</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="h-2 w-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  <span>
                    Gaining hands-on experience in MERN stack development through real-world
                    projects
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-2 w-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  <span>
                    Developing responsive web applications using React.js and Node.js with focus on
                    performance and user experience
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-2 w-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  <span>
                    Improved problem-solving skills and learned industry best practices through
                    collaborative development
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;
