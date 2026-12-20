"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useState } from "react"
import { toast } from "@/components/ui/use-toast"
import { Trash2, Edit, UserPlus } from "lucide-react"

export default function AccessControlPage() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      role: "Admin",
      status: "Active",
      lastLogin: "2023-12-15 09:30:45",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      role: "Editor",
      status: "Active",
      lastLogin: "2023-12-14 14:22:10",
    },
    {
      id: 3,
      name: "Mike Johnson",
      email: "mike@example.com",
      role: "Viewer",
      status: "Inactive",
      lastLogin: "2023-11-30 11:15:32",
    },
    {
      id: 4,
      name: "Sarah Williams",
      email: "sarah@example.com",
      role: "Editor",
      status: "Active",
      lastLogin: "2023-12-15 08:45:19",
    },
  ])

  const handleAddUser = () => {
    toast({
      title: "Invitation Sent",
      description: "An invitation has been sent to the new user.",
    })
  }

  const handleDeleteUser = (id: number) => {
    setUsers(users.filter((user) => user.id !== id))
    toast({
      title: "User Removed",
      description: "The user has been removed from the system.",
    })
  }

  const handleEditUser = (id: number) => {
    toast({
      title: "Edit User",
      description: "User permissions updated successfully.",
    })
  }

  return (
    <DashboardShell>
      <DashboardHeader heading="Access Control" text="Manage user access and permissions" />

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>User Management</CardTitle>
                <CardDescription>Manage users and their access levels</CardDescription>
              </div>
              <Button onClick={handleAddUser}>
                <UserPlus className="mr-2 h-4 w-4" />
                Invite User
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Login</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                          user.role === "Admin"
                            ? "bg-blue-100 text-blue-700"
                            : user.role === "Editor"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {user.role}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                          user.status === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {user.status}
                      </span>
                    </TableCell>
                    <TableCell>{user.lastLogin}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={() => handleEditUser(user.id)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteUser(user.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Role Permissions</CardTitle>
            <CardDescription>Configure access levels for different roles</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Admin</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Full System Access</Label>
                    <Switch checked={true} disabled />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>User Management</Label>
                    <Switch checked={true} disabled />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Financial Data Management</Label>
                    <Switch checked={true} disabled />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Editor</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>View Financial Data</Label>
                    <Switch checked={true} />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Edit Financial Data</Label>
                    <Switch checked={true} />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>User Management</Label>
                    <Switch checked={false} />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Viewer</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>View Financial Data</Label>
                    <Switch checked={true} />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Edit Financial Data</Label>
                    <Switch checked={false} />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Export Reports</Label>
                    <Switch checked={true} />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="ml-auto">Save Role Permissions</Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Security Settings</CardTitle>
            <CardDescription>Configure security options for user access</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Two-Factor Authentication</Label>
                <p className="text-sm text-muted-foreground">Require 2FA for all admin users</p>
              </div>
              <Switch checked={true} />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Session Timeout</Label>
                <p className="text-sm text-muted-foreground">Automatically log out inactive users</p>
              </div>
              <Select defaultValue="30">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select timeout" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="60">60 minutes</SelectItem>
                  <SelectItem value="120">2 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>IP Restrictions</Label>
                <p className="text-sm text-muted-foreground">Limit access to specific IP addresses</p>
              </div>
              <Switch checked={false} />
            </div>
          </CardContent>
          <CardFooter>
            <Button className="ml-auto">Save Security Settings</Button>
          </CardFooter>
        </Card>
      </div>
    </DashboardShell>
  )
}
