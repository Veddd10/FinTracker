"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

export default function ClientsPage() {
  // Sample client data
  const clients = [
    { id: 1, name: "John Smith", aum: 1250000, riskProfile: "Moderate", lastContact: "2023-04-15", status: "Active" },
    {
      id: 2,
      name: "Sarah Johnson",
      aum: 3750000,
      riskProfile: "Conservative",
      lastContact: "2023-04-10",
      status: "Active",
    },
    {
      id: 3,
      name: "Michael Brown",
      aum: 2100000,
      riskProfile: "Aggressive",
      lastContact: "2023-04-05",
      status: "Active",
    },
    { id: 4, name: "Emily Davis", aum: 950000, riskProfile: "Moderate", lastContact: "2023-03-28", status: "Review" },
    {
      id: 5,
      name: "Robert Wilson",
      aum: 4200000,
      riskProfile: "Moderate",
      lastContact: "2023-03-22",
      status: "Active",
    },
    {
      id: 6,
      name: "Jennifer Lee",
      aum: 1850000,
      riskProfile: "Conservative",
      lastContact: "2023-03-15",
      status: "Active",
    },
    {
      id: 7,
      name: "David Martinez",
      aum: 3100000,
      riskProfile: "Aggressive",
      lastContact: "2023-03-10",
      status: "Review",
    },
    {
      id: 8,
      name: "Lisa Anderson",
      aum: 2750000,
      riskProfile: "Moderate",
      lastContact: "2023-03-05",
      status: "Active",
    },
  ]

  return (
    <DashboardShell>
      <DashboardHeader heading="Client Management" text="Manage client relationships and portfolios" />

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="portfolios">Portfolios</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="communications">Communications</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Client Directory</CardTitle>
              <CardDescription>Overview of all clients and their portfolios</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead className="hidden md:table-cell">AUM</TableHead>
                    <TableHead className="hidden md:table-cell">Risk Profile</TableHead>
                    <TableHead className="hidden lg:table-cell">Last Contact</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {clients.map((client) => (
                    <TableRow key={client.id}>
                      <TableCell className="font-medium">{client.name}</TableCell>
                      <TableCell className="hidden md:table-cell">${(client.aum / 1000000).toFixed(2)}M</TableCell>
                      <TableCell className="hidden md:table-cell">{client.riskProfile}</TableCell>
                      <TableCell className="hidden lg:table-cell">{client.lastContact}</TableCell>
                      <TableCell>
                        <Badge variant={client.status === "Active" ? "default" : "secondary"}>{client.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Total Clients</CardTitle>
                <CardDescription>Active client count</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8</div>
                <p className="text-xs text-muted-foreground">+2 from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Total AUM</CardTitle>
                <CardDescription>Assets under management</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$19.95M</div>
                <p className="text-xs text-muted-foreground">+$1.2M from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Average AUM</CardTitle>
                <CardDescription>Per client</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$2.49M</div>
                <p className="text-xs text-muted-foreground">-$0.1M from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Retention Rate</CardTitle>
                <CardDescription>Client retention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">97.5%</div>
                <p className="text-xs text-muted-foreground">+0.5% from last month</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="portfolios">
          <Card>
            <CardHeader>
              <CardTitle>Client Portfolios</CardTitle>
              <CardDescription>Detailed portfolio information by client</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Client portfolios will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle>Client Reports</CardTitle>
              <CardDescription>Generate and manage client reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Client reporting module will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="communications">
          <Card>
            <CardHeader>
              <CardTitle>Client Communications</CardTitle>
              <CardDescription>Manage client communications and meetings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Client communications module will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}
