"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { MobileNav } from "@/components/mobile-nav"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  User,
  Smartphone,
  CreditCard,
  FileText,
  Settings,
  Bell,
  Shield,
  Download,
  Edit,
  CheckCircle2,
  Clock,
  TrendingUp,
  Wifi,
  Phone,
  Calendar,
  AlertCircle,
} from "lucide-react"

export default function AccountPage() {
  const [isEditing, setIsEditing] = useState(false)

  const userData = {
    name: "Rajesh Kumar",
    email: "rajesh.kumar@email.com",
    mobile: "9876543210",
    address: "123, MG Road, Bangalore, Karnataka - 560001",
    accountNumber: "BSNL987654321",
    plan: "Smart 299",
    status: "Active",
  }

  const recentTransactions = [
    {
      id: 1,
      type: "Recharge",
      amount: 299,
      date: "2025-01-05",
      status: "Success",
      description: "Prepaid Recharge - Smart 299",
    },
    {
      id: 2,
      type: "Bill Payment",
      amount: 1250,
      date: "2024-12-28",
      status: "Success",
      description: "Postpaid Bill - December 2024",
    },
    {
      id: 3,
      type: "Recharge",
      amount: 599,
      date: "2024-12-08",
      status: "Success",
      description: "Prepaid Recharge - Value 599",
    },
    {
      id: 4,
      type: "Bill Payment",
      amount: 1180,
      date: "2024-11-25",
      status: "Success",
      description: "Postpaid Bill - November 2024",
    },
  ]

  const activeServices = [
    {
      id: 1,
      type: "Prepaid Mobile",
      number: "9876543210",
      plan: "Smart 299",
      validity: "2025-02-02",
      dataRemaining: "42GB",
      status: "Active",
    },
    {
      id: 2,
      type: "Broadband",
      number: "080-12345678",
      plan: "Fiber Plus 100 Mbps",
      validity: "2025-02-15",
      dataRemaining: "Unlimited",
      status: "Active",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-muted/30">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-4xl font-bold mb-3">My Account</h1>
              <p className="text-white/90">Manage your profile, services, and billing information</p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            {/* Quick Stats */}
            <div className="grid md:grid-cols-4 gap-4 mb-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Active Services</p>
                      <p className="text-2xl font-bold">2</p>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Smartphone className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">This Month</p>
                      <p className="text-2xl font-bold">₹1,549</p>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center">
                      <TrendingUp className="h-6 w-6 text-success" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Data Remaining</p>
                      <p className="text-2xl font-bold">42GB</p>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                      <Wifi className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Validity</p>
                      <p className="text-2xl font-bold">28d</p>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-5">
                <TabsTrigger value="overview" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">Overview</span>
                </TabsTrigger>
                <TabsTrigger value="services" className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4" />
                  <span className="hidden sm:inline">Services</span>
                </TabsTrigger>
                <TabsTrigger value="billing" className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  <span className="hidden sm:inline">Billing</span>
                </TabsTrigger>
                <TabsTrigger value="profile" className="flex items-center gap-2">
                  <Settings className="h-4 w-4" />
                  <span className="hidden sm:inline">Profile</span>
                </TabsTrigger>
                <TabsTrigger value="security" className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  <span className="hidden sm:inline">Security</span>
                </TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Profile Summary */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <User className="h-5 w-5" />
                        Profile Summary
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Name</p>
                        <p className="font-semibold">{userData.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Mobile Number</p>
                        <p className="font-semibold">{userData.mobile}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p className="font-semibold">{userData.email}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Account Number</p>
                        <p className="font-semibold">{userData.accountNumber}</p>
                      </div>
                      <Button variant="outline" className="w-full bg-transparent">
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Profile
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Active Plan */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Smartphone className="h-5 w-5" />
                        Active Plan
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-lg">{userData.plan}</p>
                          <p className="text-sm text-muted-foreground">Prepaid Mobile</p>
                        </div>
                        <Badge className="bg-success/10 text-success">Active</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Data Remaining</span>
                          <span className="font-semibold">42GB of 56GB</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary" style={{ width: "75%" }} />
                        </div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Validity</span>
                        <span className="font-semibold">Valid till 02 Feb 2025</span>
                      </div>
                      <Button className="w-full">Recharge Now</Button>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Transactions */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        Recent Transactions
                      </CardTitle>
                      <Button variant="link" className="text-primary">
                        View All
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentTransactions.slice(0, 3).map((transaction) => (
                        <div
                          key={transaction.id}
                          className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                        >
                          <div className="flex items-center gap-4">
                            <div
                              className={`h-10 w-10 rounded-full flex items-center justify-center ${
                                transaction.type === "Recharge" ? "bg-primary/10" : "bg-accent/10"
                              }`}
                            >
                              {transaction.type === "Recharge" ? (
                                <Smartphone className="h-5 w-5 text-primary" />
                              ) : (
                                <CreditCard className="h-5 w-5 text-accent" />
                              )}
                            </div>
                            <div>
                              <p className="font-semibold">{transaction.description}</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(transaction.date).toLocaleDateString("en-IN", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">₹{transaction.amount}</p>
                            <Badge variant="secondary" className="bg-success/10 text-success text-xs">
                              {transaction.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Services Tab */}
              <TabsContent value="services" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {activeServices.map((service) => (
                    <Card key={service.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                              {service.type === "Prepaid Mobile" ? (
                                <Smartphone className="h-5 w-5 text-primary" />
                              ) : (
                                <Wifi className="h-5 w-5 text-primary" />
                              )}
                            </div>
                            <div>
                              <CardTitle className="text-base">{service.type}</CardTitle>
                              <p className="text-sm text-muted-foreground">{service.number}</p>
                            </div>
                          </div>
                          <Badge className="bg-success/10 text-success">{service.status}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Current Plan</p>
                          <p className="font-semibold">{service.plan}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Valid Until</p>
                            <p className="font-semibold text-sm">
                              {new Date(service.validity).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                              })}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Data Left</p>
                            <p className="font-semibold text-sm">{service.dataRemaining}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" className="flex-1 bg-transparent" size="sm">
                            View Details
                          </Button>
                          <Button className="flex-1" size="sm">
                            {service.type === "Prepaid Mobile" ? "Recharge" : "Pay Bill"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Card>
                  <CardContent className="p-8 text-center">
                    <Phone className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Add New Service</h3>
                    <p className="text-muted-foreground mb-4">Connect additional BSNL services to your account</p>
                    <Button>Add Service</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Billing Tab */}
              <TabsContent value="billing" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Transaction History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {recentTransactions.map((transaction) => (
                        <div
                          key={transaction.id}
                          className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-center gap-4">
                            <div
                              className={`h-10 w-10 rounded-full flex items-center justify-center ${
                                transaction.type === "Recharge" ? "bg-primary/10" : "bg-accent/10"
                              }`}
                            >
                              {transaction.type === "Recharge" ? (
                                <Smartphone className="h-5 w-5 text-primary" />
                              ) : (
                                <CreditCard className="h-5 w-5 text-accent" />
                              )}
                            </div>
                            <div>
                              <p className="font-semibold">{transaction.description}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <Calendar className="h-3 w-3 text-muted-foreground" />
                                <p className="text-sm text-muted-foreground">
                                  {new Date(transaction.date).toLocaleDateString("en-IN", {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                  })}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="font-semibold">₹{transaction.amount}</p>
                              <Badge variant="secondary" className="bg-success/10 text-success text-xs mt-1">
                                <CheckCircle2 className="h-3 w-3 mr-1" />
                                {transaction.status}
                              </Badge>
                            </div>
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Auto-Pay Settings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/50">
                      <AlertCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="font-medium mb-1">Auto-Pay Not Enabled</p>
                        <p className="text-sm text-muted-foreground mb-3">
                          Enable auto-pay to automatically recharge your account before expiry
                        </p>
                        <Button size="sm">Enable Auto-Pay</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Profile Tab */}
              <TabsContent value="profile" className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Personal Information</CardTitle>
                      {!isEditing && (
                        <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    {isEditing ? (
                      <form className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="name">Full Name</Label>
                            <Input id="name" defaultValue={userData.name} />
                          </div>
                          <div>
                            <Label htmlFor="email">Email Address</Label>
                            <Input id="email" type="email" defaultValue={userData.email} />
                          </div>
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="mobile">Mobile Number</Label>
                            <Input id="mobile" defaultValue={userData.mobile} disabled />
                          </div>
                          <div>
                            <Label htmlFor="account">Account Number</Label>
                            <Input id="account" defaultValue={userData.accountNumber} disabled />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="address">Address</Label>
                          <Input id="address" defaultValue={userData.address} />
                        </div>
                        <div className="flex gap-2">
                          <Button type="submit">Save Changes</Button>
                          <Button type="button" variant="outline" onClick={() => setIsEditing(false)}>
                            Cancel
                          </Button>
                        </div>
                      </form>
                    ) : (
                      <div className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Full Name</p>
                            <p className="font-semibold">{userData.name}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Email Address</p>
                            <p className="font-semibold">{userData.email}</p>
                          </div>
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Mobile Number</p>
                            <p className="font-semibold">{userData.mobile}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Account Number</p>
                            <p className="font-semibold">{userData.accountNumber}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Address</p>
                          <p className="font-semibold">{userData.address}</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Notification Preferences
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Email Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive updates via email</p>
                      </div>
                      <Button variant="outline" size="sm">
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">SMS Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive updates via SMS</p>
                      </div>
                      <Button variant="outline" size="sm">
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Promotional Messages</p>
                        <p className="text-sm text-muted-foreground">Receive offers and promotions</p>
                      </div>
                      <Button variant="outline" size="sm">
                        Disabled
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Security Tab */}
              <TabsContent value="security" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Change Password
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-4">
                      <div>
                        <Label htmlFor="current">Current Password</Label>
                        <Input id="current" type="password" />
                      </div>
                      <div>
                        <Label htmlFor="new">New Password</Label>
                        <Input id="new" type="password" />
                      </div>
                      <div>
                        <Label htmlFor="confirm">Confirm New Password</Label>
                        <Input id="confirm" type="password" />
                      </div>
                      <Button type="submit">Update Password</Button>
                    </form>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Two-Factor Authentication</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/50">
                      <Shield className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="font-medium mb-1">Secure Your Account</p>
                        <p className="text-sm text-muted-foreground mb-3">
                          Add an extra layer of security by enabling two-factor authentication
                        </p>
                        <Button size="sm">Enable 2FA</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Login History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 rounded-lg border">
                        <div>
                          <p className="font-medium">Chrome on Windows</p>
                          <p className="text-sm text-muted-foreground">Bangalore, India • 2 hours ago</p>
                        </div>
                        <Badge variant="secondary" className="bg-success/10 text-success">
                          Current
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg border">
                        <div>
                          <p className="font-medium">Mobile App on Android</p>
                          <p className="text-sm text-muted-foreground">Bangalore, India • 1 day ago</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg border">
                        <div>
                          <p className="font-medium">Safari on iPhone</p>
                          <p className="text-sm text-muted-foreground">Mumbai, India • 3 days ago</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      <Footer />
      <MobileNav />
    </div>
  )
}
