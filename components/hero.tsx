import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Phone } from "lucide-react"

export function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-4xl font-bold text-primary-foreground">
            RAR
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold text-balance mb-4">
            <span className="text-foreground">Rasel Ahmed</span> <span className="text-primary">Raju</span>
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground mb-6 text-balance">
            AI Engineer & Full Stack Developer
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Passionate about Machine Learning, Web Development, and creating innovative solutions that bridge the gap
            between artificial intelligence and real-world applications.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Button asChild className="bg-primary hover:bg-primary/90">
            <a href="#contact">Get In Touch</a>
          </Button>
          <Button variant="outline" asChild>
            <a href="#experience">View Experience</a>
          </Button>
        </div>

        <div className="flex justify-center space-x-6">
          <a
            href="https://github.com/raselhere"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Github className="h-6 w-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/raselhere/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a
            href="mailto:raselraju.queries@gmail.com"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail className="h-6 w-6" />
          </a>
          <a href="tel:01796351793" className="text-muted-foreground hover:text-primary transition-colors">
            <Phone className="h-6 w-6" />
          </a>
        </div>
      </div>
    </section>
  )
}
