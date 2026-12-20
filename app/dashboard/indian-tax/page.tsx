"use client"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import IndianTaxCalculator from "@/components/indian-tax-calculator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calculator, FileText, Calendar } from "lucide-react"

export default function IndianTaxPage() {
  return (
    <DashboardShell>
      <DashboardHeader
        heading="Indian Tax Reports"
        text="Calculate and plan your taxes according to Indian tax regulations"
      />

      <Tabs defaultValue="calculator" className="space-y-4">
        <TabsList>
          <TabsTrigger value="calculator">
            <Calculator className="mr-2 h-4 w-4" />
            Tax Calculator
          </TabsTrigger>
          <TabsTrigger value="guide">
            <FileText className="mr-2 h-4 w-4" />
            Tax Guide
          </TabsTrigger>
          <TabsTrigger value="calendar">
            <Calendar className="mr-2 h-4 w-4" />
            Tax Calendar
          </TabsTrigger>
        </TabsList>

        <TabsContent value="calculator">
          <IndianTaxCalculator />
        </TabsContent>

        <TabsContent value="guide">
          <Card>
            <CardHeader>
              <CardTitle>Indian Income Tax Guide</CardTitle>
              <CardDescription>Essential information about Indian income tax regulations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg font-medium">Tax Regimes in India</h3>
                <p>
                  India currently has two tax regimes - the Old Tax Regime and the New Tax Regime. Taxpayers can choose
                  which regime to follow for each financial year.
                </p>

                <h4 className="font-medium mt-3">Old Tax Regime</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Higher tax rates but allows for various deductions and exemptions</li>
                  <li>Suitable for those with significant investments in tax-saving instruments</li>
                  <li>Allows deductions under sections like 80C, 80D, 24(b), etc.</li>
                </ul>

                <h4 className="font-medium mt-3">New Tax Regime</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Lower tax rates but most deductions and exemptions are not available</li>
                  <li>Suitable for those with limited tax-saving investments or those who prefer simplicity</li>
                  <li>Has more tax slabs with lower rates for certain income brackets</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-medium">Important Deductions</h3>

                <h4 className="font-medium mt-3">Section 80C (₹1,50,000)</h4>
                <p>Investments and expenses that qualify for deduction under Section 80C include:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Employee Provident Fund (EPF) contributions</li>
                  <li>Public Provident Fund (PPF)</li>
                  <li>Equity Linked Savings Scheme (ELSS)</li>
                  <li>Life Insurance Premium</li>
                  <li>National Savings Certificate (NSC)</li>
                  <li>Tax Saving Fixed Deposits (5-year lock-in)</li>
                  <li>Sukanya Samriddhi Account</li>
                  <li>Principal repayment of home loan</li>
                  <li>Tuition fees for children (maximum 2 children)</li>
                </ul>

                <h4 className="font-medium mt-3">Section 80D (Health Insurance)</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Self, spouse, and children: Up to ₹25,000</li>
                  <li>Parents: Up to ₹25,000 (₹50,000 if senior citizens)</li>
                  <li>Preventive health check-up: Up to ₹5,000 (included in the above limits)</li>
                </ul>

                <h4 className="font-medium mt-3">Home Loan Benefits</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Section 24(b): Interest on home loan up to ₹2,00,000 for self-occupied property</li>
                  <li>Section 80C: Principal repayment up to ₹1,50,000 (part of 80C limit)</li>
                  <li>
                    Section 80EEA: Additional interest deduction of ₹1,50,000 for first-time home buyers (specific
                    conditions apply)
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-medium">Capital Gains Taxation</h3>

                <h4 className="font-medium mt-3">Equity Shares and Equity Mutual Funds</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Short Term Capital Gains (STCG): Held for less than 12 months, taxed at 15%</li>
                  <li>
                    Long Term Capital Gains (LTCG): Held for more than 12 months, taxed at 10% for gains exceeding
                    ₹1,00,000
                  </li>
                </ul>

                <h4 className="font-medium mt-3">Debt Mutual Funds and Other Assets</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Short Term Capital Gains (STCG): Held for less than 36 months, taxed as per income tax slab</li>
                  <li>
                    Long Term Capital Gains (LTCG): Held for more than 36 months, taxed at 20% with indexation benefit
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-medium">Important Tax Dates</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    <strong>Advance Tax Payments:</strong> 15th June (15%), 15th September (45%), 15th December (75%),
                    15th March (100%)
                  </li>
                  <li>
                    <strong>TDS Deposit:</strong> 7th of the next month (30th April for March)
                  </li>
                  <li>
                    <strong>TDS Returns:</strong> Quarterly (July 31, October 31, January 31, May 31)
                  </li>
                  <li>
                    <strong>Income Tax Return Filing:</strong> July 31 (non-audit cases), October 31 (audit cases)
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar">
          <Card>
            <CardHeader>
              <CardTitle>Indian Tax Calendar</CardTitle>
              <CardDescription>Important dates and deadlines for Indian taxpayers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Advance Tax Due Dates</h3>
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2">Due Date</th>
                        <th className="text-left py-2">Installment</th>
                        <th className="text-left py-2">Percentage of Tax</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="py-2">June 15</td>
                        <td className="py-2">First</td>
                        <td className="py-2">15% of advance tax</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2">September 15</td>
                        <td className="py-2">Second</td>
                        <td className="py-2">45% of advance tax</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2">December 15</td>
                        <td className="py-2">Third</td>
                        <td className="py-2">75% of advance tax</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2">March 15</td>
                        <td className="py-2">Fourth</td>
                        <td className="py-2">100% of advance tax</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">TDS/TCS Related Due Dates</h3>
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2">Activity</th>
                        <th className="text-left py-2">Due Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="py-2">TDS Payment</td>
                        <td className="py-2">7th of the next month (30th April for March)</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2">TDS Return (Q1: Apr-Jun)</td>
                        <td className="py-2">July 31</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2">TDS Return (Q2: Jul-Sep)</td>
                        <td className="py-2">October 31</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2">TDS Return (Q3: Oct-Dec)</td>
                        <td className="py-2">January 31</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2">TDS Return (Q4: Jan-Mar)</td>
                        <td className="py-2">May 31</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2">Issue of Form 16</td>
                        <td className="py-2">June 15</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Income Tax Return Filing</h3>
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2">Category</th>
                        <th className="text-left py-2">Due Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="py-2">Individuals (non-audit cases)</td>
                        <td className="py-2">July 31</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2">Individuals with audit requirement</td>
                        <td className="py-2">October 31</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2">Transfer Pricing Cases</td>
                        <td className="py-2">November 30</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2">Belated Return</td>
                        <td className="py-2">December 31</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2">Revised Return</td>
                        <td className="py-2">December 31</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
