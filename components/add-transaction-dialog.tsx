"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useTransactions } from "@/lib/transactions"
import { useLanguage } from "@/lib/language-context"
import { ArrowUpRight, ArrowDownRight } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

interface AddTransactionDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

// Category values are saved as they are; only the displayed names are translated
const CATEGORIES = [
  "food",
  "housing",
  "transportation",
  "utilities",
  "entertainment",
  "healthcare",
  "salary",
  "freelance",
  "investment",
  "shoping",
  "other",
]

export function AddTransactionDialog({ open, onOpenChange }: AddTransactionDialogProps) {
  const { t } = useLanguage()
  const [transactionType, setTransactionType] = useState("expense")
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [date, setDate] = useState(new Date().toISOString().split("T")[0])
  const [isLoading, setIsLoading] = useState(false)

  const { addTransaction } = useTransactions()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!amount || !description || !category || !date) {
      toast({
        title: t("add.missingTitle"),
        description: t("add.missingDesc"),
        variant: "destructive",
      })
      return
    }

    const numericAmount = Number.parseFloat(amount)

    if (isNaN(numericAmount) || numericAmount <= 0) {
      toast({
        title: t("add.invalidTitle"),
        description: t("add.invalidDesc"),
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      const signedAmount = transactionType === "expense" ? -Math.abs(numericAmount) : Math.abs(numericAmount)

      await addTransaction({
        amount: signedAmount,
        description,
        category,
        date,
      })

      // Reset form
      setAmount("")
      setDescription("")
      setCategory("")
      setDate(new Date().toISOString().split("T")[0])
      setTransactionType("expense")

      // Close popup
      onOpenChange(false)

      const typeLabel = transactionType === "expense" ? t("add.expense") : t("add.income")
      toast({
        title: t("add.successTitle"),
        description: t("add.successDesc").replace("{type}", typeLabel).replace("{amount}", `₹${numericAmount.toFixed(2)}`),
      })
    } catch (error) {
      console.error("Error adding transaction:", error)

      toast({
        title: t("add.errorTitle"),
        description: t("add.errorDesc"),
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-3xl border-border/60 bg-background/80 shadow-2xl shadow-violet-500/10 backdrop-blur-xl sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-2xl font-black tracking-tight">
              {t("add.title")}{" "}
              <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
                {t("add.highlight")}
              </span>
            </DialogTitle>
            <DialogDescription>{t("add.desc")}</DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <RadioGroup
              value={transactionType}
              onValueChange={setTransactionType}
              className="grid grid-cols-2 gap-4"
            >
              <div>
                <RadioGroupItem value="expense" id="expense" className="peer sr-only" />
                <Label
                  htmlFor="expense"
                  className={`flex cursor-pointer flex-col items-center justify-between rounded-2xl border-2 p-4 transition-all duration-300 hover:-translate-y-0.5 ${
                    transactionType === "expense"
                      ? "border-rose-400/70 bg-gradient-to-br from-rose-500/20 to-red-600/10 shadow-lg shadow-rose-500/20"
                      : "border-border/60 bg-background/50 hover:bg-rose-500/5"
                  }`}
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-red-600 shadow-lg shadow-rose-500/30">
                    <ArrowDownRight className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-semibold">{t("add.expense")}</span>
                </Label>
              </div>

              <div>
                <RadioGroupItem value="income" id="income" className="peer sr-only" />
                <Label
                  htmlFor="income"
                  className={`flex cursor-pointer flex-col items-center justify-between rounded-2xl border-2 p-4 transition-all duration-300 hover:-translate-y-0.5 ${
                    transactionType === "income"
                      ? "border-emerald-400/70 bg-gradient-to-br from-emerald-500/20 to-green-600/10 shadow-lg shadow-emerald-500/20"
                      : "border-border/60 bg-background/50 hover:bg-emerald-500/5"
                  }`}
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/30">
                    <ArrowUpRight className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-semibold">{t("add.income")}</span>
                </Label>
              </div>
            </RadioGroup>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="amount" className="text-right">
                {t("add.amount")}
              </Label>
              <div className="col-span-3 flex items-center">
                <span className="mr-2">₹</span>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="rounded-xl"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right">
                {t("add.description")}
              </Label>
              <Input
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t("add.descPlaceholder")}
                className="col-span-3 rounded-xl"
                required
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">
                {t("add.category")}
              </Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="category" className="col-span-3 rounded-xl">
                  <SelectValue placeholder={t("add.selectCategory")} />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {CATEGORIES.map((value) => (
                    <SelectItem key={value} value={value}>
                      {t(`cat.${value}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="date" className="text-right">
                {t("add.date")}
              </Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="col-span-3 rounded-xl"
                required
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/30 hover:opacity-90 sm:w-auto"
            >
              {isLoading ? t("add.adding") : t("add.submit")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}