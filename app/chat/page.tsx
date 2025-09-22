"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Send, Bot, User, AlertTriangle, Phone, Shield, Lightbulb, MessageCircle } from "lucide-react"
import Link from "next/link"

interface Message {
  id: string
  type: "user" | "bot"
  content: string
  timestamp: Date
  isScreening?: boolean
  riskLevel?: "low" | "medium" | "high"
}

const quickResponses = [
  "I'm feeling anxious",
  "I'm having trouble sleeping",
  "I feel overwhelmed with school",
  "I'm feeling lonely",
  "I need coping strategies",
  "I'm having panic attacks",
]

const copingStrategies = {
  anxiety: [
    "Try the 4-7-8 breathing technique: Inhale for 4, hold for 7, exhale for 8",
    "Ground yourself using the 5-4-3-2-1 technique: 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste",
    "Practice progressive muscle relaxation starting from your toes",
  ],
  sleep: [
    "Establish a consistent bedtime routine",
    "Avoid screens 1 hour before bed",
    "Try guided sleep meditation or calming music",
  ],
  overwhelmed: [
    "Break large tasks into smaller, manageable steps",
    "Use the Pomodoro technique: 25 minutes focused work, 5 minute break",
    "Practice saying 'no' to additional commitments",
  ],
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content:
        "Hello! I'm MindWell AI, your mental health support assistant. I'm here to listen, provide coping strategies, and help you navigate your mental health journey. Everything we discuss is confidential. How are you feeling today?",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
    }
  }, [messages])

  const addMessage = (content: string, type: "user" | "bot", options?: Partial<Message>) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      type,
      content,
      timestamp: new Date(),
      ...options,
    }
    setMessages((prev) => [...prev, newMessage])
  }

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return

    // Add user message
    addMessage(content, "user")
    setInputValue("")
    setIsTyping(true)

    // Simulate AI response delay
    setTimeout(() => {
      const response = generateAIResponse(content)
      addMessage(response.content, "bot", {
        riskLevel: response.riskLevel,
        isScreening: response.isScreening,
      })
      setIsTyping(false)
    }, 1500)
  }

  const generateAIResponse = (
    userInput: string,
  ): { content: string; riskLevel?: "low" | "medium" | "high"; isScreening?: boolean } => {
    const input = userInput.toLowerCase()

    // Crisis detection
    if (
      input.includes("suicide") ||
      input.includes("kill myself") ||
      input.includes("end it all") ||
      input.includes("not worth living")
    ) {
      return {
        content:
          "I'm very concerned about what you've shared. Your safety is the most important thing right now. Please reach out to a crisis counselor immediately:\n\n🔴 National Suicide Prevention Lifeline: 988\n🔴 Crisis Text Line: Text HOME to 741741\n\nWould you like me to help you connect with a counselor right now?",
        riskLevel: "high",
      }
    }

    // Anxiety responses
    if (
      input.includes("anxious") ||
      input.includes("anxiety") ||
      input.includes("worried") ||
      input.includes("panic")
    ) {
      return {
        content:
          "I understand you're experiencing anxiety. That's a very common feeling, especially among students. Here are some immediate coping strategies:\n\n• " +
          copingStrategies.anxiety.join("\n• ") +
          "\n\nOn a scale of 1-10, how intense is your anxiety right now? This helps me provide better support.",
        riskLevel: "medium",
        isScreening: true,
      }
    }

    // Sleep issues
    if (
      input.includes("sleep") ||
      input.includes("insomnia") ||
      input.includes("tired") ||
      input.includes("exhausted")
    ) {
      return {
        content:
          "Sleep difficulties can really impact your mental health. Here are some strategies that might help:\n\n• " +
          copingStrategies.sleep.join("\n• ") +
          "\n\nHow long have you been experiencing sleep issues? Understanding the duration helps me provide better guidance.",
        riskLevel: "low",
      }
    }

    // Overwhelmed responses
    if (
      input.includes("overwhelmed") ||
      input.includes("stressed") ||
      input.includes("too much") ||
      input.includes("pressure")
    ) {
      return {
        content:
          "Feeling overwhelmed is a sign that you're dealing with a lot right now. Let's work on some strategies to help you manage:\n\n• " +
          copingStrategies.overwhelmed.join("\n• ") +
          "\n\nWhat's the biggest source of stress for you right now? School, relationships, work, or something else?",
        riskLevel: "medium",
      }
    }

    // Loneliness responses
    if (
      input.includes("lonely") ||
      input.includes("alone") ||
      input.includes("isolated") ||
      input.includes("no friends")
    ) {
      return {
        content:
          "Feeling lonely is really difficult, and you're not alone in experiencing this. Many students struggle with loneliness. Here are some ways to connect:\n\n• Join study groups or campus clubs\n• Attend campus events or activities\n• Consider our peer support community\n• Reach out to old friends or family\n\nWould you like me to help you find campus resources for meeting people?",
        riskLevel: "medium",
      }
    }

    // Default supportive response
    return {
      content:
        "Thank you for sharing that with me. I'm here to listen and support you. Can you tell me more about what you're experiencing? The more you share, the better I can help you find appropriate resources and coping strategies.",
      riskLevel: "low",
    }
  }

  const handleQuickResponse = (response: string) => {
    handleSendMessage(response)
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
              <Separator orientation="vertical" className="h-6" />
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Bot className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="font-semibold text-foreground">MindWell AI</h1>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-xs text-muted-foreground">Online</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="gap-1">
                <Shield className="w-3 h-3" />
                Confidential
              </Badge>
              <Button variant="outline" size="sm">
                <Phone className="w-4 h-4 mr-2" />
                Crisis Help
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Chat Interface */}
          <div className="lg:col-span-3">
            <Card className="h-[600px] flex flex-col">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-primary" />
                  AI Mental Health Support
                </CardTitle>
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex-1 flex flex-col p-0">
                <ScrollArea className="flex-1 px-6" ref={scrollAreaRef}>
                  <div className="space-y-4 pb-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}
                      >
                        {message.type === "bot" && (
                          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                            <Bot className="w-4 h-4 text-primary-foreground" />
                          </div>
                        )}

                        <div className={`max-w-[80%] ${message.type === "user" ? "order-1" : ""}`}>
                          <div
                            className={`rounded-lg px-4 py-3 ${
                              message.type === "user"
                                ? "bg-primary text-primary-foreground ml-auto"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
                          </div>

                          {message.riskLevel && (
                            <div className="mt-2 flex items-center gap-2">
                              {message.riskLevel === "high" && (
                                <Badge variant="destructive" className="text-xs">
                                  <AlertTriangle className="w-3 h-3 mr-1" />
                                  High Priority
                                </Badge>
                              )}
                              {message.riskLevel === "medium" && (
                                <Badge variant="secondary" className="text-xs">
                                  Screening Active
                                </Badge>
                              )}
                            </div>
                          )}

                          <p className="text-xs text-muted-foreground mt-1">
                            {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                          </p>
                        </div>

                        {message.type === "user" && (
                          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                            <User className="w-4 h-4 text-accent-foreground" />
                          </div>
                        )}
                      </div>
                    ))}

                    {isTyping && (
                      <div className="flex gap-3 justify-start">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                          <Bot className="w-4 h-4 text-primary-foreground" />
                        </div>
                        <div className="bg-muted rounded-lg px-4 py-3">
                          <div className="flex gap-1">
                            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                            <div
                              className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                              style={{ animationDelay: "0.1s" }}
                            ></div>
                            <div
                              className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                              style={{ animationDelay: "0.2s" }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>

                {/* Input Area */}
                <div className="border-t p-4">
                  <div className="flex gap-2">
                    <Input
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Type your message here..."
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage(inputValue)}
                      className="flex-1"
                    />
                    <Button onClick={() => handleSendMessage(inputValue)} disabled={!inputValue.trim() || isTyping}>
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Responses */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-accent" />
                  Quick Responses
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {quickResponses.map((response, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="w-full justify-start text-left h-auto py-2 px-3 bg-transparent"
                    onClick={() => handleQuickResponse(response)}
                  >
                    {response}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Crisis Resources */}
            <Card className="border-destructive/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2 text-destructive">
                  <Phone className="w-4 h-4" />
                  Crisis Resources
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <p className="font-medium">National Suicide Prevention Lifeline</p>
                  <p className="text-muted-foreground">988 (24/7)</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium">Crisis Text Line</p>
                  <p className="text-muted-foreground">Text HOME to 741741</p>
                </div>
                <Button variant="destructive" size="sm" className="w-full">
                  Get Immediate Help
                </Button>
              </CardContent>
            </Card>

            {/* Privacy Notice */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium mb-1">Your Privacy Matters</p>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      This conversation is confidential. High-risk situations may be flagged to counselors for your
                      safety.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
