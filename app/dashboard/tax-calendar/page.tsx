import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"

export const metadata: Metadata = {
  title: "Tax Calendar",
  description: "Important tax dates and deadlines",
}

// Sample tax events - in a real app, this would come from your API or database
const taxEvents = [
  {
    date: new Date(2023, 6, 31),
    title: "Income Tax Return Filing Deadline",
    description: "Last date to file income tax returns for the previous financial year",
    category: "Income Tax",
    priority: "high",
  },
  {
    date: new Date(2023, 8, 15),
    title: "Advance Tax Payment - Q2",
    description: "Due date for second installment of advance tax payment",
    category: "Income Tax",
    priority: "medium",
  },
  {
    date: new Date(2023, 11, 15),
    title: "Advance Tax Payment - Q3",
    description: "Due date for third installment of advance tax payment",
    category: "Income Tax",
    priority: "medium",
  },
  {
    date: new Date(2023, 2, 15),
    title: "Advance Tax Payment - Q4",
    description: "Due date for fourth installment of advance tax payment",
    category: "Income Tax",
    priority: "medium",
  },
  {
    date: new Date(2023, 3, 30),
    title: "TDS Return Filing - Q4",
    description: "Last date to file TDS returns for Q4 of previous financial year",
    category: "TDS",
    priority: "medium",
  },
  {
    date: new Date(2023, 6, 31),
    title: "TDS Return Filing - Q1",
    description: "Last date to file TDS returns for Q1",
    category: "TDS",
    priority: "medium",
  },
  {
    date: new Date(2023, 9, 31),
    title: "TDS Return Filing - Q2",
    description: "Last date to file TDS returns for Q2",
    category: "TDS",
    priority: "medium",
  },
  {
    date: new Date(2023, 0, 31),
    title: "TDS Return Filing - Q3",
    description: "Last date to file TDS returns for Q3",
    category: "TDS",
    priority: "medium",
  },
  {
    date: new Date(2023, 9, 20),
    title: "GSTR-3B Filing - September",
    description: "Due date for filing GSTR-3B for September",
    category: "GST",
    priority: "medium",
  },
  {
    date: new Date(2023, 10, 20),
    title: "GSTR-3B Filing - October",
    description: "Due date for filing GSTR-3B for October",
    category: "GST",
    priority: "medium",
  },
  {
    date: new Date(2023, 11, 20),
    title: "GSTR-3B Filing - November",
    description: "Due date for filing GSTR-3B for November",
    category: "GST",
    priority: "medium",
  },
  {
    date: new Date(2023, 0, 20),
    title: "GSTR-3B Filing - December",
    description: "Due date for filing GSTR-3B for December",
    category: "GST",
    priority: "medium",
  },
]

// Get upcoming events (next 30 days)
const today = new Date()
const thirtyDaysLater = new Date()
thirtyDaysLater.setDate(today.getDate() + 30)

const upcomingEvents = taxEvents
  .filter((event) => event.date >= today && event.date <= thirtyDaysLater)
  .sort((a, b) => a.date.getTime() - b.date.getTime())

export default function TaxCalendarPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Tax Calendar</h1>
      </div>
      
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Upcoming Tax Deadlines</CardTitle>
            <CardDescription>
              Tax events in the next 30 days
            </CardDescription>
          </CardHeader>
          <CardContent>
            {upcomingEvents.length > 0 ? (
              <div className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="flex items-start space-x-4 border-b pb-4 last:border-0">
                    <div className="min-w-[60px] text-center">
                      <div className="text-2xl font-bold">{event.date.getDate()}</div>
                      <div className="text-xs text-muted-foreground">
                        {event.date.toLocaleString('default', { month: 'short' })}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium">{event.title}</h3>
                        <Badge 
                          variant={
                            event.priority === "high" ? "destructive" : 
                            event.priority === "medium" ? "secondary" : "outline"
                          }
                        >
                          {event.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {event.description}
                      </p>
                      <div className="text-xs text-muted-foreground mt-2">
                        {Math.ceil((event.date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))} days remaining
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex h-[200px] items-center justify-center">
                <p className="text-muted-foreground">No upcoming tax events in the next 30 days</p>
              </div>
            )}
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Calendar View</CardTitle>
            <CardDescription>
              Tax events for the current month
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Calendar 
              mode="single"
              selected={today}
              className="rounded-md border"
            />
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>All Tax Deadlines</CardTitle>
          <CardDescription>
            Complete list of tax deadlines for the year
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="income-tax">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="income-tax">Income Tax</TabsTrigger>
              <TabsTrigger value="gst">GST</TabsTrigger>
              <TabsTrigger value="tds">TDS</TabsTrigger>
            </TabsList>
            
            <TabsContent value="income-tax" className="space-y-4 mt-4">
              {taxEvents
                .filter(event => event.category === "Income Tax")
                .sort((a, b) => a.date.getTime() - b.date.getTime())
                .map((event, index) => (
                  <div key={index} className="flex items-start space-x-4 border-b pb-4 last:border-0">
                    <div className="min-w-[80px] text-center">
                      <div className="text-lg font-bold">{event.date.getDate()}</div>
                      <div className="text-xs text-muted-foreground">
                        {event.date.toLocaleString('default', { month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">{event.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {event.description}
                      </p>
                    </div>
                    <Badge 
                      variant={
                        event.priority === "high" ? "destructive" : 
                        event.priority === "medium" ? "secondary" : "outline"
                      }
                    >
                      {event.priority}
                    </Badge>
                  </div>
                ))
              }
            </TabsContent>
            
            <TabsContent value="gst" className="space-y-4 mt-4">
              {taxEvents
                .filter(event => event.category === "GST")
                .sort((a, b) => a.date.getTime() - b.date.getTime())
                .map((event, index) => (
                  <div key={index} className="flex items-start space-x-4 border-b pb-4 last:border-0">
                    <div className="min-w-[80px] text-center">
                      <div className="text-lg font-bold">{event.date.getDate()}</div>
                      <div className="text-xs text-muted-foreground">
                        {event.date.toLocaleString('default', { month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">{event.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {event.description}
                      </p>
                    </div>
                    <Badge 
                      variant={
                        event.priority === "high" ? "destructive" : 
                        event.priority === "medium" ? "secondary" : "outline"
                      }
                    >
                      {event.priority}
                    </Badge>
                  </div>
                ))
              }
            </TabsContent>
            
            <TabsContent value="tds" className="space-y-4 mt-4">
              {taxEvents
                .filter(event => event.category === "TDS")
                .sort((a, b) => a.date.getTime() - b.date.getTime())
                .map((event, index) => (
                  <div key={index} className="flex items-start space-x-4 border-b pb-4 last:border-0">
                    <div className="min-w-[80px] text-center">
                      <div className="text-lg font-bold">{event.date.getDate()}</div>
                      <div className="text-xs text-muted-foreground">
                        {event.date.toLocaleString('default', { month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">{event.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {event.description}
                      </p>
                    </div>
                    <Badge 
                      variant={
                        event.priority === "high" ? "destructive" : \
