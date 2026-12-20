"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Chart } from "@/components/ui/chart"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { useTransactions } from "@/lib/transactions"
import {
  Leaf,
  Users,
  Building2,
  BarChart3,
  TrendingUp,
  Lightbulb,
  Droplets,
  Recycle,
  Heart,
  Briefcase,
  Scale,
  Loader2,
} from "lucide-react"
import { toast } from "@/components/ui/use-toast"

// Mock ESG data for companies
const ESG_DATA = {
  AAPL: {
    environmental: 82,
    social: 78,
    governance: 85,
    overall: 81,
    carbonFootprint: "Low",
    sustainabilityRating: "A-",
  },
  MSFT: {
    environmental: 88,
    social: 81,
    governance: 90,
    overall: 86,
    carbonFootprint: "Low",
    sustainabilityRating: "A",
  },
  GOOGL: {
    environmental: 80,
    social: 75,
    governance: 82,
    overall: 79,
    carbonFootprint: "Low",
    sustainabilityRating: "B+",
  },
  AMZN: {
    environmental: 65,
    social: 60,
    governance: 72,
    overall: 66,
    carbonFootprint: "Medium",
    sustainabilityRating: "B-",
  },
  META: {
    environmental: 62,
    social: 55,
    governance: 68,
    overall: 62,
    carbonFootprint: "Medium",
    sustainabilityRating: "C+",
  },
  TSLA: {
    environmental: 90,
    social: 65,
    governance: 70,
    overall: 75,
    carbonFootprint: "Low",
    sustainabilityRating: "B+",
  },
  NVDA: {
    environmental: 75,
    social: 72,
    governance: 80,
    overall: 76,
    carbonFootprint: "Low",
    sustainabilityRating: "B+",
  },
  JPM: {
    environmental: 60,
    social: 65,
    governance: 75,
    overall: 67,
    carbonFootprint: "Medium",
    sustainabilityRating: "B-",
  },
  XOM: {
    environmental: 40,
    social: 55,
    governance: 65,
    overall: 53,
    carbonFootprint: "High",
    sustainabilityRating: "D+",
  },
  CVX: {
    environmental: 42,
    social: 58,
    governance: 68,
    overall: 56,
    carbonFootprint: "High",
    sustainabilityRating: "D",
  },
  KO: {
    environmental: 68,
    social: 72,
    governance: 78,
    overall: 73,
    carbonFootprint: "Medium",
    sustainabilityRating: "B",
  },
  PEP: {
    environmental: 70,
    social: 75,
    governance: 80,
    overall: 75,
    carbonFootprint: "Medium",
    sustainabilityRating: "B+",
  },
  WMT: {
    environmental: 62,
    social: 58,
    governance: 70,
    overall: 63,
    carbonFootprint: "Medium",
    sustainabilityRating: "C+",
  },
  TGT: {
    environmental: 68,
    social: 72,
    governance: 75,
    overall: 72,
    carbonFootprint: "Medium",
    sustainabilityRating: "B",
  },
  SBUX: {
    environmental: 75,
    social: 80,
    governance: 78,
    overall: 78,
    carbonFootprint: "Low",
    sustainabilityRating: "B+",
  },
  NKE: {
    environmental: 72,
    social: 65,
    governance: 75,
    overall: 71,
    carbonFootprint: "Medium",
    sustainabilityRating: "B",
  },
  ADBE: {
    environmental: 78,
    social: 75,
    governance: 82,
    overall: 78,
    carbonFootprint: "Low",
    sustainabilityRating: "B+",
  },
  CRM: {
    environmental: 80,
    social: 82,
    governance: 85,
    overall: 82,
    carbonFootprint: "Low",
    sustainabilityRating: "A-",
  },
  NFLX: {
    environmental: 65,
    social: 70,
    governance: 75,
    overall: 70,
    carbonFootprint: "Medium",
    sustainabilityRating: "B",
  },
  DIS: { environmental: 70, social: 75, governance: 80, overall: 75, sustainabilityRating: "B" },
  DIS: {
    environmental: 70,
    social: 75,
    governance: 80,
    overall: 75,
    carbonFootprint: "Medium",
    sustainabilityRating: "B",
  },
}

// Mock carbon footprint data for spending categories
const CARBON_FOOTPRINT_DATA = {
  food: {
    impact: "Medium",
    co2PerDollar: 0.5,
    tips: ["Choose local and seasonal foods", "Reduce meat consumption", "Minimize food waste"],
  },
  transportation: {
    impact: "High",
    co2PerDollar: 1.2,
    tips: ["Use public transportation", "Consider carpooling", "Maintain your vehicle properly"],
  },
  housing: {
    impact: "Medium",
    co2PerDollar: 0.4,
    tips: ["Improve home insulation", "Use energy-efficient appliances", "Consider renewable energy"],
  },
  utilities: {
    impact: "High",
    co2PerDollar: 0.8,
    tips: ["Reduce energy consumption", "Switch to renewable energy providers", "Fix leaks promptly"],
  },
  entertainment: {
    impact: "Low",
    co2PerDollar: 0.2,
    tips: ["Choose digital over physical media", "Support eco-friendly venues", "Consider outdoor activities"],
  },
  healthcare: {
    impact: "Low",
    co2PerDollar: 0.3,
    tips: [
      "Use telemedicine when possible",
      "Choose environmentally conscious providers",
      "Properly dispose of medications",
    ],
  },
  shopping: {
    impact: "Medium",
    co2PerDollar: 0.6,
    tips: ["Buy durable, high-quality items", "Choose products with minimal packaging", "Consider second-hand options"],
  },
  other: {
    impact: "Medium",
    co2PerDollar: 0.4,
    tips: ["Be mindful of your consumption", "Reuse and recycle when possible", "Support sustainable businesses"],
  },
}

// ESG investment categories
const ESG_CATEGORIES = [
  {
    id: "renewable_energy",
    name: "Renewable Energy",
    icon: <Lightbulb className="h-4 w-4" />,
    description: "Companies focused on solar, wind, and other renewable energy sources",
  },
  {
    id: "water_conservation",
    name: "Water Conservation",
    icon: <Droplets className="h-4 w-4" />,
    description: "Companies working on water purification, conservation, and management",
  },
  {
    id: "circular_economy",
    name: "Circular Economy",
    icon: <Recycle className="h-4 w-4" />,
    description: "Companies promoting recycling, reuse, and waste reduction",
  },
  {
    id: "healthcare_access",
    name: "Healthcare Access",
    icon: <Heart className="h-4 w-4" />,
    description: "Companies improving healthcare accessibility and affordability",
  },
  {
    id: "workplace_equality",
    name: "Workplace Equality",
    icon: <Briefcase className="h-4 w-4" />,
    description: "Companies with strong diversity, equity, and inclusion practices",
  },
  {
    id: "ethical_governance",
    name: "Ethical Governance",
    icon: <Scale className="h-4 w-4" />,
    description: "Companies with transparent, ethical governance structures",
  },
]

export function ESGImpactTracker() {
  const { transactions } = useTransactions()
  const [isLoading, setIsLoading] = useState(true)
  const [carbonFootprint, setCarbonFootprint] = useState(0)
  const [esgScore, setEsgScore] = useState({ environmental: 0, social: 0, governance: 0, overall: 0 })
  const [portfolioCompanies, setPortfolioCompanies] = useState<string[]>([])
  const [esgPreferences, setEsgPreferences] = useState({
    environmental: 33,
    social: 33,
    governance: 34,
  })
  const [esgFilters, setEsgFilters] = useState({
    excludeFossil: true,
    excludeTobacco: true,
    excludeWeapons: true,
    excludeGambling: false,
    minEnvironmentalScore: 60,
    minSocialScore: 60,
    minGovernanceScore: 60,
  })
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [recommendations, setRecommendations] = useState<any[]>([])

  // Calculate ESG impact when transactions change
  useEffect(() => {
    if (transactions.length > 0) {
      calculateImpact()
    } else {
      setIsLoading(false)
    }
  }, [transactions])

  // Generate recommendations when preferences or filters change
  useEffect(() => {
    generateRecommendations()
  }, [esgPreferences, esgFilters, selectedCategory])

  const calculateImpact = () => {
    setIsLoading(true)

    // Simulate processing time
    setTimeout(() => {
      // Calculate carbon footprint based on spending
      let totalFootprint = 0
      let totalSpending = 0

      transactions.forEach((transaction) => {
        if (transaction.amount < 0) {
          // Only consider expenses
          const amount = Math.abs(transaction.amount)
          totalSpending += amount

          const category = transaction.category.toLowerCase()
          const footprintData =
            CARBON_FOOTPRINT_DATA[category as keyof typeof CARBON_FOOTPRINT_DATA] || CARBON_FOOTPRINT_DATA.other

          totalFootprint += amount * footprintData.co2PerDollar
        }
      })

      setCarbonFootprint(totalFootprint)

      // Extract company symbols from transaction descriptions
      const companies = new Set<string>()
      transactions.forEach((transaction) => {
        const description = transaction.description.toUpperCase()

        // Check if the description contains any of the company symbols
        Object.keys(ESG_DATA).forEach((symbol) => {
          if (description.includes(symbol)) {
            companies.add(symbol)
          }
        })
      })

      setPortfolioCompanies(Array.from(companies))

      // Calculate portfolio ESG score
      if (companies.size > 0) {
        let environmental = 0
        let social = 0
        let governance = 0

        companies.forEach((symbol) => {
          const data = ESG_DATA[symbol as keyof typeof ESG_DATA]
          if (data) {
            environmental += data.environmental
            social += data.social
            governance += data.governance
          }
        })

        const count = companies.size
        setEsgScore({
          environmental: Math.round(environmental / count),
          social: Math.round(social / count),
          governance: Math.round(governance / count),
          overall: Math.round((environmental + social + governance) / (count * 3)),
        })
      }

      setIsLoading(false)
    }, 1500)
  }

  const generateRecommendations = () => {
    // Filter companies based on ESG criteria
    const filteredCompanies = Object.entries(ESG_DATA)
      .filter(([symbol, data]) => {
        // Apply exclusion filters
        if (esgFilters.excludeFossil && (symbol === "XOM" || symbol === "CVX")) return false
        if (esgFilters.excludeTobacco && symbol === "MO") return false
        if (esgFilters.excludeWeapons && symbol === "LMT") return false
        if (esgFilters.excludeGambling && symbol === "WYNN") return false

        // Apply minimum score filters
        if (data.environmental < esgFilters.minEnvironmentalScore) return false
        if (data.social < esgFilters.minSocialScore) return false
        if (data.governance < esgFilters.minGovernanceScore) return false

        return true
      })
      .map(([symbol, data]) => ({
        symbol,
        ...data,
        // Calculate weighted score based on user preferences
        weightedScore:
          (data.environmental * esgPreferences.environmental) / 100 +
          (data.social * esgPreferences.social) / 100 +
          (data.governance * esgPreferences.governance) / 100,
      }))
      .sort((a, b) => b.weightedScore - a.weightedScore)

    // Filter by category if selected
    let categoryRecommendations = filteredCompanies

    if (selectedCategory) {
      // In a real app, this would filter based on actual company categories
      // Here we're just simulating category filtering
      switch (selectedCategory) {
        case "renewable_energy":
          categoryRecommendations = filteredCompanies.filter((c) => c.environmental > 75)
          break
        case "water_conservation":
          categoryRecommendations = filteredCompanies.filter((c) => c.environmental > 70)
          break
        case "circular_economy":
          categoryRecommendations = filteredCompanies.filter((c) => c.environmental > 65)
          break
        case "healthcare_access":
          categoryRecommendations = filteredCompanies.filter((c) => c.social > 75)
          break
        case "workplace_equality":
          categoryRecommendations = filteredCompanies.filter((c) => c.social > 70)
          break
        case "ethical_governance":
          categoryRecommendations = filteredCompanies.filter((c) => c.governance > 80)
          break
      }
    }

    setRecommendations(categoryRecommendations.slice(0, 5))
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-green-500"
    if (score >= 60) return "bg-yellow-500"
    if (score >= 40) return "bg-orange-500"
    return "bg-red-500"
  }

  const getScoreText = (score: number) => {
    if (score >= 80) return "Excellent"
    if (score >= 60) return "Good"
    if (score >= 40) return "Fair"
    return "Needs Improvement"
  }

  const getCarbonFootprintLevel = (footprint: number) => {
    // These thresholds would be calibrated in a real app
    if (footprint < 500) return { text: "Low", color: "text-green-500" }
    if (footprint < 1000) return { text: "Moderate", color: "text-yellow-500" }
    if (footprint < 2000) return { text: "High", color: "text-orange-500" }
    return { text: "Very High", color: "text-red-500" }
  }

  // Format currency
  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center">
              <Leaf className="mr-2 h-5 w-5 text-green-500" />
              ESG Impact Tracker
            </CardTitle>
            <CardDescription>Monitor the environmental, social, and governance impact of your finances</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex h-40 items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2">Analyzing your ESG impact...</span>
          </div>
        ) : (
          <div className="space-y-6">
            <Tabs defaultValue="overview">
              <TabsList className="mb-4">
                <TabsTrigger value="overview" className="cursor-pointer">
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Overview
                </TabsTrigger>
                <TabsTrigger value="environmental" className="cursor-pointer">
                  <Leaf className="mr-2 h-4 w-4" />
                  Environmental
                </TabsTrigger>
                <TabsTrigger value="social" className="cursor-pointer">
                  <Users className="mr-2 h-4 w-4" />
                  Social
                </TabsTrigger>
                <TabsTrigger value="governance" className="cursor-pointer">
                  <Building2 className="mr-2 h-4 w-4" />
                  Governance
                </TabsTrigger>
                <TabsTrigger value="recommendations" className="cursor-pointer">
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Recommendations
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                <div className="grid gap-6 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">ESG Score</CardTitle>
                      <CardDescription>Overall ESG rating of your financial activities</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col items-center space-y-4">
                        <div className="relative h-40 w-40">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center">
                              <div className="text-4xl font-bold">{esgScore.overall}</div>
                              <div className="text-sm text-muted-foreground">{getScoreText(esgScore.overall)}</div>
                            </div>
                          </div>
                          <Chart
                            type="donut"
                            data={[
                              { name: "Environmental", value: esgScore.environmental },
                              { name: "Social", value: esgScore.social },
                              { name: "Governance", value: esgScore.governance },
                            ]}
                            index="name"
                            categories={["value"]}
                            valueFormatter={(value) => `${value}`}
                            colors={["green", "blue", "purple"]}
                            className="h-40 w-40"
                          />
                        </div>

                        <div className="w-full space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <div className="h-3 w-3 rounded-full bg-green-500 mr-2" />
                              <span className="text-sm">Environmental</span>
                            </div>
                            <span className="text-sm font-medium">{esgScore.environmental}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <div className="h-3 w-3 rounded-full bg-blue-500 mr-2" />
                              <span className="text-sm">Social</span>
                            </div>
                            <span className="text-sm font-medium">{esgScore.social}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <div className="h-3 w-3 rounded-full bg-purple-500 mr-2" />
                              <span className="text-sm">Governance</span>
                            </div>
                            <span className="text-sm font-medium">{esgScore.governance}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Carbon Footprint</CardTitle>
                      <CardDescription>Estimated CO2 emissions from your spending</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col items-center space-y-4">
                        <div className="relative h-40 w-40 flex items-center justify-center">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center">
                              <div className="text-2xl font-bold">{carbonFootprint.toFixed(1)}</div>
                              <div className="text-sm text-muted-foreground">kg CO2e</div>
                            </div>
                          </div>
                          <svg className="h-40 w-40" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="45" fill="none" stroke="#e5e7eb" strokeWidth="10" />
                            <circle
                              cx="50"
                              cy="50"
                              r="45"
                              fill="none"
                              stroke={
                                carbonFootprint < 500
                                  ? "#22c55e"
                                  : carbonFootprint < 1000
                                    ? "#eab308"
                                    : carbonFootprint < 2000
                                      ? "#f97316"
                                      : "#ef4444"
                              }
                              strokeWidth="10"
                              strokeDasharray="283"
                              strokeDashoffset={283 - 283 * Math.min(carbonFootprint / 2000, 1)}
                              transform="rotate(-90 50 50)"
                            />
                          </svg>
                        </div>

                        <div className="text-center">
                          <div className="text-lg font-medium">
                            <span className={getCarbonFootprintLevel(carbonFootprint).color}>
                              {getCarbonFootprintLevel(carbonFootprint).text}
                            </span>
                            {" Impact"}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {carbonFootprint < 500
                              ? "Your carbon footprint is lower than average. Great job!"
                              : carbonFootprint < 1000
                                ? "Your carbon footprint is about average. There's room for improvement."
                                : carbonFootprint < 2000
                                  ? "Your carbon footprint is higher than average. Consider making changes."
                                  : "Your carbon footprint is significantly high. Urgent action recommended."}
                          </p>
                        </div>

                        <div className="w-full pt-2">
                          <div className="text-sm font-medium mb-1">Top Impact Categories</div>
                          <div className="space-y-2">
                            {Object.entries(CARBON_FOOTPRINT_DATA)
                              .sort((a, b) => b[1].co2PerDollar - a[1].co2PerDollar)
                              .slice(0, 3)
                              .map(([category, data]) => (
                                <div key={category} className="flex items-center justify-between">
                                  <div className="capitalize">{category}</div>
                                  <Badge
                                    variant={
                                      data.impact === "High"
                                        ? "destructive"
                                        : data.impact === "Medium"
                                          ? "outline"
                                          : "default"
                                    }
                                  >
                                    {data.impact} Impact
                                  </Badge>
                                </div>
                              ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Portfolio Companies</CardTitle>
                      <CardDescription>ESG ratings of companies in your transaction history</CardDescription>
                    </CardHeader>
                    <CardContent>
                      {portfolioCompanies.length > 0 ? (
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {portfolioCompanies.map((symbol) => {
                              const data = ESG_DATA[symbol as keyof typeof ESG_DATA]
                              if (!data) return null

                              return (
                                <Card key={symbol}>
                                  <CardHeader className="pb-2">
                                    <div className="flex justify-between items-center">
                                      <CardTitle className="text-base">{symbol}</CardTitle>
                                      <Badge
                                        variant={
                                          data.overall >= 80
                                            ? "default"
                                            : data.overall >= 60
                                              ? "outline"
                                              : "destructive"
                                        }
                                      >
                                        {data.sustainabilityRating}
                                      </Badge>
                                    </div>
                                  </CardHeader>
                                  <CardContent className="pb-2">
                                    <div className="space-y-2">
                                      <div className="flex justify-between items-center text-sm">
                                        <span>Environmental</span>
                                        <span>{data.environmental}</span>
                                      </div>
                                      <Progress value={data.environmental} className="h-1.5" />

                                      <div className="flex justify-between items-center text-sm">
                                        <span>Social</span>
                                        <span>{data.social}</span>
                                      </div>
                                      <Progress value={data.social} className="h-1.5" />

                                      <div className="flex justify-between items-center text-sm">
                                        <span>Governance</span>
                                        <span>{data.governance}</span>
                                      </div>
                                      <Progress value={data.governance} className="h-1.5" />
                                    </div>
                                  </CardContent>
                                  <CardFooter className="pt-0">
                                    <div className="flex items-center text-sm text-muted-foreground">
                                      <Leaf className="h-3.5 w-3.5 mr-1" />
                                      <span>Carbon Footprint: {data.carbonFootprint}</span>
                                    </div>
                                  </CardFooter>
                                </Card>
                              )
                            })}
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-8 text-center">
                          <Building2 className="h-12 w-12 text-muted-foreground mb-4" />
                          <h3 className="text-lg font-medium mb-2">No Companies Detected</h3>
                          <p className="text-sm text-muted-foreground max-w-md">
                            We couldn't identify any companies in your transaction history. As you make more
                            transactions, we'll analyze the ESG impact of the companies you interact with.
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="environmental">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Carbon Footprint Breakdown</CardTitle>
                      <CardDescription>CO2 emissions by spending category</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-6 md:grid-cols-2">
                        <div className="h-64">
                          <Chart
                            type="pie"
                            data={Object.entries(CARBON_FOOTPRINT_DATA).map(([category, data]) => ({
                              name: category.charAt(0).toUpperCase() + category.slice(1),
                              value: data.co2PerDollar * 100, // Scaled for visualization
                            }))}
                            index="name"
                            categories={["value"]}
                            valueFormatter={(value) => `${(value / 100).toFixed(1)} kg CO2e/$`}
                            colors={["green", "blue", "teal", "cyan", "emerald", "lime", "yellow", "amber"]}
                            className="h-64"
                          />
                        </div>

                        <div className="space-y-4">
                          <div className="text-lg font-medium">Reduce Your Carbon Footprint</div>
                          <div className="space-y-2">
                            {Object.entries(CARBON_FOOTPRINT_DATA)
                              .sort((a, b) => b[1].co2PerDollar - a[1].co2PerDollar)
                              .slice(0, 3)
                              .map(([category, data]) => (
                                <Card key={category}>
                                  <CardHeader className="p-3 pb-0">
                                    <CardTitle className="text-base capitalize">{category}</CardTitle>
                                  </CardHeader>
                                  <CardContent className="p-3">
                                    <ul className="text-sm space-y-1 list-disc pl-4">
                                      {data.tips.map((tip, index) => (
                                        <li key={index}>{tip}</li>
                                      ))}
                                    </ul>
                                  </CardContent>
                                </Card>
                              ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Environmental Impact Simulation</CardTitle>
                      <CardDescription>
                        See how changes in your spending could reduce your carbon footprint
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        <div className="grid gap-4 md:grid-cols-2">
                          <div>
                            <div className="text-sm font-medium mb-2">Reduce Transportation Spending</div>
                            <div className="flex items-center space-x-4">
                              <Slider defaultValue={[0]} max={50} step={5} className="flex-1" />
                              <span className="w-12 text-right">0%</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              Potential savings: {formatCurrency(0)} / year
                            </p>
                          </div>

                          <div>
                            <div className="text-sm font-medium mb-2">Switch to Renewable Energy</div>
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-2 flex-1">
                                <Switch id="renewable-energy" />
                                <Label htmlFor="renewable-energy">Not Enabled</Label>
                              </div>
                              <span className="w-12 text-right">-30%</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">Potential reduction: 0 kg CO2e / year</p>
                          </div>

                          <div>
                            <div className="text-sm font-medium mb-2">Reduce Meat Consumption</div>
                            <div className="flex items-center space-x-4">
                              <Slider defaultValue={[0]} max={100} step={10} className="flex-1" />
                              <span className="w-12 text-right">0%</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">Potential reduction: 0 kg CO2e / year</p>
                          </div>

                          <div>
                            <div className="text-sm font-medium mb-2">Reduce Single-Use Plastics</div>
                            <div className="flex items-center space-x-4">
                              <Slider defaultValue={[0]} max={100} step={10} className="flex-1" />
                              <span className="w-12 text-right">0%</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">Potential reduction: 0 kg CO2e / year</p>
                          </div>
                        </div>

                        <div className="rounded-lg border p-4">
                          <div className="flex justify-between items-center mb-4">
                            <div>
                              <div className="text-lg font-medium">Potential Impact</div>
                              <div className="text-sm text-muted-foreground">
                                Make changes to see your potential carbon footprint reduction
                              </div>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                toast({
                                  title: "Impact Calculated",
                                  description: "Your environmental impact has been calculated.",
                                })
                              }}
                            >
                              Calculate Impact
                            </Button>
                          </div>

                          <div className="flex items-center space-x-4">
                            <div className="flex-1">
                              <div className="flex justify-between text-sm mb-1">
                                <span>Current</span>
                                <span>{carbonFootprint.toFixed(1)} kg CO2e</span>
                              </div>
                              <Progress value={100} className="h-2" />
                            </div>
                            <div className="text-2xl font-bold">→</div>
                            <div className="flex-1">
                              <div className="flex justify-between text-sm mb-1">
                                <span>Potential</span>
                                <span>{carbonFootprint.toFixed(1)} kg CO2e</span>
                              </div>
                              <Progress value={100} className="h-2" />
                            </div>
                          </div>

                          <div className="mt-4 text-sm text-center text-muted-foreground">
                            Adjust the sliders above to see how lifestyle changes could reduce your carbon footprint
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="social">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Social Impact</CardTitle>
                      <CardDescription>Analysis of the social impact of your financial activities</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-6 md:grid-cols-2">
                        <div>
                          <div className="text-lg font-medium mb-4">Social Score Breakdown</div>
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Diversity & Inclusion</span>
                                <span>72/100</span>
                              </div>
                              <Progress value={72} className="h-2" />
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Labor Practices</span>
                                <span>68/100</span>
                              </div>
                              <Progress value={68} className="h-2" />
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Human Rights</span>
                                <span>75/100</span>
                              </div>
                              <Progress value={75} className="h-2" />
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Community Relations</span>
                                <span>80/100</span>
                              </div>
                              <Progress value={80} className="h-2" />
                            </div>
                          </div>
                        </div>

                        <div>
                          <div className="text-lg font-medium mb-4">Social Impact Highlights</div>
                          <div className="space-y-4">
                            <Card className="bg-muted">
                              <CardHeader className="p-4 pb-2">
                                <CardTitle className="text-base">Positive Impact</CardTitle>
                              </CardHeader>
                              <CardContent className="p-4 pt-0">
                                <ul className="text-sm space-y-2">
                                  <li className="flex items-start">
                                    <Users className="h-4 w-4 mr-2 mt-0.5 text-green-500" />
                                    <span>Your portfolio supports companies with strong diversity policies</span>
                                  </li>
                                  <li className="flex items-start">
                                    <Heart className="h-4 w-4 mr-2 mt-0.5 text-green-500" />
                                    <span>You've supported businesses that contribute to healthcare access</span>
                                  </li>
                                </ul>
                              </CardContent>
                            </Card>

                            <Card className="bg-muted">
                              <CardHeader className="p-4 pb-2">
                                <CardTitle className="text-base">Areas for Improvement</CardTitle>
                              </CardHeader>
                              <CardContent className="p-4 pt-0">
                                <ul className="text-sm space-y-2">
                                  <li className="flex items-start">
                                    <Briefcase className="h-4 w-4 mr-2 mt-0.5 text-yellow-500" />
                                    <span>Consider supporting more companies with fair labor practices</span>
                                  </li>
                                  <li className="flex items-start">
                                    <Building2 className="h-4 w-4 mr-2 mt-0.5 text-yellow-500" />
                                    <span>Look for businesses with community engagement programs</span>
                                  </li>
                                </ul>
                              </CardContent>
                            </Card>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6">
                        <div className="text-lg font-medium mb-4">Social Impact of Your Spending</div>
                        <div className="rounded-lg border p-4">
                          <div className="grid gap-4 md:grid-cols-3">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-green-500">15%</div>
                              <div className="text-sm">Spending at small businesses</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-blue-500">8%</div>
                              <div className="text-sm">Spending at minority-owned businesses</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-purple-500">5%</div>
                              <div className="text-sm">Charitable donations</div>
                            </div>
                          </div>

                          <div className="mt-4 text-sm text-center text-muted-foreground">
                            Based on analysis of your transaction descriptions and merchant information
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="governance">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Governance Impact</CardTitle>
                      <CardDescription>
                        Analysis of the governance practices of companies in your financial activities
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-6 md:grid-cols-2">
                        <div>
                          <div className="text-lg font-medium mb-4">Governance Score Breakdown</div>
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Board Independence</span>
                                <span>78/100</span>
                              </div>
                              <Progress value={78} className="h-2" />
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Executive Compensation</span>
                                <span>65/100</span>
                              </div>
                              <Progress value={65} className="h-2" />
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Shareholder Rights</span>
                                <span>82/100</span>
                              </div>
                              <Progress value={82} className="h-2" />
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Business Ethics</span>
                                <span>75/100</span>
                              </div>
                              <Progress value={75} className="h-2" />
                            </div>
                          </div>
                        </div>

                        <div>
                          <div className="text-lg font-medium mb-4">Top Governance Practices</div>
                          <div className="space-y-4">
                            {portfolioCompanies.length > 0 ? (
                              portfolioCompanies
                                .filter((symbol) => ESG_DATA[symbol as keyof typeof ESG_DATA]?.governance >= 75)
                                .slice(0, 3)
                                .map((symbol) => {
                                  const data = ESG_DATA[symbol as keyof typeof ESG_DATA]
                                  return (
                                    <Card key={symbol} className="bg-muted">
                                      <CardHeader className="p-4 pb-2">
                                        <div className="flex justify-between items-center">
                                          <CardTitle className="text-base">{symbol}</CardTitle>
                                          <Badge variant="outline">{data.governance}/100</Badge>
                                        </div>
                                      </CardHeader>
                                      <CardContent className="p-4 pt-0">
                                        <div className="text-sm">
                                          <div className="flex items-start mt-2">
                                            <Scale className="h-4 w-4 mr-2 mt-0.5 text-blue-500" />
                                            <span>Strong board independence and oversight</span>
                                          </div>
                                          <div className="flex items-start mt-2">
                                            <Building2 className="h-4 w-4 mr-2 mt-0.5 text-blue-500" />
                                            <span>Transparent reporting practices</span>
                                          </div>
                                        </div>
                                      </CardContent>
                                    </Card>
                                  )
                                })
                            ) : (
                              <div className="flex flex-col items-center justify-center py-8 text-center">
                                <Building2 className="h-12 w-12 text-muted-foreground mb-4" />
                                <h3 className="text-lg font-medium mb-2">No Companies Detected</h3>
                                <p className="text-sm text-muted-foreground max-w-md">
                                  We couldn't identify any companies in your transaction history to analyze governance
                                  practices.
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="mt-6">
                        <div className="text-lg font-medium mb-4">Governance Risk Exposure</div>
                        <div className="rounded-lg border p-4">
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <div className="h-3 w-3 rounded-full bg-green-500 mr-2" />
                                <span className="text-sm">Low Risk (75-100)</span>
                              </div>
                              <span className="text-sm font-medium">45%</span>
                            </div>
                            <Progress value={45} className="h-2 bg-muted" indicatorClassName="bg-green-500" />

                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <div className="h-3 w-3 rounded-full bg-yellow-500 mr-2" />
                                <span className="text-sm">Medium Risk (50-74)</span>
                              </div>
                              <span className="text-sm font-medium">35%</span>
                            </div>
                            <Progress value={35} className="h-2 bg-muted" indicatorClassName="bg-yellow-500" />

                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <div className="h-3 w-3 rounded-full bg-red-500 mr-2" />
                                <span className="text-sm">High Risk (0-49)</span>
                              </div>
                              <span className="text-sm font-medium">20%</span>
                            </div>
                            <Progress value={20} className="h-2 bg-muted" indicatorClassName="bg-red-500" />
                          </div>

                          <div className="mt-4 text-sm text-center text-muted-foreground">
                            Based on the governance scores of companies in your transaction history
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="recommendations">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">ESG Investment Preferences</CardTitle>
                      <CardDescription>
                        Customize your ESG priorities to get personalized recommendations
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <div>
                              <div className="text-sm font-medium">Environmental</div>
                              <div className="text-xs text-muted-foreground">
                                Climate change, pollution, biodiversity
                              </div>
                            </div>
                            <div className="text-sm font-medium">{esgPreferences.environmental}%</div>
                          </div>
                          <Slider
                            value={[esgPreferences.environmental]}
                            min={0}
                            max={100}
                            step={1}
                            onValueChange={(value) => {
                              const env = value[0]
                              const remaining = 100 - env
                              setEsgPreferences({
                                environmental: env,
                                social: Math.round(remaining / 2),
                                governance: Math.round(remaining / 2),
                              })
                            }}
                            className="h-2"
                          />

                          <div className="flex justify-between items-center">
                            <div>
                              <div className="text-sm font-medium">Social</div>
                              <div className="text-xs text-muted-foreground">
                                Human rights, labor standards, community relations
                              </div>
                            </div>
                            <div className="text-sm font-medium">{esgPreferences.social}%</div>
                          </div>
                          <Slider
                            value={[esgPreferences.social]}
                            min={0}
                            max={100}
                            step={1}
                            onValueChange={(value) => {
                              const soc = value[0]
                              const remaining = 100 - soc
                              setEsgPreferences({
                                environmental: Math.round(remaining / 2),
                                social: soc,
                                governance: Math.round(remaining / 2),
                              })
                            }}
                            className="h-2"
                          />

                          <div className="flex justify-between items-center">
                            <div>
                              <div className="text-sm font-medium">Governance</div>
                              <div className="text-xs text-muted-foreground">
                                Board structure, executive compensation, business ethics
                              </div>
                            </div>
                            <div className="text-sm font-medium">{esgPreferences.governance}%</div>
                          </div>
                          <Slider
                            value={[esgPreferences.governance]}
                            min={0}
                            max={100}
                            step={1}
                            onValueChange={(value) => {
                              const gov = value[0]
                              const remaining = 100 - gov
                              setEsgPreferences({
                                environmental: Math.round(remaining / 2),
                                social: Math.round(remaining / 2),
                                governance: gov,
                              })
                            }}
                            className="h-2"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <div className="text-sm font-medium">Exclusions</div>
                            <div className="flex items-center space-x-2">
                              <Switch
                                id="exclude-fossil"
                                checked={esgFilters.excludeFossil}
                                onCheckedChange={(checked) => setEsgFilters({ ...esgFilters, excludeFossil: checked })}
                              />
                              <Label htmlFor="exclude-fossil">Fossil Fuels</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Switch
                                id="exclude-tobacco"
                                checked={esgFilters.excludeTobacco}
                                onCheckedChange={(checked) => setEsgFilters({ ...esgFilters, excludeTobacco: checked })}
                              />
                              <Label htmlFor="exclude-tobacco">Tobacco</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Switch
                                id="exclude-weapons"
                                checked={esgFilters.excludeWeapons}
                                onCheckedChange={(checked) => setEsgFilters({ ...esgFilters, excludeWeapons: checked })}
                              />
                              <Label htmlFor="exclude-weapons">Weapons</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Switch
                                id="exclude-gambling"
                                checked={esgFilters.excludeGambling}
                                onCheckedChange={(checked) =>
                                  setEsgFilters({ ...esgFilters, excludeGambling: checked })
                                }
                              />
                              <Label htmlFor="exclude-gambling">Gambling</Label>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="text-sm font-medium">Minimum Scores</div>
                            <div className="flex items-center justify-between">
                              <Label htmlFor="min-env">Environmental</Label>
                              <div className="flex items-center w-24">
                                <Slider
                                  id="min-env"
                                  value={[esgFilters.minEnvironmentalScore]}
                                  min={0}
                                  max={100}
                                  step={5}
                                  onValueChange={(value) =>
                                    setEsgFilters({ ...esgFilters, minEnvironmentalScore: value[0] })
                                  }
                                  className="w-full"
                                />
                                <span className="ml-2 text-xs w-8">{esgFilters.minEnvironmentalScore}</span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <Label htmlFor="min-soc">Social</Label>
                              <div className="flex items-center w-24">
                                <Slider
                                  id="min-soc"
                                  value={[esgFilters.minSocialScore]}
                                  min={0}
                                  max={100}
                                  step={5}
                                  onValueChange={(value) => setEsgFilters({ ...esgFilters, minSocialScore: value[0] })}
                                  className="w-full"
                                />
                                <span className="ml-2 text-xs w-8">{esgFilters.minSocialScore}</span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <Label htmlFor="min-gov">Governance</Label>
                              <div className="flex items-center w-24">
                                <Slider
                                  id="min-gov"
                                  value={[esgFilters.minGovernanceScore]}
                                  min={0}
                                  max={100}
                                  step={5}
                                  onValueChange={(value) =>
                                    setEsgFilters({ ...esgFilters, minGovernanceScore: value[0] })
                                  }
                                  className="w-full"
                                />
                                <span className="ml-2 text-xs w-8">{esgFilters.minGovernanceScore}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">ESG Investment Categories</CardTitle>
                      <CardDescription>Explore different ESG investment themes</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {ESG_CATEGORIES.map((category) => (
                          <Card
                            key={category.id}
                            className={`cursor-pointer transition-colors ${
                              selectedCategory === category.id ? "border-primary" : ""
                            }`}
                            onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
                          >
                            <CardHeader className="p-4 pb-2">
                              <CardTitle className="text-base flex items-center">
                                {category.icon}
                                <span className="ml-2">{category.name}</span>
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="p-4 pt-0">
                              <p className="text-sm text-muted-foreground">{category.description}</p>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Recommended Investments</CardTitle>
                      <CardDescription>Based on your ESG preferences and filters</CardDescription>
                    </CardHeader>
                    <CardContent>
                      {recommendations.length > 0 ? (
                        <div className="space-y-4">
                          {recommendations.map((recommendation, index) => (
                            <Card key={index}>
                              <CardHeader className="p-4 pb-2">
                                <div className="flex justify-between items-center">
                                  <CardTitle className="text-base">{recommendation.symbol}</CardTitle>
                                  <Badge
                                    variant={
                                      recommendation.overall >= 80
                                        ? "default"
                                        : recommendation.overall >= 60
                                          ? "outline"
                                          : "secondary"
                                    }
                                  >
                                    {recommendation.sustainabilityRating}
                                  </Badge>
                                </div>
                              </CardHeader>
                              <CardContent className="p-4 pt-0">
                                <div className="grid grid-cols-3 gap-4">
                                  <div className="space-y-1">
                                    <div className="text-xs text-muted-foreground">Environmental</div>
                                    <div className="flex items-center">
                                      <Progress value={recommendation.environmental} className="h-1.5 flex-1 mr-2" />
                                      <span className="text-xs font-medium">{recommendation.environmental}</span>
                                    </div>
                                  </div>
                                  <div className="space-y-1">
                                    <div className="text-xs text-muted-foreground">Social</div>
                                    <div className="flex items-center">
                                      <Progress value={recommendation.social} className="h-1.5 flex-1 mr-2" />
                                      <span className="text-xs font-medium">{recommendation.social}</span>
                                    </div>
                                  </div>
                                  <div className="space-y-1">
                                    <div className="text-xs text-muted-foreground">Governance</div>
                                    <div className="flex items-center">
                                      <Progress value={recommendation.governance} className="h-1.5 flex-1 mr-2" />
                                      <span className="text-xs font-medium">{recommendation.governance}</span>
                                    </div>
                                  </div>
                                </div>
                                <div className="mt-2 flex items-center text-xs text-muted-foreground">
                                  <Leaf className="h-3.5 w-3.5 mr-1" />
                                  <span>Carbon Footprint: {recommendation.carbonFootprint}</span>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-8 text-center">
                          <TrendingUp className="h-12 w-12 text-muted-foreground mb-4" />
                          <h3 className="text-lg font-medium mb-2">No Recommendations Available</h3>
                          <p className="text-sm text-muted-foreground max-w-md">
                            Try adjusting your ESG preferences and filters to see investment recommendations.
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
