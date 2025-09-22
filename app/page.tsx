import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  MessageCircle,
  Calendar,
  BookOpen,
  Users,
  BarChart3,
  Phone,
  Shield,
  Heart,
  Brain,
  Headphones,
} from "lucide-react"
import Link from "next/link"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold text-foreground">MindWell</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <Phone className="w-4 h-4 mr-2" />
                Crisis Hotline
              </Button>
              <Button variant="outline" size="sm">
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="mb-6">
            <Badge variant="secondary" className="mb-4">
              <Shield className="w-3 h-3 mr-1" />
              Confidential & Secure
            </Badge>
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Your Mental Health Matters</h2>
          <p className="text-lg text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Access comprehensive mental health support designed specifically for students. Get help when you need it,
            connect with peers, and take control of your wellbeing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/chat">
              <Button size="lg" className="gap-2">
                <MessageCircle className="w-5 h-5" />
                Start AI Chat
              </Button>
            </Link>
            <Link href="/booking">
              <Button variant="outline" size="lg" className="gap-2 bg-transparent">
                <Calendar className="w-5 h-5" />
                Book Counseling
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-foreground mb-4">Comprehensive Support Services</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose from our range of mental health resources and support options
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* AI Mental Health First-Aid */}
            <Link href="/chat">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Brain className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">AI Mental Health First-Aid</CardTitle>
                  <CardDescription>
                    Get instant support and coping strategies from our AI assistant available 24/7
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">Available Now</Badge>
                    <Button variant="ghost" size="sm">
                      Start Chat
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Confidential Counseling */}
            <Link href="/booking">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                <CardHeader>
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <Headphones className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="text-lg">Confidential Counseling</CardTitle>
                  <CardDescription>
                    Book anonymous sessions with licensed counselors or connect to helplines
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">Professional Support</Badge>
                    <Button variant="ghost" size="sm">
                      Book Session
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Wellness Resource Hub */}
            <Link href="/resources">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Wellness Resource Hub</CardTitle>
                  <CardDescription>
                    Access multilingual guides, relaxation audios, and self-care resources
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">Self-Guided</Badge>
                    <Button variant="ghost" size="sm">
                      Explore
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Peer Support Community */}
            <Link href="/community">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                <CardHeader>
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <Users className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="text-lg">Peer Support Community</CardTitle>
                  <CardDescription>Connect with trained peers in anonymous, moderated support forums</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">Community</Badge>
                    <Button variant="ghost" size="sm">
                      Join Forum
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Crisis Resources */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer group border-destructive/20">
              <CardHeader>
                <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-destructive/20 transition-colors">
                  <Phone className="w-6 h-6 text-destructive" />
                </div>
                <CardTitle className="text-lg text-destructive">Crisis Support</CardTitle>
                <CardDescription>Immediate help for mental health emergencies and crisis situations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <Badge variant="destructive">Emergency</Badge>
                  <Button variant="destructive" size="sm">
                    Get Help Now
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Admin Dashboard */}
            <Link href="/admin">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <BarChart3 className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Admin Insights</CardTitle>
                  <CardDescription>Analytics dashboard for institutional wellness program management</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">Admin Only</Badge>
                    <Button variant="ghost" size="sm">
                      View Dashboard
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-2">
              <div className="text-2xl font-bold text-primary">24/7</div>
              <div className="text-sm text-muted-foreground">AI Support Available</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-primary">100%</div>
              <div className="text-sm text-muted-foreground">Confidential</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-primary">50+</div>
              <div className="text-sm text-muted-foreground">Wellness Resources</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-primary">Licensed</div>
              <div className="text-sm text-muted-foreground">Counselors</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card/50 py-8 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
              <Heart className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">MindWell</span>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Supporting student mental health with comprehensive, confidential care
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Crisis Resources
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Contact Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
