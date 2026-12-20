"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useCurrency } from "@/lib/currency-context"
import { useAuth } from "@/lib/auth"
import { useLanguage } from "@/lib/language-context"
import { getAppDataPath, readJsonFile, writeJsonFile } from "@/lib/storage"
import { toast } from "@/components/ui/use-toast"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { CalendarIcon, Plus, Trash2, Edit, Clock, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"

// Define bill types
type Bill = {
  id: string
  name: string
  amount: number
  dueDate: string
  category: string
  frequency: "one-time" | "weekly" | "monthly" | "quarterly" | "yearly"
  isPaid: boolean
  autoPayEnabled: boolean
  reminderDays: number
  notes?: string
  userId: string
  createdAt: string
}

const glassCard = "rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-violet-500/5 backdrop-blur-md"

export function BillReminders() {
  const { user } = useAuth()
  const { formatCurrency } = useCurrency()
  const { t } = useLanguage()

  const [bills, setBills] = useState<Bill[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null)
  const [filterStatus, setFilterStatus] = useState<"all" | "due" | "paid" | "upcoming">("all")

  // Form state for adding/editing bills
  const [formData, setFormData] = useState({
    name: "",
    amount: 0,
    dueDate: new Date().toISOString().split("T")[0],
    category: "utilities",
    frequency: "monthly" as Bill["frequency"],
    autoPayEnabled: false,
    reminderDays: 3,
    notes: "",
  })

  // Load bills when user changes
  useEffect(() => {
    if (user) {
      loadBills()
    } else {
      setBills([])
      setIsLoading(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id])

  // Check for upcoming bills and send notifications
  useEffect(() => {
    if (bills.length > 0) {
      const today = new Date()
      today.setHours(0, 0, 0, 0)

      bills.forEach((bill) => {
        if (bill.isPaid) return

        const dueDate = new Date(bill.dueDate)
        dueDate.setHours(0, 0, 0, 0)

        const diffDays = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

        if (diffDays === bill.reminderDays) {
          showNotification({
            title: "Upcoming Bill",
            message: `${bill.name} is due in ${diffDays} days (${formatCurrency(bill.amount)})`,
            type: "warning",
          })
        } else if (diffDays === 0) {
          showNotification({
            title: "Bill Due Today",
            message: `${bill.name} is due today (${formatCurrency(bill.amount)})`,
            type: "warning",
          })
        } else if (diffDays < 0) {
          showNotification({
            title: "Overdue Bill",
            message: `${bill.name} is overdue by ${Math.abs(diffDays)} days (${formatCurrency(bill.amount)})`,
            type: "error",
          })
        }
      })
    }
  }, [bills, formatCurrency])

  const showNotification = ({ title, message, type = "default" }: { title: string; message: string; type?: string }) => {
    toast({
      title,
      description: message,
      variant: type === "error" ? "destructive" : "default",
    })
  }

  // Load bills from storage
  const loadBills = async () => {
    const userId = user?.id
    if (!userId) return

    setIsLoading(true)
    try {
      let userBills: Bill[] = []

      try {
        const appDataPath = await getAppDataPath()
        if (appDataPath) {
          const billsPath = `${appDataPath}/data/bills/${userId}.json`
          const fileBills = await readJsonFile(billsPath)
          if (fileBills) {
            userBills = fileBills
          }
        }
      } catch (fsError) {
        console.error("Failed to read bills from file system:", fsError)
      }

      if (userBills.length === 0) {
        const storedBills = localStorage.getItem(`fintrack_bills_${userId}`)
        if (storedBills) {
          try {
            userBills = JSON.parse(storedBills)
          } catch (parseError) {
            console.error("Failed to parse stored bills:", parseError)
          }
        }
      }

      setBills(userBills)
    } catch (error) {
      console.error("Error accessing storage:", error)
      setBills([])
    } finally {
      setIsLoading(false)
    }
  }

  // Save bills to storage
  const saveBills = async (updatedBills: Bill[]) => {
    const userId = user?.id
    if (!userId) return

    try {
      localStorage.setItem(`fintrack_bills_${userId}`, JSON.stringify(updatedBills))

      try {
        const appDataPath = await getAppDataPath()
        if (appDataPath) {
          const billsPath = `${appDataPath}/data/bills/${userId}.json`
          await writeJsonFile(billsPath, updatedBills)
        }
      } catch (fsError) {
        console.error("Failed to save bills to file system:", fsError)
      }
    } catch (error) {
      console.error("Error saving bills:", error)
    }
  }

  // Add a new bill
  const addBill = async () => {
    const userId = user?.id
    if (!userId) return

    try {
      if (!formData.name || formData.amount <= 0 || !formData.dueDate) {
        toast({
          title: "Invalid input",
          description: "Please fill in all required fields with valid values.",
          variant: "destructive",
        })
        return
      }

      const newBill: Bill = {
        id: `bill_${Date.now()}`,
        name: formData.name,
        amount: formData.amount,
        dueDate: formData.dueDate,
        category: formData.category,
        frequency: formData.frequency,
        isPaid: false,
        autoPayEnabled: formData.autoPayEnabled,
        reminderDays: formData.reminderDays,
        notes: formData.notes,
        userId,
        createdAt: new Date().toISOString(),
      }

      const updatedBills = [...bills, newBill]
      setBills(updatedBills)
      await saveBills(updatedBills)

      toast({
        title: "Bill added",
        description: `Added ${formData.name} to your bills`,
      })

      resetForm()
      setIsAddDialogOpen(false)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add bill. Please try again.",
        variant: "destructive",
      })
    }
  }

  // Update an existing bill
  const updateBill = async () => {
    if (!user || !selectedBill) return

    try {
      if (!formData.name || formData.amount <= 0 || !formData.dueDate) {
        toast({
          title: "Invalid input",
          description: "Please fill in all required fields with valid values.",
          variant: "destructive",
        })
        return
      }

      const updatedBills = bills.map((bill) =>
        bill.id === selectedBill.id
          ? {
              ...bill,
              name: formData.name,
              amount: formData.amount,
              dueDate: formData.dueDate,
              category: formData.category,
              frequency: formData.frequency,
              autoPayEnabled: formData.autoPayEnabled,
              reminderDays: formData.reminderDays,
              notes: formData.notes,
            }
          : bill,
      )

      setBills(updatedBills)
      await saveBills(updatedBills)

      toast({
        title: "Bill updated",
        description: `Updated ${formData.name} details`,
      })

      setSelectedBill(null)
      setIsEditDialogOpen(false)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update bill. Please try again.",
        variant: "destructive",
      })
    }
  }

  // Delete a bill
  const deleteBill = async () => {
    if (!user || !selectedBill) return

    try {
      const updatedBills = bills.filter((bill) => bill.id !== selectedBill.id)
      setBills(updatedBills)
      await saveBills(updatedBills)

      toast({
        title: "Bill deleted",
        description: `Removed ${selectedBill.name} from your bills`,
      })

      setSelectedBill(null)
      setIsDeleteDialogOpen(false)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete bill. Please try again.",
        variant: "destructive",
      })
    }
  }

  // Toggle paid status
  const togglePaidStatus = async (id: string) => {
    if (!user) return

    try {
      const target = bills.find((b) => b.id === id)
      const updatedBills = bills.map((bill) => (bill.id === id ? { ...bill, isPaid: !bill.isPaid } : bill))

      setBills(updatedBills)
      await saveBills(updatedBills)

      toast({
        title: target?.isPaid ? "Bill marked as unpaid" : "Bill marked as paid",
        description: `${target?.name} has been ${target?.isPaid ? "marked as unpaid" : "marked as paid"}`,
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update bill status. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleEditClick = (bill: Bill) => {
    setSelectedBill(bill)
    setFormData({
      name: bill.name,
      amount: bill.amount,
      dueDate: bill.dueDate,
      category: bill.category,
      frequency: bill.frequency,
      autoPayEnabled: bill.autoPayEnabled,
      reminderDays: bill.reminderDays,
      notes: bill.notes || "",
    })
    setIsEditDialogOpen(true)
  }

  const handleDeleteClick = (bill: Bill) => {
    setSelectedBill(bill)
    setIsDeleteDialogOpen(true)
  }

  const resetForm = () => {
    setFormData({
      name: "",
      amount: 0,
      dueDate: new Date().toISOString().split("T")[0],
      category: "utilities",
      frequency: "monthly",
      autoPayEnabled: false,
      reminderDays: 3,
      notes: "",
    })
  }

  const formatCategory = (category: string): string => {
    switch (category) {
      case "utilities":
        return "Utilities"
      case "rent":
        return "Rent/Mortgage"
      case "insurance":
        return "Insurance"
      case "subscription":
        return "Subscription"
      case "credit_card":
        return "Credit Card"
      case "loan":
        return "Loan"
      case "phone":
        return "Phone"
      case "internet":
        return "Internet"
      case "other":
        return "Other"
      default:
        return category
    }
  }

  const formatFrequency = (frequency: Bill["frequency"]): string => {
    switch (frequency) {
      case "one-time":
        return "One-time"
      case "weekly":
        return "Weekly"
      case "monthly":
        return "Monthly"
      case "quarterly":
        return "Quarterly"
      case "yearly":
        return "Yearly"
    }
  }

  const getBillStatus = (bill: Bill): "paid" | "due" | "upcoming" | "overdue" => {
    if (bill.isPaid) return "paid"

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const dueDate = new Date(bill.dueDate)
    dueDate.setHours(0, 0, 0, 0)

    const diffDays = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

    if (diffDays < 0) return "overdue"
    if (diffDays === 0) return "due"
    return "upcoming"
  }

  const filteredBills = bills.filter((bill) => {
    if (filterStatus === "all") return true
    const status = getBillStatus(bill)
    if (filterStatus === "paid") return status === "paid"
    if (filterStatus === "due") return status === "due" || status === "overdue"
    if (filterStatus === "upcoming") return status === "upcoming"
    return true
  })

  const sortedBills = [...filteredBills].sort((a, b) => {
    if (a.isPaid !== b.isPaid) return a.isPaid ? 1 : -1
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
  })

  const totalDueThisMonth = bills
    .filter((bill) => {
      if (bill.isPaid) return false
      const dueDate = new Date(bill.dueDate)
      const today = new Date()
      return dueDate.getMonth() === today.getMonth() && dueDate.getFullYear() === today.getFullYear()
    })
    .reduce((sum, bill) => sum + bill.amount, 0)

  const statCards = [
    {
      title: t("bills.dueMonth"),
      value: formatCurrency(totalDueThisMonth),
      description: t("bills.dueMonthDesc"),
      gradient: "from-violet-500 to-fuchsia-600",
      glow: "shadow-violet-500/30",
      valueClass: "",
    },
    {
      title: t("bills.upcoming"),
      value: String(bills.filter((b) => getBillStatus(b) === "upcoming").length),
      description: t("bills.upcomingDesc"),
      gradient: "from-cyan-500 to-blue-600",
      glow: "shadow-cyan-500/30",
      valueClass: "",
    },
    {
      title: t("bills.overdue"),
      value: String(bills.filter((b) => getBillStatus(b) === "overdue").length),
      description: t("bills.overdueDesc"),
      gradient: "from-rose-500 to-red-600",
      glow: "shadow-rose-500/30",
      valueClass: "text-rose-500",
    },
  ]

  return (
    <Card className={glassCard}>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
              <Clock className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg font-black">{t("bills.title")}</CardTitle>
              <CardDescription>{t("bills.desc")}</CardDescription>
            </div>
          </div>
          <Button
            onClick={() => setIsAddDialogOpen(true)}
            disabled={!user}
            className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
          >
            <Plus className="mr-2 h-4 w-4" />
            {t("bills.add")}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex h-40 items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-violet-500" />
            <span className="ml-2">{t("bills.loading")}</span>
          </div>
        ) : bills.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
              <Clock className="h-7 w-7 text-white" />
            </div>
            <h3 className="mb-2 text-lg font-bold">{t("bills.emptyTitle")}</h3>
            <p className="mb-6 max-w-md text-sm text-muted-foreground">{t("bills.emptyDesc")}</p>
            <Button
              onClick={() => setIsAddDialogOpen(true)}
              disabled={!user}
              className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-6 text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
            >
              <Plus className="mr-2 h-4 w-4" />
              {t("bills.addFirst")}
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-3 md:grid-cols-3">
              {statCards.map((stat) => (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-border/60 bg-background/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{stat.title}</span>
                    <div className={`h-7 w-7 rounded-lg bg-gradient-to-br ${stat.gradient} shadow-lg ${stat.glow}`} />
                  </div>
                  <div className={`mt-2 text-2xl font-black ${stat.valueClass}`}>{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.description}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <Select
                value={filterStatus}
                onValueChange={(value: "all" | "due" | "paid" | "upcoming") => setFilterStatus(value)}
              >
                <SelectTrigger className="w-[180px] rounded-full bg-background/60">
                  <SelectValue placeholder={t("bills.filterAll")} />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="all">{t("bills.filterAll")}</SelectItem>
                  <SelectItem value="due">{t("bills.filterDue")}</SelectItem>
                  <SelectItem value="upcoming">{t("bills.filterUpcoming")}</SelectItem>
                  <SelectItem value="paid">{t("bills.filterPaid")}</SelectItem>
                </SelectContent>
              </Select>
              <span className="rounded-full border border-border/60 bg-background/60 px-3 py-1 text-xs font-medium">
                {sortedBills.length} bill{sortedBills.length !== 1 ? "s" : ""}
                {filterStatus !== "all" && ` (${filterStatus})`}
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border/60">
              <div className="max-h-96 overflow-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="w-[50px]">Status</TableHead>
                      <TableHead className="font-bold">{t("bills.colName")}</TableHead>
                      <TableHead className="font-bold">{t("bills.colCategory")}</TableHead>
                      <TableHead className="font-bold">{t("bills.colDue")}</TableHead>
                      <TableHead className="text-right font-bold">{t("bills.colAmount")}</TableHead>
                      <TableHead className="font-bold">{t("bills.colFrequency")}</TableHead>
                      <TableHead className="text-right font-bold">{t("bills.colActions")}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sortedBills.map((bill) => {
                      const status = getBillStatus(bill)

                      return (
                        <TableRow key={bill.id} className="transition-colors hover:bg-violet-500/5">
                          <TableCell>
                            <div className="flex items-center">
                              <Checkbox
                                checked={bill.isPaid}
                                onCheckedChange={() => togglePaidStatus(bill.id)}
                                aria-label={bill.isPaid ? "Mark as unpaid" : "Mark as paid"}
                                className="cursor-pointer"
                              />
                              {status === "overdue" && <AlertCircle className="ml-2 h-4 w-4 text-rose-500" />}
                              {status === "due" && <AlertCircle className="ml-2 h-4 w-4 text-amber-500" />}
                              {status === "paid" && <CheckCircle2 className="ml-2 h-4 w-4 text-emerald-500" />}
                            </div>
                          </TableCell>
                          <TableCell className="font-medium">{bill.name}</TableCell>
                          <TableCell>
                            <span className="inline-flex rounded-full border border-violet-400/40 bg-violet-500/10 px-2.5 py-0.5 text-xs font-medium text-violet-600 dark:text-violet-300">
                              {formatCategory(bill.category)}
                            </span>
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            {new Date(bill.dueDate).toLocaleDateString()}
                            {status === "overdue" && (
                              <span className="ml-2 text-xs font-semibold text-rose-500">{t("bills.overdueTag")}</span>
                            )}
                            {status === "due" && (
                              <span className="ml-2 text-xs font-semibold text-amber-500">{t("bills.dueToday")}</span>
                            )}
                          </TableCell>
                          <TableCell className="text-right font-bold">{formatCurrency(bill.amount)}</TableCell>
                          <TableCell>{formatFrequency(bill.frequency)}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEditClick(bill)}
                                className="h-8 w-8 rounded-full p-0 text-cyan-500 hover:bg-cyan-500/10"
                              >
                                <Edit className="h-4 w-4" />
                                <span className="sr-only">Edit</span>
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteClick(bill)}
                                className="h-8 w-8 rounded-full p-0 text-rose-500 hover:bg-rose-500/10"
                              >
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">Delete</span>
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="text-sm text-muted-foreground">
        <div className="flex items-center">
          <Clock className="mr-2 h-4 w-4" />
          <span>{t("bills.sortedNote")}</span>
        </div>
      </CardFooter>

      {/* Add Bill Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="rounded-3xl border-border/60 bg-background/80 shadow-2xl shadow-violet-500/10 backdrop-blur-xl sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black tracking-tight">
              Add{" "}
              <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">Bill</span>
            </DialogTitle>
            <DialogDescription>
              Add a new bill or payment to track. You'll receive reminders before it's due.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Bill Name
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter bill name"
                className="col-span-3 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="amount" className="text-right">
                Amount
              </Label>
              <div className="col-span-3 flex items-center">
                <span className="mr-2">₹</span>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.amount || ""}
                  onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
                  placeholder="0.00"
                  className="rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="dueDate" className="text-right">
                Due Date
              </Label>
              <div className="col-span-3">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start rounded-xl text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.dueDate ? format(new Date(formData.dueDate), "PPP") : "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto rounded-2xl p-0">
                    <Calendar
                      mode="single"
                      selected={formData.dueDate ? new Date(formData.dueDate) : undefined}
                      onSelect={(date) =>
                        setFormData({ ...formData, dueDate: date ? date.toISOString().split("T")[0] : "" })
                      }
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">
                Category
              </Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger id="category" className="col-span-3 rounded-xl">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="utilities">Utilities</SelectItem>
                  <SelectItem value="rent">Rent/Mortgage</SelectItem>
                  <SelectItem value="insurance">Insurance</SelectItem>
                  <SelectItem value="subscription">Subscription</SelectItem>
                  <SelectItem value="credit_card">Credit Card</SelectItem>
                  <SelectItem value="loan">Loan</SelectItem>
                  <SelectItem value="phone">Phone</SelectItem>
                  <SelectItem value="internet">Internet</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="frequency" className="text-right">
                Frequency
              </Label>
              <Select
                value={formData.frequency}
                onValueChange={(value: Bill["frequency"]) => setFormData({ ...formData, frequency: value })}
              >
                <SelectTrigger id="frequency" className="col-span-3 rounded-xl">
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="one-time">One-time</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="reminderDays" className="text-right">
                Reminder
              </Label>
              <div className="col-span-3 flex items-center gap-2">
                <Input
                  id="reminderDays"
                  type="number"
                  min="0"
                  max="30"
                  value={formData.reminderDays}
                  onChange={(e) => setFormData({ ...formData, reminderDays: Number(e.target.value) })}
                  className="w-20 rounded-xl"
                />
                <span className="text-sm text-muted-foreground">days before due date</span>
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="autopay" className="text-right">
                Auto Pay
              </Label>
              <div className="col-span-3 flex items-center gap-2">
                <Checkbox
                  id="autopay"
                  checked={formData.autoPayEnabled}
                  onCheckedChange={(checked) => setFormData({ ...formData, autoPayEnabled: !!checked })}
                />
                <Label htmlFor="autopay" className="text-sm font-normal">
                  This bill is paid automatically
                </Label>
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="notes" className="text-right">
                Notes
              </Label>
              <Input
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Optional notes"
                className="col-span-3 rounded-xl"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)} className="rounded-full">
              Cancel
            </Button>
            <Button
              onClick={addBill}
              className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
            >
              Add Bill
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Bill Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="rounded-3xl border-border/60 bg-background/80 shadow-2xl shadow-violet-500/10 backdrop-blur-xl sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black tracking-tight">
              Edit{" "}
              <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">Bill</span>
            </DialogTitle>
            <DialogDescription>Update the details of your bill or payment.</DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-name" className="text-right">
                Bill Name
              </Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Electricity Bill"
                className="col-span-3 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-amount" className="text-right">
                Amount
              </Label>
              <div className="col-span-3 flex items-center">
                <span className="mr-2">$</span>
                <Input
                  id="edit-amount"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.amount || ""}
                  onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
                  placeholder="0.00"
                  className="rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-dueDate" className="text-right">
                Due Date
              </Label>
              <div className="col-span-3">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start rounded-xl text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.dueDate ? format(new Date(formData.dueDate), "PPP") : "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto rounded-2xl p-0">
                    <Calendar
                      mode="single"
                      selected={formData.dueDate ? new Date(formData.dueDate) : undefined}
                      onSelect={(date) =>
                        setFormData({ ...formData, dueDate: date ? date.toISOString().split("T")[0] : "" })
                      }
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-category" className="text-right">
                Category
              </Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger id="edit-category" className="col-span-3 rounded-xl">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="utilities">Utilities</SelectItem>
                  <SelectItem value="rent">Rent/Mortgage</SelectItem>
                  <SelectItem value="insurance">Insurance</SelectItem>
                  <SelectItem value="subscription">Subscription</SelectItem>
                  <SelectItem value="credit_card">Credit Card</SelectItem>
                  <SelectItem value="loan">Loan</SelectItem>
                  <SelectItem value="phone">Phone</SelectItem>
                  <SelectItem value="internet">Internet</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-frequency" className="text-right">
                Frequency
              </Label>
              <Select
                value={formData.frequency}
                onValueChange={(value: Bill["frequency"]) => setFormData({ ...formData, frequency: value })}
              >
                <SelectTrigger id="edit-frequency" className="col-span-3 rounded-xl">
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="one-time">One-time</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-reminderDays" className="text-right">
                Reminder
              </Label>
              <div className="col-span-3 flex items-center gap-2">
                <Input
                  id="edit-reminderDays"
                  type="number"
                  min="0"
                  max="30"
                  value={formData.reminderDays}
                  onChange={(e) => setFormData({ ...formData, reminderDays: Number(e.target.value) })}
                  className="w-20 rounded-xl"
                />
                <span className="text-sm text-muted-foreground">days before due date</span>
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-autopay" className="text-right">
                Auto Pay
              </Label>
              <div className="col-span-3 flex items-center gap-2">
                <Checkbox
                  id="edit-autopay"
                  checked={formData.autoPayEnabled}
                  onCheckedChange={(checked) => setFormData({ ...formData, autoPayEnabled: !!checked })}
                />
                <Label htmlFor="edit-autopay" className="text-sm font-normal">
                  This bill is paid automatically
                </Label>
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-notes" className="text-right">
                Notes
              </Label>
              <Input
                id="edit-notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Optional notes"
                className="col-span-3 rounded-xl"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)} className="rounded-full">
              Cancel
            </Button>
            <Button
              onClick={updateBill}
              className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
            >
              Update Bill
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent className="rounded-3xl border-border/60 bg-background/80 backdrop-blur-xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-black tracking-tight">Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the bill {selectedBill?.name} from your reminders. This action cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-full">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={deleteBill}
              className="rounded-full bg-gradient-to-r from-rose-500 to-red-600 text-white hover:opacity-90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  )
}