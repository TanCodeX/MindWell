"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { Calendar } from "@/components/ui/calendar"
import {
  ArrowLeft,
  CalendarIcon,
  Clock,
  User,
  Shield,
  Phone,
  Video,
  MessageSquare,
  Users,
  CheckCircle,
} from "lucide-react"
import Link from "next/link"

interface TimeSlot {
  time: string
  available: boolean
  counselor: string
  type: "individual" | "group" | "crisis"
}

const timeSlots: TimeSlot[] = [
  { time: "9:00 AM", available: true, counselor: "Dr. Sarah Johnson", type: "individual" },
  { time: "10:00 AM", available: false, counselor: "Dr. Michael Chen", type: "individual" },
  { time: "11:00 AM", available: true, counselor: "Dr. Emily Rodriguez", type: "individual" },
  { time: "1:00 PM", available: true, counselor: "Dr. Sarah Johnson", type: "group" },
  { time: "2:00 PM", available: true, counselor: "Dr. Michael Chen", type: "individual" },
  { time: "3:00 PM", available: true, counselor: "Dr. Emily Rodriguez", type: "crisis" },
  { time: "4:00 PM", available: false, counselor: "Dr. Sarah Johnson", type: "individual" },
  { time: "5:00 PM", available: true, counselor: "Dr. Michael Chen", type: "individual" },
]

const counselingTypes = [
  {
    id: "individual",
    name: "Individual Counseling",
    description: "One-on-one sessions with a licensed counselor",
    duration: "50 minutes",
    icon: User,
  },
  {
    id: "group",
    name: "Group Therapy",
    description: "Small group sessions with peers facing similar challenges",
    duration: "90 minutes",
    icon: Users,
  },
  {
    id: "crisis",
    name: "Crisis Intervention",
    description: "Immediate support for urgent mental health situations",
    duration: "As needed",
    icon: Phone,
  },
]

const sessionModes = [
  { id: "in-person", name: "In-Person", icon: User },
  { id: "video", name: "Video Call", icon: Video },
  { id: "phone", name: "Phone Call", icon: Phone },
]

export default function BookingPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedType, setSelectedType] = useState<string>("")
  const [selectedMode, setSelectedMode] = useState<string>("")
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [step, setStep] = useState<"type" | "schedule" | "details" | "confirmation">("type")
  const [formData, setFormData] = useState({
    preferredName: "",
    concerns: "",
    previousCounseling: false,
    urgency: "",
    anonymousId: "",
  })

  const handleTypeSelection = (type: string) => {
    setSelectedType(type)
    setStep("schedule")
  }

  const handleScheduleSelection = () => {
    if (selectedDate && selectedTime && selectedMode) {
      setStep("details")
    }
  }

  const handleBookingSubmit = () => {
    // Generate anonymous ID
    const anonymousId = "MW-" + Math.random().toString(36).substr(2, 9).toUpperCase()
    setFormData((prev) => ({ ...prev, anonymousId }))
    setStep("confirmation")
  }

  const getAvailableSlots = () => {
    return timeSlots.filter((slot) => slot.available && (selectedType === "" || slot.type === selectedType))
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
                <CalendarIcon className="w-5 h-5 text-primary" />
                <h1 className="font-semibold text-foreground">Book Counseling Session</h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="gap-1">
                <Shield className="w-3 h-3" />
                Anonymous & Confidential
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            {[
              { key: "type", label: "Choose Type", number: 1 },
              { key: "schedule", label: "Select Time", number: 2 },
              { key: "details", label: "Your Details", number: 3 },
              { key: "confirmation", label: "Confirmation", number: 4 },
            ].map((stepItem, index) => (
              <div key={stepItem.key} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step === stepItem.key
                      ? "bg-primary text-primary-foreground"
                      : ["type", "schedule", "details"].indexOf(step) >
                          ["type", "schedule", "details"].indexOf(stepItem.key)
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {["type", "schedule", "details"].indexOf(step) >
                  ["type", "schedule", "details"].indexOf(stepItem.key) ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    stepItem.number
                  )}
                </div>
                <span className="ml-2 text-sm font-medium text-foreground hidden sm:block">{stepItem.label}</span>
                {index < 3 && <div className="w-8 h-px bg-border mx-4 hidden sm:block" />}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Choose Counseling Type */}
        {step === "type" && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-2">Choose Your Counseling Type</h2>
              <p className="text-muted-foreground">Select the type of support that best fits your needs</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {counselingTypes.map((type) => {
                const Icon = type.icon
                return (
                  <Card
                    key={type.id}
                    className={`cursor-pointer transition-all hover:shadow-lg ${
                      selectedType === type.id ? "ring-2 ring-primary bg-primary/5" : ""
                    }`}
                    onClick={() => handleTypeSelection(type.id)}
                  >
                    <CardHeader className="text-center">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{type.name}</CardTitle>
                      <CardDescription>{type.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center">
                        <Badge variant="secondary">{type.duration}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Crisis Helplines */}
            <Card className="border-destructive/20 bg-destructive/5">
              <CardHeader>
                <CardTitle className="text-lg text-destructive flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Need Immediate Help?
                </CardTitle>
                <CardDescription>
                  If you're in crisis or having thoughts of self-harm, please reach out immediately
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="font-medium text-sm">National Suicide Prevention Lifeline</p>
                    <p className="text-destructive font-bold">988</p>
                  </div>
                  <div>
                    <p className="font-medium text-sm">Crisis Text Line</p>
                    <p className="text-destructive font-bold">Text HOME to 741741</p>
                  </div>
                </div>
                <Button variant="destructive" className="w-full">
                  Connect to Crisis Counselor Now
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 2: Schedule Session */}
        {step === "schedule" && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-2">Schedule Your Session</h2>
              <p className="text-muted-foreground">Choose your preferred date, time, and session format</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Calendar */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Select Date</CardTitle>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 6}
                    className="rounded-md border"
                  />
                </CardContent>
              </Card>

              {/* Time Slots & Mode */}
              <div className="space-y-6">
                {/* Session Mode */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Session Format</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-3">
                      {sessionModes.map((mode) => {
                        const Icon = mode.icon
                        return (
                          <Button
                            key={mode.id}
                            variant={selectedMode === mode.id ? "default" : "outline"}
                            className="h-auto py-3 flex-col gap-2"
                            onClick={() => setSelectedMode(mode.id)}
                          >
                            <Icon className="w-4 h-4" />
                            <span className="text-xs">{mode.name}</span>
                          </Button>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Available Times */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Available Times</CardTitle>
                    <CardDescription>
                      {selectedDate?.toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3">
                      {getAvailableSlots().map((slot) => (
                        <Button
                          key={slot.time}
                          variant={selectedTime === slot.time ? "default" : "outline"}
                          className="h-auto py-3 flex-col gap-1"
                          onClick={() => setSelectedTime(slot.time)}
                        >
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span className="text-sm font-medium">{slot.time}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">{slot.counselor}</span>
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Button
                  onClick={handleScheduleSelection}
                  disabled={!selectedDate || !selectedTime || !selectedMode}
                  className="w-full"
                >
                  Continue to Details
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Personal Details */}
        {step === "details" && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-2">Session Details</h2>
              <p className="text-muted-foreground">
                Help us prepare for your session (all information is confidential)
              </p>
            </div>

            <Card className="max-w-2xl mx-auto">
              <CardContent className="pt-6 space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="preferredName">Preferred Name (optional)</Label>
                  <Input
                    id="preferredName"
                    placeholder="What would you like to be called?"
                    value={formData.preferredName}
                    onChange={(e) => setFormData((prev) => ({ ...prev, preferredName: e.target.value }))}
                  />
                  <p className="text-xs text-muted-foreground">You can remain completely anonymous if you prefer</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="concerns">What brings you here today? (optional)</Label>
                  <Textarea
                    id="concerns"
                    placeholder="Share what you'd like to discuss or any concerns you have..."
                    value={formData.concerns}
                    onChange={(e) => setFormData((prev) => ({ ...prev, concerns: e.target.value }))}
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label>How urgent do you feel your situation is?</Label>
                  <Select
                    value={formData.urgency}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, urgency: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select urgency level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low - I can wait a few days if needed</SelectItem>
                      <SelectItem value="medium">Medium - I'd prefer to be seen soon</SelectItem>
                      <SelectItem value="high">High - I need support as soon as possible</SelectItem>
                      <SelectItem value="crisis">Crisis - I need immediate help</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="previousCounseling"
                    checked={formData.previousCounseling}
                    onCheckedChange={(checked) =>
                      setFormData((prev) => ({ ...prev, previousCounseling: checked as boolean }))
                    }
                  />
                  <Label htmlFor="previousCounseling" className="text-sm">
                    I have received counseling or therapy before
                  </Label>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium mb-1">Your Privacy is Protected</p>
                      <p className="text-muted-foreground text-xs leading-relaxed">
                        All information shared is confidential and protected by HIPAA. Your session will be assigned an
                        anonymous ID for scheduling purposes.
                      </p>
                    </div>
                  </div>
                </div>

                <Button onClick={handleBookingSubmit} className="w-full">
                  Book Session
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 4: Confirmation */}
        {step === "confirmation" && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Session Booked Successfully</h2>
              <p className="text-muted-foreground">Your counseling session has been scheduled</p>
            </div>

            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5 text-primary" />
                  Session Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Date & Time</p>
                    <p className="font-medium">
                      {selectedDate?.toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}{" "}
                      at {selectedTime}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Session Type</p>
                    <p className="font-medium">{counselingTypes.find((t) => t.id === selectedType)?.name}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Format</p>
                    <p className="font-medium">{sessionModes.find((m) => m.id === selectedMode)?.name}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Anonymous ID</p>
                    <p className="font-medium font-mono">{formData.anonymousId}</p>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <h4 className="font-medium">What happens next?</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      You'll receive a confirmation email with session details (if email provided)
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      Your counselor will be prepared based on the information you provided
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      You can reschedule or cancel up to 24 hours before your session
                    </li>
                  </ul>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    Add to Calendar
                  </Button>
                  <Button className="flex-1">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Chat with AI Support
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="text-center">
              <Link href="/">
                <Button variant="ghost">Return to Dashboard</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
