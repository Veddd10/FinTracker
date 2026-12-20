"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useTransactions } from "@/lib/transactions"
import { useBudgets } from "@/lib/budgets"
import { useCurrency } from "@/lib/currency-context"
import { Check, Lightbulb, TrendingUp, PiggyBank, AlertTriangle, ArrowRight } from "lucide-react"
import { useState } from "react"
import { toast } from "@/components/ui/use-toast"

export default function RecommendationsPage() {
  const { transactions } = useTransactions()
  const { budgets } = useBudgets()
  const { formatCurrency } = useCurrency()
  const [implementedRecommendations, setImplementedRecommendations] = useState<string[]>([])

  // Sample recommendations - in a real app, these would be generated based on actual financial data
  const financialRecommendations = [
    {
      id: "save-emergency",
      category: "savings",
      title: "Build an Emergency Fund",
      description: "Aim to save 3-6 months of expenses in an easily accessible account for emergencies.",
      impact: "high",
      action: "Start by setting aside 10% of your monthly income until you reach your target.",
    },
    {
      id: "reduce-dining",
      category: "spending",
      title: "Reduce Dining Out Expenses",
      description: "Your dining out expenses are 30% higher than the average for your income level.",
      impact: "medium",
      action: "Try cooking at home more often and limit dining out to once a week.",
    },
    {
      id: "automate-savings",
      category: "savings",
      title: "Automate Your Savings",
      description: "Automatic transfers to savings accounts can increase your savings rate by 20%.",
      impact: "high",
      action: "Set up automatic transfers to your savings account on payday.",
    },
    {
      id: "review-subscriptions",
      category: "spending",
      title: "Review Subscription Services",
      description: "You're spending approximately ₹2,500 monthly on subscription services.",
      impact: "medium",
      action: "Review all subscriptions and cancel those you don't regularly use.",
    },
    {
      id: "tax-saving",
      category: "tax",
      title: "Maximize Tax-Saving Investments",
      description: "You could save up to ₹45,000 in taxes by maximizing your Section 80C investments.",
      impact: "high",
      action: "Consider investing in ELSS funds, PPF, or other tax-saving instruments before the financial year ends.",
    },
    {
      id: "debt-repayment",
      category: "debt",
      title: "Prioritize High-Interest Debt",
      description: "Paying off high-interest debt first can save you thousands in interest payments.",
      impact: "high",
      action: "Focus on paying off credit card debt before lower-interest loans.",
    },
    {
      id: "investment-diversify",
      category: "investment",
      title: "Diversify Your Investments",
      description: "Your investment portfolio is heavily concentrated in a few assets.",
      impact: "medium",
      action: "Consider diversifying across different asset classes to reduce risk.",
    },
  ]

  const handleImplementRecommendation = (id: string) => {
    if (implementedRecommendations.includes(id)) {
      setImplementedRecommendations(implementedRecommendations.filter((recId) => recId !== id))
      toast({
        title: "Recommendation removed",
        description: "The recommendation has been removed from your implemented list.",
      })
    } else {
      setImplementedRecommendations([...implementedRecommendations, id])
      toast({
        title: "Recommendation implemented",
        description: "The recommendation has been added to your implemented list.",
      })
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high":
        return "text-emerald-500"
      case "medium":
        return "text-amber-500"
      case "low":
        return "text-blue-500"
      default:
        return "text-muted-foreground"
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "savings":
        return <PiggyBank className="h-5 w-5 text-emerald-500" />
      case "spending":
        return <AlertTriangle className="h-5 w-5 text-amber-500" />
      case "investment":
        return <TrendingUp className="h-5 w-5 text-blue-500" />
      case "tax":
        return <Lightbulb className="h-5 w-5 text-violet-500" />
      case "debt":
        return <AlertTriangle className="h-5 w-5 text-rose-500" />
      default:
        return <Lightbulb className="h-5 w-5 text-muted-foreground" />
    }
  }

  return (
    <DashboardShell>
      <DashboardHeader
        heading="Financial Recommendations"
        text="Personalized suggestions to improve your financial health"
      />

      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{financialRecommendations.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Implemented</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">{implementedRecommendations.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Potential Impact</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-500">High</div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {financialRecommendations.map((recommendation) => (
          <Card
            key={recommendation.id}
            className={
              implementedRecommendations.includes(recommendation.id)
                ? "border-emerald-200 bg-emerald-50 dark:bg-emerald-950/10 dark:border-emerald-800"
                : ""
            }
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="mt-1">{getCategoryIcon(recommendation.category)}</div>
                  <div>
                    <CardTitle>{recommendation.title}</CardTitle>
                    <CardDescription className="mt-1">{recommendation.description}</CardDescription>
                  </div>
                </div>
                <div className={`font-medium ${getImpactColor(recommendation.impact)}`}>
                  {recommendation.impact.charAt(0).toUpperCase() + recommendation.impact.slice(1)} Impact
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-background dark:bg-muted/20 rounded-md p-3 border">
                <div className="flex items-start gap-2">
                  <ArrowRight className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <p>{recommendation.action}</p>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div className="text-sm text-muted-foreground">
                {implementedRecommendations.includes(recommendation.id) ? (
                  <span className="flex items-center text-emerald-500">
                    <Check className="mr-1 h-4 w-4" /> Implemented
                  </span>
                ) : (
                  "Not implemented"
                )}
              </div>
              <Button
                variant={implementedRecommendations.includes(recommendation.id) ? "outline" : "default"}
                onClick={() => handleImplementRecommendation(recommendation.id)}
              >
                {implementedRecommendations.includes(recommendation.id)
                  ? "Mark as Not Implemented"
                  : "Mark as Implemented"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </DashboardShell>
  )
}
