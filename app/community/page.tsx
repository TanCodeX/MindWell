"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  ArrowLeft,
  Users,
  MessageSquare,
  Heart,
  Flag,
  Shield,
  Plus,
  Search,
  Clock,
  Star,
  AlertTriangle,
} from "lucide-react"
import Link from "next/link"

interface Post {
  id: string
  title: string
  content: string
  category: string
  author: {
    id: string
    displayName: string
    isPeerSupporter: boolean
    joinedDate: string
  }
  timestamp: Date
  replies: number
  likes: number
  isLiked: boolean
  tags: string[]
  isAnonymous: boolean
}

interface Reply {
  id: string
  postId: string
  content: string
  author: {
    id: string
    displayName: string
    isPeerSupporter: boolean
  }
  timestamp: Date
  likes: number
  isLiked: boolean
  isHelpful: boolean
}

const categories = [
  { id: "all", name: "All Posts", color: "bg-primary" },
  { id: "anxiety", name: "Anxiety Support", color: "bg-blue-500" },
  { id: "depression", name: "Depression Support", color: "bg-purple-500" },
  { id: "academic", name: "Academic Stress", color: "bg-orange-500" },
  { id: "relationships", name: "Relationships", color: "bg-pink-500" },
  { id: "sleep", name: "Sleep Issues", color: "bg-indigo-500" },
  { id: "general", name: "General Support", color: "bg-green-500" },
]

const samplePosts: Post[] = [
  {
    id: "1",
    title: "Feeling overwhelmed with finals approaching",
    content:
      "I have three major exams next week and I can't seem to focus on studying. Every time I sit down to read, my mind starts racing about all the things I need to do. Has anyone else experienced this? How do you manage study anxiety?",
    category: "academic",
    author: {
      id: "user1",
      displayName: "StudyBuddy23",
      isPeerSupporter: false,
      joinedDate: "2024-01-15",
    },
    timestamp: new Date("2024-03-15T10:30:00"),
    replies: 12,
    likes: 8,
    isLiked: false,
    tags: ["finals", "anxiety", "studying"],
    isAnonymous: true,
  },
  {
    id: "2",
    title: "Small wins thread - share your victories!",
    content:
      "I wanted to start a thread where we can share our small wins, no matter how tiny they might seem. Today I managed to get out of bed before noon and took a shower. It might not sound like much, but it felt like a huge accomplishment for me.",
    category: "general",
    author: {
      id: "user2",
      displayName: "HopeKeeper",
      isPeerSupporter: true,
      joinedDate: "2023-09-10",
    },
    timestamp: new Date("2024-03-14T15:45:00"),
    replies: 24,
    likes: 35,
    isLiked: true,
    tags: ["positivity", "wins", "encouragement"],
    isAnonymous: false,
  },
  {
    id: "3",
    title: "Trouble sleeping before important events",
    content:
      "I have a job interview tomorrow and I've been lying in bed for hours unable to fall asleep. My mind keeps going over all the possible questions they might ask. Any tips for calming pre-event nerves?",
    category: "sleep",
    author: {
      id: "user3",
      displayName: "Anonymous",
      isPeerSupporter: false,
      joinedDate: "2024-02-20",
    },
    timestamp: new Date("2024-03-14T23:15:00"),
    replies: 7,
    likes: 5,
    isLiked: false,
    tags: ["sleep", "anxiety", "interviews"],
    isAnonymous: true,
  },
]

export default function CommunityPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("recent")
  const [showNewPostDialog, setShowNewPostDialog] = useState(false)
  const [posts, setPosts] = useState<Post[]>(samplePosts)
  const [newPost, setNewPost] = useState({
    title: "",
    content: "",
    category: "",
    tags: "",
    isAnonymous: true,
  })

  const filteredPosts = posts.filter((post) => {
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const handleLikePost = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
          : post,
      ),
    )
  }

  const handleCreatePost = () => {
    if (newPost.title && newPost.content && newPost.category) {
      const post: Post = {
        id: Date.now().toString(),
        title: newPost.title,
        content: newPost.content,
        category: newPost.category,
        author: {
          id: "current-user",
          displayName: newPost.isAnonymous ? "Anonymous" : "YourUsername",
          isPeerSupporter: false,
          joinedDate: "2024-03-01",
        },
        timestamp: new Date(),
        replies: 0,
        likes: 0,
        isLiked: false,
        tags: newPost.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag),
        isAnonymous: newPost.isAnonymous,
      }

      setPosts((prev) => [post, ...prev])
      setNewPost({ title: "", content: "", category: "", tags: "", isAnonymous: true })
      setShowNewPostDialog(false)
    }
  }

  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `${diffInDays}d ago`
    return date.toLocaleDateString()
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
                <Users className="w-5 h-5 text-primary" />
                <h1 className="font-semibold text-foreground">Peer Support Community</h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="gap-1">
                <Shield className="w-3 h-3" />
                Safe Space
              </Badge>
              <Dialog open={showNewPostDialog} onOpenChange={setShowNewPostDialog}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    New Post
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Create New Post</DialogTitle>
                    <DialogDescription>
                      Share your thoughts, ask for support, or offer encouragement to the community
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Post Title</Label>
                      <Input
                        id="title"
                        placeholder="What would you like to discuss?"
                        value={newPost.title}
                        onChange={(e) => setNewPost((prev) => ({ ...prev, title: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Select
                        value={newPost.category}
                        onValueChange={(value) => setNewPost((prev) => ({ ...prev, category: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Choose a category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories
                            .filter((cat) => cat.id !== "all")
                            .map((category) => (
                              <SelectItem key={category.id} value={category.id}>
                                {category.name}
                              </SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="content">Your Message</Label>
                      <Textarea
                        id="content"
                        placeholder="Share your thoughts, experiences, or questions..."
                        rows={6}
                        value={newPost.content}
                        onChange={(e) => setNewPost((prev) => ({ ...prev, content: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="tags">Tags (optional)</Label>
                      <Input
                        id="tags"
                        placeholder="anxiety, stress, finals (separate with commas)"
                        value={newPost.tags}
                        onChange={(e) => setNewPost((prev) => ({ ...prev, tags: e.target.value }))}
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="anonymous"
                        checked={newPost.isAnonymous}
                        onChange={(e) => setNewPost((prev) => ({ ...prev, isAnonymous: e.target.checked }))}
                        className="rounded"
                      />
                      <Label htmlFor="anonymous" className="text-sm">
                        Post anonymously (recommended for sensitive topics)
                      </Label>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <div className="flex items-start gap-3">
                        <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <div className="text-sm">
                          <p className="font-medium mb-1">Community Guidelines</p>
                          <p className="text-muted-foreground text-xs leading-relaxed">
                            Be respectful, supportive, and kind. No medical advice, personal attacks, or crisis content.
                            Posts are moderated for safety.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button variant="outline" onClick={() => setShowNewPostDialog(false)} className="flex-1">
                        Cancel
                      </Button>
                      <Button onClick={handleCreatePost} className="flex-1">
                        Create Post
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Community Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-2xl font-bold text-primary">1,247</div>
              <div className="text-sm text-muted-foreground">Active Members</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-2xl font-bold text-primary">89</div>
              <div className="text-sm text-muted-foreground">Posts This Week</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-2xl font-bold text-primary">24</div>
              <div className="text-sm text-muted-foreground">Peer Supporters</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-2xl font-bold text-primary">98%</div>
              <div className="text-sm text-muted-foreground">Positive Feedback</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg">Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {categories.map((category) => {
                  const count =
                    category.id === "all" ? posts.length : posts.filter((p) => p.category === category.id).length
                  return (
                    <Button
                      key={category.id}
                      variant={selectedCategory === category.id ? "default" : "ghost"}
                      className="w-full justify-start gap-3"
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <div className={`w-3 h-3 rounded-full ${category.color}`} />
                      <span className="flex-1 text-left">{category.name}</span>
                      <Badge variant="secondary" className="text-xs">
                        {count}
                      </Badge>
                    </Button>
                  )
                })}
              </CardContent>
            </Card>

            {/* Community Guidelines */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary" />
                  Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="font-medium text-foreground">Be Supportive</p>
                  <p className="text-muted-foreground text-xs">Offer encouragement and understanding</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Stay Anonymous</p>
                  <p className="text-muted-foreground text-xs">Protect your privacy and others'</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">No Medical Advice</p>
                  <p className="text-muted-foreground text-xs">Share experiences, not diagnoses</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Report Concerns</p>
                  <p className="text-muted-foreground text-xs">Help keep our community safe</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search posts, topics, or tags..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recent">Most Recent</SelectItem>
                      <SelectItem value="popular">Most Popular</SelectItem>
                      <SelectItem value="replies">Most Replies</SelectItem>
                      <SelectItem value="helpful">Most Helpful</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Posts */}
            <div className="space-y-4">
              {filteredPosts.map((post) => {
                const category = categories.find((cat) => cat.id === post.category)
                return (
                  <Card key={post.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <div className={`w-2 h-2 rounded-full ${category?.color || "bg-gray-500"}`} />
                            <Badge variant="outline" className="text-xs">
                              {category?.name}
                            </Badge>
                            {post.author.isPeerSupporter && (
                              <Badge variant="secondary" className="text-xs gap-1">
                                <Star className="w-3 h-3" />
                                Peer Supporter
                              </Badge>
                            )}
                          </div>
                          <CardTitle className="text-lg leading-tight hover:text-primary cursor-pointer">
                            {post.title}
                          </CardTitle>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                            <span>{post.author.displayName}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {formatTimeAgo(post.timestamp)}
                            </span>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Flag className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground leading-relaxed">{post.content}</p>

                      {post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {post.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              #{tag}
                            </Badge>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="flex items-center gap-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`gap-2 ${post.isLiked ? "text-red-500" : ""}`}
                            onClick={() => handleLikePost(post.id)}
                          >
                            <Heart className={`w-4 h-4 ${post.isLiked ? "fill-current" : ""}`} />
                            {post.likes}
                          </Button>
                          <Button variant="ghost" size="sm" className="gap-2">
                            <MessageSquare className="w-4 h-4" />
                            {post.replies} replies
                          </Button>
                        </div>
                        <Button variant="outline" size="sm">
                          Join Discussion
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {filteredPosts.length === 0 && (
              <Card className="text-center py-12">
                <CardContent>
                  <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No posts found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search or be the first to start a conversation in this category
                  </p>
                  <Button onClick={() => setShowNewPostDialog(true)}>Create First Post</Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Crisis Notice */}
        <Card className="mt-8 border-destructive/20 bg-destructive/5">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-destructive mb-1">Crisis Support Notice</p>
                <p className="text-sm text-muted-foreground">
                  If you're experiencing a mental health crisis or having thoughts of self-harm, please reach out for
                  immediate help:
                </p>
                <div className="flex flex-wrap gap-4 mt-2 text-sm">
                  <span className="font-medium">National Suicide Prevention Lifeline: 988</span>
                  <span className="font-medium">Crisis Text Line: Text HOME to 741741</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
