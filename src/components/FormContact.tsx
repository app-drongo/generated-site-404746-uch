// Enhanced by AI on 2025-08-07T20:58:59.771Z
// Section: contact
// Category: contact

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Code, 
  Server, 
  Shield,
  Database,
  Globe,
  Smartphone,
  Zap,
  ArrowRight,
  Laptop,
  MessageSquare
} from "lucide-react"
import Link from "next/link"

export default function HomeContent() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const services = [
    {
      icon: Code,
      title: "Web Development",
      description: "Custom websites and web applications built with modern frameworks and responsive design principles.",
      technologies: ["React", "Next.js", "Node.js"]
    },
    {
      icon: Database,
      title: "Database Solutions",
      description: "Database design, optimization, and management for efficient data storage and retrieval.",
      technologies: ["MongoDB", "PostgreSQL", "MySQL"]
    },
    {
      icon: Server,
      title: "Backend Development",
      description: "Scalable server-side solutions with robust APIs and efficient data processing.",
      technologies: ["Express", "Django", "Laravel"]
    },
    {
      icon: Shield,
      title: "Security Consulting",
      description: "Comprehensive security audits and implementation of best practices to protect your digital assets.",
      technologies: ["OWASP", "Penetration Testing", "Auth Systems"]
    },
    {
      icon: Globe,
      title: "SEO Optimization",
      description: "Improve your site's visibility and search engine rankings with proven SEO strategies.",
      technologies: ["Technical SEO", "Content Strategy", "Analytics"]
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description: "Native and cross-platform mobile applications for iOS and Android devices.",
      technologies: ["React Native", "Flutter", "Swift"]
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            <div className="space-y-8">
              <Badge variant="outline" className="px-4 py-2">
                IT Freelance Services
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
                Transforming Ideas into
                <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Digital Solutions
                </span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Professional IT services tailored to your business needs. From web development to security consulting, 
                I deliver high-quality solutions that drive results.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="text-base py-6 px-8 group">
                  Get Started
                  <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button size="lg" variant="outline" className="text-base py-6 px-8">
                  View Services
                </Button>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="size-8 rounded-full bg-primary/10 border-2 border-background flex items-center justify-center">
                      <Laptop className="size-4 text-primary" />
                    </div>
                  ))}
                </div>
                <p>Trusted by <span className="font-medium text-foreground">50+</span> clients worldwide</p>
              </div>
            </div>
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-xl font-semibold flex items-center gap-2">
                    <MessageSquare className="size-5 text-primary" />
                    Request a Free Consultation
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium mb-2">
                      Company (Optional)
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="Your Company Name"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Project Details *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={3}
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                      placeholder="Tell me about your project requirements..."
                    />
                  </div>

                  <Button type="submit" className="w-full text-base py-6 group">
                    Send Request
                    <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 px-4 py-2">
              Services
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Expert Solutions for
              <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Modern Businesses
              </span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Comprehensive IT services designed to help your business thrive in the digital landscape.
              Each solution is tailored to your specific needs and goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card key={index} className="border-border/50 hover:border-primary/20 transition-colors group">
                  <CardContent className="p-6 pt-8">
                    <div className="size-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                      <Icon className="size-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-5">{service.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {service.technologies.map((tech, i) => (
                        <Badge key={i} variant="secondary" className="font-normal">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <Link href="/contact" className="inline-flex items-center text-primary font-medium group-hover:underline">
                      Learn more
                      <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="mt-16 text-center">
            <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-6">
              <Zap className="size-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Ready to transform your digital presence?</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Let's discuss how my services can help you achieve your business goals and create exceptional digital experiences.
            </p>
            <Button size="lg" className="text-base py-6 px-8">
              Schedule a Consultation
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}