"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ChartContainer } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Leaf, Users, Building2, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function ESGPage() {
  // Sample ESG scores
  const esgScores = {
    environmental: 78,
    social: 82,
    governance: 85,
    overall: 81,
  }

  // Sample ESG data for chart
  const esgData = [
    { category: "Environmental", score: 78 },
    { category: "Social", score: 82 },
    { category: "Governance", score: 85 },
  ]

  return (
    <DashboardShell>
      <DashboardHeader
        heading="ESG Impact"
        text="Track and analyze your Environmental, Social, and Governance impact"
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall ESG Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{esgScores.overall}/100</div>
            <Progress value={esgScores.overall} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">Strong performance</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Highest Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Governance</div>
            <Progress value={esgScores.governance} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">{esgScores.governance}/100</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Improvement Area</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Environmental</div>
            <Progress value={esgScores.environmental} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">{esgScores.environmental}/100</p>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>ESG Performance</CardTitle>
          <CardDescription>Comparison of your ESG categories</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ChartContainer
              config={{
                score: {
                  label: "Score",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={esgData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="score" fill="var(--color-score)" name="Score" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3 mt-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Leaf className="h-5 w-5 text-green-500" />
              <CardTitle>Environmental</CardTitle>
            </div>
            <CardDescription>Environmental impact and sustainability</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Carbon Footprint</span>
                <span className="text-sm font-medium">10.2 tons CO2e</span>
              </div>
              <Progress value={65} />
              <div className="flex justify-between">
                <span className="text-sm">Renewable Energy</span>
                <span className="text-sm font-medium">35%</span>
              </div>
              <Progress value={35} />
              <div className="flex justify-between">
                <span className="text-sm">Waste Reduction</span>
                <span className="text-sm font-medium">42%</span>
              </div>
              <Progress value={42} />
            </div>
          </CardContent>
          <CardFooter>
            <Link href="/dashboard/environmental" passHref>
              <Button variant="outline" className="w-full">
                View Details <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-500" />
              <CardTitle>Social</CardTitle>
            </div>
            <CardDescription>Social responsibility and community impact</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Community Investment</span>
                <span className="text-sm font-medium">₹23,500</span>
              </div>
              <Progress value={75} />
              <div className="flex justify-between">
                <span className="text-sm">Diversity & Inclusion</span>
                <span className="text-sm font-medium">82%</span>
              </div>
              <Progress value={82} />
              <div className="flex justify-between">
                <span className="text-sm">Employee Wellbeing</span>
                <span className="text-sm font-medium">68%</span>
              </div>
              <Progress value={68} />
            </div>
          </CardContent>
          <CardFooter>
            <Link href="/dashboard/social" passHref>
              <Button variant="outline" className="w-full">
                View Details <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-purple-500" />
              <CardTitle>Governance</CardTitle>
            </div>
            <CardDescription>Corporate governance and ethical practices</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Board Independence</span>
                <span className="text-sm font-medium">85%</span>
              </div>
              <Progress value={85} />
              <div className="flex justify-between">
                <span className="text-sm">Business Ethics</span>
                <span className="text-sm font-medium">95%</span>
              </div>
              <Progress value={95} />
              <div className="flex justify-between">
                <span className="text-sm">Transparency</span>
                <span className="text-sm font-medium">88%</span>
              </div>
              <Progress value={88} />
            </div>
          </CardContent>
          <CardFooter>
            <Link href="/dashboard/governance" passHref>
              <Button variant="outline" className="w-full">
                View Details <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </DashboardShell>
  )
}
