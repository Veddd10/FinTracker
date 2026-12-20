"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useTransactions } from "@/lib/transactions"
import { useCurrency } from "@/lib/currency-context"
import { Chart } from "@/components/ui/chart"
import { useState, useEffect } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ScenarioAnalysisPage() {
  const { transactions } = useTransactions()
  const { formatCurrency } = useCurrency()
  
  // Base scenario
  const [baseScenario, setBaseScenario] = useState({
    incomeGrowth: 3,
    expenseGrowth: 2,
    savingsRate: 20,
    investmentReturn: 7,
    inflationRate: 3,
    forecastYears: 5
  })
  
  // Optimistic scenario
  const [optimisticScenario, setOptimisticScenario] = useState({
    incomeGrowth: 5,
    expenseGrowth: 1.5,
    savingsRate: 25,
    investmentReturn: 10,
    inflationRate: 2,
    forecastYears: 5
  })
  
  // Pessimistic scenario
  const [pessimisticScenario, setPessimisticScenario] = useState({
    incomeGrowth: 1,
    expenseGrowth: 3,
    savingsRate: 15,
    investmentReturn: 4,
    inflationRate: 4,
    forecastYears: 5
  })
  
  const [scenarioData, setScenarioData] = useState<any[]>([])
  const [selectedScenario, setSelectedScenario] = useState("base")
  const [monthlyIncome, setMonthlyIncome] = useState(5000)
  const [monthlyExpenses, setMonthlyExpenses] = useState(4000)
  const [currentSavings, setCurrentSavings] = useState(10000)

  useEffect(() => {
    if (transactions.length > 0) {
      // Calculate average monthly income and expenses from transactions
      const now = new Date()
      const threeMonthsAgo = new Date()
      threeMonthsAgo.setMonth(now.getMonth() - 3)
      
      const recentTransactions = transactions.filter(
        (transaction) => new Date(transaction.date) >= threeMonthsAgo
      )
      
      const incomeTransactions = recentTransactions.filter(t => t.amount > 0)
      const expenseTransactions = recentTransactions.filter(t => t.amount < 0)
      
      if (incomeTransactions.length > 0) {
        const totalIncome = incomeTransactions.reduce((sum, t) => sum + t.amount, 0)
        const avgMonthlyIncome = totalIncome / 3 // Assuming 3 months of data
        setMonthlyIncome(avgMonthlyIncome)
      }
      
      if (expenseTransactions.length > 0) {
        const totalExpenses = expenseTransactions.reduce((sum, t) => sum + Math.abs(t.amount), 0)
        const avgMonthlyExpenses = totalExpenses / 3 // Assuming 3 months of data
        setMonthlyExpenses(avgMonthlyExpenses)
      }
    }
    
    generateScenarioData()
  }, [
    transactions, 
    baseScenario, 
    optimisticScenario, 
    pessimisticScenario, 
    selectedScenario,
    monthlyIncome,
    monthlyExpenses,
    currentSavings
  ])

  const generateScenarioData = () => {
    const baseData = generateForecastData(baseScenario, "Base")
    const optimisticData = generateForecastData(optimisticScenario, "Optimistic")
    const pessimisticData = generateForecastData(pessimisticScenario, "Pessimistic")
    
    setScenarioData([...baseData, ...optimisticData, ...pessimisticData])
  }
  
  const generateForecastData = (scenario, scenarioName) => {
    const {
      incomeGrowth,
      expenseGrowth,
      savingsRate,
      investmentReturn,
      inflationRate,
      forecastYears
    } = scenario
    
    const forecastData = []
    const monthsToForecast = forecastYears * 12
    
    let currentIncome = monthlyIncome
    let currentExpenses = monthlyExpenses
    let totalSavings = currentSavings
    let investmentValue = currentSavings
    
    // Monthly growth factors
    const monthlyIncomeGrowth = 1 + (incomeGrowth / 100 / 12)
    const monthlyExpenseGrowth = 1 + (expenseGrowth / 100 / 12)
    const monthlyInvestmentReturn = 1 + (investmentReturn / 100 / 12)
    const monthlyInflation = 1 + (inflationRate / 100 / 12)
    
    // Generate yearly data points
    for (let year = 0; year <= forecastYears; year++) {
      if (year === 0) {
        // Current year (starting point)
        forecastData.push({
          year,
          savings: totalSavings,
          investmentValue,
          realValue: investmentValue,
          scenario: scenarioName
        })
        continue
      }
      
      // Calculate for each month of the year
      for (let month = 1; month <= 12; month++) {
        // Update income and expenses with growth
        currentIncome *= monthlyIncomeGrowth
        currentExpenses *= monthlyExpenseGrowth
        
        // Calculate monthly savings
        const monthlySavings = currentIncome * (savingsRate / 100)
        
        // Add to total savings
        totalSavings += monthlySavings
        
        // Update investment value with returns and new savings
        investmentValue = (investmentValue * monthlyInvestmentReturn) + monthlySavings
      }
      
      // Calculate real value adjusted for inflation
      const realValue = investmentValue / Math.pow(monthlyInflation, year * 12)
      
      // Add yearly data point
      forecastData.push({
        year,
        savings: totalSavings,
        investmentValue,
        realValue,
        scenario: scenarioName
      })
    }
    
    return forecastData
  }
  
  const getScenarioDetails = () => {
    let scenario
    
    switch (selectedScenario) {
      case "base":
        scenario = baseScenario
        break
      case "optimistic":
        scenario = optimisticScenario
        break
      case "pessimistic":
        scenario = pessimisticScenario
        break
      default:
        scenario = baseScenario
    }
    
    return scenario
  }
  
  const currentScenario = getScenarioDetails()
  
  const filteredData = scenarioData.filter(item => 
    selectedScenario === "all" || 
    (selectedScenario === "base" && item.scenario === "Base") ||
    (selectedScenario === "optimistic" && item.scenario === "Optimistic") ||
    (selectedScenario === "pessimistic" && item.scenario === "Pessimistic")
  )

  return (
    <DashboardShell>
      <DashboardHeader heading="Scenario Analysis" text="Compare different financial scenarios and their outcomes" />

      <div className="grid gap-4 md:grid-cols-2 mb-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Current Financial Situation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="monthly-income">Monthly Income</Label>
                <div className="flex items-center space-x-2">
                  <input
                    id="monthly-income"
                    type="number"
                    value={monthlyIncome}
                    onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="monthly-expenses">Monthly Expenses</Label>
                <div className="flex items-center space-x-2">
                  <input
                    id="monthly-expenses"
                    type="number"
                    value={monthlyExpenses}
                    onChange={(e) => setMonthlyExpenses(Number(e.target.value))}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="current-savings">Current Savings/Investments</Label>
                <div className="flex items-center space-x-2">
                  <input
                    id="current-savings"
                    type="number"
                    value={currentSavings}
                    onChange={(e) => setCurrentSavings(Number(e.target.value))}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Scenario Selection</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="scenario-select">Select Scenario</Label>
                <Select id="scenario-select" value={selectedScenario} onValueChange={setSelectedScenario}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select scenario" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Compare All</SelectItem>
                    <SelectItem value="base">Base Case</SelectItem>
                    <SelectItem value="optimistic">Optimistic</SelectItem>
                    <SelectItem value="pessimistic">Pessimistic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="forecast-years">Forecast Years: {currentScenario.forecastYears} years</Label>
                <Slider
                  id="forecast-years"
                  min={1}
                  max={30}
                  step={1}
                  value={[currentScenario.forecastYears]}
                  onValueChange={(value) => {
                    if (selectedScenario === "base") {
                      setBaseScenario({...baseScenario, forecastYears: value[0]})
                    } else if (selectedScenario === "optimistic") {
                      setOptimisticScenario({...optimisticScenario, forecastYears: value[0]})
                    } else if (selectedScenario === "pessimistic") {
                      setPessimisticScenario({...pessimisticScenario, forecastYears: value[0]})
                    }
                  }}
                  disabled={selectedScenario === "all"}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="chart" className="space-y-4">
        <TabsList>
          <TabsTrigger value="chart">Chart View</TabsTrigger>
          <TabsTrigger value="table">Table View</TabsTrigger>
          <TabsTrigger value="settings">Scenario Settings</TabsTrigger>
        </TabsList>
        
        <TabsContent value="chart">
          <Card>
            <CardHeader>
              <CardTitle>Investment Value Projection</CardTitle>
              <CardDescription>Projected growth of your investments under different scenarios</CardDescription>
            </CardHeader>
            <CardContent className="h-96">
              {scenarioData.length > 0 ? (
                <Chart
                  type="line"
                  data={filteredData}
                  index="year"
                  categories={["investmentValue"]}
                  valueFormatter={(value) => formatCurrency(value)}
                  colors={["blue", "emerald", "amber"]}
                  className="h-80"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="text-muted-foreground">No data available to display</p>
                </div>
              )}
            </CardContent>
          </Card>
          
          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Real Value Projection (Inflation Adjusted)</CardTitle>
              <CardDescription>Projected real value of your investments adjusted for inflation</CardDescription>
            </CardHeader>\
