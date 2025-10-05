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
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Search,
  HelpCircle,
  FileText,
  Headphones,
  Clock,
  CheckCircle2,
  Send,
  Download,
} from "lucide-react"

const faqs = [
  {
    category: "Recharge & Plans",
    questions: [
      {
        q: "How do I recharge my prepaid mobile?",
        a: "You can recharge your prepaid mobile through our website, mobile app, or by visiting any BSNL retail outlet. Simply enter your mobile number, select a plan, and complete the payment.",
      },
      {
        q: "What are the validity periods for prepaid plans?",
        a: "Our prepaid plans offer validity ranging from 18 days to 365 days. You can choose based on your usage requirements and budget.",
      },
      {
        q: "Can I change my postpaid plan?",
        a: "Yes, you can upgrade or downgrade your postpaid plan at any time. Changes will be effective from the next billing cycle.",
      },
    ],
  },
  {
    category: "Bill Payment",
    questions: [
      {
        q: "How can I pay my BSNL bill online?",
        a: "Visit our bill payment section, enter your account number, view your bill details, and proceed with payment using UPI, cards, or net banking.",
      },
      {
        q: "What happens if I miss my bill payment?",
        a: "Late payment may result in service suspension and late fees. We recommend setting up auto-pay to avoid missing payments.",
      },
      {
        q: "Can I download my bill receipt?",
        a: "Yes, after successful payment, you can download your bill receipt from the payment confirmation page or your account dashboard.",
      },
    ],
  },
  {
    category: "Technical Support",
    questions: [
      {
        q: "My internet is not working. What should I do?",
        a: "First, try restarting your modem/router. Check if all cables are properly connected. If the issue persists, contact our technical support team.",
      },
      {
        q: "How do I configure my broadband settings?",
        a: "Detailed configuration guides are available in our knowledge base. You can also contact our technical support for step-by-step assistance.",
      },
      {
        q: "What is the customer care number?",
        a: "You can reach our customer care at 1800-180-1503 (toll-free) or 1503 from your BSNL mobile. We're available 24/7.",
      },
    ],
  },
]

export default function SupportPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [ticketSubmitted, setTicketSubmitted] = useState(false)

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setTicketSubmitted(true)
    setTimeout(() => setTicketSubmitted(false), 5000)
  }

  const filteredFaqs = faqs
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (q) =>
          q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.a.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    }))
    .filter((category) => category.questions.length > 0)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-muted/30">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-3xl md:text-4xl font-bold mb-3">How can we help you?</h1>
              <p className="text-white/90 mb-6">Search our knowledge base or get in touch with our support team</p>

              {/* Search Bar */}
              <div className="relative max-w-2xl mx-auto">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search for help articles, FAQs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-14 text-base bg-white"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          {/* Quick Contact Options */}
          <div className="grid md:grid-cols-4 gap-4 mb-12">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">Call Us</h3>
                <p className="text-sm text-muted-foreground mb-2">24/7 Support</p>
                <p className="text-primary font-semibold">1800-180-1503</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <MessageCircle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">Live Chat</h3>
                <p className="text-sm text-muted-foreground mb-2">Instant Support</p>
                <Button variant="link" className="p-0 h-auto text-primary font-semibold">
                  Start Chat
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">Email Us</h3>
                <p className="text-sm text-muted-foreground mb-2">Response in 24hrs</p>
                <p className="text-primary font-semibold text-sm">support@bsnl.in</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">Visit Us</h3>
                <p className="text-sm text-muted-foreground mb-2">Find Nearest Store</p>
                <Button variant="link" className="p-0 h-auto text-primary font-semibold">
                  Locate Store
                </Button>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="faq" className="max-w-6xl mx-auto">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="faq" className="flex items-center gap-2">
                <HelpCircle className="h-4 w-4" />
                <span className="hidden sm:inline">FAQs</span>
              </TabsTrigger>
              <TabsTrigger value="ticket" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                <span className="hidden sm:inline">Raise Ticket</span>
              </TabsTrigger>
              <TabsTrigger value="guides" className="flex items-center gap-2">
                <Headphones className="h-4 w-4" />
                <span className="hidden sm:inline">Guides</span>
              </TabsTrigger>
            </TabsList>

            {/* FAQs Tab */}
            <TabsContent value="faq">
              <div className="space-y-6">
                {filteredFaqs.length > 0 ? (
                  filteredFaqs.map((category, idx) => (
                    <Card key={idx}>
                      <CardHeader>
                        <CardTitle className="text-lg">{category.category}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <Accordion type="single" collapsible className="w-full">
                          {category.questions.map((faq, qIdx) => (
                            <AccordionItem key={qIdx} value={`item-${idx}-${qIdx}`}>
                              <AccordionTrigger className="text-left">{faq.q}</AccordionTrigger>
                              <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <HelpCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="font-semibold mb-2">No results found</h3>
                      <p className="text-muted-foreground mb-4">
                        We couldn't find any FAQs matching your search. Try different keywords or raise a support
                        ticket.
                      </p>
                      <Button onClick={() => setSearchQuery("")}>Clear Search</Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            {/* Raise Ticket Tab */}
            <TabsContent value="ticket">
              <Card>
                <CardHeader>
                  <CardTitle>Submit a Support Ticket</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Fill out the form below and our team will get back to you within 24 hours
                  </p>
                </CardHeader>
                <CardContent>
                  {ticketSubmitted ? (
                    <div className="py-12 text-center">
                      <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="h-8 w-8 text-success" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">Ticket Submitted Successfully!</h3>
                      <p className="text-muted-foreground mb-4">
                        Your ticket number is <span className="font-semibold text-primary">#TKT-2025-001234</span>
                      </p>
                      <p className="text-sm text-muted-foreground mb-6">
                        We've sent a confirmation email with your ticket details. Our team will respond within 24 hours.
                      </p>
                      <Button onClick={() => setTicketSubmitted(false)}>Submit Another Ticket</Button>
                    </div>
                  ) : (
                    <form onSubmit={handleTicketSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name">Full Name</Label>
                          <Input id="name" placeholder="Enter your name" required />
                        </div>
                        <div>
                          <Label htmlFor="mobile">Mobile Number</Label>
                          <Input id="mobile" type="tel" placeholder="Enter 10-digit number" required />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="email">Email Address</Label>
                          <Input id="email" type="email" placeholder="your.email@example.com" required />
                        </div>
                        <div>
                          <Label htmlFor="category">Issue Category</Label>
                          <select
                            id="category"
                            required
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <option value="">Select category</option>
                            <option value="billing">Billing & Payments</option>
                            <option value="technical">Technical Issue</option>
                            <option value="recharge">Recharge & Plans</option>
                            <option value="network">Network Problem</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="subject">Subject</Label>
                        <Input id="subject" placeholder="Brief description of your issue" required />
                      </div>

                      <div>
                        <Label htmlFor="description">Detailed Description</Label>
                        <Textarea
                          id="description"
                          placeholder="Please provide as much detail as possible about your issue..."
                          rows={6}
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="attachment">Attachment (Optional)</Label>
                        <Input id="attachment" type="file" className="cursor-pointer" />
                        <p className="text-xs text-muted-foreground mt-1">Upload screenshots or documents (Max 5MB)</p>
                      </div>

                      <Button type="submit" size="lg" className="w-full bg-accent hover:bg-accent-dark">
                        Submit Ticket
                        <Send className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Guides Tab */}
            <TabsContent value="guides">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <FileText className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-2">Getting Started with BSNL</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Complete guide for new customers on activating services and managing your account
                        </p>
                        <Button variant="link" className="p-0 h-auto text-primary">
                          Read Guide
                          <Download className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <FileText className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-2">Broadband Setup Guide</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Step-by-step instructions for setting up your BSNL broadband connection
                        </p>
                        <Button variant="link" className="p-0 h-auto text-primary">
                          Read Guide
                          <Download className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <FileText className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-2">Mobile App User Manual</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Learn how to use the BSNL mobile app for recharges, bill payments, and more
                        </p>
                        <Button variant="link" className="p-0 h-auto text-primary">
                          Read Guide
                          <Download className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <FileText className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-2">Troubleshooting Common Issues</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Quick fixes for common problems with network, billing, and services
                        </p>
                        <Button variant="link" className="p-0 h-auto text-primary">
                          Read Guide
                          <Download className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <FileText className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-2">Understanding Your Bill</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Detailed explanation of charges, taxes, and billing cycles
                        </p>
                        <Button variant="link" className="p-0 h-auto text-primary">
                          Read Guide
                          <Download className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <FileText className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-2">Port Your Number to BSNL</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Complete guide on Mobile Number Portability (MNP) process
                        </p>
                        <Button variant="link" className="p-0 h-auto text-primary">
                          Read Guide
                          <Download className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Support Hours */}
          <Card className="mt-12 max-w-4xl mx-auto">
            <CardContent className="p-6">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Customer Support Hours</h3>
                    <p className="text-sm text-muted-foreground">We're here to help you 24/7</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                  <span className="text-sm font-medium text-success">Support Available Now</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
      <MobileNav />
    </div>
  )
}
