"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Shield, TrendingUp, AlertTriangle, CheckCircle2, RotateCcw } from "lucide-react"

interface Question {
  id: string
  question: string
  options: {
    text: string
    score: number
  }[]
}

const questions: Question[] = [
  {
    id: "age",
    question: "What is your age group?",
    options: [
      { text: "18-25 years", score: 4 },
      { text: "26-35 years", score: 3 },
      { text: "36-50 years", score: 2 },
      { text: "51-65 years", score: 1 },
      { text: "Above 65 years", score: 0 },
    ],
  },
  {
    id: "income",
    question: "How stable is your income?",
    options: [
      { text: "Very stable with regular increases", score: 4 },
      { text: "Stable with occasional increases", score: 3 },
      { text: "Moderately stable", score: 2 },
      { text: "Somewhat unstable", score: 1 },
      { text: "Very unstable or irregular", score: 0 },
    ],
  },
  {
    id: "experience",
    question: "What is your investment experience?",
    options: [
      { text: "Extensive (10+ years)", score: 4 },
      { text: "Considerable (5-10 years)", score: 3 },
      { text: "Some experience (2-5 years)", score: 2 },
      { text: "Limited (less than 2 years)", score: 1 },
      { text: "No prior experience", score: 0 },
    ],
  },
  {
    id: "goals",
    question: "What is your primary investment goal?",
    options: [
      { text: "Wealth creation and growth", score: 4 },
      { text: "Long-term financial security", score: 3 },
      { text: "Balanced growth and income", score: 2 },
      { text: "Regular income generation", score: 1 },
      { text: "Capital preservation", score: 0 },
    ],
  },
  {
    id: "timeHorizon",
    question: "What is your investment time horizon?",
    options: [
      { text: "More than 10 years", score: 4 },
      { text: "7-10 years", score: 3 },
      { text: "3-7 years", score: 2 },
      { text: "1-3 years", score: 1 },
      { text: "Less than 1 year", score: 0 },
    ],
  },
  {
    id: "riskTolerance",
    question: "How would you react to a 20% drop in your portfolio value?",
    options: [
      { text: "Buy more investments at lower prices", score: 4 },
      { text: "Hold and wait for recovery", score: 3 },
      { text: "Feel concerned but take no action", score: 2 },
      { text: "Sell some investments to reduce risk", score: 1 },
      { text: "Sell all investments immediately", score: 0 },
    ],
  },
]

interface RiskProfile {
  type: "Conservative" | "Moderate" | "Aggressive"
  description: string
  allocation: {
    equity: number
    debt: number
    gold: number
    cash: number
  }
  recommendations: string[]
}

const getRiskProfile = (score: number): RiskProfile => {
  if (score <= 8) {
    return {
      type: "Conservative",
      description:
        "You prefer stability and capital preservation over high returns. You are comfortable with lower returns in exchange for reduced risk.",
      allocation: {
        equity: 20,
        debt: 60,
        gold: 10,
        cash: 10,
      },
      recommendations: [
        "Focus on fixed deposits and government bonds",
        "Consider debt mutual funds for better returns than savings",
        "Limit equity exposure to large-cap funds only",
        "Maintain emergency fund of 6-12 months expenses",
        "Consider PPF and EPF for tax-saving investments",
      ],
    }
  } else if (score <= 16) {
    return {
      type: "Moderate",
      description:
        "You seek a balance between growth and stability. You can tolerate moderate fluctuations for potentially higher returns.",
      allocation: {
        equity: 50,
        debt: 35,
        gold: 10,
        cash: 5,
      },
      recommendations: [
        "Diversify across large-cap and mid-cap equity funds",
        "Include hybrid funds for balanced exposure",
        "Consider SIP investments for rupee cost averaging",
        "Maintain 3-6 months emergency fund",
        "Review and rebalance portfolio annually",
      ],
    }
  } else {
    return {
      type: "Aggressive",
      description:
        "You are willing to take higher risks for potentially higher returns. You can handle significant portfolio volatility.",
      allocation: {
        equity: 80,
        debt: 15,
        gold: 5,
        cash: 0,
      },
      recommendations: [
        "Focus on growth-oriented equity funds",
        "Include small-cap and mid-cap funds for higher growth",
        "Consider international equity funds for diversification",
        "Use systematic investment plans (SIPs) consistently",
        "Stay invested for long-term wealth creation",
      ],
    }
  }
}

export function RiskAssessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [showResults, setShowResults] = useState(false)
  const [selectedOption, setSelectedOption] = useState<string>("")

  const handleAnswer = (score: number) => {
    const newAnswers = {
      ...answers,
      [questions[currentQuestion].id]: score,
    }
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedOption("")
    } else {
      setShowResults(true)
    }
  }

  const resetAssessment = () => {
    setCurrentQuestion(0)
    setAnswers({})
    setShowResults(false)
    setSelectedOption("")
  }

  const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0)
  const riskProfile = getRiskProfile(totalScore)
  const progress = ((currentQuestion + 1) / questions.length) * 100

  if (showResults) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              {riskProfile.type === "Conservative" && <Shield className="h-12 w-12 text-blue-500" />}
              {riskProfile.type === "Moderate" && <TrendingUp className="h-12 w-12 text-yellow-500" />}
              {riskProfile.type === "Aggressive" && <AlertTriangle className="h-12 w-12 text-red-500" />}
            </div>
            <CardTitle className="text-2xl">Your Risk Profile</CardTitle>
            <CardDescription>Based on your responses, here's your investment profile</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <Badge
                variant={
                  riskProfile.type === "Conservative"
                    ? "secondary"
                    : riskProfile.type === "Moderate"
                      ? "default"
                      : "destructive"
                }
                className="text-lg px-4 py-2"
              >
                {riskProfile.type} Investor
              </Badge>
              <p className="mt-4 text-muted-foreground">{riskProfile.description}</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recommended Asset Allocation</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Equity</span>
                      <span className="font-bold">{riskProfile.allocation.equity}%</span>
                    </div>
                    <Progress value={riskProfile.allocation.equity} className="bg-green-100" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Debt</span>
                      <span className="font-bold">{riskProfile.allocation.debt}%</span>
                    </div>
                    <Progress value={riskProfile.allocation.debt} className="bg-blue-100" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Gold</span>
                      <span className="font-bold">{riskProfile.allocation.gold}%</span>
                    </div>
                    <Progress value={riskProfile.allocation.gold} className="bg-yellow-100" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Cash</span>
                      <span className="font-bold">{riskProfile.allocation.cash}%</span>
                    </div>
                    <Progress value={riskProfile.allocation.cash} className="bg-gray-100" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Investment Recommendations</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {riskProfile.recommendations.map((recommendation, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{recommendation}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="text-center">
              <Button onClick={resetAssessment} variant="outline">
                <RotateCcw className="mr-2 h-4 w-4" />
                Retake Assessment
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Risk Assessment Questionnaire</CardTitle>
          <CardDescription>Answer these questions to determine your investment risk profile</CardDescription>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>
                {currentQuestion + 1} of {questions.length}
              </span>
            </div>
            <Progress value={progress} />
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">{questions[currentQuestion].question}</h3>

            <RadioGroup value={selectedOption} onValueChange={setSelectedOption}>
              <div className="space-y-3">
                {questions[currentQuestion].options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                    <Label
                      htmlFor={`option-${index}`}
                      className="flex-1 cursor-pointer p-3 rounded-lg border hover:bg-muted/50"
                    >
                      {option.text}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>

          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              disabled={currentQuestion === 0}
            >
              Previous
            </Button>
            <Button
              onClick={() => {
                const selectedIndex = Number.parseInt(selectedOption)
                if (!isNaN(selectedIndex)) {
                  handleAnswer(questions[currentQuestion].options[selectedIndex].score)
                }
              }}
              disabled={selectedOption === ""}
            >
              {currentQuestion === questions.length - 1 ? "Get Results" : "Next"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
