"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Chart } from "@/components/ui/chart"
import { Progress } from "@/components/ui/progress"
import { useState } from "react"
import { toast } from "@/components/ui/use-toast"
import {
  PieChart,
  BarChart3,
  TrendingUp,
  Settings,
  RefreshCw,
  Download,
  ArrowUpRight,
  ArrowDownRight,
  Briefcase,
  Building,
  Globe,
  Landmark,
  Coins,
  Gem,
  Home,
  Cpu,
  Leaf,
  ShieldCheck,
  Zap,
} from "lucide-react"

export default function AIAssetManagementPage() {
  const [optimizationInProgress, setOptimizationInProgress] = useState(false)

  // Sample portfolio data
  const portfolioAllocation = [
    { name: "Equities", value: 45 },
    { name: "Fixed Income", value: 25 },
    { name: "Real Estate", value: 10 },
    { name: "Commodities", value: 5 },
    { name: "Alternatives", value: 10 },
    { name: "Cash", value: 5 },
  ]

  // Sample sector allocation
  const sectorAllocation = [
    { name: "Technology", value: 25 },
    { name: "Financial Services", value: 20 },
    { name: "Healthcare", value: 15 },
    { name: "Consumer Discretionary", value: 12 },
    { name: "Industrials", value: 10 },
    { name: "Energy", value: 8 },
    { name: "Materials", value: 5 },
    { name: "Utilities", value: 3 },
    { name: "Real Estate", value: 2 },
  ]

  // Sample performance data
  const performanceData = [
    { month: "Jan", portfolio: 2.1, benchmark: 1.8 },
    { month: "Feb", portfolio: -0.5, benchmark: -1.2 },
    { month: "Mar", portfolio: 3.2, benchmark: 2.5 },
    { month: "Apr", portfolio: 1.8, benchmark: 1.5 },
    { month: "May", portfolio: -1.2, benchmark: -1.8 },
    { month: "Jun", portfolio: 2.5, benchmark: 2.0 },
    { month: "Jul", portfolio: 3.1, benchmark: 2.7 },
    { month: "Aug", portfolio: 0.8, benchmark: 0.5 },
    { month: "Sep", portfolio: -0.3, benchmark: -0.9 },
    { month: "Oct", portfolio: 2.7, benchmark: 2.2 },
    { month: "Nov", portfolio: 1.9, benchmark: 1.5 },
    { month: "Dec", portfolio: 2.3, benchmark: 1.8 },
  ]

  // Sample holdings data
  const topHoldings = [
    { name: "HDFC Bank Ltd", ticker: "HDFCBANK.NS", allocation: 5.2, performance: 12.5 },
    { name: "Reliance Industries", ticker: "RELIANCE.NS", allocation: 4.8, performance: 8.7 },
    { name: "Infosys Ltd", ticker: "INFY.NS", allocation: 4.5, performance: -3.2 },
    { name: "Tata Consultancy Services", ticker: "TCS.NS", allocation: 4.2, performance: 5.8 },
    { name: "ICICI Bank Ltd", ticker: "ICICIBANK.NS", allocation: 3.9, performance: 9.3 },
    { name: "Larsen & Toubro", ticker: "LT.NS", allocation: 3.5, performance: 7.2 },
    { name: "Axis Bank Ltd", ticker: "AXISBANK.NS", allocation: 3.2, performance: 6.5 },
    { name: "Kotak Mahindra Bank", ticker: "KOTAKBANK.NS", allocation: 3.0, performance: 4.1 },
  ]

  const handleOptimizePortfolio = () => {
    setOptimizationInProgress(true)

    // Simulate optimization process
    setTimeout(() => {
      setOptimizationInProgress(false)
      toast({
        title: "Portfolio Optimization Complete",
        description: "AI has optimized your portfolio for improved risk-adjusted returns.",
      })
    }, 3000)
  }

  const handleDownloadReport = () => {
    toast({
      title: "Report Downloaded",
      description: "Your AI asset management report has been downloaded.",
    })
  }

  const getAssetIcon = (assetName: string) => {
    switch (assetName) {
      case "Equities":
        return <TrendingUp className="h-4 w-4 text-blue-500" />
      case "Fixed Income":
        return <Landmark className="h-4 w-4 text-amber-500" />
      case "Real Estate":
        return <Home className="h-4 w-4 text-emerald-500" />
      case "Commodities":
        return <Coins className="h-4 w-4 text-yellow-500" />
      case "Alternatives":
        return <Gem className="h-4 w-4 text-violet-500" />
      case "Cash":
        return <Briefcase className="h-4 w-4 text-gray-500" />
      default:
        return <Briefcase className="h-4 w-4 text-gray-500" />
    }
  }

  const getSectorIcon = (sectorName: string) => {
    switch (sectorName) {
      case "Technology":
        return <Cpu className="h-4 w-4 text-blue-500" />
      case "Financial Services":
        return <Building className="h-4 w-4 text-amber-500" />
      case "Healthcare":
        return <ShieldCheck className="h-4 w-4 text-emerald-500" />
      case "Energy":
        return <Zap className="h-4 w-4 text-yellow-500" />
      case "Utilities":
        return <Leaf className="h-4 w-4 text-green-500" />
      default:
        return <Globe className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <DashboardShell>
      <DashboardHeader
        heading="AI Asset Management"
        text="Advanced portfolio management powered by artificial intelligence"
      />

      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Portfolio Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹1,24,50,000</div>
            <p className="text-xs text-emerald-500 flex items-center">
              <ArrowUpRight className="mr-1 h-3 w-3" />
              +8.5% YTD
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Risk Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">65/100</div>
            <p className="text-xs text-muted-foreground">Moderately Aggressive</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">AI Confidence</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">High</div>
            <p className="text-xs text-muted-foreground">Based on market conditions</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <Card className="flex-1">
          <CardHeader>
            <CardTitle>Performance vs Benchmark</CardTitle>
            <CardDescription>Portfolio performance compared to Nifty 50</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <Chart
              type="line"
              data={performanceData}
              index="month"
              categories={["portfolio", "benchmark"]}
              valueFormatter={(value) => `${value.toFixed(2)}%`}
              colors={["emerald", "blue"]}
              className="h-72"
            />
          </CardContent>
        </Card>

        <Card className="md:w-1/3">
          <CardHeader>
            <CardTitle>AI Recommendations</CardTitle>
            <CardDescription>Smart suggestions for your portfolio</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border p-3">
              <h3 className="font-medium text-sm flex items-center">
                <ArrowUpRight className="mr-2 h-4 w-4 text-emerald-500" />
                Increase Technology Exposure
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                AI suggests increasing technology sector allocation by 3% to capitalize on emerging trends.
              </p>
            </div>
            <div className="rounded-lg border p-3">
              <h3 className="font-medium text-sm flex items-center">
                <ArrowDownRight className="mr-2 h-4 w-4 text-rose-500" />
                Reduce Fixed Income Allocation
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Consider reducing fixed income exposure by 2% due to rising interest rate environment.
              </p>
            </div>
            <div className="rounded-lg border p-3">
              <h3 className="font-medium text-sm flex items-center">
                <RefreshCw className="mr-2 h-4 w-4 text-blue-500" />
                Rebalance Portfolio
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Portfolio has drifted 4.5% from target allocation. Rebalancing recommended.
              </p>
            </div>
            <Button onClick={handleOptimizePortfolio} disabled={optimizationInProgress} className="w-full">
              {optimizationInProgress ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Optimizing...
                </>
              ) : (
                <>
                  <Settings className="mr-2 h-4 w-4" />
                  Optimize Portfolio
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="allocation" className="space-y-4">
        <TabsList>
          <TabsTrigger value="allocation" className="cursor-pointer">
            <PieChart className="mr-2 h-4 w-4" />
            Asset Allocation
          </TabsTrigger>
          <TabsTrigger value="sectors" className="cursor-pointer">
            <BarChart3 className="mr-2 h-4 w-4" />
            Sector Breakdown
          </TabsTrigger>
          <TabsTrigger value="holdings" className="cursor-pointer">
            <Briefcase className="mr-2 h-4 w-4" />
            Top Holdings
          </TabsTrigger>
          <TabsTrigger value="insights" className="cursor-pointer">
            <Zap className="mr-2 h-4 w-4" />
            AI Insights
          </TabsTrigger>
        </TabsList>

        <TabsContent value="allocation">
          <Card>
            <CardHeader>
              <CardTitle>Asset Allocation</CardTitle>
              <CardDescription>Current portfolio allocation by asset class</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="h-80">
                  <Chart
                    type="pie"
                    data={portfolioAllocation}
                    index="name"
                    categories={["value"]}
                    valueFormatter={(value) => `${value}%`}
                    colors={["blue", "amber", "emerald", "yellow", "violet", "gray"]}
                    className="h-80"
                  />
                </div>
                <div className="space-y-4">
                  {portfolioAllocation.map((asset) => (
                    <div key={asset.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          {getAssetIcon(asset.name)}
                          <span className="ml-2 font-medium">{asset.name}</span>
                        </div>
                        <span>{asset.value}%</span>
                      </div>
                      <Progress value={asset.value} className="h-2" />
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm" onClick={handleDownloadReport} className="ml-auto">
                <Download className="mr-2 h-4 w-4" />
                Download Allocation Report
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="sectors">
          <Card>
            <CardHeader>
              <CardTitle>Sector Breakdown</CardTitle>
              <CardDescription>Portfolio allocation by industry sector</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="h-80">
                  <Chart
                    type="bar"
                    data={sectorAllocation}
                    index="name"
                    categories={["value"]}
                    valueFormatter={(value) => `${value}%`}
                    colors={["blue"]}
                    className="h-80"
                  />
                </div>
                <div className="space-y-4">
                  {sectorAllocation.map((sector) => (
                    <div key={sector.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          {getSectorIcon(sector.name)}
                          <span className="ml-2 font-medium">{sector.name}</span>
                        </div>
                        <span>{sector.value}%</span>
                      </div>
                      <Progress value={sector.value} className="h-2" />
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm" onClick={handleDownloadReport} className="ml-auto">
                <Download className="mr-2 h-4 w-4" />
                Download Sector Report
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="holdings">
          <Card>
            <CardHeader>
              <CardTitle>Top Holdings</CardTitle>
              <CardDescription>Largest positions in your portfolio</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Name</th>
                      <th className="text-left py-2">Ticker</th>
                      <th className="text-right py-2">Allocation</th>
                      <th className="text-right py-2">Performance</th>
                      <th className="text-left py-2">AI Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topHoldings.map((holding) => (
                      <tr key={holding.ticker} className="border-b">
                        <td className="py-2 font-medium">{holding.name}</td>
                        <td className="py-2">{holding.ticker}</td>
                        <td className="py-2 text-right">{holding.allocation}%</td>
                        <td
                          className={`py-2 text-right ${holding.performance >= 0 ? "text-emerald-500" : "text-rose-500"}`}
                        >
                          {holding.performance >= 0 ? "+" : ""}
                          {holding.performance}%
                        </td>
                        <td className="py-2">
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                              holding.performance >= 8
                                ? "bg-emerald-100 text-emerald-700"
                                : holding.performance >= 0
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-amber-100 text-amber-700"
                            }`}
                          >
                            {holding.performance >= 8
                              ? "Strong Buy"
                              : holding.performance >= 0
                                ? "Hold"
                                : "Consider Selling"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm" onClick={handleDownloadReport} className="ml-auto">
                <Download className="mr-2 h-4 w-4" />
                Download Holdings Report
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="insights">
          <Card>
            <CardHeader>
              <CardTitle>AI Insights</CardTitle>
              <CardDescription>Advanced analysis and recommendations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="rounded-lg border p-4">
                <h3 className="font-medium">Portfolio Risk Analysis</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  AI has analyzed your portfolio and identified the following risk factors:
                </p>
                <ul className="mt-2 space-y-2 text-sm">
                  <li className="flex items-start">
                    <ArrowUpRight className="mr-2 h-4 w-4 text-amber-500 mt-0.5" />
                    <span>Your portfolio has a 25% higher correlation to market volatility than optimal.</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowUpRight className="mr-2 h-4 w-4 text-amber-500 mt-0.5" />
                    <span>Technology sector concentration exceeds recommended levels by 8%.</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowDownRight className="mr-2 h-4 w-4 text-emerald-500 mt-0.5" />
                    <span>Fixed income duration is well-positioned for current interest rate environment.</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-lg border p-4">
                <h3 className="font-medium">Market Trend Analysis</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  AI has identified these emerging market trends that may impact your portfolio:
                </p>
                <ul className="mt-2 space-y-2 text-sm">
                  <li className="flex items-start">
                    <TrendingUp className="mr-2 h-4 w-4 text-emerald-500 mt-0.5" />
                    <span>Renewable energy sector showing strong momentum with 15% growth potential.</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowDownRight className="mr-2 h-4 w-4 text-rose-500 mt-0.5" />
                    <span>Traditional banking faces headwinds from fintech disruption and regulatory changes.</span>
                  </li>
                  <li className="flex items-start">
                    <TrendingUp className="mr-2 h-4 w-4 text-emerald-500 mt-0.5" />
                    <span>AI and machine learning companies expected to outperform broader technology sector.</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-lg border p-4">
                <h3 className="font-medium">Optimization Recommendations</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Based on your risk profile and market conditions, AI recommends these portfolio adjustments:
                </p>
                <ul className="mt-2 space-y-2 text-sm">
                  <li className="flex items-start">
                    <ArrowUpRight className="mr-2 h-4 w-4 text-emerald-500 mt-0.5" />
                    <span>Increase allocation to renewable energy and AI-focused companies by 5%.</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowDownRight className="mr-2 h-4 w-4 text-rose-500 mt-0.5" />
                    <span>Reduce exposure to traditional banking sector by 3%.</span>
                  </li>
                  <li className="flex items-start">
                    <RefreshCw className="mr-2 h-4 w-4 text-blue-500 mt-0.5" />
                    <span>
                      Rebalance fixed income portfolio to maintain current duration but improve credit quality.
                    </span>
                  </li>
                </ul>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleOptimizePortfolio} disabled={optimizationInProgress}>
                {optimizationInProgress ? (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    Optimizing...
                  </>
                ) : (
                  <>
                    <Settings className="mr-2 h-4 w-4" />
                    Apply AI Recommendations
                  </>
                )}
              </Button>
              <Button variant="outline" size="sm" onClick={handleDownloadReport} className="ml-auto">
                <Download className="mr-2 h-4 w-4" />
                Download Full AI Report
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
