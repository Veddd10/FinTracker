"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useTransactions, type Transaction } from "@/lib/transactions"
import { toast } from "@/components/ui/use-toast"
import { Brain, Check, X, Loader2 } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useCurrency } from "@/lib/currency-context"

// This is a simplified AI-like categorization system that uses pattern matching
// In a real app, this would use machine learning or an API
const categorizeTransaction = (description: string): string => {
  const text = (description ?? "").toLowerCase()

  // Food & Dining
  if (
    text.includes("restaurant") ||
    text.includes("cafe") ||
    text.includes("coffee") ||
    text.includes("uber eats") ||
    text.includes("doordash") ||
    text.includes("grubhub") ||
    text.includes("mcdonalds") ||
    text.includes("starbucks") ||
    text.includes("pizza") ||
    text.includes("burger")
  ) {
    return "food"
  }

  // Transportation
  if (
    text.includes("uber") ||
    text.includes("lyft") ||
    text.includes("taxi") ||
    text.includes("gas") ||
    text.includes("fuel") ||
    text.includes("parking") ||
    text.includes("transit") ||
    text.includes("train") ||
    text.includes("subway") ||
    text.includes("bus")
  ) {
    return "transportation"
  }

  // Housing
  if (
    text.includes("rent") ||
    text.includes("mortgage") ||
    text.includes("apartment") ||
    text.includes("housing") ||
    text.includes("hoa") ||
    text.includes("property")
  ) {
    return "housing"
  }

  // Utilities
  if (
    text.includes("electric") ||
    text.includes("water") ||
    text.includes("gas bill") ||
    text.includes("internet") ||
    text.includes("wifi") ||
    text.includes("phone") ||
    text.includes("utility") ||
    text.includes("cable") ||
    text.includes("netflix") ||
    text.includes("spotify") ||
    text.includes("subscription")
  ) {
    return "utilities"
  }

  // Entertainment
  if (
    text.includes("movie") ||
    text.includes("theater") ||
    text.includes("cinema") ||
    text.includes("concert") ||
    text.includes("ticket") ||
    text.includes("game") ||
    text.includes("steam") ||
    text.includes("playstation") ||
    text.includes("xbox") ||
    text.includes("entertainment")
  ) {
    return "entertainment"
  }

  // Healthcare
  if (
    text.includes("doctor") ||
    text.includes("hospital") ||
    text.includes("medical") ||
    text.includes("pharmacy") ||
    text.includes("health") ||
    text.includes("dental") ||
    text.includes("vision") ||
    text.includes("insurance")
  ) {
    return "healthcare"
  }

  // Income
  if (
    text.includes("salary") ||
    text.includes("paycheck") ||
    text.includes("deposit") ||
    text.includes("income") ||
    text.includes("payment received") ||
    text.includes("direct deposit") ||
    text.includes("wage") ||
    text.includes("commission")
  ) {
    return "salary"
  }

  // Investment
  if (
    text.includes("investment") ||
    text.includes("stock") ||
    text.includes("dividend") ||
    text.includes("etf") ||
    text.includes("mutual fund") ||
    text.includes("401k") ||
    text.includes("ira") ||
    text.includes("crypto")
  ) {
    return "investment"
  }

  // Default
  return "other"
}

type Suggestion = {
  id: string
  description: string
  currentCategory: string
  suggestedCategory: string
}

export function SmartCategorization() {
  const { transactions, updateTransaction } = useTransactions()
  const { formatCurrency } = useCurrency()
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [suggestions, setSuggestions] = useState<Suggestion[]>([])

  const analyzeTransactions = () => {
    setIsAnalyzing(true)

    try {
      // Find transactions with "other" or empty categories
      const uncategorizedTransactions = (transactions as Transaction[]).filter(
        (t) => !t.category || t.category === "other" || t.category === "Uncategorized",
      )

      // Generate suggestions, skipping any transaction that has no ID
      const newSuggestions: Suggestion[] = uncategorizedTransactions
        .filter((transaction) => !!(transaction._id || transaction.id))
        .map((transaction) => ({
          id: (transaction._id || transaction.id) as string,
          description: transaction.description ?? "",
          currentCategory: transaction.category || "Uncategorized",
          suggestedCategory: categorizeTransaction(transaction.description ?? ""),
        }))

      // Keep only suggestions where the category would actually change
      const filteredSuggestions = newSuggestions.filter(
        (s) => s.currentCategory.toLowerCase() !== s.suggestedCategory.toLowerCase(),
      )

      setSuggestions(filteredSuggestions)

      if (filteredSuggestions.length === 0) {
        toast({
          title: "No suggestions available",
          description: "All your transactions are already properly categorized.",
        })
      }
    } catch (error) {
      console.error("Analysis failed:", error)
      toast({
        title: "Analysis failed",
        description: "Something went wrong while analyzing. Please try again.",
        variant: "destructive",
      })
    } finally {
      // Always stop the spinner, even if something above failed
      setIsAnalyzing(false)
    }
  }

  const applySuggestion = async (id: string, category: string) => {
    try {
      await updateTransaction(id, { category })

      // Remove from suggestions
      setSuggestions((prev) => prev.filter((s) => s.id !== id))

      toast({
        title: "Category updated",
        description: "Transaction has been recategorized successfully.",
      })
    } catch (error) {
      toast({
        title: "Update failed",
        description: "Failed to update transaction category.",
        variant: "destructive",
      })
    }
  }

  const applyAllSuggestions = async () => {
    setIsAnalyzing(true)

    try {
      for (const suggestion of suggestions) {
        await updateTransaction(suggestion.id, { category: suggestion.suggestedCategory })
      }

      setSuggestions([])

      toast({
        title: "Categories updated",
        description: `${suggestions.length} transactions have been recategorized.`,
      })
    } catch (error) {
      toast({
        title: "Update failed",
        description: "Failed to update transaction categories.",
        variant: "destructive",
      })
    } finally {
      setIsAnalyzing(false)
    }
  }

  const getCategoryLabel = (category: string) => {
    switch (category.toLowerCase()) {
      case "food":
        return "Food & Dining"
      case "transportation":
        return "Transportation"
      case "housing":
        return "Housing"
      case "utilities":
        return "Utilities"
      case "entertainment":
        return "Entertainment"
      case "healthcare":
        return "Healthcare"
      case "salary":
        return "Salary"
      case "investment":
        return "Investment"
      case "other":
        return "Other"
      case "uncategorized":
        return "Uncategorized"
      default:
        return category
    }
  }

  return (
    <Card className="rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-violet-500/5 backdrop-blur-md">
      <CardHeader>
        <CardTitle className="text-xl font-black tracking-tight">
          Smart{" "}
          <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
            Categorization
          </span>
        </CardTitle>
        <CardDescription>Automatically categorize your transactions using AI-like pattern recognition</CardDescription>
      </CardHeader>
      <CardContent>
        {suggestions.length > 0 ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Found {suggestions.length} transactions that could be better categorized
              </p>
              <Button
                size="sm"
                onClick={applyAllSuggestions}
                disabled={isAnalyzing}
                className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Applying...
                  </>
                ) : (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Apply All
                  </>
                )}
              </Button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border/60">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="font-bold">Description</TableHead>
                    <TableHead className="font-bold">Current Category</TableHead>
                    <TableHead className="font-bold">Suggested Category</TableHead>
                    <TableHead className="text-right font-bold">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {suggestions.map((suggestion) => (
                    <TableRow key={suggestion.id} className="transition-colors hover:bg-violet-500/5">
                      <TableCell className="font-medium">{suggestion.description}</TableCell>
                      <TableCell>
                        <span className="inline-flex rounded-full border border-muted-foreground/30 px-2.5 py-0.5 text-xs">
                          {getCategoryLabel(suggestion.currentCategory)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex rounded-full border border-violet-400/40 bg-violet-500/10 px-2.5 py-0.5 text-xs font-medium text-violet-600 dark:text-violet-300">
                          {getCategoryLabel(suggestion.suggestedCategory)}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="rounded-full hover:bg-green-500/10"
                            onClick={() => applySuggestion(suggestion.id, suggestion.suggestedCategory)}
                            title="Apply suggestion"
                          >
                            <Check className="h-4 w-4 text-green-500" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="rounded-full hover:bg-rose-500/10"
                            onClick={() => setSuggestions((prev) => prev.filter((s) => s.id !== suggestion.id))}
                            title="Dismiss suggestion"
                          >
                            <X className="h-4 w-4 text-rose-500" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <h3 className="mb-2 text-lg font-bold">Analyze Your Transactions</h3>
            <p className="mb-6 max-w-md text-sm text-muted-foreground">
              Our smart categorization system can analyze your transactions and suggest better categories based on their
              descriptions.
            </p>
            <Button
              onClick={analyzeTransactions}
              disabled={isAnalyzing}
              className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-6 text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Brain className="mr-2 h-4 w-4" />
                  Analyze Transactions
                </>
              )}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}