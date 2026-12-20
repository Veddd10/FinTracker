"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Play, Clock, BookOpen, Bookmark, CheckCircle, Video, FileText, Code } from "lucide-react"
import { useState } from "react"

export default function TutorialsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [savedTutorials, setSavedTutorials] = useState<string[]>(["tutorial-1", "tutorial-5"])

  const toggleSaved = (id: string) => {
    if (savedTutorials.includes(id)) {
      setSavedTutorials(savedTutorials.filter((tutorialId) => tutorialId !== id))
    } else {
      setSavedTutorials([...savedTutorials, id])
    }
  }

  return (
    <DashboardShell>
      <DashboardHeader heading="Tutorials" text="Learn how to use FinTrack with step-by-step guides" />

      <div className="mb-6">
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
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Tutorials</TabsTrigger>
          <TabsTrigger value="beginner">Beginner</TabsTrigger>
          <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
          <TabsTrigger value="advanced">Advanced</TabsTrigger>
          <TabsTrigger value="saved">Saved</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="overflow-hidden" id="tutorial-1">
              <div className="aspect-video bg-muted relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button size="icon" variant="secondary" className="rounded-full h-12 w-12">
                    <Play className="h-6 w-6" />
                  </Button>
                </div>
                <div className="absolute bottom-2 right-2">
                  <Badge variant="secondary" className="bg-black/50 text-white border-none">
                    <Clock className="mr-1 h-3 w-3" />
                    10:23
                  </Badge>
                </div>
              </div>
              <CardHeader className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Getting Started with FinTrack</CardTitle>
                    <CardDescription>Learn the basics of FinTrack</CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleSaved("tutorial-1")}
                    className={savedTutorials.includes("tutorial-1") ? "text-primary" : "text-muted-foreground"}
                  >
                    <Bookmark className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline">Beginner</Badge>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <Video className="mr-1 h-3 w-3" />
                    Video
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  A comprehensive introduction to FinTrack, covering account setup, navigation, and basic features.
                </p>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-between">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="mr-1 h-3 w-3" />
                  <span>10 min</span>
                </div>
                <Button size="sm">
                  <Play className="mr-2 h-4 w-4" />
                  Watch Now
                </Button>
              </CardFooter>
            </Card>

            <Card className="overflow-hidden" id="tutorial-2">
              <div className="aspect-video bg-muted relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button size="icon" variant="secondary" className="rounded-full h-12 w-12">
                    <Play className="h-6 w-6" />
                  </Button>
                </div>
                <div className="absolute bottom-2 right-2">
                  <Badge variant="secondary" className="bg-black/50 text-white border-none">
                    <Clock className="mr-1 h-3 w-3" />
                    15:47
                  </Badge>
                </div>
              </div>
              <CardHeader className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Managing Transactions</CardTitle>
                    <CardDescription>Learn how to manage your transactions</CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleSaved("tutorial-2")}
                    className={savedTutorials.includes("tutorial-2") ? "text-primary" : "text-muted-foreground"}
                  >
                    <Bookmark className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline">Beginner</Badge>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <Video className="mr-1 h-3 w-3" />
                    Video
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Learn how to add, edit, and categorize transactions, as well as how to set up recurring transactions.
                </p>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-between">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="mr-1 h-3 w-3" />
                  <span>15 min</span>
                </div>
                <Button size="sm">
                  <Play className="mr-2 h-4 w-4" />
                  Watch Now
                </Button>
              </CardFooter>
            </Card>

            <Card className="overflow-hidden" id="tutorial-3">
              <div className="aspect-video bg-muted relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button size="icon" variant="secondary" className="rounded-full h-12 w-12">
                    <Play className="h-6 w-6" />
                  </Button>
                </div>
                <div className="absolute bottom-2 right-2">
                  <Badge variant="secondary" className="bg-black/50 text-white border-none">
                    <Clock className="mr-1 h-3 w-3" />
                    12:35
                  </Badge>
                </div>
              </div>
              <CardHeader className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Creating Budgets</CardTitle>
                    <CardDescription>Learn how to create and manage budgets</CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleSaved("tutorial-3")}
                    className={savedTutorials.includes("tutorial-3") ? "text-primary" : "text-muted-foreground"}
                  >
                    <Bookmark className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline">Beginner</Badge>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <Video className="mr-1 h-3 w-3" />
                    Video
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Learn how to create budgets, track your spending against them, and receive notifications when you
                  approach your limits.
                </p>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-between">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="mr-1 h-3 w-3" />
                  <span>12 min</span>
                </div>
                <Button size="sm">
                  <Play className="mr-2 h-4 w-4" />
                  Watch Now
                </Button>
              </CardFooter>
            </Card>

            <Card className="overflow-hidden" id="tutorial-4">
              <CardHeader className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Advanced Budget Management</CardTitle>
                    <CardDescription>Master advanced budgeting techniques</CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleSaved("tutorial-4")}
                    className={savedTutorials.includes("tutorial-4") ? "text-primary" : "text-muted-foreground"}
                  >
                    <Bookmark className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline">Intermediate</Badge>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    <FileText className="mr-1 h-3 w-3" />
                    Article
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Learn advanced budget management techniques, including envelope budgeting, zero-based budgeting, and
                  more.
                </p>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-between">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="mr-1 h-3 w-3" />
                  <span>20 min read</span>
                </div>
                <Button size="sm">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Read Now
                </Button>
              </CardFooter>
            </Card>

            <Card className="overflow-hidden" id="tutorial-5">
              <CardHeader className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Tax Planning Strategies</CardTitle>
                    <CardDescription>Optimize your tax strategy</CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleSaved("tutorial-5")}
                    className={savedTutorials.includes("tutorial-5") ? "text-primary" : "text-muted-foreground"}
                  >
                    <Bookmark className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline">Advanced</Badge>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    <FileText className="mr-1 h-3 w-3" />
                    Article
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Learn how to use our tax planning tools to estimate your tax liability, identify deductions, and
                  prepare for tax season.
                </p>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-between">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="mr-1 h-3 w-3" />
                  <span>25 min read</span>
                </div>
                <Button size="sm">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Read Now
                </Button>
              </CardFooter>
            </Card>

            <Card className="overflow-hidden" id="tutorial-6">
              <CardHeader className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">API Integration Guide</CardTitle>
                    <CardDescription>Integrate with FinTrack API</CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleSaved("tutorial-6")}
                    className={savedTutorials.includes("tutorial-6") ? "text-primary" : "text-muted-foreground"}
                  >
                    <Bookmark className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline">Advanced</Badge>
                  <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                    <Code className="mr-1 h-3 w-3" />
                    Tutorial
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Learn how to integrate your applications with the FinTrack API, including authentication, endpoints,
                  and best practices.
                </p>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-between">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="mr-1 h-3 w-3" />
                  <span>45 min</span>
                </div>
                <Button size="sm">
                  <Code className="mr-2 h-4 w-4" />
                  Start Tutorial
                </Button>
              </CardFooter>
            </Card>
          </div>

          <div className="flex justify-center mt-6">
            <Button variant="outline">Load More Tutorials</Button>
          </div>
        </TabsContent>

        <TabsContent value="beginner" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* Beginner tutorials would be here */}
            <Card className="overflow-hidden" id="tutorial-1-beginner">
              <div className="aspect-video bg-muted relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button size="icon" variant="secondary" className="rounded-full h-12 w-12">
                    <Play className="h-6 w-6" />
                  </Button>
                </div>
                <div className="absolute bottom-2 right-2">
                  <Badge variant="secondary" className="bg-black/50 text-white border-none">
                    <Clock className="mr-1 h-3 w-3" />
                    10:23
                  </Badge>
                </div>
              </div>
              <CardHeader className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Getting Started with FinTrack</CardTitle>
                    <CardDescription>Learn the basics of FinTrack</CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleSaved("tutorial-1-beginner")}
                    className={
                      savedTutorials.includes("tutorial-1-beginner") ? "text-primary" : "text-muted-foreground"
                    }
                  >
                    <Bookmark className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline">Beginner</Badge>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <Video className="mr-1 h-3 w-3" />
                    Video
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  A comprehensive introduction to FinTrack, covering account setup, navigation, and basic features.
                </p>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-between">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="mr-1 h-3 w-3" />
                  <span>10 min</span>
                </div>
                <Button size="sm">
                  <Play className="mr-2 h-4 w-4" />
                  Watch Now
                </Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="intermediate" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* Intermediate tutorials would be here */}
            <Card className="overflow-hidden" id="tutorial-1-intermediate">
              <CardHeader className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Advanced Budget Management</CardTitle>
                    <CardDescription>Master advanced budgeting techniques</CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleSaved("tutorial-1-intermediate")}
                    className={
                      savedTutorials.includes("tutorial-1-intermediate") ? "text-primary" : "text-muted-foreground"
                    }
                  >
                    <Bookmark className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline">Intermediate</Badge>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    <FileText className="mr-1 h-3 w-3" />
                    Article
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Learn advanced budget management techniques, including envelope budgeting, zero-based budgeting, and
                  more.
                </p>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-between">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="mr-1 h-3 w-3" />
                  <span>20 min read</span>
                </div>
                <Button size="sm">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Read Now
                </Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* Advanced tutorials would be here */}
            <Card className="overflow-hidden" id="tutorial-1-advanced">
              <CardHeader className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Tax Planning Strategies</CardTitle>
                    <CardDescription>Optimize your tax strategy</CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleSaved("tutorial-1-advanced")}
                    className={
                      savedTutorials.includes("tutorial-1-advanced") ? "text-primary" : "text-muted-foreground"
                    }
                  >
                    <Bookmark className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline">Advanced</Badge>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    <FileText className="mr-1 h-3 w-3" />
                    Article
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Learn how to use our tax planning tools to estimate your tax liability, identify deductions, and
                  prepare for tax season.
                </p>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-between">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="mr-1 h-3 w-3" />
                  <span>25 min read</span>
                </div>
                <Button size="sm">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Read Now
                </Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="saved" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* Saved tutorials would be here */}
            {savedTutorials.length > 0 ? (
              savedTutorials.includes("tutorial-1") && (
                <Card className="overflow-hidden" id="tutorial-1-saved">
                  <div className="aspect-video bg-muted relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Button size="icon" variant="secondary" className="rounded-full h-12 w-12">
                        <Play className="h-6 w-6" />
                      </Button>
                    </div>
                    <div className="absolute bottom-2 right-2">
                      <Badge variant="secondary" className="bg-black/50 text-white border-none">
                        <Clock className="mr-1 h-3 w-3" />
                        10:23
                      </Badge>
                    </div>
                  </div>
                  <CardHeader className="p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">Getting Started with FinTrack</CardTitle>
                        <CardDescription>Learn the basics of FinTrack</CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => toggleSaved("tutorial-1-saved")}
                        className="text-primary"
                      >
                        <Bookmark className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline">Beginner</Badge>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        <Video className="mr-1 h-3 w-3" />
                        Video
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      A comprehensive introduction to FinTrack, covering account setup, navigation, and basic features.
                    </p>
                  </CardContent>
                  <CardFooter className="p-4 pt-0 flex justify-between">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="mr-1 h-3 w-3" />
                      <span>10 min</span>
                    </div>
                    <Button size="sm">
                      <Play className="mr-2 h-4 w-4" />
                      Watch Now
                    </Button>
                  </CardFooter>
                </Card>
              )
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-12">
                <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-1">No saved tutorials</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  You haven't saved any tutorials yet. Click the bookmark icon to save tutorials for later.
                </p>
                <Button variant="outline">Browse Tutorials</Button>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>

      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Your Learning Progress</CardTitle>
            <CardDescription>Track your tutorial completion and learning journey</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Getting Started Path</h3>
                  <p className="text-sm text-muted-foreground">3 of 5 tutorials completed</p>
                </div>
                <div className="flex items-center">
                  <span className="text-sm font-medium mr-2">60%</span>
                  <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: "60%" }}></div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  <span className="text-sm">Getting Started with FinTrack</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  <span className="text-sm">Managing Transactions</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  <span className="text-sm">Creating Budgets</span>
                </div>
                <div className="flex items-center">
                  <div className="h-4 w-4 border rounded-full mr-2"></div>
                  <span className="text-sm text-muted-foreground">Setting Financial Goals</span>
                </div>
                <div className="flex items-center">
                  <div className="h-4 w-4 border rounded-full mr-2"></div>
                  <span className="text-sm text-muted-foreground">Generating Reports</span>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
              View All Learning Paths
            </Button>
          </CardFooter>
        </Card>
      </div>
    </DashboardShell>
  )
}
