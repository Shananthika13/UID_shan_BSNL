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
import {
  Smartphone,
  Phone,
  Wifi,
  ArrowRight,
  Download,
  Calendar,
  AlertCircle,
  CheckCircle2,
  CreditCard,
} from "lucide-react"

interface BillDetails {
  accountNumber: string
  customerName: string
  billAmount: number
  dueDate: string
  billPeriod: string
  status: "pending" | "overdue"
  previousBalance: number
  currentCharges: number
  taxes: number
}

export default function BillPaymentPage() {
  const [serviceType, setServiceType] = useState<"mobile" | "landline" | "broadband">("mobile")
  const [accountNumber, setAccountNumber] = useState("")
  const [step, setStep] = useState<"input" | "details" | "payment">("input")
  const [billDetails, setBillDetails] = useState<BillDetails | null>(null)

  const handleFetchBill = (e: React.FormEvent) => {
    e.preventDefault()
    if (accountNumber.length >= 10) {
      // Simulate fetching bill details
      setBillDetails({
        accountNumber,
        customerName: "Rajesh Kumar",
        billAmount: 1250,
        dueDate: "2025-01-15",
        billPeriod: "December 2024",
        status: "pending",
        previousBalance: 0,
        currentCharges: 1150,
        taxes: 100,
      })
      setStep("details")
    }
  }

  const handleProceedToPayment = () => {
    setStep("payment")
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-muted/30">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-4xl font-bold mb-3">Pay Your Bills</h1>
              <p className="text-white/90">Quick and secure bill payment for all BSNL services</p>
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
                <span className="text-sm font-medium hidden sm:inline">Enter Details</span>
              </div>
              <div className="h-0.5 w-12 bg-border" />
              <div className="flex items-center gap-2">
                <div
                  className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    step === "details" || step === "payment"
                      ? "bg-primary text-white"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  2
                </div>
                <span className="text-sm font-medium hidden sm:inline">View Bill</span>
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

            {/* Step 1: Service Selection & Account Input */}
            {step === "input" && (
              <div className="max-w-2xl mx-auto space-y-6">
                {/* Service Type Selection */}
                <Card>
                  <CardHeader>
                    <CardTitle>Select Service Type</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <button
                        onClick={() => setServiceType("mobile")}
                        className={`p-6 rounded-lg border-2 transition-all ${
                          serviceType === "mobile"
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <Smartphone
                          className={`h-8 w-8 mx-auto mb-2 ${serviceType === "mobile" ? "text-primary" : ""}`}
                        />
                        <p className="font-semibold text-sm">Mobile</p>
                        <p className="text-xs text-muted-foreground">Postpaid</p>
                      </button>
                      <button
                        onClick={() => setServiceType("landline")}
                        className={`p-6 rounded-lg border-2 transition-all ${
                          serviceType === "landline"
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <Phone className={`h-8 w-8 mx-auto mb-2 ${serviceType === "landline" ? "text-primary" : ""}`} />
                        <p className="font-semibold text-sm">Landline</p>
                        <p className="text-xs text-muted-foreground">Fixed Line</p>
                      </button>
                      <button
                        onClick={() => setServiceType("broadband")}
                        className={`p-6 rounded-lg border-2 transition-all ${
                          serviceType === "broadband"
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <Wifi className={`h-8 w-8 mx-auto mb-2 ${serviceType === "broadband" ? "text-primary" : ""}`} />
                        <p className="font-semibold text-sm">Broadband</p>
                        <p className="text-xs text-muted-foreground">Internet</p>
                      </button>
                    </div>
                  </CardContent>
                </Card>

                {/* Account Number Input */}
                <Card>
                  <CardHeader>
                    <CardTitle>Enter Account Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleFetchBill} className="space-y-6">
                      <div>
                        <Label htmlFor="account">{serviceType === "mobile" ? "Mobile Number" : "Account Number"}</Label>
                        <Input
                          id="account"
                          type="text"
                          placeholder={
                            serviceType === "mobile" ? "Enter 10-digit mobile number" : "Enter account number"
                          }
                          value={accountNumber}
                          onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ""))}
                          className="text-lg"
                        />
                        {accountNumber.length > 0 && accountNumber.length < 10 && (
                          <p className="text-sm text-destructive mt-1">Please enter a valid account number</p>
                        )}
                      </div>

                      <div className="bg-muted/50 rounded-lg p-4">
                        <h3 className="font-semibold mb-2 text-sm">Recent Accounts</h3>
                        <div className="space-y-2">
                          <button
                            type="button"
                            onClick={() => setAccountNumber("9876543210")}
                            className="w-full text-left p-2 rounded hover:bg-background transition-colors text-sm"
                          >
                            <div className="flex items-center justify-between">
                              <span>9876543210</span>
                              <Badge variant="secondary" className="text-xs">
                                Mobile
                              </Badge>
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setAccountNumber("1234567890")}
                            className="w-full text-left p-2 rounded hover:bg-background transition-colors text-sm"
                          >
                            <div className="flex items-center justify-between">
                              <span>1234567890</span>
                              <Badge variant="secondary" className="text-xs">
                                Broadband
                              </Badge>
                            </div>
                          </button>
                        </div>
                      </div>

                      <Button type="submit" className="w-full" size="lg" disabled={accountNumber.length < 10}>
                        Fetch Bill Details
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Step 2: Bill Details */}
            {step === "details" && billDetails && (
              <div className="max-w-4xl mx-auto space-y-6">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Account Number</p>
                        <p className="text-lg font-semibold">{billDetails.accountNumber}</p>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => setStep("input")}>
                        Change
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-3 gap-6">
                  {/* Bill Details */}
                  <div className="md:col-span-2 space-y-6">
                    <Card>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle>Bill Details</CardTitle>
                            <p className="text-sm text-muted-foreground mt-1">For {billDetails.billPeriod}</p>
                          </div>
                          {billDetails.status === "overdue" ? (
                            <Badge variant="destructive" className="flex items-center gap-1">
                              <AlertCircle className="h-3 w-3" />
                              Overdue
                            </Badge>
                          ) : (
                            <Badge variant="secondary" className="bg-success/10 text-success flex items-center gap-1">
                              <CheckCircle2 className="h-3 w-3" />
                              Pending
                            </Badge>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Customer Name</p>
                            <p className="font-semibold">{billDetails.customerName}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Due Date</p>
                            <p className="font-semibold flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              {new Date(billDetails.dueDate).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })}
                            </p>
                          </div>
                        </div>

                        <div className="border-t pt-4 space-y-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Previous Balance</span>
                            <span>₹{billDetails.previousBalance.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Current Charges</span>
                            <span>₹{billDetails.currentCharges.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Taxes & Fees</span>
                            <span>₹{billDetails.taxes.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between font-bold text-lg pt-3 border-t">
                            <span>Total Amount Due</span>
                            <span className="text-primary">₹{billDetails.billAmount.toFixed(2)}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Bill History</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                            <div>
                              <p className="font-medium text-sm">November 2024</p>
                              <p className="text-xs text-muted-foreground">Paid on 05 Dec 2024</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold">₹1,180</p>
                              <Button variant="ghost" size="sm" className="h-auto p-0 text-xs text-primary">
                                <Download className="h-3 w-3 mr-1" />
                                Download
                              </Button>
                            </div>
                          </div>
                          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                            <div>
                              <p className="font-medium text-sm">October 2024</p>
                              <p className="text-xs text-muted-foreground">Paid on 03 Nov 2024</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold">₹1,150</p>
                              <Button variant="ghost" size="sm" className="h-auto p-0 text-xs text-primary">
                                <Download className="h-3 w-3 mr-1" />
                                Download
                              </Button>
                            </div>
                          </div>
                          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                            <div>
                              <p className="font-medium text-sm">September 2024</p>
                              <p className="text-xs text-muted-foreground">Paid on 08 Oct 2024</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold">₹1,200</p>
                              <Button variant="ghost" size="sm" className="h-auto p-0 text-xs text-primary">
                                <Download className="h-3 w-3 mr-1" />
                                Download
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Payment Summary Sidebar */}
                  <div className="md:col-span-1">
                    <Card className="sticky top-4">
                      <CardHeader>
                        <CardTitle className="text-base">Payment Summary</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="bg-primary/5 rounded-lg p-4 text-center">
                          <p className="text-sm text-muted-foreground mb-1">Amount to Pay</p>
                          <p className="text-3xl font-bold text-primary">₹{billDetails.billAmount}</p>
                        </div>

                        <Button
                          size="lg"
                          className="w-full bg-accent hover:bg-accent-dark"
                          onClick={handleProceedToPayment}
                        >
                          Proceed to Pay
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>

                        <div className="pt-4 border-t space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-success" />
                            <span className="text-muted-foreground">Secure payment</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-success" />
                            <span className="text-muted-foreground">Instant confirmation</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-success" />
                            <span className="text-muted-foreground">Email receipt</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {step === "payment" && billDetails && (
              <div className="max-w-4xl mx-auto">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Order Summary */}
                  <div className="md:col-span-1">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Payment Summary</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Account Number</p>
                          <p className="font-semibold">{billDetails.accountNumber}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Customer Name</p>
                          <p className="font-semibold">{billDetails.customerName}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Bill Period</p>
                          <p className="font-semibold">{billDetails.billPeriod}</p>
                        </div>
                        <div className="pt-4 border-t">
                          <div className="flex justify-between font-semibold text-lg">
                            <span>Total Amount</span>
                            <span className="text-primary">₹{billDetails.billAmount}</span>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full bg-transparent"
                          onClick={() => setStep("details")}
                        >
                          Back to Bill Details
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
                            <TabsTrigger value="netbanking">Net Banking</TabsTrigger>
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
                            <div className="flex items-center gap-2">
                              <CreditCard className="h-5 w-5 text-muted-foreground" />
                              <span className="text-sm text-muted-foreground">We accept Visa, Mastercard, RuPay</span>
                            </div>
                          </TabsContent>
                          <TabsContent value="netbanking" className="space-y-4">
                            <div>
                              <Label htmlFor="bank">Select Your Bank</Label>
                              <select
                                id="bank"
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                <option value="">Choose your bank</option>
                                <option value="sbi">State Bank of India</option>
                                <option value="hdfc">HDFC Bank</option>
                                <option value="icici">ICICI Bank</option>
                                <option value="axis">Axis Bank</option>
                                <option value="pnb">Punjab National Bank</option>
                              </select>
                            </div>
                          </TabsContent>
                        </Tabs>

                        <div className="bg-muted/50 rounded-lg p-4">
                          <div className="flex items-start gap-2">
                            <AlertCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                            <div className="text-sm">
                              <p className="font-medium mb-1">Auto-pay Available</p>
                              <p className="text-muted-foreground">
                                Set up auto-pay to never miss a payment. You can enable this after completing payment.
                              </p>
                            </div>
                          </div>
                        </div>

                        <Button size="lg" className="w-full bg-accent hover:bg-accent-dark">
                          Pay ₹{billDetails.billAmount}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>

                        <p className="text-xs text-center text-muted-foreground">
                          Your payment is secured with 256-bit SSL encryption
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
