import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ChartContainer } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

export const metadata: Metadata = {
  title: "Social Impact",
  description: "Track and analyze your social impact",
}

// Sample data - in a real app, this would come from your API or database
const socialImpactData = [
  { category: "Community Investment", value: 75 },
  { category: "Diversity & Inclusion", value: 82 },
  { category: "Employee Wellbeing", value: 68 },
  { category: "Human Rights", value: 90 },
  { category: "Customer Privacy", value: 85 },
]

const communityInvestmentData = [
  { month: "Jan", investment: 1200 },
  { month: "Feb", investment: 1500 },
  { month: "Mar", investment: 1800 },
  { month: "Apr", investment: 1600 },
  { month: "May", investment: 2000 },
  { month: "Jun", investment: 2200 },
  { month: "Jul", investment: 2400 },
  { month: "Aug", investment: 2100 },
  { month: "Sep", investment: 2300 },
  { month: "Oct", investment: 2500 },
  { month: "Nov", investment: 2700 },
  { month: "Dec", investment: 3000 },
]

export default function SocialPage() {
  const averageSocialScore = socialImpactData.reduce((sum, item) => sum + item.value, 0) / socialImpactData.length
  const totalCommunityInvestment = communityInvestmentData.reduce((sum, item) => sum + item.investment, 0)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Social Impact</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Social Score</CardTitle>
            <Badge variant={averageSocialScore >= 75 ? "outline" : "secondary"}>
              {averageSocialScore.toFixed(0)}/100
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageSocialScore.toFixed(0)}/100</div>
            <Progress value={averageSocialScore} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">
              {averageSocialScore >= 75 ? "Above industry average" : "Below industry average"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Community Investment</CardTitle>
            <Badge variant="outline">${(totalCommunityInvestment / 1000).toFixed(1)}k</Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${(totalCommunityInvestment / 1000).toFixed(1)}k</div>
            <p className="text-xs text-muted-foreground">Total community investment this year</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Volunteer Hours</CardTitle>
            <Badge variant="outline">420 hours</Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">420 hours</div>
            <p className="text-xs text-muted-foreground">Total volunteer hours contributed</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Social Impact Categories</CardTitle>
            <CardDescription>Performance across key social impact categories</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {socialImpactData.map((item) => (
              <div key={item.category} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{item.category}</span>
                  <span className="text-sm text-muted-foreground">{item.value}/100</span>
                </div>
                <Progress value={item.value} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Community Investment</CardTitle>
            <CardDescription>Monthly community investment over the past year</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                investment: {
                  label: "Community Investment",
                  color: "hsl(var(--chart-3))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={communityInvestmentData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="investment" fill="var(--color-investment)" name="Investment ($)" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Social Impact Initiatives</CardTitle>
          <CardDescription>Current social impact initiatives and their status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-blue-100 p-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-blue-600"
                >
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
                  <path d="m9 12 2 2 4-4"></path>
                </svg>
              </div>
              <div>
                <h3 className="font-medium">Local Education Program</h3>
                <p className="text-sm text-muted-foreground">
                  Supporting 5 local schools with educational resources and mentorship programs.
                </p>
                <Badge className="mt-2" variant="secondary">
                  In Progress
                </Badge>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="rounded-full bg-green-100 p-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-green-600"
                >
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
                  <path d="m9 12 2 2 4-4"></path>
                </svg>
              </div>
              <div>
                <h3 className="font-medium">Diversity & Inclusion Training</h3>
                <p className="text-sm text-muted-foreground">
                  Comprehensive D&I training program for all employees, with 85% completion rate.
                </p>
                <Badge className="mt-2" variant="outline">
                  Completed
                </Badge>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="rounded-full bg-yellow-100 p-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-yellow-600"
                >
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
                  <path d="M12 8v4"></path>
                  <path d="M12 16h.01"></path>
                </svg>
              </div>
              <div>
                <h3 className="font-medium">Community Health Initiative</h3>
                <p className="text-sm text-muted-foreground">
                  Partnering with local health clinics to provide free health screenings and education.
                </p>
                <Badge className="mt-2" variant="secondary">
                  Planning
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
