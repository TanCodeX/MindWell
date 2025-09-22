"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import {
  ArrowLeft,
  BarChart3,
  Users,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Shield,
  Download,
  Clock,
  Target,
  Activity,
} from "lucide-react"
import Link from "next/link"

// Sample data for analytics
const usageData = [
  { month: "Jan", aiChat: 245, counseling: 89, resources: 156, community: 78, total: 568 },
  { month: "Feb", aiChat: 289, counseling: 102, resources: 178, community: 95, total: 664 },
  { month: "Mar", aiChat: 334, counseling: 118, resources: 203, community: 112, total: 767 },
  { month: "Apr", aiChat: 378, counseling: 134, resources: 225, community: 128, total: 865 },
  { month: "May", aiChat: 423, counseling: 149, resources: 248, community: 145, total: 965 },
  { month: "Jun", aiChat: 467, counseling: 165, resources: 270, community: 162, total: 1064 },
]

const mentalHealthTrends = [
  { week: "Week 1", anxiety: 45, depression: 23, stress: 67, sleep: 34 },
  { week: "Week 2", anxiety: 52, depression: 28, stress: 71, sleep: 39 },
  { week: "Week 3", anxiety: 48, depression: 25, stress: 69, sleep: 36 },
  { week: "Week 4", anxiety: 58, depression: 32, stress: 78, sleep: 42 },
]

const serviceUtilization = [
  { name: "AI Chat", value: 42, color: "#059669" },
  { name: "Counseling", value: 18, color: "#10b981" },
  { name: "Resources", value: 28, color: "#34d399" },
  { name: "Community", value: 12, color: "#6ee7b7" },
]

const crisisInterventions = [
  { date: "2024-03-01", high: 3, medium: 8, low: 15 },
  { date: "2024-03-02", high: 2, medium: 6, low: 12 },
  { date: "2024-03-03", high: 4, medium: 9, low: 18 },
  { date: "2024-03-04", high: 1, medium: 5, low: 14 },
  { date: "2024-03-05", high: 3, medium: 7, low: 16 },
  { date: "2024-03-06", high: 2, medium: 4, low: 11 },
  { date: "2024-03-07", high: 1, medium: 3, low: 9 },
]

const demographics = [
  { category: "Undergraduate", percentage: 68 },
  { category: "Graduate", percentage: 24 },
  { category: "Faculty/Staff", percentage: 8 },
]

export default function AdminDashboard() {
  const [timeRange, setTimeRange] = useState("6months")
  const [selectedMetric, setSelectedMetric] = useState("all")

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
                <BarChart3 className="w-5 h-5 text-primary" />
                <h1 className="font-semibold text-foreground">Admin Analytics Dashboard</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="gap-1">
                <Shield className="w-3 h-3" />
                Privacy Compliant
              </Badge>
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1month">1 Month</SelectItem>
                  <SelectItem value="3months">3 Months</SelectItem>
                  <SelectItem value="6months">6 Months</SelectItem>
                  <SelectItem value="1year">1 Year</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Download className="w-4 h-4" />
                Export Report
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Users</p>
                  <p className="text-2xl font-bold text-foreground">2,847</p>
                  <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3" />
                    +12.5% from last month
                  </p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Sessions</p>
                  <p className="text-2xl font-bold text-foreground">1,064</p>
                  <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3" />
                    +8.3% from last month
                  </p>
                </div>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Activity className="w-6 h-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Crisis Interventions</p>
                  <p className="text-2xl font-bold text-foreground">16</p>
                  <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                    <TrendingDown className="w-3 h-3" />
                    -23% from last month
                  </p>
                </div>
                <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-destructive" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Satisfaction Rate</p>
                  <p className="text-2xl font-bold text-foreground">94.2%</p>
                  <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3" />
                    +2.1% from last month
                  </p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="usage">Usage Analytics</TabsTrigger>
            <TabsTrigger value="mental-health">Mental Health Trends</TabsTrigger>
            <TabsTrigger value="interventions">Crisis Management</TabsTrigger>
            <TabsTrigger value="insights">Insights & Reports</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Service Utilization */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-primary" />
                    Service Utilization
                  </CardTitle>
                  <CardDescription>Distribution of platform usage across services</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={serviceUtilization}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {serviceUtilization.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${value}%`, "Usage"]} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Monthly Growth */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Monthly Growth Trend
                  </CardTitle>
                  <CardDescription>Total platform usage over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={usageData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Area type="monotone" dataKey="total" stroke="#059669" fill="#059669" fillOpacity={0.3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* User Demographics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  User Demographics (Anonymized)
                </CardTitle>
                <CardDescription>Distribution of users by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {demographics.map((demo) => (
                    <div key={demo.category} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{demo.category}</span>
                        <span className="text-muted-foreground">{demo.percentage}%</span>
                      </div>
                      <Progress value={demo.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Usage Analytics Tab */}
          <TabsContent value="usage" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Service Usage Breakdown
                </CardTitle>
                <CardDescription>Detailed usage analytics by service type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={usageData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="aiChat" stackId="a" fill="#059669" name="AI Chat" />
                    <Bar dataKey="counseling" stackId="a" fill="#10b981" name="Counseling" />
                    <Bar dataKey="resources" stackId="a" fill="#34d399" name="Resources" />
                    <Bar dataKey="community" stackId="a" fill="#6ee7b7" name="Community" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Peak Usage Hours</CardTitle>
                  <CardDescription>When students are most active</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">10:00 AM - 12:00 PM</span>
                      <Badge variant="secondary">Peak</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">2:00 PM - 4:00 PM</span>
                      <Badge variant="outline">High</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">7:00 PM - 9:00 PM</span>
                      <Badge variant="outline">High</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">11:00 PM - 1:00 AM</span>
                      <Badge variant="secondary">Moderate</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Resource Effectiveness</CardTitle>
                  <CardDescription>Most helpful resources by completion rate</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Anxiety Management Guide</span>
                        <span>89%</span>
                      </div>
                      <Progress value={89} className="h-2" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Sleep Hygiene Resources</span>
                        <span>76%</span>
                      </div>
                      <Progress value={76} className="h-2" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Mindfulness Meditation</span>
                        <span>82%</span>
                      </div>
                      <Progress value={82} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Mental Health Trends Tab */}
          <TabsContent value="mental-health" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Mental Health Concern Trends
                </CardTitle>
                <CardDescription>Weekly trends in reported mental health concerns</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={mentalHealthTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="anxiety" stroke="#f59e0b" strokeWidth={2} name="Anxiety" />
                    <Line type="monotone" dataKey="depression" stroke="#8b5cf6" strokeWidth={2} name="Depression" />
                    <Line type="monotone" dataKey="stress" stroke="#ef4444" strokeWidth={2} name="Stress" />
                    <Line type="monotone" dataKey="sleep" stroke="#06b6d4" strokeWidth={2} name="Sleep Issues" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Top Concerns</CardTitle>
                  <CardDescription>Most frequently reported issues</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Academic Stress</span>
                      <Badge variant="destructive">78 reports</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Anxiety</span>
                      <Badge variant="secondary">58 reports</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Sleep Issues</span>
                      <Badge variant="outline">42 reports</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Depression</span>
                      <Badge variant="outline">32 reports</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Seasonal Patterns</CardTitle>
                  <CardDescription>Mental health trends by season</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Finals Period</span>
                      <Badge variant="destructive">High Risk</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Winter Months</span>
                      <Badge variant="secondary">Elevated</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Start of Semester</span>
                      <Badge variant="secondary">Elevated</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Summer Break</span>
                      <Badge variant="outline">Low</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Early Warning Indicators</CardTitle>
                  <CardDescription>Predictive risk factors</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Increased AI Chat Usage</span>
                      <Badge variant="secondary">Monitor</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Late Night Activity</span>
                      <Badge variant="secondary">Monitor</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Crisis Keywords</span>
                      <Badge variant="destructive">Alert</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Isolation Patterns</span>
                      <Badge variant="secondary">Monitor</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Crisis Management Tab */}
          <TabsContent value="interventions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                  Crisis Intervention Timeline
                </CardTitle>
                <CardDescription>Daily crisis intervention tracking</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={crisisInterventions}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="high" stackId="a" fill="#ef4444" name="High Risk" />
                    <Bar dataKey="medium" stackId="a" fill="#f59e0b" name="Medium Risk" />
                    <Bar dataKey="low" stackId="a" fill="#10b981" name="Low Risk" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Response Times</CardTitle>
                  <CardDescription>Average response time by risk level</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">High Risk</span>
                      <div className="text-right">
                        <div className="text-sm font-bold text-destructive">2.3 minutes</div>
                        <div className="text-xs text-muted-foreground">Target: &lt;5 min</div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Medium Risk</span>
                      <div className="text-right">
                        <div className="text-sm font-bold text-orange-600">8.7 minutes</div>
                        <div className="text-xs text-muted-foreground">Target: &lt;15 min</div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Low Risk</span>
                      <div className="text-right">
                        <div className="text-sm font-bold text-green-600">23.4 minutes</div>
                        <div className="text-xs text-muted-foreground">Target: &lt;60 min</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Intervention Outcomes</CardTitle>
                  <CardDescription>Success rate of crisis interventions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Successfully Connected to Counselor</span>
                        <span>94%</span>
                      </div>
                      <Progress value={94} className="h-2" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Follow-up Engagement</span>
                        <span>78%</span>
                      </div>
                      <Progress value={78} className="h-2" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Crisis De-escalation</span>
                        <span>96%</span>
                      </div>
                      <Progress value={96} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Insights & Reports Tab */}
          <TabsContent value="insights" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Key Insights</CardTitle>
                  <CardDescription>AI-generated insights from platform data</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <p className="text-sm font-medium text-primary mb-1">Positive Trend</p>
                    <p className="text-sm text-muted-foreground">
                      Crisis interventions decreased by 23% this month, indicating improved early intervention
                      effectiveness.
                    </p>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <p className="text-sm font-medium text-orange-700 mb-1">Attention Needed</p>
                    <p className="text-sm text-muted-foreground">
                      Sleep-related concerns increased by 15% during finals week. Consider targeted sleep hygiene
                      campaigns.
                    </p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm font-medium text-blue-700 mb-1">Recommendation</p>
                    <p className="text-sm text-muted-foreground">
                      Peer support community engagement is highest on weekends. Consider scheduling more peer supporter
                      availability.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recommended Actions</CardTitle>
                  <CardDescription>Data-driven recommendations for program improvement</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium">Expand AI Chat Capabilities</p>
                      <p className="text-xs text-muted-foreground">
                        High usage suggests need for more specialized conversation flows
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium">Increase Counselor Availability</p>
                      <p className="text-xs text-muted-foreground">Peak demand hours show booking bottlenecks</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium">Develop Finals Week Program</p>
                      <p className="text-xs text-muted-foreground">Predictable stress spikes during exam periods</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium">Enhance Sleep Resources</p>
                      <p className="text-xs text-muted-foreground">
                        Growing demand for sleep-related support materials
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Privacy & Compliance</CardTitle>
                <CardDescription>Data handling and privacy compliance status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Shield className="w-8 h-8 text-green-600" />
                    </div>
                    <p className="font-medium text-sm">HIPAA Compliant</p>
                    <p className="text-xs text-muted-foreground">All data anonymized and encrypted</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Users className="w-8 h-8 text-blue-600" />
                    </div>
                    <p className="font-medium text-sm">Anonymous Analytics</p>
                    <p className="text-xs text-muted-foreground">No personally identifiable information</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Clock className="w-8 h-8 text-purple-600" />
                    </div>
                    <p className="font-medium text-sm">Data Retention</p>
                    <p className="text-xs text-muted-foreground">Automatic purging after 2 years</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
