"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Plus, Repeat, Trash2, Edit, RefreshCw } from "lucide-react"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { useAuth } from "@/lib/auth"
import { useRecurringTransactions, type RecurringTransaction } from "@/lib/recurring"
import { useCurrency } from "@/lib/currency-context"
import { EmptyState } from "@/components/empty-state"
import { toast } from "@/components/ui/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function RecurringTransactionsPage() {
  const [isAddRecurringOpen, setIsAddRecurringOpen] = useState(false)
  const [isEditRecurringOpen, setIsEditRecurringOpen] = useState(false)
  const [selectedRecurring, setSelectedRecurring] = useState<RecurringTransaction | null>(null)

  const { user, isLoading: authLoading } = useAuth()
  const {
    recurringTransactions,
    isLoading: recurringLoading,
    deleteRecurringTransaction,
    updateRecurringTransaction,
    processRecurringTransactions,
  } = useRecurringTransactions()
  const { formatCurrency } = useCurrency()
  const router = useRouter()

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login")
    }
  }, [user, authLoading, router])

  if (authLoading || recurringLoading) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>
  }

  if (!user) {
    return null // Will redirect to login
  }

  const handleEditRecurring = (recurring: RecurringTransaction) => {
    setSelectedRecurring(recurring)
    setIsEditRecurringOpen(true)
  }

  const handleDeleteRecurring = async (id: string) => {
    try {
      await deleteRecurringTransaction(id)
      toast({
        title: "Recurring transaction deleted",
        description: "The recurring transaction has been successfully deleted.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete recurring transaction. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleToggleActive = async (recurring: RecurringTransaction) => {
    try {
      await updateRecurringTransaction(recurring.id, {
        active: !recurring.active,
      })

      toast({
        title: recurring.active ? "Recurring transaction paused" : "Recurring transaction activated",
        description: recurring.active
          ? "The recurring transaction has been paused."
          : "The recurring transaction has been activated.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update recurring transaction. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleProcessRecurring = async () => {
    try {
      await processRecurringTransactions()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to process recurring transactions. Please try again.",
        variant: "destructive",
      })
    }
  }

  const getFrequencyLabel = (frequency: string) => {
    switch (frequency) {
      case "daily":
        return "Daily"
      case "weekly":
        return "Weekly"
      case "biweekly":
        return "Every 2 weeks"
      case "monthly":
        return "Monthly"
      case "quarterly":
        return "Quarterly"
      case "yearly":
        return "Yearly"
      default:
        return frequency
    }
  }

  return (
    <DashboardShell>
      <DashboardHeader heading="Recurring Transactions" text="Set up automatic recurring transactions">
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleProcessRecurring}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Process Now
          </Button>
          <Button onClick={() => setIsAddRecurringOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Recurring
          </Button>
        </div>
      </DashboardHeader>

      <Card>
        <CardHeader>
          <CardTitle>All Recurring Transactions</CardTitle>
          <CardDescription>Manage your automatic recurring transactions</CardDescription>
        </CardHeader>
        <CardContent>
          {recurringTransactions.length === 0 ? (
            <EmptyState
              title="No recurring transactions"
              description="Set up recurring transactions to automate your finances."
              icon={Repeat}
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Description</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Frequency</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recurringTransactions.map((recurring) => (
                  <TableRow key={recurring.id}>
                    <TableCell className="font-medium">{recurring.description}</TableCell>
                    <TableCell className={recurring.amount > 0 ? "text-green-500" : "text-red-500"}>
                      {formatCurrency(recurring.amount)}
                    </TableCell>
                    <TableCell>{recurring.category}</TableCell>
                    <TableCell>{getFrequencyLabel(recurring.frequency)}</TableCell>
                    <TableCell>{new Date(recurring.startDate).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Switch checked={recurring.active} onCheckedChange={() => handleToggleActive(recurring)} />
                        <span className={recurring.active ? "text-green-500" : "text-muted-foreground"}>
                          {recurring.active ? "Active" : "Paused"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleEditRecurring(recurring)}>
                          <Edit className="h-4 w-4" />
                          <span className="sr-only">Edit</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-red-500"
                          onClick={() => handleDeleteRecurring(recurring.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Delete</span>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <AddRecurringDialog open={isAddRecurringOpen} onOpenChange={setIsAddRecurringOpen} />

      {selectedRecurring && (
        <EditRecurringDialog
          open={isEditRecurringOpen}
          onOpenChange={setIsEditRecurringOpen}
          recurring={selectedRecurring}
        />
      )}
    </DashboardShell>
  )
}

interface AddRecurringDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

function AddRecurringDialog({ open, onOpenChange }: AddRecurringDialogProps) {
  const [transactionType, setTransactionType] = useState("expense")
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [frequency, setFrequency] = useState<"daily" | "weekly" | "biweekly" | "monthly" | "quarterly" | "yearly">(
    "monthly",
  )
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [error, setError] = useState("")

  const { addRecurringTransaction } = useRecurringTransactions()
  const { formatCurrency } = useCurrency()

  // Reset form when dialog opens/closes
  useEffect(() => {
    if (open) {
      setTransactionType("expense")
      setAmount("")
      setDescription("")
      setCategory("")
      setFrequency("monthly")

      // Set default start date to today
      const today = new Date()
      setStartDate(today.toISOString().split("T")[0])
      setEndDate("")

      setError("")
    }
  }, [open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!amount || Number.parseFloat(amount) <= 0) {
      setError("Please enter a valid amount")
      return
    }

    if (!description) {
      setError("Please enter a description")
      return
    }

    if (!category) {
      setError("Please select a category")
      return
    }

    if (!startDate) {
      setError("Please select a start date")
      return
    }

    try {
      // Convert amount to number and apply sign based on transaction type
      const numericAmount = Number.parseFloat(amount)
      const signedAmount = transactionType === "expense" ? -numericAmount : numericAmount

      await addRecurringTransaction({
        amount: signedAmount,
        description,
        category,
        frequency,
        startDate,
        endDate: endDate || undefined,
      })

      toast({
        title: "Recurring transaction added",
        description: "Your recurring transaction has been successfully added.",
      })

      onOpenChange(false)
    } catch (error) {
      setError("Failed to add recurring transaction. Please try again.")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add Recurring Transaction</DialogTitle>
            <DialogDescription>
              Create a new recurring transaction that will be automatically added to your account.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {error && <div className="text-sm font-medium text-red-500">{error}</div>}

            <RadioGroup value={transactionType} onValueChange={setTransactionType} className="grid grid-cols-2 gap-4">
              <div>
                <RadioGroupItem value="expense" id="expense" className="peer sr-only" />
                <Label
                  htmlFor="expense"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <span className="mb-3 h-6 w-6 text-red-500">-</span>
                  Expense
                </Label>
              </div>
              <div>
                <RadioGroupItem value="income" id="income" className="peer sr-only" />
                <Label
                  htmlFor="income"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <span className="mb-3 h-6 w-6 text-green-500">+</span>
                  Income
                </Label>
              </div>
            </RadioGroup>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="amount" className="text-right">
                Amount
              </Label>
              <div className="col-span-3 flex items-center">
                <span className="mr-2">$</span>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="col-span-3"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right">
                Description
              </Label>
              <Input
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g., Rent Payment"
                className="col-span-3"
                required
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">
                Category
              </Label>
              <Select value={category} onValueChange={setCategory} required>
                <SelectTrigger id="category" className="col-span-3">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="food">Food & Dining</SelectItem>
                  <SelectItem value="housing">Housing</SelectItem>
                  <SelectItem value="transportation">Transportation</SelectItem>
                  <SelectItem value="utilities">Utilities</SelectItem>
                  <SelectItem value="entertainment">Entertainment</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="salary">Salary</SelectItem>
                  <SelectItem value="investment">Investment</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="frequency" className="text-right">
                Frequency
              </Label>
              <Select value={frequency} onValueChange={(value: any) => setFrequency(value)} required>
                <SelectTrigger id="frequency" className="col-span-3">
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="biweekly">Every 2 Weeks</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="startDate" className="text-right">
                Start Date
              </Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="col-span-3"
                required
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="endDate" className="text-right">
                End Date
              </Label>
              <div className="col-span-3 flex items-center">
                <Input
                  id="endDate"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="col-span-3"
                  min={startDate}
                />
                <span className="ml-2 text-xs text-muted-foreground">(Optional)</span>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Add Recurring Transaction</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

interface EditRecurringDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  recurring: RecurringTransaction
}

function EditRecurringDialog({ open, onOpenChange, recurring }: EditRecurringDialogProps) {
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [frequency, setFrequency] = useState<"daily" | "weekly" | "biweekly" | "monthly" | "quarterly" | "yearly">(
    "monthly",
  )
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [active, setActive] = useState(true)
  const [error, setError] = useState("")

  const { updateRecurringTransaction } = useRecurringTransactions()
  const { formatCurrency } = useCurrency()

  // Initialize form with recurring transaction data
  useEffect(() => {
    if (open && recurring) {
      setAmount(Math.abs(recurring.amount).toString())
      setDescription(recurring.description)
      setCategory(recurring.category)
      setFrequency(recurring.frequency)
      setStartDate(recurring.startDate)
      setEndDate(recurring.endDate || "")
      setActive(recurring.active)
      setError("")
    }
  }, [open, recurring])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!amount || Number.parseFloat(amount) <= 0) {
      setError("Please enter a valid amount")
      return
    }

    if (!description) {
      setError("Please enter a description")
      return
    }

    if (!category) {
      setError("Please select a category")
      return
    }

    if (!startDate) {
      setError("Please select a start date")
      return
    }

    try {
      // Preserve the sign of the original amount
      const numericAmount = Number.parseFloat(amount)
      const signedAmount = recurring.amount < 0 ? -numericAmount : numericAmount

      await updateRecurringTransaction(recurring.id, {
        amount: signedAmount,
        description,
        category,
        frequency,
        startDate,
        endDate: endDate || undefined,
        active,
      })

      toast({
        title: "Recurring transaction updated",
        description: "Your recurring transaction has been successfully updated.",
      })

      onOpenChange(false)
    } catch (error) {
      setError("Failed to update recurring transaction. Please try again.")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Edit Recurring Transaction</DialogTitle>
            <DialogDescription>Update your recurring transaction details.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {error && <div className="text-sm font-medium text-red-500">{error}</div>}

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="amount" className="text-right">
                Amount
              </Label>
              <div className="col-span-3 flex items-center">
                <span className="mr-2">$</span>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="col-span-3"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right">
                Description
              </Label>
              <Input
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g., Rent Payment"
                className="col-span-3"
                required
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">
                Category
              </Label>
              <Select value={category} onValueChange={setCategory} required>
                <SelectTrigger id="category" className="col-span-3">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="food">Food & Dining</SelectItem>
                  <SelectItem value="housing">Housing</SelectItem>
                  <SelectItem value="transportation">Transportation</SelectItem>
                  <SelectItem value="utilities">Utilities</SelectItem>
                  <SelectItem value="entertainment">Entertainment</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="salary">Salary</SelectItem>
                  <SelectItem value="investment">Investment</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="frequency" className="text-right">
                Frequency
              </Label>
              <Select value={frequency} onValueChange={(value: any) => setFrequency(value)} required>
                <SelectTrigger id="frequency" className="col-span-3">
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="biweekly">Every 2 Weeks</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="startDate" className="text-right">
                Start Date
              </Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="col-span-3"
                required
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="endDate" className="text-right">
                End Date
              </Label>
              <div className="col-span-3 flex items-center">
                <Input
                  id="endDate"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="col-span-3"
                  min={startDate}
                />
                <span className="ml-2 text-xs text-muted-foreground">(Optional)</span>
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="active" className="text-right">
                Status
              </Label>
              <div className="col-span-3 flex items-center space-x-2">
                <Switch id="active" checked={active} onCheckedChange={setActive} />
                <Label htmlFor="active" className={active ? "text-green-500" : "text-muted-foreground"}>
                  {active ? "Active" : "Paused"}
                </Label>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Update Recurring Transaction</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
