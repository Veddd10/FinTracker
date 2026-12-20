"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useLanguage } from "@/lib/language-context"
import {
  Smartphone,
  CreditCard,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  Wallet,
  Building2,
  QrCode,
  Shield,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react"

interface PaymentMethod {
  id: string
  name: string
  type: "upi" | "wallet" | "bank" | "card"
  provider: string
  accountNumber?: string
  balance: number
  isActive: boolean
  icon: React.ReactNode
}

interface Transaction {
  id: string
  type: "sent" | "received"
  amount: number
  description: string
  paymentMethod: string
  recipient?: string
  sender?: string
  status: "completed" | "pending" | "failed"
  timestamp: string
  transactionId: string
}

export function PaymentTracker() {
  const { language, t } = useLanguage()

  // Sample payment methods so the dropdown has options to select
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: "1",
      name: "Google Pay",
      type: "upi",
      provider: "Google",
      balance: 0,
      isActive: true,
      icon: <Smartphone className="h-5 w-5 text-blue-600" />,
    },
    {
      id: "2",
      name: "Paytm Wallet",
      type: "wallet",
      provider: "Paytm",
      balance: 0,
      isActive: true,
      icon: <Wallet className="h-5 w-5 text-blue-500" />,
    },
    {
      id: "3",
      name: "HDFC Bank",
      type: "bank",
      provider: "HDFC",
      accountNumber: "****1234",
      balance: 0,
      isActive: true,
      icon: <Building2 className="h-5 w-5 text-red-600" />,
    },
  ])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [isAddingPayment, setIsAddingPayment] = useState(false)
  const [selectedMethod, setSelectedMethod] = useState<string>("")
  const [amount, setAmount] = useState<string>("")
  const [description, setDescription] = useState<string>("")
  const [recipient, setRecipient] = useState<string>("")

  // Numbers and dates follow the chosen language (Hindi uses the Indian locale)
  const locale = language === "hi" ? "hi-IN" : "en-IN"

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount)
  }

  const formatDateTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleString(locale, {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-emerald-500" />
      case "pending":
        return <Clock className="h-4 w-4 text-amber-500" />
      case "failed":
        return <XCircle className="h-4 w-4 text-rose-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "completed":
        return t("pay.statusCompleted")
      case "pending":
        return t("pay.statusPending")
      case "failed":
        return t("pay.statusFailed")
      default:
        return t("pay.statusUnknown")
    }
  }

  const getStatusBadge = (status: string) => {
    const label = getStatusLabel(status)

    switch (status) {
      case "completed":
        return (
          <span className="inline-flex rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-300">
            {label}
          </span>
        )
      case "pending":
        return (
          <span className="inline-flex rounded-full border border-amber-400/40 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-300">
            {label}
          </span>
        )
      case "failed":
        return (
          <span className="inline-flex rounded-full border border-rose-400/40 bg-rose-500/10 px-2.5 py-0.5 text-xs font-medium text-rose-600 dark:text-rose-300">
            {label}
          </span>
        )
      default:
        return (
          <span className="inline-flex rounded-full border border-border/60 px-2.5 py-0.5 text-xs font-medium">
            {label}
          </span>
        )
    }
  }

  const getTypeLabel = (type: PaymentMethod["type"]) => t(`pay.kind.${type}`)

  const getTotalBalance = () => {
    return paymentMethods.reduce((total, method) => total + method.balance, 0)
  }

  const handleAddTransaction = () => {
    if (!selectedMethod || !amount || !description) return

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: "sent",
      amount: Number.parseFloat(amount),
      description,
      paymentMethod: selectedMethod,
      recipient,
      status: "completed",
      timestamp: new Date().toISOString(),
      transactionId: `TXN${Date.now()}`,
    }

    setTransactions([newTransaction, ...transactions])
    setAmount("")
    setDescription("")
    setRecipient("")
    setIsAddingPayment(false)
  }

  const glassCard = "rounded-3xl border-border/60 bg-background/70 shadow-lg shadow-violet-500/5 backdrop-blur-md"

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
            <Smartphone className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-3xl font-black tracking-tight">
            {t("pay.title")}{" "}
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
              {t("pay.titleHighlight")}
            </span>
          </h1>
        </div>
        <Dialog open={isAddingPayment} onOpenChange={setIsAddingPayment}>
          <DialogTrigger asChild>
            <Button className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 font-semibold text-white shadow-lg shadow-violet-500/30 hover:opacity-90">
              <Plus className="mr-2 h-4 w-4" />
              {t("pay.addTransaction")}
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-3xl border-border/60 bg-background/80 shadow-2xl shadow-violet-500/10 backdrop-blur-xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black tracking-tight">
                {t("pay.addNew")}{" "}
                <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
                  {t("pay.transaction")}
                </span>
              </DialogTitle>
              <DialogDescription>{t("pay.recordDesc")}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="paymentMethod">{t("pay.paymentMethod")}</Label>
                <Select value={selectedMethod} onValueChange={setSelectedMethod}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder={t("pay.selectMethod")} />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {paymentMethods.map((method) => (
                      <SelectItem key={method.id} value={method.name}>
                        <div className="flex items-center space-x-2">
                          {method.icon}
                          <span>{method.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="amount">{t("pay.amount")}</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder={t("pay.enterAmount")}
                  className="rounded-xl"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="description">{t("pay.description")}</Label>
                <Input
                  id="description"
                  placeholder={t("pay.descPlaceholder")}
                  className="rounded-xl"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="recipient">{t("pay.recipientOptional")}</Label>
                <Input
                  id="recipient"
                  placeholder={t("pay.recipientPlaceholder")}
                  className="rounded-xl"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                />
              </div>
              <Button
                onClick={handleAddTransaction}
                className="w-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/30 hover:opacity-90"
              >
                {t("pay.addTransaction")}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Payment Methods Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className={`md:col-span-2 lg:col-span-1 ${glassCard} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/30">
                <Wallet className="h-4 w-4 text-white" />
              </div>
              {t("pay.totalBalance")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gradient-to-r from-emerald-500 to-green-600 bg-clip-text text-3xl font-black text-transparent">
              {formatCurrency(getTotalBalance())}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {t("pay.acrossMethods").replace("{count}", String(paymentMethods.length))}
            </p>
          </CardContent>
        </Card>

        <Card className={`md:col-span-2 ${glassCard}`}>
          <CardHeader>
            <CardTitle>{t("pay.paymentMethods")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {paymentMethods.slice(0, 3).map((method) => (
                <div
                  key={method.id}
                  className="flex items-center justify-between rounded-2xl border border-border/60 bg-background/50 p-3 transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-center space-x-3">
                    {method.icon}
                    <div>
                      <div className="font-medium">{method.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {method.accountNumber && `${method.accountNumber}`}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">{formatCurrency(method.balance)}</div>
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                        method.isActive
                          ? "bg-gradient-to-r from-violet-500 to-cyan-500 text-white"
                          : "border border-border/60 text-muted-foreground"
                      }`}
                    >
                      {method.isActive ? t("pay.active") : t("pay.inactive")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed View */}
      <Tabs defaultValue="transactions" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 rounded-full bg-background/70 p-1 backdrop-blur-md">
          <TabsTrigger value="transactions" className="rounded-full">
            {t("pay.tabRecent")}
          </TabsTrigger>
          <TabsTrigger value="methods" className="rounded-full">
            {t("pay.tabAllMethods")}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="transactions">
          <Card className={glassCard}>
            <CardHeader>
              <CardTitle>{t("pay.historyTitle")}</CardTitle>
              <CardDescription>{t("pay.historyDesc")}</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px]">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="font-bold">{t("pay.colTransaction")}</TableHead>
                      <TableHead className="font-bold">{t("pay.amount")}</TableHead>
                      <TableHead className="font-bold">{t("pay.colMethod")}</TableHead>
                      <TableHead className="font-bold">{t("pay.colStatus")}</TableHead>
                      <TableHead className="font-bold">{t("pay.colDate")}</TableHead>
                      <TableHead className="font-bold">{t("pay.colId")}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((transaction) => (
                      <TableRow key={transaction.id} className="transition-colors hover:bg-violet-500/5">
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {transaction.type === "sent" ? (
                              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-red-600 shadow-md shadow-rose-500/30">
                                <ArrowUpRight className="h-4 w-4 text-white" />
                              </div>
                            ) : (
                              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-md shadow-emerald-500/30">
                                <ArrowDownLeft className="h-4 w-4 text-white" />
                              </div>
                            )}
                            <div>
                              <div className="font-medium">{transaction.description}</div>
                              <div className="text-sm text-muted-foreground">
                                {transaction.type === "sent"
                                  ? t("pay.to").replace("{name}", transaction.recipient ?? "")
                                  : t("pay.from").replace("{name}", transaction.sender ?? "")}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span
                            className={`font-black ${transaction.type === "sent" ? "text-rose-500" : "text-emerald-500"}`}
                          >
                            {transaction.type === "sent" ? "-" : "+"}
                            {formatCurrency(transaction.amount)}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {paymentMethods.find((m) => m.name === transaction.paymentMethod)?.icon}
                            <span>{transaction.paymentMethod}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(transaction.status)}
                            {getStatusBadge(transaction.status)}
                          </div>
                        </TableCell>
                        <TableCell>{formatDateTime(transaction.timestamp)}</TableCell>
                        <TableCell className="font-mono text-xs">{transaction.transactionId}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="methods">
          <Card className={glassCard}>
            <CardHeader>
              <CardTitle>{t("pay.paymentMethods")}</CardTitle>
              <CardDescription>{t("pay.methodsDesc")}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {paymentMethods.map((method) => (
                  <Card
                    key={method.id}
                    className="rounded-2xl border-border/60 bg-background/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <CardContent className="p-4">
                      <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          {method.icon}
                          <div>
                            <div className="font-semibold">{method.name}</div>
                            <div className="text-sm text-muted-foreground">{method.provider}</div>
                          </div>
                        </div>
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                            method.isActive
                              ? "bg-gradient-to-r from-violet-500 to-cyan-500 text-white"
                              : "border border-border/60 text-muted-foreground"
                          }`}
                        >
                          {method.isActive ? t("pay.active") : t("pay.inactive")}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">{t("pay.balanceLabel")}</span>
                          <span className="font-bold">{formatCurrency(method.balance)}</span>
                        </div>
                        {method.accountNumber && (
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">{t("pay.accountLabel")}</span>
                            <span className="font-mono text-sm">{method.accountNumber}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">{t("pay.typeLabel")}</span>
                          <span className="inline-flex rounded-full border border-border/60 px-2 py-0.5 text-xs">
                            {getTypeLabel(method.type)}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 rounded-full bg-transparent hover:bg-violet-500/10"
                        >
                          <QrCode className="mr-1 h-3 w-3 text-violet-500" />
                          {t("pay.qrCode")}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 rounded-full bg-transparent hover:bg-cyan-500/10"
                        >
                          <Shield className="mr-1 h-3 w-3 text-cyan-500" />
                          {t("pay.security")}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className={`${glassCard} transition-all duration-300 hover:-translate-y-1`}>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-red-600 shadow-lg shadow-rose-500/30">
                <ArrowUpRight className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">{t("pay.totalSent")}</div>
                <div className="font-black text-rose-500">
                  {formatCurrency(transactions.filter((t) => t.type === "sent").reduce((sum, t) => sum + t.amount, 0))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={`${glassCard} transition-all duration-300 hover:-translate-y-1`}>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/30">
                <ArrowDownLeft className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">{t("pay.totalReceived")}</div>
                <div className="font-black text-emerald-500">
                  {formatCurrency(
                    transactions.filter((t) => t.type === "received").reduce((sum, t) => sum + t.amount, 0),
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={`${glassCard} transition-all duration-300 hover:-translate-y-1`}>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/30">
                <Clock className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">{t("pay.statusPending")}</div>
                <div className="font-black">
                  {t("pay.transactionsCount").replace(
                    "{count}",
                    String(transactions.filter((t) => t.status === "pending").length),
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={`${glassCard} transition-all duration-300 hover:-translate-y-1`}>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
                <CheckCircle className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">{t("pay.successRate")}</div>
                <div className="font-black">
                  {transactions.length === 0
                    ? "0.0"
                    : ((transactions.filter((t) => t.status === "completed").length / transactions.length) * 100).toFixed(1)}
                  %
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}