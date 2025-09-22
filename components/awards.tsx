import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Calendar, Trophy } from "lucide-react"

export function Awards() {
  const awards = [
    {
      title: "Ethical Research Training",
      organization: "University of Hong Kong & SIWF",
      date: "December 2023",
      description:
        "Completed comprehensive ethical research training in collaboration with University of Hong Kong and Swiss National Science Foundation (SIWF).",
      type: "Certification",
    },
    {
      title: "Best Member Award - Fall 2022",
      organization: "NSU ACM Student Chapter",
      date: "November 2022",
      description:
        "Recognized for outstanding contribution and active participation in ACM student chapter activities and events.",
      type: "Award",
    },
    {
      title: "Best Member Award - Summer 2022",
      organization: "NSU ACM Student Chapter",
      date: "July 2022",
      description:
        "Awarded for exceptional performance and leadership in student chapter initiatives and community engagement.",
      type: "Award",
    },
  ]

  return (
    <section id="awards" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Awards & Certifications</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Recognition for academic excellence and professional development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {awards.map((award, index) => (
            <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <div className="bg-secondary/10 p-2 rounded-lg">
                    {award.type === "Certification" ? (
                      <Award className="h-6 w-6 text-secondary" />
                    ) : (
                      <Trophy className="h-6 w-6 text-secondary" />
                    )}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg text-foreground text-balance leading-tight">{award.title}</CardTitle>
                    <p className="text-primary font-medium text-sm mt-1">{award.organization}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-muted-foreground text-sm mb-3">
                  <Calendar className="h-4 w-4 mr-2" />
                  {award.date}
                </div>
                <p className="text-muted-foreground text-sm text-pretty leading-relaxed">{award.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
