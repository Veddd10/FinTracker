"use client"

import type React from "react"

import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/components/ui/use-toast"
import { useAuth } from "@/lib/auth"
import { useCurrency } from "@/lib/currency-context"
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
  BarChart,
  Bar,
} from "recharts"
import { Plus, Edit, Trash2, DollarSign, Calendar, Building, Percent } from "lucide-react"

interface DividendRecord {
  id: string
  userId: string
  stockSymbol: string
  companyName: string
  dividendAmount: number
  sharesOwned: number
  totalDividend: number
  exDividendDate: string
  paymentDate: string
  dividendYield: number
  frequency: "Monthly" | "Quarterly" | "Semi-Annual" | "Annual"
  createdAt: string
}

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#82CA9D"]

export function DividendTracker() {
  const [dividends, setDividends] = useState<DividendRecord[]>([])
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingDividend, setEditingDividend] = useState<DividendRecord | null>(null)
  const { user } = useAuth()
  const { formatCurrency } = useCurrency()

  // Load dividends from localStorage
  useEffect(() => {
    if (user) {
      const stored = localStorage.getItem(`dividends_${user.id}`)
      if (stored) {
        setDividends(JSON.parse(stored))
      }
    }
  }, [user])

  // Save dividends to localStorage
  const saveDividends = (newDividends: DividendRecord[]) => {
    if (user) {
      localStorage.setItem(`dividends_${user.id}`, JSON.stringify(newDividends))
      setDividends(newDividends)
    }
  }

  // Add new dividend record
  const addDividend = (dividend: Omit<DividendRecord, "id" | "userId" | "createdAt">) => {
    const newDividend: DividendRecord = {
      ...dividend,
      id: Date.now().toString(),
      userId: user?.id || "",
      createdAt: new Date().toISOString(),
    }
    const newDividends = [...dividends, newDividend]
    saveDividends(newDividends)
    toast({
      title: "Dividend Added",
      description: `Added dividend record for ${dividend.companyName}`,
    })
  }

  // Update dividend record
  const updateDividend = (updatedDividend: DividendRecord) => {
    const newDividends = dividends.map((d) => (d.id === updatedDividend.id ? updatedDividend : d))
    saveDividends(newDividends)
    toast({
      title: "Dividend Updated",
      description: `Updated dividend record for ${updatedDividend.companyName}`,
    })
  }

  // Delete dividend record
  const deleteDividend = (id: string) => {
    const newDividends = dividends.filter((d) => d.id !== id)
    saveDividends(newDividends)
    toast({
      title: "Dividend Deleted",
      description: "Dividend record has been deleted",
    })
  }

  // Calculate summary statistics
  const summaryStats = useMemo(() => {
    const totalDividends = dividends.reduce((sum, d) => sum + d.totalDividend, 0)
    const uniqueStocks = new Set(dividends.map((d) => d.stockSymbol)).size
    const averageYield =
      dividends.length > 0 ? dividends.reduce((sum, d) => sum + d.dividendYield, 0) / dividends.length : 0

    // Calculate monthly income (approximate)
    const monthlyIncome = dividends.reduce((sum, d) => {
      const frequency = d.frequency
      const annualDividend = d.totalDividend
      let monthlyAmount = 0

      switch (frequency) {
        case "Monthly":
          monthlyAmount = annualDividend
          break
        case "Quarterly":
          monthlyAmount = annualDividend / 3
          break
        case "Semi-Annual":
          monthlyAmount = annualDividend / 6
          break
        case "Annual":
          monthlyAmount = annualDividend / 12
          break
      }

      return sum + monthlyAmount
    }, 0)

    return {
      totalDividends,
      uniqueStocks,
      averageYield,
      monthlyIncome,
    }
  }, [dividends])

  // Prepare chart data
  const stockDistribution = useMemo(() => {
    const distribution = dividends.reduce(
      (acc, dividend) => {
        acc[dividend.companyName] = (acc[dividend.companyName] || 0) + dividend.totalDividend
        return acc
      },
      {} as Record<string, number>,
    )

    return Object.entries(distribution)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
  }, [dividends])

  // Monthly analysis data
  const monthlyAnalysis = useMemo(() => {
    const monthlyData: Record<string, number> = {}

    dividends.forEach((dividend) => {
      const date = new Date(dividend.paymentDate)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
      monthlyData[monthKey] = (monthlyData[monthKey] || 0) + dividend.totalDividend
    })

    return Object.entries(monthlyData)
      .map(([month, amount]) => ({
        month: new Date(month + "-01").toLocaleDateString("en-US", { month: "short", year: "numeric" }),
        amount,
        monthKey: month,
      }))
      .sort((a, b) => a.monthKey.localeCompare(b.monthKey))
  }, [dividends])

  // Frequency distribution
  const frequencyDistribution = useMemo(() => {
    const distribution = dividends.reduce(
      (acc, dividend) => {
        acc[dividend.frequency] = (acc[dividend.frequency] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    return Object.entries(distribution).map(([name, value]) => ({ name, value }))
  }, [dividends])

  if (dividends === null) {
    return <div className="flex items-center justify-center h-64">Loading...</div>
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Dividends</CardTitle>
            <DollarSign className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">{formatCurrency(summaryStats.totalDividends)}</div>
            <p className="text-xs text-muted-foreground">All time earnings</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Dividend Stocks</CardTitle>
            <Building className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.uniqueStocks}</div>
            <p className="text-xs text-muted-foreground">Unique holdings</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Yield</CardTitle>
            <Percent className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.averageYield.toFixed(2)}%</div>
            <p className="text-xs text-muted-foreground">Portfolio average</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Income</CardTitle>
            <Calendar className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-500">{formatCurrency(summaryStats.monthlyIncome)}</div>
            <p className="text-xs text-muted-foreground">Estimated monthly</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="records" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="records">Dividend Records</TabsTrigger>
            <TabsTrigger value="analysis">Monthly Analysis</TabsTrigger>
            <TabsTrigger value="distribution">Stock Distribution</TabsTrigger>
          </TabsList>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Dividend
          </Button>
        </div>

        <TabsContent value="records" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Dividend Records</CardTitle>
              <CardDescription>All your dividend payments and details</CardDescription>
            </CardHeader>
            <CardContent>
              {dividends.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Company</TableHead>
                      <TableHead>Symbol</TableHead>
                      <TableHead>Shares</TableHead>
                      <TableHead>Per Share</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Yield</TableHead>
                      <TableHead>Frequency</TableHead>
                      <TableHead>Payment Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {dividends.map((dividend) => (
                      <TableRow key={dividend.id}>
                        <TableCell className="font-medium">{dividend.companyName}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{dividend.stockSymbol}</Badge>
                        </TableCell>
                        <TableCell>{dividend.sharesOwned.toLocaleString()}</TableCell>
                        <TableCell>{formatCurrency(dividend.dividendAmount)}</TableCell>
                        <TableCell className="font-bold text-green-600">
                          {formatCurrency(dividend.totalDividend)}
                        </TableCell>
                        <TableCell>{dividend.dividendYield.toFixed(2)}%</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{dividend.frequency}</Badge>
                        </TableCell>
                        <TableCell>{new Date(dividend.paymentDate).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setEditingDividend(dividend)
                                setIsEditDialogOpen(true)
                              }}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => deleteDividend(dividend.id)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No dividend records found. Add your first dividend to get started.
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Dividend Trends</CardTitle>
                <CardDescription>Track your dividend income over time</CardDescription>
              </CardHeader>
              <CardContent>
                {monthlyAnalysis.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={monthlyAnalysis}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis tickFormatter={(value) => `$${value}`} />
                      <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                      <Line type="monotone" dataKey="amount" stroke="#22c55e" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-[300px] text-muted-foreground">
                    No data available
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Frequency</CardTitle>
                <CardDescription>Distribution of dividend payment frequencies</CardDescription>
              </CardHeader>
              <CardContent>
                {frequencyDistribution.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={frequencyDistribution}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-[300px] text-muted-foreground">
                    No data available
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="distribution" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Dividend Distribution by Stock</CardTitle>
                <CardDescription>See which stocks contribute most to your dividends</CardDescription>
              </CardHeader>
              <CardContent>
                {stockDistribution.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={stockDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${formatCurrency(value)}`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {stockDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-[300px] text-muted-foreground">
                    No data available
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Dividend Contributors</CardTitle>
                <CardDescription>Your highest dividend-paying stocks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stockDistribution.slice(0, 5).map((stock, index) => (
                    <div key={stock.name} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <span className="font-medium">{stock.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{formatCurrency(stock.value)}</div>
                        <div className="text-sm text-muted-foreground">
                          {((stock.value / summaryStats.totalDividends) * 100).toFixed(1)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Add/Edit Dividend Dialogs */}
      <DividendDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onSubmit={addDividend}
        title="Add Dividend Record"
        description="Add a new dividend payment record"
      />

      <DividendDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        onSubmit={updateDividend}
        title="Edit Dividend Record"
        description="Update dividend payment record"
        initialData={editingDividend}
      />
    </div>
  )
}

interface DividendDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (dividend: any) => void
  title: string
  description: string
  initialData?: DividendRecord | null
}

function DividendDialog({ open, onOpenChange, onSubmit, title, description, initialData }: DividendDialogProps) {
  const [formData, setFormData] = useState({
    stockSymbol: "",
    companyName: "",
    dividendAmount: "",
    sharesOwned: "",
    exDividendDate: "",
    paymentDate: "",
    dividendYield: "",
    frequency: "Quarterly" as const,
  })

  useEffect(() => {
    if (initialData) {
      setFormData({
        stockSymbol: initialData.stockSymbol,
        companyName: initialData.companyName,
        dividendAmount: initialData.dividendAmount.toString(),
        sharesOwned: initialData.sharesOwned.toString(),
        exDividendDate: initialData.exDividendDate,
        paymentDate: initialData.paymentDate,
        dividendYield: initialData.dividendYield.toString(),
        frequency: initialData.frequency,
      })
    } else {
      setFormData({
        stockSymbol: "",
        companyName: "",
        dividendAmount: "",
        sharesOwned: "",
        exDividendDate: "",
        paymentDate: "",
        dividendYield: "",
        frequency: "Quarterly",
      })
    }
  }, [initialData, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const dividendAmount = Number.parseFloat(formData.dividendAmount)
    const sharesOwned = Number.parseInt(formData.sharesOwned)
    const totalDividend = dividendAmount * sharesOwned

    const dividend = {
      ...formData,
      dividendAmount,
      sharesOwned,
      totalDividend,
      dividendYield: Number.parseFloat(formData.dividendYield),
    }

    if (initialData) {
      onSubmit({ ...initialData, ...dividend })
    } else {
      onSubmit(dividend)
    }

    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="stockSymbol">Stock Symbol</Label>
                <Input
                  id="stockSymbol"
                  value={formData.stockSymbol}
                  onChange={(e) => setFormData({ ...formData, stockSymbol: e.target.value })}
                  placeholder="AAPL"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input
                  id="companyName"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  placeholder="Apple Inc."
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dividendAmount">Dividend per Share</Label>
                <Input
                  id="dividendAmount"
                  type="number"
                  step="0.01"
                  value={formData.dividendAmount}
                  onChange={(e) => setFormData({ ...formData, dividendAmount: e.target.value })}
                  placeholder="0.25"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sharesOwned">Shares Owned</Label>
                <Input
                  id="sharesOwned"
                  type="number"
                  value={formData.sharesOwned}
                  onChange={(e) => setFormData({ ...formData, sharesOwned: e.target.value })}
                  placeholder="100"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dividendYield">Dividend Yield (%)</Label>
                <Input
                  id="dividendYield"
                  type="number"
                  step="0.01"
                  value={formData.dividendYield}
                  onChange={(e) => setFormData({ ...formData, dividendYield: e.target.value })}
                  placeholder="2.5"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="frequency">Payment Frequency</Label>
                <Select
                  value={formData.frequency}
                  onValueChange={(value: any) => setFormData({ ...formData, frequency: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Monthly">Monthly</SelectItem>
                    <SelectItem value="Quarterly">Quarterly</SelectItem>
                    <SelectItem value="Semi-Annual">Semi-Annual</SelectItem>
                    <SelectItem value="Annual">Annual</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="exDividendDate">Ex-Dividend Date</Label>
                <Input
                  id="exDividendDate"
                  type="date"
                  value={formData.exDividendDate}
                  onChange={(e) => setFormData({ ...formData, exDividendDate: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="paymentDate">Payment Date</Label>
                <Input
                  id="paymentDate"
                  type="date"
                  value={formData.paymentDate}
                  onChange={(e) => setFormData({ ...formData, paymentDate: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="submit">{initialData ? "Update" : "Add"} Dividend</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
