"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Play, Users, Star, ExternalLink } from "lucide-react"
import { useState } from "react"

export default function VideoTutorialsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const tutorials = {
    beginner: [
      {
        title: "Getting Started with FinTrack",
        duration: "10:23",
        views: "15.2K",
        rating: 4.9,
        description: "Complete introduction to FinTrack platform and basic setup",
        thumbnail: "/fintrack-dashboard-tutorial.jpg",
      },
      {
        title: "Setting Up Your Profile",
        duration: "6:45",
        views: "12.8K",
        rating: 4.8,
        description: "Configure your profile, preferences, and currency settings",
        thumbnail: "/profile-setup-tutorial.jpg",
      },
      {
        title: "Adding Your First Transaction",
        duration: "8:12",
        views: "18.5K",
        rating: 4.9,
        description: "Step-by-step guide to adding income and expense transactions",
        thumbnail: "/transaction-entry-tutorial.jpg",
      },
      {
        title: "Understanding the Dashboard",
        duration: "12:30",
        views: "14.1K",
        rating: 4.7,
        description: "Navigate and customize your dashboard for optimal use",
        thumbnail: "/dashboard-navigation-tutorial.jpg",
      },
    ],
    intermediate: [
      {
        title: "Advanced Budget Management",
        duration: "15:47",
        views: "8.7K",
        rating: 4.8,
        description: "Master advanced budgeting techniques and strategies",
        thumbnail: "/budget-management-tutorial.jpg",
      },
      {
        title: "Payment Tracking & Reminders",
        duration: "11:22",
        views: "6.9K",
        rating: 4.6,
        description: "Set up and manage recurring payment tracking",
        thumbnail: "/payment-tracking-tutorial.jpg",
      },
      {
        title: "Using Financial Calculators",
        duration: "13:55",
        views: "9.3K",
        rating: 4.7,
        description: "Master EMI, SIP, and SWP calculators for financial planning",
        thumbnail: "/calculator-tutorial.jpg",
      },
      {
        title: "Market News & Analysis",
        duration: "9:18",
        views: "5.4K",
        rating: 4.5,
        description: "Stay updated with market news and financial insights",
        thumbnail: "/market-news-tutorial.jpg",
      },
    ],
    advanced: [
      {
        title: "Investment Portfolio Analysis",
        duration: "20:15",
        views: "5.3K",
        rating: 4.9,
        description: "Analyze and optimize your investment portfolio performance",
        thumbnail: "/investment-analysis-tutorial.jpg",
      },
      {
        title: "Tax Planning Strategies",
        duration: "18:32",
        views: "7.2K",
        rating: 4.8,
        description: "Effective tax planning and optimization techniques",
        thumbnail: "/tax-planning-tutorial.jpg",
      },
      {
        title: "Data Export & Analysis",
        duration: "14:28",
        views: "4.1K",
        rating: 4.6,
        description: "Export data and perform advanced financial analysis",
        thumbnail: "/data-export-tutorial.jpg",
      },
      {
        title: "API Integration Guide",
        duration: "25:40",
        views: "2.8K",
        rating: 4.7,
        description: "Integrate FinTrack with external services and applications",
        thumbnail: "/api-integration-tutorial.jpg",
      },
    ],
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner":
        return "bg-green-100 text-green-800"
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800"
      case "Advanced":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const renderTutorialCard = (tutorial: any, level: string) => (
    <Card key={tutorial.title} className="hover:shadow-md transition-shadow">
      <div className="relative">
        <img
          src={tutorial.thumbnail || "/placeholder.svg"}
          alt={tutorial.title}
          className="w-full aspect-video object-cover rounded-t-lg"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-t-lg">
          <Button size="lg" className="rounded-full">
            <Play className="h-6 w-6" />
          </Button>
        </div>
        <Badge className={`absolute top-2 left-2 ${getLevelColor(level)}`} variant="secondary">
          {level}
        </Badge>
        <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
          {tutorial.duration}
        </div>
      </div>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">{tutorial.title}</CardTitle>
        <CardDescription>{tutorial.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              {tutorial.views}
            </div>
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              {tutorial.rating}
            </div>
          </div>
        </div>
        <Button className="w-full">
          <ExternalLink className="mr-2 h-4 w-4" />
          Watch Tutorial
        </Button>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Video Tutorials</h1>
        <p className="text-muted-foreground">Step-by-step video guides to master FinTrack</p>
      </div>

      <div className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search tutorials..."
          className="pl-8"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <Tabs defaultValue="beginner" className="space-y-4">
        <TabsList>
          <TabsTrigger value="beginner">
            <Badge variant="secondary" className="mr-2 bg-green-100 text-green-800">
              Beginner
            </Badge>
            Getting Started
          </TabsTrigger>
          <TabsTrigger value="intermediate">
            <Badge variant="secondary" className="mr-2 bg-yellow-100 text-yellow-800">
              Intermediate
            </Badge>
            Features
          </TabsTrigger>
          <TabsTrigger value="advanced">
            <Badge variant="secondary" className="mr-2 bg-red-100 text-red-800">
              Advanced
            </Badge>
            Expert Level
          </TabsTrigger>
        </TabsList>

        <TabsContent value="beginner" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Beginner Tutorials</CardTitle>
              <CardDescription>Perfect for new users getting started with FinTrack</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
                {tutorials.beginner.map((tutorial) => renderTutorialCard(tutorial, "Beginner"))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="intermediate" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Intermediate Tutorials</CardTitle>
              <CardDescription>Learn advanced features and optimization techniques</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
                {tutorials.intermediate.map((tutorial) => renderTutorialCard(tutorial, "Intermediate"))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Advanced Tutorials</CardTitle>
              <CardDescription>Master complex features and integrations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
                {tutorials.advanced.map((tutorial) => renderTutorialCard(tutorial, "Advanced"))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle>Request a Tutorial</CardTitle>
          <CardDescription>
            Can't find what you're looking for? Let us know what tutorial you'd like to see
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Input placeholder="What tutorial would you like to see?" className="flex-1" />
            <Button>Submit Request</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
