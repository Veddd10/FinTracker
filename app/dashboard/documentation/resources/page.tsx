"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Download, Search, FileText, Video, ExternalLink, Star } from "lucide-react"
import { useState } from "react"

export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const resources = [
    {
      title: "Monthly Budget Template",
      description: "Comprehensive Excel template for monthly budget planning and expense tracking",
      type: "template",
      format: "Excel (.xlsx)",
      size: "2.3 MB",
      downloads: 1250,
      rating: 4.8,
    },
    {
      title: "Financial Health Checklist",
      description: "Monthly checklist to review your financial health and goals",
      type: "checklist",
      format: "PDF",
      size: "1.1 MB",
      downloads: 890,
      rating: 4.9,
    },
    {
      title: "Tax Preparation Guide 2024",
      description: "Complete guide for tax preparation with Indian tax laws",
      type: "guide",
      format: "PDF",
      size: "5.2 MB",
      downloads: 2100,
      rating: 4.7,
    },
    {
      title: "Investment Portfolio Tracker",
      description: "Track your investments across different asset classes",
      type: "template",
      format: "Excel (.xlsx)",
      size: "3.1 MB",
      downloads: 670,
      rating: 4.6,
    },
    {
      title: "Debt Payoff Calculator",
      description: "Calculate optimal debt payoff strategies",
      type: "calculator",
      format: "Excel (.xlsx)",
      size: "1.8 MB",
      downloads: 540,
      rating: 4.5,
    },
    {
      title: "Emergency Fund Planner",
      description: "Plan and track your emergency fund savings",
      type: "template",
      format: "PDF",
      size: "0.9 MB",
      downloads: 780,
      rating: 4.8,
    },
  ]

  const videoTutorials = [
    {
      title: "Getting Started with FinTrack",
      duration: "10:23",
      level: "Beginner",
      views: "15.2K",
      description: "Complete introduction to FinTrack platform",
    },
    {
      title: "Advanced Budget Management",
      duration: "15:47",
      level: "Intermediate",
      views: "8.7K",
      description: "Master advanced budgeting techniques",
    },
    {
      title: "Investment Portfolio Analysis",
      duration: "20:15",
      level: "Advanced",
      views: "5.3K",
      description: "Analyze and optimize your investment portfolio",
    },
    {
      title: "Tax Planning Strategies",
      duration: "18:32",
      level: "Intermediate",
      views: "12.1K",
      description: "Effective tax planning and optimization",
    },
  ]

  const getTypeColor = (type: string) => {
    switch (type) {
      case "template":
        return "bg-blue-100 text-blue-800"
      case "guide":
        return "bg-green-100 text-green-800"
      case "checklist":
        return "bg-purple-100 text-purple-800"
      case "calculator":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Resources</h1>
        <p className="text-muted-foreground">Templates, guides, and tutorials to help you manage your finances</p>
      </div>

      <div className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search resources..."
          className="pl-8"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-5 w-5" />
              Downloadable Resources
            </CardTitle>
            <CardDescription>Templates, guides, and tools to enhance your financial management</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {resources.map((resource, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <Badge className={getTypeColor(resource.type)} variant="secondary">
                        {resource.type}
                      </Badge>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        {resource.rating}
                      </div>
                    </div>
                    <CardTitle className="text-lg">{resource.title}</CardTitle>
                    <CardDescription>{resource.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{resource.format}</span>
                      <span>{resource.size}</span>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{resource.downloads} downloads</span>
                    </div>
                    <Button className="w-full">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Video className="h-5 w-5" />
              Video Tutorials
            </CardTitle>
            <CardDescription>Step-by-step video guides for mastering FinTrack features</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              {videoTutorials.map((video, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <div className="aspect-video bg-muted rounded-t-lg"></div>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <Badge className={getLevelColor(video.level)} variant="secondary">
                        {video.level}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{video.duration}</span>
                    </div>
                    <CardTitle className="text-lg">{video.title}</CardTitle>
                    <CardDescription>{video.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{video.views} views</span>
                    </div>
                    <Button className="w-full">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Watch Video
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Community Resources</CardTitle>
            <CardDescription>Resources created and shared by the FinTrack community</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Coming Soon</h3>
              <p className="text-muted-foreground mb-4">
                Community-contributed templates and guides will be available here soon.
              </p>
              <Button variant="outline">Join Community</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
