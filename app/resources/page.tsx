"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Search,
  BookOpen,
  Headphones,
  Video,
  Download,
  Play,
  Pause,
  Heart,
  Brain,
  Moon,
  Sunrise,
  Globe,
  Clock,
  Star,
  Filter,
} from "lucide-react"
import Link from "next/link"

interface Resource {
  id: string
  title: string
  description: string
  category: "guides" | "audio" | "video" | "tools"
  type: "article" | "audio" | "video" | "interactive"
  duration?: string
  language: string
  difficulty: "beginner" | "intermediate" | "advanced"
  tags: string[]
  rating: number
  downloads: number
}

const resources: Resource[] = [
  {
    id: "1",
    title: "Managing Anxiety: A Student's Guide",
    description: "Comprehensive guide to understanding and managing anxiety in academic settings",
    category: "guides",
    type: "article",
    duration: "15 min read",
    language: "English",
    difficulty: "beginner",
    tags: ["anxiety", "stress", "academic"],
    rating: 4.8,
    downloads: 1250,
  },
  {
    id: "2",
    title: "Deep Breathing for Stress Relief",
    description: "Guided breathing exercises to help reduce stress and promote relaxation",
    category: "audio",
    type: "audio",
    duration: "10 min",
    language: "English",
    difficulty: "beginner",
    tags: ["breathing", "relaxation", "stress"],
    rating: 4.9,
    downloads: 2100,
  },
  {
    id: "3",
    title: "Sleep Hygiene for Better Rest",
    description: "Evidence-based strategies for improving sleep quality and establishing healthy sleep habits",
    category: "guides",
    type: "article",
    duration: "12 min read",
    language: "English",
    difficulty: "beginner",
    tags: ["sleep", "habits", "wellness"],
    rating: 4.7,
    downloads: 980,
  },
  {
    id: "4",
    title: "Mindfulness Meditation Session",
    description: "Guided mindfulness practice for beginners to develop present-moment awareness",
    category: "audio",
    type: "audio",
    duration: "20 min",
    language: "English",
    difficulty: "beginner",
    tags: ["mindfulness", "meditation", "awareness"],
    rating: 4.9,
    downloads: 1800,
  },
  {
    id: "5",
    title: "Cognitive Behavioral Techniques",
    description: "Learn practical CBT strategies to challenge negative thought patterns",
    category: "video",
    type: "video",
    duration: "25 min",
    language: "English",
    difficulty: "intermediate",
    tags: ["CBT", "thoughts", "therapy"],
    rating: 4.6,
    downloads: 750,
  },
  {
    id: "6",
    title: "Mood Tracking Tool",
    description: "Interactive tool to track your daily mood and identify patterns",
    category: "tools",
    type: "interactive",
    language: "English",
    difficulty: "beginner",
    tags: ["mood", "tracking", "self-awareness"],
    rating: 4.5,
    downloads: 650,
  },
  {
    id: "7",
    title: "Manejo del Estrés Académico",
    description: "Guía completa para manejar el estrés relacionado con los estudios",
    category: "guides",
    type: "article",
    duration: "18 min read",
    language: "Spanish",
    difficulty: "beginner",
    tags: ["estrés", "académico", "estudiantes"],
    rating: 4.7,
    downloads: 420,
  },
  {
    id: "8",
    title: "Progressive Muscle Relaxation",
    description: "Step-by-step audio guide for releasing physical tension and stress",
    category: "audio",
    type: "audio",
    duration: "15 min",
    language: "English",
    difficulty: "beginner",
    tags: ["relaxation", "muscle", "tension"],
    rating: 4.8,
    downloads: 1100,
  },
]

const categories = [
  { id: "all", name: "All Resources", icon: BookOpen },
  { id: "guides", name: "Self-Care Guides", icon: BookOpen },
  { id: "audio", name: "Audio Resources", icon: Headphones },
  { id: "video", name: "Video Content", icon: Video },
  { id: "tools", name: "Interactive Tools", icon: Brain },
]

const languages = ["All Languages", "English", "Spanish", "French", "Mandarin", "Arabic"]

export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedLanguage, setSelectedLanguage] = useState("All Languages")
  const [selectedDifficulty, setSelectedDifficulty] = useState("all")
  const [playingAudio, setPlayingAudio] = useState<string | null>(null)

  const filteredResources = resources.filter((resource) => {
    const matchesSearch =
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesCategory = selectedCategory === "all" || resource.category === selectedCategory
    const matchesLanguage = selectedLanguage === "All Languages" || resource.language === selectedLanguage
    const matchesDifficulty = selectedDifficulty === "all" || resource.difficulty === selectedDifficulty

    return matchesSearch && matchesCategory && matchesLanguage && matchesDifficulty
  })

  const handlePlayAudio = (resourceId: string) => {
    if (playingAudio === resourceId) {
      setPlayingAudio(null)
    } else {
      setPlayingAudio(resourceId)
    }
  }

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "article":
        return BookOpen
      case "audio":
        return Headphones
      case "video":
        return Video
      case "interactive":
        return Brain
      default:
        return BookOpen
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div className="hidden sm:block w-px h-6 bg-border" />
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                <h1 className="font-semibold text-foreground">Wellness Resource Hub</h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="gap-1">
                <Globe className="w-3 h-3" />
                Multilingual
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">Wellness Resource Hub</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            Discover evidence-based resources, guided practices, and interactive tools to support your mental health
            journey
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">50+</div>
              <div className="text-sm text-muted-foreground">Resources</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">5</div>
              <div className="text-sm text-muted-foreground">Languages</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">24/7</div>
              <div className="text-sm text-muted-foreground">Access</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">Free</div>
              <div className="text-sm text-muted-foreground">Always</div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search resources, topics, or techniques..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Filters */}
              <div className="flex gap-3">
                <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((lang) => (
                      <SelectItem key={lang} value={lang}>
                        {lang}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Category Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Categories
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {categories.map((category) => {
                  const Icon = category.icon
                  const count =
                    selectedCategory === category.id
                      ? filteredResources.length
                      : category.id === "all"
                        ? resources.length
                        : resources.filter((r) => r.category === category.id).length

                  return (
                    <Button
                      key={category.id}
                      variant={selectedCategory === category.id ? "default" : "ghost"}
                      className="w-full justify-start gap-3"
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="flex-1 text-left">{category.name}</span>
                      <Badge variant="secondary" className="text-xs">
                        {count}
                      </Badge>
                    </Button>
                  )
                })}
              </CardContent>
            </Card>
          </div>

          {/* Resources Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-foreground">{filteredResources.length} Resources Found</h3>
              <Select defaultValue="popular">
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="duration">Shortest First</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {filteredResources.map((resource) => {
                const Icon = getResourceIcon(resource.type)
                const isPlaying = playingAudio === resource.id

                return (
                  <Card key={resource.id} className="hover:shadow-lg transition-shadow group">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Icon className="w-5 h-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <CardTitle className="text-base leading-tight">{resource.title}</CardTitle>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {resource.language}
                              </Badge>
                              <Badge variant="secondary" className="text-xs">
                                {resource.difficulty}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                      <CardDescription className="text-sm leading-relaxed">{resource.description}</CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1">
                        {resource.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      {/* Stats */}
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-4">
                          {resource.duration && (
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {resource.duration}
                            </div>
                          )}
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            {resource.rating}
                          </div>
                          <div className="flex items-center gap-1">
                            <Download className="w-3 h-3" />
                            {resource.downloads}
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        {resource.type === "audio" ? (
                          <Button
                            onClick={() => handlePlayAudio(resource.id)}
                            className="flex-1 gap-2"
                            variant={isPlaying ? "secondary" : "default"}
                          >
                            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                            {isPlaying ? "Pause" : "Play"}
                          </Button>
                        ) : (
                          <Button className="flex-1 gap-2">
                            <BookOpen className="w-4 h-4" />
                            {resource.type === "video"
                              ? "Watch"
                              : resource.type === "interactive"
                                ? "Use Tool"
                                : "Read"}
                          </Button>
                        )}
                        <Button variant="outline" size="icon">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>

                      {/* Audio Progress (if playing) */}
                      {isPlaying && resource.type === "audio" && (
                        <div className="space-y-2">
                          <Progress value={33} className="h-2" />
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>3:20</span>
                            <span>{resource.duration}</span>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {filteredResources.length === 0 && (
              <Card className="text-center py-12">
                <CardContent>
                  <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No resources found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search terms or filters to find what you're looking for
                  </p>
                  <Button
                    onClick={() => {
                      setSearchTerm("")
                      setSelectedCategory("all")
                      setSelectedLanguage("All Languages")
                      setSelectedDifficulty("all")
                    }}
                  >
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Featured Collections */}
        <section className="mt-16">
          <h3 className="text-2xl font-bold text-foreground mb-6">Featured Collections</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <CardHeader>
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center mb-3">
                  <Moon className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-lg">Better Sleep</CardTitle>
                <CardDescription>
                  Comprehensive resources for improving sleep quality and establishing healthy sleep habits
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full bg-transparent">
                  Explore Collection
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
              <CardHeader>
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center mb-3">
                  <Heart className="w-5 h-5 text-accent" />
                </div>
                <CardTitle className="text-lg">Stress Management</CardTitle>
                <CardDescription>
                  Evidence-based techniques and tools for managing academic and personal stress
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full bg-transparent">
                  Explore Collection
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/20">
              <CardHeader>
                <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center mb-3">
                  <Sunrise className="w-5 h-5 text-secondary" />
                </div>
                <CardTitle className="text-lg">Mindfulness & Meditation</CardTitle>
                <CardDescription>
                  Guided practices and resources for developing mindfulness and meditation skills
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full bg-transparent">
                  Explore Collection
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  )
}
