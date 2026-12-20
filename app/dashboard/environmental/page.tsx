import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer } from "@/components/ui/chart"
import {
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
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Environmental Impact",
  description: "Track and analyze your environmental impact",
}

// Sample data - in a real app, this would come from your API or database
const carbonFootprintData = [
  { category: "Transportation", value: 4.2 },
  { category: "Home Energy", value: 2.8 },
  { category: "Food", value: 1.5 },
  { category: "Goods", value: 0.9 },
  { category: "Services", value: 0.6 },
]

const monthlyEmissionsData = [
  { month: "Jan", emissions: 0.8 },
  { month: "Feb", emissions: 0.7 },
  { month: "Mar", emissions: 0.75 },
  { month: "Apr", emissions: 0.65 },
  { month: "May", emissions: 0.6 },
  { month: "Jun", emissions: 0.55 },
  { month: "Jul", emissions: 0.5 },
  { month: "Aug", emissions: 0.45 },
  { month: "Sep", emissions: 0.5 },
  { month: "Oct", emissions: 0.6 },
  { month: "Nov", emissions: 0.7 },
  { month: "Dec", emissions: 0.8 },
]

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"]

export default function EnvironmentalPage() {
  const totalCarbonFootprint = carbonFootprintData.reduce((sum, item) => sum + item.value, 0)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Environmental Impact</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Carbon Footprint</CardTitle>
            <Badge variant={totalCarbonFootprint < 10 ? "outline" : "destructive"}>
              {totalCarbonFootprint.toFixed(1)} tons CO2e/year
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCarbonFootprint.toFixed(1)} tons CO2e</div>
            <p className="text-xs text-muted-foreground">
              {totalCarbonFootprint < 10 ? "Below average for your region" : "Above average for your region"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Trend</CardTitle>
            <Badge variant="outline">
              {(
                ((monthlyEmissionsData[0].emissions - monthlyEmissionsData[11].emissions) /
                  monthlyEmissionsData[0].emissions) *
                100
              ).toFixed(1)}
              % change
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{monthlyEmissionsData[11].emissions.toFixed(1)} tons CO2e</div>
            <p className="text-xs text-muted-foreground">Last month's carbon footprint</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Carbon Offset</CardTitle>
            <Badge variant="outline">2.5 tons CO2e</Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">25%</div>
            <p className="text-xs text-muted-foreground">Of your carbon footprint is offset</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Carbon Footprint Breakdown</CardTitle>
            <CardDescription>Your carbon footprint by category</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: {
                  label: "Carbon Footprint",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={carbonFootprintData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {carbonFootprintData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Emissions</CardTitle>
            <CardDescription>Your carbon emissions over the past year</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                emissions: {
                  label: "Carbon Emissions",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyEmissionsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="emissions" fill="var(--color-emissions)" name="CO2 Emissions (tons)" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Environmental Impact Recommendations</CardTitle>
          <CardDescription>Ways to reduce your environmental footprint</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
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
                <h3 className="font-medium">Switch to renewable energy</h3>
                <p className="text-sm text-muted-foreground">
                  Switching to a renewable energy provider could reduce your carbon footprint by up to 1.5 tons CO2e per
                  year.
                </p>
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
                <h3 className="font-medium">Reduce meat consumption</h3>
                <p className="text-sm text-muted-foreground">
                  Reducing meat consumption by 50% could save approximately 0.8 tons CO2e per year.
                </p>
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
                <h3 className="font-medium">Use public transportation</h3>
                <p className="text-sm text-muted-foreground">
                  Using public transportation instead of a car for your daily commute could save up to 2.0 tons CO2e per
                  year.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
