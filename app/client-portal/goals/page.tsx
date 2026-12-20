"use client"

import { useState } from "react"
import { ClientAuthGuard } from "@/components/client-portal/client-auth-guard"
import { ClientPortalShell } from "@/components/client-portal/client-portal-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "@/components/ui/chart"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Edit, Trash2, Target, TrendingUp, Home, GraduationCap, Car, Plane, Heart } from "lucide-react"

export default function GoalsPage() {
  return (
    <ClientAuthGuard>
      <ClientPortalShell>
        <GoalsTracking />
      </ClientPortalShell>
    </ClientAuthGuard>
  )
}

function GoalsTracking() {
  const [newGoalOpen, setNewGoalOpen] = useState(false)
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null)

  // Mock data
  const goals = [
    {
      id: "goal-1",
      name: "Retirement",
      icon: "Target",
      targetAmount: 1500000,
      currentAmount: 875000,
      targetDate: "2045-01-01",
      monthlyContribution: 1500,
      priority: "High",
      status: "On Track",
      description: "Build a retirement nest egg to maintain current lifestyle",
      projectedAmount: 1650000,
    },
    {
      id: "goal-2",
      name: "Home Purchase",
      icon: "Home",
      targetAmount: 150000,
      currentAmount: 85000,
      targetDate: "2025-06-01",
      monthlyContribution: 2500,
      priority: "High",
      status: "On Track",
      description: "Save for a down payment on a new home",
      projectedAmount: 155000,
    },
    {
      id: "goal-3",
      name: "College Fund",
      icon: "GraduationCap",
      targetAmount: 120000,
      currentAmount: 45000,
      targetDate: "2030-09-01",
      monthlyContribution: 750,
      priority: "Medium",
      status: "Needs Attention",
      description: "Save for children's college education",
      projectedAmount: 110000,
    },
    {
      id: "goal-4",
      name: "Vacation",
      icon: "Plane",
      targetAmount: 15000,
      currentAmount: 8500,
      targetDate: "2024-07-01",
      monthlyContribution: 500,
      priority: "Low",
      status: "On Track",
      description: "European family vacation",
      projectedAmount: 16000,
    },
  ]

  const goalIcons = {
    Target: <Target className="h-5 w-5" />,
    Home: <Home className="h-5 w-5" />,
    GraduationCap: <GraduationCap className="h-5 w-5" />,
    Car: <Car className="h-5 w-5" />,
    Plane: <Plane className="h-5 w-5" />,
    Heart: <Heart className="h-5 w-5" />,
    TrendingUp: <TrendingUp className="h-5 w-5" />,
  }

  const projectionData = [
    { year: "2023", amount: 875000 },
    { year: "2025", amount: 950000 },
    { year: "2030", amount: 1150000 },
    { year: "2035", amount: 1350000 },
    { year: "2040", amount: 1550000 },
    { year: "2045", amount: 1650000 },
  ]

  const allocationData = [
    { name: "Retirement", value: 875000 },
    { name: "Home Purchase", value: 85000 },
    { name: "College Fund", value: 45000 },
    { name: "Vacation", value: 8500 },
  ]

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#82ca9d"]

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const calculateProgress = (current: number, target: number) => {
    return Math.min(Math.round((current / target) * 100), 100)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "On Track":
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            On Track
          </Badge>
        )
      case "Needs Attention":
        return (
          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
            Needs Attention
          </Badge>
        )
      case "Off Track":
        return (
          <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
            Off Track
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "High":
        return (
          <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
            High
          </Badge>
        )
      case "Medium":
        return (
          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
            Medium
          </Badge>
        )
      case "Low":
        return (
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            Low
          </Badge>
        )
      default:
        return <Badge variant="outline">{priority}</Badge>
    }
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Financial Goals</h1>
          <p className="text-muted-foreground">Track and manage your financial objectives</p>
        </div>
        <Dialog open={newGoalOpen} onOpenChange={setNewGoalOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Create New Financial Goal</DialogTitle>
              <DialogDescription>Define a new financial goal to track your progress</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="goal-name" className="text-right">
                  Name
                </Label>
                <Input id="goal-name" placeholder="Retirement" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="goal-icon" className="text-right">
                  Icon
                </Label>
                <Select defaultValue="Target">
                  <SelectTrigger id="goal-icon" className="col-span-3">
                    <SelectValue placeholder="Select icon" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Target">Target</SelectItem>
                    <SelectItem value="Home">Home</SelectItem>
                    <SelectItem value="GraduationCap">Education</SelectItem>
                    <SelectItem value="Car">Vehicle</SelectItem>
                    <SelectItem value="Plane">Travel</SelectItem>
                    <SelectItem value="Heart">Health</SelectItem>
                    <SelectItem value="TrendingUp">Investment</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="target-amount" className="text-right">
                  Target Amount
                </Label>
                <Input id="target-amount" placeholder="100000" type="number" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="current-amount" className="text-right">
                  Current Amount
                </Label>
                <Input id="current-amount" placeholder="25000" type="number" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="target-date" className="text-right">
                  Target Date
                </Label>
                <Input id="target-date" type="date" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="monthly-contribution" className="text-right">
                  Monthly Contribution
                </Label>
                <Input id="monthly-contribution" placeholder="500" type="number" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="priority" className="text-right">
                  Priority
                </Label>
                <Select defaultValue="Medium">
                  <SelectTrigger id="priority" className="col-span-3">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">
                  Description
                </Label>
                <Textarea id="description" placeholder="Goal description" className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setNewGoalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setNewGoalOpen(false)}>Save Goal</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {goals.map((goal) => (
          <Card key={goal.id} className="relative">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary">
                    {goalIcons[goal.icon as keyof typeof goalIcons]}
                  </div>
                  <CardTitle className="text-xl">{goal.name}</CardTitle>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="flex justify-between items-center mt-2">
                <CardDescription>Target: {formatCurrency(goal.targetAmount)}</CardDescription>
                <div className="flex gap-2">
                  {getStatusBadge(goal.status)}
                  {getPriorityBadge(goal.priority)}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>Progress: {calculateProgress(goal.currentAmount, goal.targetAmount)}%</span>
                    <span>
                      {formatCurrency(goal.currentAmount)} of {formatCurrency(goal.targetAmount)}
                    </span>
                  </div>
                  <Progress value={calculateProgress(goal.currentAmount, goal.targetAmount)} className="h-2" />
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Target Date</div>
                    <div>{formatDate(goal.targetDate)}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Monthly Contribution</div>
                    <div>{formatCurrency(goal.monthlyContribution)}</div>
                  </div>
                </div>
                <div className="text-sm">
                  <div className="text-muted-foreground">Projected Amount</div>
                  <div className={goal.projectedAmount >= goal.targetAmount ? "text-green-500" : "text-amber-500"}>
                    {formatCurrency(goal.projectedAmount)}
                    {goal.projectedAmount >= goal.targetAmount
                      ? " (Exceeds target)"
                      : ` (${formatCurrency(goal.targetAmount - goal.projectedAmount)} shortfall)`}
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="pt-0">
              <Button variant="outline" size="sm" className="w-full" onClick={() => setSelectedGoal(goal.id)}>
                View Details
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Goal Allocation</CardTitle>
            <CardDescription>Current savings by goal</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={allocationData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {allocationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [formatCurrency(Number(value)), "Amount"]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Retirement Projection</CardTitle>
            <CardDescription>Projected growth over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={projectionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
                  <Tooltip formatter={(value) => [formatCurrency(Number(value)), "Projected Amount"]} />
                  <Line
                    type="monotone"
                    dataKey="amount"
                    stroke="#8884d8"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Financial Goals</CardTitle>
          <CardDescription>Comprehensive view of all your goals</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Goal</TableHead>
                <TableHead>Target Amount</TableHead>
                <TableHead>Current Amount</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Target Date</TableHead>
                <TableHead>Monthly Contribution</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {goals.map((goal) => (
                <TableRow key={goal.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary">
                        {goalIcons[goal.icon as keyof typeof goalIcons]}
                      </div>
                      <div>{goal.name}</div>
                    </div>
                  </TableCell>
                  <TableCell>{formatCurrency(goal.targetAmount)}</TableCell>
                  <TableCell>{formatCurrency(goal.currentAmount)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={calculateProgress(goal.currentAmount, goal.targetAmount)} className="h-2 w-16" />
                      <span>{calculateProgress(goal.currentAmount, goal.targetAmount)}%</span>
                    </div>
                  </TableCell>
                  <TableCell>{formatDate(goal.targetDate)}</TableCell>
                  <TableCell>{formatCurrency(goal.monthlyContribution)}</TableCell>
                  <TableCell>{getStatusBadge(goal.status)}</TableCell>
                  <TableCell>{getPriorityBadge(goal.priority)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={!!selectedGoal} onOpenChange={(open) => !open && setSelectedGoal(null)}>
        <DialogContent className="sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle>Goal Details</DialogTitle>
            <DialogDescription>Detailed information and projections for your financial goal</DialogDescription>
          </DialogHeader>
          {selectedGoal && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary">
                  {goalIcons[goals.find((g) => g.id === selectedGoal)?.icon as keyof typeof goalIcons]}
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{goals.find((g) => g.id === selectedGoal)?.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {goals.find((g) => g.id === selectedGoal)?.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Progress</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <Progress
                        value={calculateProgress(
                          goals.find((g) => g.id === selectedGoal)?.currentAmount || 0,
                          goals.find((g) => g.id === selectedGoal)?.targetAmount || 1,
                        )}
                        className="h-2"
                      />
                      <div className="flex justify-between text-sm">
                        <span>
                          Current: {formatCurrency(goals.find((g) => g.id === selectedGoal)?.currentAmount || 0)}
                        </span>
                        <span>
                          Target: {formatCurrency(goals.find((g) => g.id === selectedGoal)?.targetAmount || 0)}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Target Date:</span>
                        <span>{formatDate(goals.find((g) => g.id === selectedGoal)?.targetDate || "")}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Monthly Contribution:</span>
                        <span>
                          {formatCurrency(goals.find((g) => g.id === selectedGoal)?.monthlyContribution || 0)}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Projection Analysis</CardTitle>
                  <CardDescription>Based on current savings and contributions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={projectionData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
                        <Tooltip formatter={(value) => [formatCurrency(Number(value)), "Projected Amount"]} />
                        <Line
                          type="monotone"
                          dataKey="amount"
                          stroke="#8884d8"
                          strokeWidth={2}
                          dot={{ r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Recommendations</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <div className="rounded-full bg-green-100 p-1 text-green-600 mt-0.5">
                        <TrendingUp className="h-3 w-3" />
                      </div>
                      <span>Increase monthly contribution by $250 to reach goal 6 months earlier</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="rounded-full bg-blue-100 p-1 text-blue-600 mt-0.5">
                        <Target className="h-3 w-3" />
                      </div>
                      <span>Consider more aggressive investment allocation to improve returns</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Adjustments</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        Adjust Target
                      </Button>
                      <Button variant="outline" size="sm">
                        Modify Contributions
                      </Button>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        Change Timeline
                      </Button>
                      <Button variant="outline" size="sm">
                        Update Strategy
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedGoal(null)}>
              Close
            </Button>
            <Button>Edit Goal</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
