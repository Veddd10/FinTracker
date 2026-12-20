"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  calculateGST,
  formatIndianCurrency,
  type GSTCalculationResult,
  type GSTRate,
  GST_RATES,
  HSN_CODES,
  type TransactionType,
} from "@/lib/gst-utils"

export function GSTCalculator() {
  const [baseAmount, setBaseAmount] = useState<number>(1000)
  const [gstRate, setGstRate] = useState<GSTRate>(18)
  const [transactionType, setTransactionType] = useState<TransactionType>("intra-state")
  const [isReverseCharge, setIsReverseCharge] = useState<boolean>(false)
  const [selectedHSNCode, setSelectedHSNCode] = useState<string>("")
  const [result, setResult] = useState<GSTCalculationResult | null>(null)
  const [activeTab, setActiveTab] = useState<string>("calculator")

  const handleCalculate = () => {
    const calculationResult = calculateGST(baseAmount, gstRate, transactionType, isReverseCharge)

    setResult({
      ...calculationResult,
      hsnCode: selectedHSNCode,
    })
  }

  const handleHSNCodeChange = (code: string) => {
    setSelectedHSNCode(code)
    const hsnItem = HSN_CODES.find((item) => item.code === code)
    if (hsnItem) {
      setGstRate(hsnItem.defaultRate)
    }
  }

  const handleBaseAmountChange = (value: string) => {
    const numValue = Number.parseFloat(value)
    if (!isNaN(numValue) && numValue >= 0) {
      setBaseAmount(numValue)
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>GST Calculator</CardTitle>
        <CardDescription>Calculate GST for your business transactions</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="calculator">Calculator</TabsTrigger>
            <TabsTrigger value="invoice">Invoice Generator</TabsTrigger>
            <TabsTrigger value="returns">GST Returns</TabsTrigger>
          </TabsList>

          <TabsContent value="calculator" className="space-y-4 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="baseAmount">Base Amount (₹)</Label>
                <Input
                  id="baseAmount"
                  type="number"
                  min="0"
                  step="0.01"
                  value={baseAmount}
                  onChange={(e) => handleBaseAmountChange(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gstRate">GST Rate (%)</Label>
                <Select
                  value={gstRate.toString()}
                  onValueChange={(value) => setGstRate(Number.parseInt(value) as GSTRate)}
                >
                  <SelectTrigger id="gstRate">
                    <SelectValue placeholder="Select GST Rate" />
                  </SelectTrigger>
                  <SelectContent>
                    {GST_RATES.map((rate) => (
                      <SelectItem key={rate} value={rate.toString()}>
                        {rate}%
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="transactionType">Transaction Type</Label>
                <Select value={transactionType} onValueChange={(value) => setTransactionType(value as TransactionType)}>
                  <SelectTrigger id="transactionType">
                    <SelectValue placeholder="Select Transaction Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="intra-state">Intra-State (Within State)</SelectItem>
                    <SelectItem value="inter-state">Inter-State (Between States)</SelectItem>
                    <SelectItem value="export">Export</SelectItem>
                    <SelectItem value="import">Import</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="hsnCode">HSN/SAC Code</Label>
                <Select value={selectedHSNCode} onValueChange={handleHSNCodeChange}>
                  <SelectTrigger id="hsnCode">
                    <SelectValue placeholder="Select HSN/SAC Code" />
                  </SelectTrigger>
                  <SelectContent>
                    {HSN_CODES.map((item) => (
                      <SelectItem key={item.code} value={item.code}>
                        {item.code} - {item.description} ({item.defaultRate}%)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2 col-span-1 md:col-span-2">
                <Checkbox
                  id="reverseCharge"
                  checked={isReverseCharge}
                  onCheckedChange={(checked) => setIsReverseCharge(checked as boolean)}
                />
                <Label htmlFor="reverseCharge">Reverse Charge Mechanism Applicable</Label>
              </div>
            </div>

            <Button onClick={handleCalculate} className="w-full">
              Calculate GST
            </Button>

            {result && (
              <Card className="mt-4">
                <CardHeader>
                  <CardTitle>GST Calculation Result</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="font-medium">Base Amount:</div>
                    <div>{formatIndianCurrency(result.baseAmount)}</div>

                    {result.transactionType === "intra-state" ? (
                      <>
                        <div className="font-medium">CGST ({gstRate / 2}%):</div>
                        <div>{formatIndianCurrency(result.cgst)}</div>

                        <div className="font-medium">SGST ({gstRate / 2}%):</div>
                        <div>{formatIndianCurrency(result.sgst)}</div>
                      </>
                    ) : (
                      <>
                        <div className="font-medium">IGST ({gstRate}%):</div>
                        <div>{formatIndianCurrency(result.igst)}</div>
                      </>
                    )}

                    <div className="font-medium">Total GST:</div>
                    <div>{formatIndianCurrency(result.totalGST)}</div>

                    <div className="font-medium">Total Amount:</div>
                    <div className="font-bold">{formatIndianCurrency(result.totalAmount)}</div>

                    {result.hsnCode && (
                      <>
                        <div className="font-medium">HSN/SAC Code:</div>
                        <div>{result.hsnCode}</div>
                      </>
                    )}

                    {result.isReverseCharge && (
                      <div className="col-span-2 mt-2 text-amber-600">
                        Note: Reverse Charge Mechanism is applicable. Recipient is liable to pay GST.
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="invoice" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle>GST Invoice Generator</CardTitle>
                <CardDescription>Generate GST-compliant invoices for your business</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-4">
                    The invoice generator allows you to create GST-compliant invoices with proper CGST, SGST, and IGST
                    breakup.
                  </p>
                  <Button>Coming Soon</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="returns" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle>GST Returns Assistant</CardTitle>
                <CardDescription>Prepare data for your GSTR-1 and GSTR-3B filings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-4">
                    The GST returns assistant helps you organize your sales and purchase data for easy GST return
                    filing.
                  </p>
                  <Button>Coming Soon</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex flex-col items-start">
        <p className="text-sm text-muted-foreground">
          Note: This calculator is for estimation purposes only. Please consult with a tax professional for specific
          advice.
        </p>
      </CardFooter>
    </Card>
  )
}
