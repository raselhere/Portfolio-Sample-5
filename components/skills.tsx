import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Database, Brain, Users, Zap, Globe } from "lucide-react"

export function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code className="h-6 w-6" />,
      skills: ["C", "C++", "Python", "Java", "HTML", "CSS", "SQL", "JavaScript", "TypeScript"],
    },
    {
      title: "Web Development",
      icon: <Globe className="h-6 w-6" />,
      skills: ["Full Stack Development", "Frontend Design", "Backend Development", "Nest JS", "React", "Node.js"],
    },
    {
      title: "Database & Tools",
      icon: <Database className="h-6 w-6" />,
      skills: ["PostgreSQL", "Database Design", "Data Structures", "Algorithms", "Version Control"],
    },
    {
      title: "AI & Machine Learning",
      icon: <Brain className="h-6 w-6" />,
      skills: ["Machine Learning", "AI Model Development", "Data Analysis", "Model Implementation", "Research"],
    },
    {
      title: "Real-Time Applications",
      icon: <Zap className="h-6 w-6" />,
      skills: ["Real-Time Systems", "Application Deployment", "System Integration", "Performance Optimization"],
    },
    {
      title: "Leadership & Management",
      icon: <Users className="h-6 w-6" />,
      skills: [
        "Event Organization",
        "Team Leadership",
        "Client Management",
        "Business Operations",
        "Project Management",
      ],
    },
  ]

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Skills & Expertise</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            A comprehensive toolkit spanning AI, web development, and leadership
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-foreground">
                  <div className="text-primary">{category.icon}</div>
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      variant="outline"
                      className="border-primary/20 text-foreground hover:bg-primary/10"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
