import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Calendar } from "lucide-react"

export function Education() {
  return (
    <section id="education" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Education</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Academic foundation in Computer Science and Artificial Intelligence
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-card border-border hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-2xl text-foreground mb-2">
                    B.Sc. in Computer Science & Engineering
                  </CardTitle>
                  <p className="text-lg font-medium text-primary mb-2">North South University</p>
                  <div className="flex items-center text-muted-foreground text-sm mb-4">
                    <Calendar className="h-4 w-4 mr-2" />
                    Ongoing
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Major Specialization</h4>
                  <p className="text-muted-foreground text-pretty">
                    <strong>Artificial Intelligence (Machine Learning)</strong> - Focused on advanced AI concepts,
                    machine learning algorithms, and their practical applications in real-world scenarios.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">Key Areas of Study</h4>
                  <ul className="text-muted-foreground space-y-1">
                    <li>• Data Structures and Algorithms</li>
                    <li>• Machine Learning and AI Model Development</li>
                    <li>• Software Engineering and System Design</li>
                    <li>• Database Management Systems</li>
                    <li>• Human Computer Interaction</li>
                    <li>• Research Methodology and Academic Writing</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">Research Involvement</h4>
                  <p className="text-muted-foreground text-pretty">
                    Active participation in research projects through the Human Computer Interaction lab, contributing
                    to academic publications and practical AI applications.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
