import { Card, CardContent } from "@/components/ui/card"

export function About() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            A dedicated AI Engineer and Full Stack Developer with a passion for innovation and research
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <Card className="bg-card border-border">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-foreground mb-4">My Journey</h3>
                <p className="text-muted-foreground text-pretty leading-relaxed mb-4">
                  Currently pursuing B.Sc. in Computer Science & Engineering with a major in Artificial Intelligence
                  (Machine Learning) at North South University. I have hands-on experience in both research and industry
                  applications.
                </p>
                <p className="text-muted-foreground text-pretty leading-relaxed mb-4">
                  My research work includes "Credit Scoring Fraudulent in Banking System" and various machine learning
                  projects. I've also gained valuable industry experience working with international clients and
                  developing dynamic web applications with AI integration.
                </p>
                <p className="text-muted-foreground text-pretty leading-relaxed">
                  I'm passionate about creating innovative solutions that combine cutting-edge AI technology with
                  practical web development to solve real-world problems.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-foreground mb-2">Research Focus</h4>
                <p className="text-muted-foreground text-pretty">
                  Machine Learning applications in financial systems, fraud detection, and AI model development
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-foreground mb-2">Industry Experience</h4>
                <p className="text-muted-foreground text-pretty">
                  Full-stack development, AI integration, client management, and business operations
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-foreground mb-2">Leadership</h4>
                <p className="text-muted-foreground text-pretty">
                  Event organization, team management, and academic community involvement
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
