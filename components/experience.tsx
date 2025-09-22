import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from "lucide-react"

export function Experience() {
  const experiences = [
    {
      title: "Chief of Operations",
      company: "MoveoMedia",
      period: "July 2025 - Present",
      location: "Remote",
      description:
        "Leading operations for web development and automation projects. Managing real-estate leads, business development, and content handling for the company.",
      skills: ["Operations Management", "Business Development", "Content Strategy", "Team Leadership"],
    },
    {
      title: "Full Stack Developer",
      company: "Tutors Plan BD",
      period: "February 2025 - July 2025",
      location: "Remote",
      description:
        "Developed and maintained web applications with focus on automation and real-estate lead management systems.",
      skills: ["Full Stack Development", "Automation", "Lead Management", "Web Applications"],
    },
    {
      title: "Research Assistant",
      company: "Human Computer Interaction, DIAL, NSU",
      period: "February 2023 - February 2024",
      location: "North South University",
      description:
        'Conducted research on "Credit Scoring Fraudulent in Banking System" and worked on several machine learning projects to gain hands-on experience.',
      skills: ["Machine Learning", "Research", "Data Analysis", "Academic Writing"],
    },
    {
      title: "Client Officer",
      company: "TriSMART SOLAR",
      period: "January 2022 - January 2023",
      location: "Remote",
      description:
        "Resolved client disputes and successfully handled international clients for telemarketing and after-sales service while maintaining brand promise.",
      skills: ["Client Management", "International Relations", "Customer Service", "Telemarketing"],
    },
  ]

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Experience</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            My professional journey spanning research, development, and operations
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl text-foreground">{exp.title}</CardTitle>
                    <p className="text-lg font-medium text-primary">{exp.company}</p>
                  </div>
                  <div className="flex flex-col sm:items-end gap-2">
                    <div className="flex items-center text-muted-foreground text-sm">
                      <Calendar className="h-4 w-4 mr-2" />
                      {exp.period}
                    </div>
                    <div className="flex items-center text-muted-foreground text-sm">
                      <MapPin className="h-4 w-4 mr-2" />
                      {exp.location}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-pretty leading-relaxed mb-4">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      variant="secondary"
                      className="bg-secondary/10 text-secondary hover:bg-secondary/20"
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
