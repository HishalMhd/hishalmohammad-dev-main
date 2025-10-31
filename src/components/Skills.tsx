import { Code2, Database, Server, GitBranch, Boxes } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: Code2,
      skills: ["React.js", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS", "JavaScript"],
      gradient: "from-blue-500 to-cyan-500",
      glowColor: "shadow-blue-500/20",
    },
    {
      title: "Backend",
      icon: Server,
      skills: ["Node.js", "Express.js"],
      gradient: "from-green-500 to-emerald-500",
      glowColor: "shadow-green-500/20",
    },
    {
      title: "Database",
      icon: Database,
      skills: ["MongoDB"],
      gradient: "from-emerald-500 to-teal-500",
      glowColor: "shadow-emerald-500/20",
    },
    {
      title: "Version Control",
      icon: GitBranch,
      skills: ["Git", "GitHub"],
      gradient: "from-orange-500 to-red-500",
      glowColor: "shadow-orange-500/20",
    },
    {
      title: "Other",
      icon: Boxes,
      skills: ["REST APIs"],
      gradient: "from-purple-500 to-pink-500",
      glowColor: "shadow-purple-500/20",
    },
  ];

  return (
    <section id="skills" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Skills & Expertise</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={category.title}
                className={`border-0 shadow-lg hover:shadow-2xl ${category.glowColor} transition-all duration-500 hover:-translate-y-2 hover:scale-105 animate-fade-in group overflow-hidden relative`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Gradient background overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                <CardHeader className="relative z-10">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${category.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">{category.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="bg-background text-foreground px-3 py-1.5 rounded-lg text-sm font-medium border border-border hover:border-primary hover:bg-primary/5 transition-all duration-300 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
