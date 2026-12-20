"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Chart } from "@/components/ui/chart"
import { useCurrency } from "@/lib/currency-context"
import { useAuth } from "@/lib/auth"
import { toast } from "@/components/ui/use-toast"
import { BarChart4, Building, CircleDollarSign, FileText, LineChart, Plus, Search, Shield, Users } from "lucide-react"

// Sample data for funds
const SAMPLE_FUNDS = [
  {
    id: "fund_1",
    name: "Global Growth Fund",
    type: "Equity",
    aum: 125000000,
    ytdReturn: 12.5,
    oneYearReturn: 15.2,
    threeYearReturn: 42.8,
    fiveYearReturn: 76.5,
    expense: 0.85,
    risk: "High",
    managers: ["John Smith", "Sarah Johnson"],
    inception: "2015-06-15",
  },
  {
    id: "fund_2",
    name: "Income Plus Fund",
    type: "Fixed Income",
    aum: 85000000,
    ytdReturn: 4.2,
    oneYearReturn: 5.8,
    threeYearReturn: 18.5,
    fiveYearReturn: 32.4,
    expense: 0.65,
    risk: "Medium",
    managers: ["Robert Chen"],
    inception: "2012-03-22",
  },
  {
    id: "fund_3",
    name: "Balanced Opportunity Fund",
    type: "Balanced",
    aum: 110000000,
    ytdReturn: 8.7,
    oneYearReturn: 10.5,
    threeYearReturn: 32.6,
    fiveYearReturn: 58.9,
    expense: 0.75,
    risk: "Medium",
    managers: ["Emily Davis", "Michael Wong"],
    inception: "2014-09-08",
  },
  {
    id: "fund_4",
    name: "Emerging Markets Fund",
    type: "Equity",
    aum: 65000000,
    ytdReturn: 9.8,
    oneYearReturn: -2.3,
    threeYearReturn: 28.5,
    fiveYearReturn: 45.2,
    expense: 1.15,
    risk: "High",
    managers: ["Priya Sharma"],
    inception: "2016-11-30",
  },
  {
    id: "fund_5",
    name: "Short-Term Bond Fund",
    type: "Fixed Income",
    aum: 95000000,
    ytdReturn: 2.1,
    oneYearReturn: 3.5,
    threeYearReturn: 10.2,
    fiveYearReturn: 18.7,
    expense: 0.45,
    risk: "Low",
    managers: ["David Wilson"],
    inception: "2010-05-17",
  },
]

// Sample data for clients
const SAMPLE_CLIENTS = [
  {
    id: "client_1",
    name: "Acme Corporation",
    type: "Institutional",
    aum: 28500000,
    relationshipManager: "Jennifer Lee",
    startDate: "2018-03-15",
    lastContact: "2023-05-01",
    status: "Active",
  },
  {
    id: "client_2",
    name: "Global Enterprises Ltd",
    type: "Institutional",
    aum: 42000000,
    relationshipManager: "Mark Thompson",
    startDate: "2016-08-22",
    lastContact: "2023-04-28",
    status: "Active",
  },
  {
    id: "client_3",
    name: "Smith Family Office",
    type: "Family Office",
    aum: 15800000,
    relationshipManager: "Jennifer Lee",
    startDate: "2019-11-05",
    lastContact: "2023-04-15",
    status: "Active",
  },
  {
    id: "client_4",
    name: "Johnson Retirement Fund",
    type: "Pension",
    aum: 65000000,
    relationshipManager: "Robert Chen",
    startDate: "2015-02-18",
    lastContact: "2023-05-02",
    status: "Active",
  },
  {
    id: "client_5",
    name: "Tech Innovations Inc",
    type: "Corporate",
    aum: 8500000,
    relationshipManager: "Mark Thompson",
    startDate: "2020-06-30",
    lastContact: "2023-04-20",
    status: "Active",
  },
]

// Sample data for compliance items
const SAMPLE_COMPLIANCE = [
  {
    id: "comp_1",
    title: "Annual ADV Filing",
    dueDate: "2023-03-31",
    status: "Completed",
    assignedTo: "Legal Team",
    priority: "High",
  },
  {
    id: "comp_2",
    title: "Quarterly Portfolio Review",
    dueDate: "2023-06-30",
    status: "Pending",
    assignedTo: "Investment Team",
    priority: "Medium",
  },
  {
    id: "comp_3",
    title: "KYC Refresh - Acme Corporation",
    dueDate: "2023-07-15",
    status: "In Progress",
    assignedTo: "Compliance Team",
    priority: "Medium",
  },
  {
    id: "comp_4",
    title: "Form PF Filing",
    dueDate: "2023-08-29",
    status: "Not Started",
    assignedTo: "Legal Team",
    priority: "High",
  },
  {
    id: "comp_5",
    title: "Annual Employee Compliance Training",
    dueDate: "2023-09-15",
    status: "Not Started",
    assignedTo: "HR Team",
    priority: "Medium",
  },
]

export function AMCDashboard() {
  const { user } = useAuth()
  const { formatCurrency } = useCurrency()
  const [funds, setFunds] = useState(SAMPLE_FUNDS)
  const [clients, setClients] = useState(SAMPLE_CLIENTS)
  const [compliance, setCompliance] = useState(SAMPLE_COMPLIANCE)
  const [activeTab, setActiveTab] = useState("overview")
  const [searchQuery, setSearchQuery] = useState("")

  // Calculate total AUM
  const totalAUM = funds.reduce((sum, fund) => sum + fund.aum, 0)

  // Calculate average returns
  const avgYTDReturn = funds.reduce((sum, fund) => sum + fund.ytdReturn, 0) / funds.length
  const avgOneYearReturn = funds.reduce((sum, fund) => sum + fund.oneYearReturn, 0) / funds.length
  const avgThreeYearReturn = funds.reduce((sum, fund) => sum + fund.threeYearReturn, 0) / funds.length

  // Calculate AUM by fund type
  const aumByType = funds.reduce((acc, fund) => {
    const type = fund.type
    if (!acc[type]) {
      acc[type] = 0
    }
    acc[type] += fund.aum
    return acc
  }, {})

  // Prepare data for AUM by fund type chart
  const aumByTypeData = Object.entries(aumByType).map(([type, aum]) => ({
    type,
    value: aum,
  }))

  // Prepare data for returns comparison chart
  const returnsComparisonData = funds.map((fund) => ({
    name: fund.name,
    ytd: fund.ytdReturn,
    "1yr": fund.oneYearReturn,
    "3yr": fund.threeYearReturn / 3, // Annualized
    "5yr": fund.fiveYearReturn / 5, // Annualized
  }))

  // Prepare data for client AUM chart
  const clientAUMData = clients
    .map((client) => ({
      name: client.name,
      value: client.aum,
    }))
    .sort((a, b) => b.value - a.value)

  // Filter funds based on search query
  const filteredFunds = funds.filter(
    (fund) =>
      fund.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fund.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fund.managers.some((manager) => manager.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  // Filter clients based on search query
  const filteredClients = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.relationshipManager.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  // Handle marking compliance item as complete
  const markComplianceComplete = (id) => {
    setCompliance(
      compliance.map((item) => {
        if (item.id === id) {
          return { ...item, status: "Completed" }
        }
        return item
      }),
    )

    toast({
      title: "Compliance Item Updated",
      description: "The compliance item has been marked as completed.",
    })
  }

  // Group clients by type
  const clientsByType = clients.reduce((acc, client) => {
    const type = client.type
    if (!acc[type]) {
      acc[type] = { count: 0, aum: 0 }
    }
    acc[type].count += 1
    acc[type].aum += client.aum
    return acc
  }, {})

  // Group clients by relationship manager
  const clientsByManager = clients.reduce((acc, client) => {
    const manager = client.relationshipManager
    if (!acc[manager]) {
      acc[manager] = { count: 0, aum: 0 }
    }
    acc[manager].count += 1
    acc[manager].aum += client.aum
    return acc
  }, {})

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <Building className="mr-2 h-5 w-5" />
                Asset Management Company Dashboard
              </CardTitle>
              <CardDescription>Manage funds, clients, and compliance in one place</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search..."
                  className="w-[200px] pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                New Fund
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
            <TabsList className="grid grid-cols-5 w-full">
              <TabsTrigger value="overview">
                <BarChart4 className="mr-2 h-4 w-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="funds">
                <CircleDollarSign className="mr-2 h-4 w-4" />
                Funds
              </TabsTrigger>
              <TabsTrigger value="clients">
                <Users className="mr-2 h-4 w-4" />
                Clients
              </TabsTrigger>
              <TabsTrigger value="performance">
                <LineChart className="mr-2 h-4 w-4" />
                Performance
              </TabsTrigger>
              <TabsTrigger value="compliance">
                <Shield className="mr-2 h-4 w-4" />
                Compliance
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Total AUM</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{formatCurrency(totalAUM)}</div>
                    <p className="text-xs text-muted-foreground">Across {funds.length} funds</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">YTD Return</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{avgYTDReturn.toFixed(2)}%</div>
                    <p className="text-xs text-muted-foreground">Average across all funds</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">1-Year Return</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{avgOneYearReturn.toFixed(2)}%</div>
                    <p className="text-xs text-muted-foreground">Average across all funds</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">3-Year Return</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{avgThreeYearReturn.toFixed(2)}%</div>
                    <p className="text-xs text-muted-foreground">Cumulative average</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">AUM by Fund Type</CardTitle>
                  </CardHeader>
                  <CardContent className="h-[300px]">
                    <Chart
                      type="pie"
                      data={aumByTypeData}
                      index="type"
                      categories={["value"]}
                      valueFormatter={(value) => formatCurrency(value)}
                      colors={["blue", "green", "orange"]}
                      className="h-[300px]"
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Top Clients by AUM</CardTitle>
                  </CardHeader>
                  <CardContent className="h-[300px]">
                    <Chart
                      type="bar"
                      data={clientAUMData.slice(0, 5)}
                      index="name"
                      categories={["value"]}
                      valueFormatter={(value) => formatCurrency(value)}
                      colors={["blue"]}
                      className="h-[300px]"
                    />
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Upcoming Compliance Deadlines</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Task</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Priority</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {compliance
                        .filter((item) => item.status !== "Completed")
                        .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
                        .slice(0, 5)
                        .map((item) => (
                          <TableRow key={item.id}>
                            <TableCell className="font-medium">{item.title}</TableCell>
                            <TableCell>{new Date(item.dueDate).toLocaleDateString()}</TableCell>
                            <TableCell>
                              <span
                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                  item.status === "Completed"
                                    ? "bg-green-100 text-green-800"
                                    : item.status === "In Progress"
                                      ? "bg-blue-100 text-blue-800"
                                      : item.status === "Pending"
                                        ? "bg-yellow-100 text-yellow-800"
                                        : "bg-gray-100 text-gray-800"
                                }`}
                              >
                                {item.status}
                              </span>
                            </TableCell>
                            <TableCell>
                              <span
                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                  item.priority === "High"
                                    ? "bg-red-100 text-red-800"
                                    : item.priority === "Medium"
                                      ? "bg-yellow-100 text-yellow-800"
                                      : "bg-green-100 text-green-800"
                                }`}
                              >
                                {item.priority}
                              </span>
                            </TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Funds Tab */}
            <TabsContent value="funds" className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-medium">Managed Funds</h3>
                  <p className="text-sm text-muted-foreground">
                    {filteredFunds.length} fund{filteredFunds.length === 1 ? "" : "s"} found
                  </p>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add New Fund
                </Button>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fund Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead className="text-right">AUM</TableHead>
                      <TableHead className="text-right">YTD Return</TableHead>
                      <TableHead className="text-right">1-Year Return</TableHead>
                      <TableHead className="text-right">Expense Ratio</TableHead>
                      <TableHead>Risk Level</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredFunds.map((fund) => (
                      <TableRow key={fund.id}>
                        <TableCell className="font-medium">{fund.name}</TableCell>
                        <TableCell>{fund.type}</TableCell>
                        <TableCell className="text-right">{formatCurrency(fund.aum)}</TableCell>
                        <TableCell className="text-right">
                          <span className={fund.ytdReturn >= 0 ? "text-green-500" : "text-red-500"}>
                            {fund.ytdReturn >= 0 ? "+" : ""}
                            {fund.ytdReturn.toFixed(2)}%
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className={fund.oneYearReturn >= 0 ? "text-green-500" : "text-red-500"}>
                            {fund.oneYearReturn >= 0 ? "+" : ""}
                            {fund.oneYearReturn.toFixed(2)}%
                          </span>
                        </TableCell>
                        <TableCell className="text-right">{fund.expense.toFixed(2)}%</TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              fund.risk === "High"
                                ? "bg-red-100 text-red-800"
                                : fund.risk === "Medium"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-green-100 text-green-800"
                            }`}
                          >
                            {fund.risk}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Fund Performance Comparison</CardTitle>
                  </CardHeader>
                  <CardContent className="h-[300px]">
                    <Chart
                      type="bar"
                      data={returnsComparisonData}
                      index="name"
                      categories={["ytd", "1yr", "3yr", "5yr"]}
                      colors={["blue", "green", "purple", "orange"]}
                      valueFormatter={(value) => `${value.toFixed(2)}%`}
                      className="h-[300px]"
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Fund Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium mb-2">Fund Managers</h4>
                        <div className="flex flex-wrap gap-2">
                          {funds
                            .flatMap((fund) => fund.managers)
                            .filter((manager, index, self) => self.indexOf(manager) === index)
                            .map((manager) => (
                              <span
                                key={manager}
                                className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800"
                              >
                                {manager}
                              </span>
                            ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-medium mb-2">Fund Types</h4>
                        <div className="space-y-2">
                          {Object.entries(aumByType).map(([type, aum]) => (
                            <div key={type} className="space-y-1">
                              <div className="flex justify-between items-center">
                                <span>{type}</span>
                                <span className="text-sm">
                                  {formatCurrency(aum)} ({((aum / totalAUM) * 100).toFixed(1)}%)
                                </span>
                              </div>
                              <Progress value={(aum / totalAUM) * 100} className="h-2" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Clients Tab */}
            <TabsContent value="clients" className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-medium">Client Accounts</h3>
                  <p className="text-sm text-muted-foreground">
                    {filteredClients.length} client{filteredClients.length === 1 ? "" : "s"} found
                  </p>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add New Client
                </Button>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Client Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead className="text-right">AUM</TableHead>
                      <TableHead>Relationship Manager</TableHead>
                      <TableHead>Start Date</TableHead>
                      <TableHead>Last Contact</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredClients.map((client) => (
                      <TableRow key={client.id}>
                        <TableCell className="font-medium">{client.name}</TableCell>
                        <TableCell>{client.type}</TableCell>
                        <TableCell className="text-right">{formatCurrency(client.aum)}</TableCell>
                        <TableCell>{client.relationshipManager}</TableCell>
                        <TableCell>{new Date(client.startDate).toLocaleDateString()}</TableCell>
                        <TableCell>{new Date(client.lastContact).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              client.status === "Active"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {client.status}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Client AUM Distribution</CardTitle>
                  </CardHeader>
                  <CardContent className="h-[300px]">
                    <Chart
                      type="pie"
                      data={clientAUMData}
                      index="name"
                      categories={["value"]}
                      valueFormatter={(value) => formatCurrency(value)}
                      colors={["blue", "green", "orange", "purple", "cyan"]}
                      className="h-[300px]"
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Client Segmentation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium mb-2">By Client Type</h4>
                        <div className="space-y-2">
                          {Object.entries(clientsByType).map(([type, data]) => (
                            <div key={type} className="space-y-1">
                              <div className="flex justify-between items-center">
                                <span>{type}</span>
                                <span className="text-sm">
                                  {data.count} client{data.count === 1 ? "" : "s"} ({formatCurrency(data.aum)})
                                </span>
                              </div>
                              <Progress value={(data.aum / totalAUM) * 100} className="h-2" />
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-medium mb-2">By Relationship Manager</h4>
                        <div className="space-y-2">
                          {Object.entries(clientsByManager).map(([manager, data]) => (
                            <div key={manager} className="space-y-1">
                              <div className="flex justify-between items-center">
                                <span>{manager}</span>
                                <span className="text-sm">
                                  {data.count} client{data.count === 1 ? "" : "s"} ({formatCurrency(data.aum)})
                                </span>
                              </div>
                              <Progress value={(data.aum / totalAUM) * 100} className="h-2" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Performance Tab */}
            <TabsContent value="performance" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Best Performing Fund</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {(() => {
                      const bestFund = [...funds].sort((a, b) => b.ytdReturn - a.ytdReturn)[0]
                      return (
                        <div>
                          <div className="text-xl font-bold">{bestFund.name}</div>
                          <div className="text-sm text-muted-foreground">{bestFund.type}</div>
                          <div className="mt-2 text-2xl font-bold text-green-500">
                            +{bestFund.ytdReturn.toFixed(2)}%
                          </div>
                          <p className="text-xs text-muted-foreground">YTD Return</p>
                        </div>
                      )
                    })()}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Worst Performing Fund</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {(() => {
                      const worstFund = [...funds].sort((a, b) => a.ytdReturn - b.ytdReturn)[0]
                      return (
                        <div>
                          <div className="text-xl font-bold">{worstFund.name}</div>
                          <div className="text-sm text-muted-foreground">{worstFund.type}</div>
                          <div
                            className={`mt-2 text-2xl font-bold ${
                              worstFund.ytdReturn >= 0 ? "text-green-500" : "text-red-500"
                            }`}
                          >
                            {worstFund.ytdReturn >= 0 ? "+" : ""}
                            {worstFund.ytdReturn.toFixed(2)}%
                          </div>
                          <p className="text-xs text-muted-foreground">YTD Return</p>
                        </div>
                      )
                    })()}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Average Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div>
                        <div className="text-sm text-muted-foreground">YTD</div>
                        <div className="text-lg font-bold">{avgYTDReturn.toFixed(2)}%</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">1-Year</div>
                        <div className="text-lg font-bold">{avgOneYearReturn.toFixed(2)}%</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">3-Year (Annualized)</div>
                        <div className="text-lg font-bold">{(avgThreeYearReturn / 3).toFixed(2)}%</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Performance Trends</CardTitle>
                </CardHeader>
                <CardContent className="h-[400px]">
                  <Chart
                    type="line"
                    data={[
                      { month: "Jan", equity: 5.2, fixed: 1.5, balanced: 3.8 },
                      { month: "Feb", equity: 4.8, fixed: 1.2, balanced: 3.2 },
                      { month: "Mar", equity: -2.1, fixed: 0.8, balanced: -0.5 },
                      { month: "Apr", equity: 3.5, fixed: 0.5, balanced: 2.1 },
                      { month: "May", equity: 1.2, fixed: 0.3, balanced: 0.8 },
                      { month: "Jun", equity: -0.8, fixed: 0.2, balanced: -0.3 },
                      { month: "Jul", equity: 4.5, fixed: 0.6, balanced: 2.7 },
                      { month: "Aug", equity: 2.8, fixed: 0.4, balanced: 1.5 },
                      { month: "Sep", equity: -1.5, fixed: 0.3, balanced: -0.6 },
                      { month: "Oct", equity: 3.2, fixed: 0.5, balanced: 1.9 },
                      { month: "Nov", equity: 4.1, fixed: 0.7, balanced: 2.5 },
                      { month: "Dec", equity: 2.5, fixed: 0.4, balanced: 1.6 },
                    ]}
                    index="month"
                    categories={["equity", "fixed", "balanced"]}
                    colors={["blue", "green", "orange"]}
                    valueFormatter={(value) => `${value}%`}
                    className="h-[400px]"
                  />
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Benchmark Comparison</CardTitle>
                  </CardHeader>
                  <CardContent className="h-[300px]">
                    <Chart
                      type="bar"
                      data={[
                        { fund: "Global Growth Fund", actual: 15.2, benchmark: 12.8 },
                        { fund: "Income Plus Fund", actual: 5.8, benchmark: 4.5 },
                        { fund: "Balanced Opportunity Fund", actual: 10.5, benchmark: 9.2 },
                        { fund: "Emerging Markets Fund", actual: -2.3, benchmark: -3.5 },
                        { fund: "Short-Term Bond Fund", actual: 3.5, benchmark: 3.2 },
                      ]}
                      index="fund"
                      categories={["actual", "benchmark"]}
                      colors={["blue", "gray"]}
                      valueFormatter={(value) => `${value}%`}
                      className="h-[300px]"
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Risk vs. Return</CardTitle>
                  </CardHeader>
                  <CardContent className="h-[300px]">
                    <Chart
                      type="scatter"
                      data={funds.map((fund) => ({
                        name: fund.name,
                        risk: fund.risk === "High" ? 8 : fund.risk === "Medium" ? 5 : 2,
                        return: fund.oneYearReturn,
                      }))}
                      index="name"
                      categories={["risk", "return"]}
                      colors={["blue"]}
                      valueFormatter={(value) => `${value}`}
                      className="h-[300px]"
                    />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Compliance Tab */}
            <TabsContent value="compliance" className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-medium">Compliance Tasks</h3>
                  <p className="text-sm text-muted-foreground">
                    {compliance.length} task{compliance.length === 1 ? "" : "s"} total
                  </p>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add New Task
                </Button>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Task</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Assigned To</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {compliance.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.title}</TableCell>
                        <TableCell>{new Date(item.dueDate).toLocaleDateString()}</TableCell>
                        <TableCell>{item.assignedTo}</TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              item.priority === "High"
                                ? "bg-red-100 text-red-800"
                                : item.priority === "Medium"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-green-100 text-green-800"
                            }`}
                          >
                            {item.priority}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              item.status === "Completed"
                                ? "bg-green-100 text-green-800"
                                : item.status === "In Progress"
                                  ? "bg-blue-100 text-blue-800"
                                  : item.status === "Pending"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            {item.status}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          {item.status !== "Completed" && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => markComplianceComplete(item.id)}
                              className="h-8 w-8 p-0"
                            >
                              <FileText className="h-4 w-4" />
                              <span className="sr-only">Mark as complete</span>
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Compliance Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {(() => {
                        const statusCounts = compliance.reduce((acc, item) => {
                          if (!acc[item.status]) {
                            acc[item.status] = 0
                          }
                          acc[item.status] += 1
                          return acc
                        }, {})

                        return Object.entries(statusCounts).map(([status, count]) => (
                          <div key={status} className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span>{status}</span>
                              <span className="text-sm">
                                {count} task{count === 1 ? "" : "s"} ({((count / compliance.length) * 100).toFixed(1)}%)
                              </span>
                            </div>
                            <Progress value={(count / compliance.length) * 100} className="h-2" />
                          </div>
                        ))
                      })()}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Upcoming Deadlines</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {compliance
                        .filter((item) => item.status !== "Completed")
                        .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
                        .slice(0, 5)
                        .map((item) => {
                          const dueDate = new Date(item.dueDate)
                          const today = new Date()
                          const diffTime = dueDate.getTime() - today.getTime()
                          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

                          return (
                            <div key={item.id} className="flex items-center justify-between">
                              <div>
                                <div className="font-medium">{item.title}</div>
                                <div className="text-sm text-muted-foreground">Due {dueDate.toLocaleDateString()}</div>
                              </div>
                              <div
                                className={`text-sm font-medium ${
                                  diffDays < 0 ? "text-red-500" : diffDays < 7 ? "text-yellow-500" : "text-green-500"
                                }`}
                              >
                                {diffDays < 0
                                  ? `${Math.abs(diffDays)} days overdue`
                                  : diffDays === 0
                                    ? "Due today"
                                    : `${diffDays} days left`}
                              </div>
                            </div>
                          )
                        })}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
