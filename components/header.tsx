"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Search, User, ChevronDown, Phone, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <span className="text-xl font-bold text-white">B</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold leading-none text-primary">BSNL</span>
              <span className="text-[10px] leading-none text-muted-foreground">Wings of India</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("services")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors">
                Services <ChevronDown className="h-4 w-4" />
              </button>
              {activeDropdown === "services" && (
                <div className="absolute left-0 top-full pt-2 w-[600px]">
                  <div className="rounded-lg border bg-card p-6 shadow-lg">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <h3 className="mb-3 text-sm font-semibold">Mobile Services</h3>
                        <ul className="space-y-2">
                          <li>
                            <Link href="/services/prepaid" className="text-sm text-muted-foreground hover:text-primary">
                              Prepaid Plans
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/services/postpaid"
                              className="text-sm text-muted-foreground hover:text-primary"
                            >
                              Postpaid Plans
                            </Link>
                          </li>
                          <li>
                            <Link href="/recharge" className="text-sm text-muted-foreground hover:text-primary">
                              Recharge & Top-up
                            </Link>
                          </li>
                          <li>
                            <Link href="/services/port" className="text-sm text-muted-foreground hover:text-primary">
                              Port to BSNL
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="mb-3 text-sm font-semibold">Broadband & Fiber</h3>
                        <ul className="space-y-2">
                          <li>
                            <Link href="/services/ftth" className="text-sm text-muted-foreground hover:text-primary">
                              FTTH Plans
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/services/broadband"
                              className="text-sm text-muted-foreground hover:text-primary"
                            >
                              Broadband Plans
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/services/new-connection"
                              className="text-sm text-muted-foreground hover:text-primary"
                            >
                              New Connection
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("support")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors">
                Support <ChevronDown className="h-4 w-4" />
              </button>
              {activeDropdown === "support" && (
                <div className="absolute left-0 top-full pt-2 w-[500px]">
                  <div className="rounded-lg border bg-card p-6 shadow-lg">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <h3 className="mb-3 text-sm font-semibold">Customer Care</h3>
                        <ul className="space-y-2">
                          <li>
                            <Link href="/support" className="text-sm text-muted-foreground hover:text-primary">
                              Contact Us
                            </Link>
                          </li>
                          <li>
                            <Link href="/support/chat" className="text-sm text-muted-foreground hover:text-primary">
                              Live Chat
                            </Link>
                          </li>
                          <li>
                            <Link href="/support/centers" className="text-sm text-muted-foreground hover:text-primary">
                              Service Centers
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="mb-3 text-sm font-semibold">Help Center</h3>
                        <ul className="space-y-2">
                          <li>
                            <Link href="/support/faq" className="text-sm text-muted-foreground hover:text-primary">
                              FAQs
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/support/complaint"
                              className="text-sm text-muted-foreground hover:text-primary"
                            >
                              Register Complaint
                            </Link>
                          </li>
                          <li>
                            <Link href="/support/track" className="text-sm text-muted-foreground hover:text-primary">
                              Track Status
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link href="/plans" className="text-sm font-medium hover:text-primary transition-colors">
              Plans
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("about")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors">
                About <ChevronDown className="h-4 w-4" />
              </button>
              {activeDropdown === "about" && (
                <div className="absolute left-0 top-full pt-2 w-[250px]">
                  <div className="rounded-lg border bg-card p-4 shadow-lg">
                    <ul className="space-y-2">
                      <li>
                        <Link href="/about" className="text-sm text-muted-foreground hover:text-primary">
                          Company Overview
                        </Link>
                      </li>
                      <li>
                        <Link href="/about/leadership" className="text-sm text-muted-foreground hover:text-primary">
                          Leadership
                        </Link>
                      </li>
                      <li>
                        <Link href="/about/careers" className="text-sm text-muted-foreground hover:text-primary">
                          Careers
                        </Link>
                      </li>
                      <li>
                        <Link href="/about/csr" className="text-sm text-muted-foreground hover:text-primary">
                          CSR Initiatives
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Quick Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hidden md:inline-flex">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:inline-flex">
              <Globe className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:inline-flex">
              <User className="h-5 w-5" />
            </Button>
            <Button className="hidden md:inline-flex bg-accent hover:bg-accent-dark">
              <Phone className="mr-2 h-4 w-4" />
              1800-180-1503
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t py-4">
            <nav className="flex flex-col gap-4">
              <Link href="/services" className="text-sm font-medium">
                Services
              </Link>
              <Link href="/support" className="text-sm font-medium">
                Support
              </Link>
              <Link href="/plans" className="text-sm font-medium">
                Plans
              </Link>
              <Link href="/about" className="text-sm font-medium">
                About
              </Link>
              <Button className="w-full bg-accent hover:bg-accent-dark">
                <Phone className="mr-2 h-4 w-4" />
                Call 1800-180-1503
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
