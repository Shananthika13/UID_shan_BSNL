"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { MobileNav } from "@/components/mobile-nav"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Smartphone, CheckCircle2, Clock, Zap, ArrowRight, Filter, Star, TrendingUp } from "lucide-react"

const plans = [
  {
    id: 1,
    price: 299,
    validity: 28,
    data: "2GB/day",
    calls: "Unlimited",
    sms: "100/day",
    category: "popular",
    featured: true,
  },
  {
    id: 2,
    price: 599,
    validity: 84,
    data: "2GB/day",
    calls: "Unlimited",
    sms: "100/day",
    category: "popular",
    featured: true,
    badge: "Best Value",
  },
  {
    id: 3,
    price: 999,
    validity: 180,
    data: "2GB/day",
    calls: "Unlimited",
    sms: "100/day",
    category: "popular",
    featured: false,
  },
  {
    id: 4,
    price: 199,
    validity: 28,
    data: "1.5GB/day",
    calls: "Unlimited",
    sms: "100/day",
    category: "data",
    featured: false,
  },
  {
    id: 5,
    price: 399,
    validity: 56,
    data: "3GB/day",
    calls: "Unlimited",
    sms: "100/day",
    category: "data",
    featured: false,
  },
  {
    id: 6,
    price: 155,
    validity: 24,
    data: "1GB/day",
    calls: "Unlimited",
    sms: "100/day",
    category: "validity",
    featured: false,
  },
  {
    id: 7,
    price: 1499,
    validity: 365,
    data: "2GB/day",
    calls: "Unlimited",
    sms: "100/day",
    category: "validity",
    featured: false,
    badge: "Annual Plan",
  },
  {
    id: 8,
    price: 99,
    validity: 18,
    data: "1GB total",
    calls: "300 mins",
    sms: "100 total",
    category: "budget",
    featured: false,
  },
]

export default function RechargePage() {
  const [mobileNumber, setMobileNumber] = useState("")
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null)
  const [step, setStep] = useState<"input" | "plans" | "payment">("input")
  const [activeCategory, setActiveCategory] = useState("popular")

  const handleNumberSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (mobileNumber.length === 10) {
      setStep("plans")
    }
  }

  const handlePlanSelect = (planId: number) => {
    setSelectedPlan(planId)
    setStep("payment")
  }

  const filteredPlans = plans.filter((plan) => plan.category === activeCategory)
  const selectedPlanData = plans.find((p) => p.id === selectedPlan)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-muted/30">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-4xl font-bold mb-3">Mobile Recharge</h1>
              <p className="text-white/90">Quick and easy prepaid mobile recharge in just a few clicks</p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            {/* Progress Indicator */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="flex items-center gap-2">
                <div
                  className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    step === "input" ? "bg-primary text-white" : "bg-primary/20 text-primary"
                  }`}
                >
                  1
                </div>
                <span className="text-sm font-medium hidden sm:inline">Enter Number</span>
              </div>
              <div className="h-0.5 w-12 bg-border" />
              <div className="flex items-center gap-2">
                <div
                  className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    step === "plans" || step === "payment" ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                  }`}
                >
                  2
                </div>
                <span className="text-sm font-medium hidden sm:inline">Select Plan</span>
              </div>
              <div className="h-0.5 w-12 bg-border" />
              <div className="flex items-center gap-2">
                <div
                  className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    step === "payment" ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                  }`}
                >
                  3
                </div>
                <span className="text-sm font-medium hidden sm:inline">Payment</span>
              </div>
            </div>

            {/* Step 1: Mobile Number Input */}
            {step === "input" && (
              <Card className="max-w-2xl mx-auto">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Smartphone className="h-5 w-5 text-primary" />
                    Enter Mobile Number
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleNumberSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="mobile">Mobile Number</Label>
                      <Input
                        id="mobile"
                        type="tel"
                        placeholder="Enter 10-digit mobile number"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        className="text-lg"
                        maxLength={10}
                      />
                      {mobileNumber.length > 0 && mobileNumber.length < 10 && (
                        <p className="text-sm text-destructive mt-1">Please enter a valid 10-digit mobile number</p>
                      )}
                    </div>

                    <div className="bg-muted/50 rounded-lg p-4">
                      <h3 className="font-semibold mb-2 text-sm">Recent Recharges</h3>
                      <div className="space-y-2">
                        <button
                          type="button"
                          onClick={() => setMobileNumber("9876543210")}
                          className="w-full text-left p-2 rounded hover:bg-background transition-colors text-sm"
                        >
                          9876543210
                        </button>
                        <button
                          type="button"
                          onClick={() => setMobileNumber("9123456789")}
                          className="w-full text-left p-2 rounded hover:bg-background transition-colors text-sm"
                        >
                          9123456789
                        </button>
                      </div>
                    </div>

                    <Button type="submit" className="w-full" size="lg" disabled={mobileNumber.length !== 10}>
                      Continue to Plans
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Step 2: Plan Selection */}
            {step === "plans" && (
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Recharging for</p>
                        <p className="text-lg font-semibold">{mobileNumber}</p>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => setStep("input")}>
                        Change
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex flex-col md:flex-row gap-6">
                  {/* Filters Sidebar */}
                  <div className="md:w-64 shrink-0">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                          <Filter className="h-4 w-4" />
                          Filter Plans
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <button
                          onClick={() => setActiveCategory("popular")}
                          className={`w-full text-left p-3 rounded-lg transition-colors ${
                            activeCategory === "popular" ? "bg-primary text-white" : "hover:bg-muted"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <Star className="h-4 w-4" />
                            <span className="font-medium">Popular</span>
                          </div>
                        </button>
                        <button
                          onClick={() => setActiveCategory("data")}
                          className={`w-full text-left p-3 rounded-lg transition-colors ${
                            activeCategory === "data" ? "bg-primary text-white" : "hover:bg-muted"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <Zap className="h-4 w-4" />
                            <span className="font-medium">High Data</span>
                          </div>
                        </button>
                        <button
                          onClick={() => setActiveCategory("validity")}
                          className={`w-full text-left p-3 rounded-lg transition-colors ${
                            activeCategory === "validity" ? "bg-primary text-white" : "hover:bg-muted"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span className="font-medium">Long Validity</span>
                          </div>
                        </button>
                        <button
                          onClick={() => setActiveCategory("budget")}
                          className={`w-full text-left p-3 rounded-lg transition-colors ${
                            activeCategory === "budget" ? "bg-primary text-white" : "hover:bg-muted"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <TrendingUp className="h-4 w-4" />
                            <span className="font-medium">Budget Plans</span>
                          </div>
                        </button>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Plans Grid */}
                  <div className="flex-1">
                    <div className="grid md:grid-cols-2 gap-4">
                      {filteredPlans.map((plan) => (
                        <Card
                          key={plan.id}
                          className={`hover:shadow-lg transition-shadow cursor-pointer relative ${
                            plan.featured ? "border-primary border-2" : ""
                          }`}
                          onClick={() => handlePlanSelect(plan.id)}
                        >
                          {plan.badge && (
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full">
                              {plan.badge}
                            </div>
                          )}
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-4">
                              <div>
                                <h3 className="text-2xl font-bold">₹{plan.price}</h3>
                                <p className="text-sm text-muted-foreground">{plan.validity} days validity</p>
                              </div>
                              {plan.featured && (
                                <Badge variant="secondary" className="bg-primary/10 text-primary">
                                  Popular
                                </Badge>
                              )}
                            </div>
                            <ul className="space-y-2 mb-4">
                              <li className="flex items-center gap-2 text-sm">
                                <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                                <span>{plan.data} data</span>
                              </li>
                              <li className="flex items-center gap-2 text-sm">
                                <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                                <span>{plan.calls} calls</span>
                              </li>
                              <li className="flex items-center gap-2 text-sm">
                                <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                                <span>{plan.sms} SMS</span>
                              </li>
                            </ul>
                            <Button className="w-full" variant={plan.featured ? "default" : "outline"}>
                              Select Plan
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {step === "payment" && selectedPlanData && (
              <div className="max-w-4xl mx-auto">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Order Summary */}
                  <div className="md:col-span-1">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Order Summary</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Mobile Number</p>
                          <p className="font-semibold">{mobileNumber}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Plan Details</p>
                          <p className="font-semibold">₹{selectedPlanData.price}</p>
                          <p className="text-sm">{selectedPlanData.validity} days validity</p>
                        </div>
                        <div className="pt-4 border-t">
                          <div className="flex justify-between mb-2">
                            <span className="text-sm">Plan Amount</span>
                            <span className="text-sm">₹{selectedPlanData.price}</span>
                          </div>
                          <div className="flex justify-between font-semibold text-lg">
                            <span>Total</span>
                            <span>₹{selectedPlanData.price}</span>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full bg-transparent"
                          onClick={() => setStep("plans")}
                        >
                          Change Plan
                        </Button>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Payment Methods */}
                  <div className="md:col-span-2">
                    <Card>
                      <CardHeader>
                        <CardTitle>Select Payment Method</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <Tabs defaultValue="upi" className="w-full">
                          <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="upi">UPI</TabsTrigger>
                            <TabsTrigger value="card">Card</TabsTrigger>
                            <TabsTrigger value="wallet">Wallet</TabsTrigger>
                          </TabsList>
                          <TabsContent value="upi" className="space-y-4">
                            <div>
                              <Label htmlFor="upi">UPI ID</Label>
                              <Input id="upi" placeholder="yourname@upi" />
                            </div>
                            <div className="grid grid-cols-3 gap-3">
                              <Button variant="outline" className="h-16 bg-transparent">
                                <div className="text-center">
                                  <div className="font-semibold">GPay</div>
                                </div>
                              </Button>
                              <Button variant="outline" className="h-16 bg-transparent">
                                <div className="text-center">
                                  <div className="font-semibold">PhonePe</div>
                                </div>
                              </Button>
                              <Button variant="outline" className="h-16 bg-transparent">
                                <div className="text-center">
                                  <div className="font-semibold">Paytm</div>
                                </div>
                              </Button>
                            </div>
                          </TabsContent>
                          <TabsContent value="card" className="space-y-4">
                            <div>
                              <Label htmlFor="cardNumber">Card Number</Label>
                              <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="expiry">Expiry Date</Label>
                                <Input id="expiry" placeholder="MM/YY" />
                              </div>
                              <div>
                                <Label htmlFor="cvv">CVV</Label>
                                <Input id="cvv" placeholder="123" type="password" maxLength={3} />
                              </div>
                            </div>
                          </TabsContent>
                          <TabsContent value="wallet" className="space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                              <Button variant="outline" className="h-20 bg-transparent">
                                <div className="text-center">
                                  <div className="font-semibold">Paytm Wallet</div>
                                </div>
                              </Button>
                              <Button variant="outline" className="h-20 bg-transparent">
                                <div className="text-center">
                                  <div className="font-semibold">PhonePe Wallet</div>
                                </div>
                              </Button>
                              <Button variant="outline" className="h-20 bg-transparent">
                                <div className="text-center">
                                  <div className="font-semibold">Amazon Pay</div>
                                </div>
                              </Button>
                              <Button variant="outline" className="h-20 bg-transparent">
                                <div className="text-center">
                                  <div className="font-semibold">Mobikwik</div>
                                </div>
                              </Button>
                            </div>
                          </TabsContent>
                        </Tabs>

                        <Button size="lg" className="w-full bg-accent hover:bg-accent-dark">
                          Pay ₹{selectedPlanData.price}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>

                        <p className="text-xs text-center text-muted-foreground">
                          By proceeding, you agree to our Terms & Conditions
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
      <MobileNav />
    </div>
  )
}
