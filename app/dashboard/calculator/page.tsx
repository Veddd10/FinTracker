"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calculator, Delete } from "lucide-react"

export default function CalculatorPage() {
  const [display, setDisplay] = useState("0")
  const [previousValue, setPreviousValue] = useState<number | null>(null)
  const [operation, setOperation] = useState<string | null>(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  const inputNumber = (num: string) => {
    if (waitingForOperand) {
      setDisplay(num)
      setWaitingForOperand(false)
    } else {
      setDisplay(display === "0" ? num : display + num)
    }
  }

  const inputOperation = (nextOperation: string) => {
    const inputValue = Number.parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue || 0
      const newValue = calculate(currentValue, inputValue, operation)

      setDisplay(String(newValue))
      setPreviousValue(newValue)
    }

    setWaitingForOperand(true)
    setOperation(nextOperation)
  }

  const calculate = (firstValue: number, secondValue: number, operation: string) => {
    switch (operation) {
      case "+":
        return firstValue + secondValue
      case "-":
        return firstValue - secondValue
      case "×":
        return firstValue * secondValue
      case "÷":
        return firstValue / secondValue
      case "=":
        return secondValue
      default:
        return secondValue
    }
  }

  const performCalculation = () => {
    const inputValue = Number.parseFloat(display)

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation)
      setDisplay(String(newValue))
      setPreviousValue(null)
      setOperation(null)
      setWaitingForOperand(true)
    }
  }

  const clear = () => {
    setDisplay("0")
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }

  const clearEntry = () => {
    setDisplay("0")
  }

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay("0.")
      setWaitingForOperand(false)
    } else if (display.indexOf(".") === -1) {
      setDisplay(display + ".")
    }
  }

  const keyBase = "h-14 rounded-2xl text-base font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
  const numberKey = `${keyBase} border-border/60 bg-background/60 hover:bg-violet-500/10`
  const operatorKey = `${keyBase} border-transparent bg-gradient-to-br from-violet-500 to-cyan-500 text-white shadow-lg shadow-violet-500/30 hover:opacity-90`
  const utilityKey = `${keyBase} border-border/60 bg-background/60 text-rose-500 hover:bg-rose-500/10`

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight">
          Cal
          <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">culator</span>
        </h1>
        <p className="text-muted-foreground">Basic calculator for quick calculations</p>
      </div>

      <div className="mx-auto max-w-md">
        <Card className="rounded-3xl border-border/60 bg-background/70 shadow-2xl shadow-violet-500/10 backdrop-blur-md">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
                <Calculator className="h-5 w-5 text-white" />
              </div>
              Basic Calculator
            </CardTitle>
            <CardDescription>Perform basic arithmetic operations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Display */}
            <div className="rounded-2xl border border-border/60 bg-gradient-to-br from-violet-500/10 to-cyan-500/10 p-5 text-right">
              <div className="flex min-h-[40px] items-center justify-end overflow-hidden font-mono text-4xl font-black">
                {display}
              </div>
            </div>

            {/* Calculator Buttons */}
            <div className="grid grid-cols-4 gap-3">
              {/* Row 1 */}
              <Button variant="outline" onClick={clear} className={utilityKey}>
                C
              </Button>
              <Button variant="outline" onClick={clearEntry} className={utilityKey}>
                CE
              </Button>
              <Button variant="outline" onClick={() => {}} className={utilityKey}>
                <Delete className="h-4 w-4" />
              </Button>
              <Button variant="outline" onClick={() => inputOperation("÷")} className={operatorKey}>
                ÷
              </Button>

              {/* Row 2 */}
              <Button variant="outline" onClick={() => inputNumber("7")} className={numberKey}>
                7
              </Button>
              <Button variant="outline" onClick={() => inputNumber("8")} className={numberKey}>
                8
              </Button>
              <Button variant="outline" onClick={() => inputNumber("9")} className={numberKey}>
                9
              </Button>
              <Button variant="outline" onClick={() => inputOperation("×")} className={operatorKey}>
                ×
              </Button>

              {/* Row 3 */}
              <Button variant="outline" onClick={() => inputNumber("4")} className={numberKey}>
                4
              </Button>
              <Button variant="outline" onClick={() => inputNumber("5")} className={numberKey}>
                5
              </Button>
              <Button variant="outline" onClick={() => inputNumber("6")} className={numberKey}>
                6
              </Button>
              <Button variant="outline" onClick={() => inputOperation("-")} className={operatorKey}>
                -
              </Button>

              {/* Row 4 */}
              <Button variant="outline" onClick={() => inputNumber("1")} className={numberKey}>
                1
              </Button>
              <Button variant="outline" onClick={() => inputNumber("2")} className={numberKey}>
                2
              </Button>
              <Button variant="outline" onClick={() => inputNumber("3")} className={numberKey}>
                3
              </Button>
              <Button variant="outline" onClick={() => inputOperation("+")} className={operatorKey}>
                +
              </Button>

              {/* Row 5 */}
              <Button variant="outline" onClick={() => inputNumber("0")} className={`${numberKey} col-span-2`}>
                0
              </Button>
              <Button variant="outline" onClick={inputDecimal} className={numberKey}>
                .
              </Button>
              <Button onClick={performCalculation} className={operatorKey}>
                =
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}