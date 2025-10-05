import { Header } from "@/components/header"
import { MobileNav } from "@/components/mobile-nav"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Smartphone,
  Wifi,
  Phone,
  Building2,
  CreditCard,
  FileText,
  HeadphonesIcon,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Zap,
  Shield,
  Users,
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary via-primary-dark to-primary-light text-white overflow-hidden">
          <div className="absolute inset-0 bg-[url('/abstract-network-connections-pattern.jpg')] opacity-10 bg-cover bg-center" />
          <div className="container mx-auto px-4 py-20 md:py-32 relative">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
                Connecting India with Reliable Telecom Services
              </h1>
              <p className="text-lg md:text-xl mb-8 text-white/90 text-pretty">
                Experience seamless connectivity with BSNL's comprehensive range of mobile, broadband, and enterprise
                solutions. Trusted by millions across the nation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent hover:bg-accent-dark text-white">
                  Recharge Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  View Plans
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions Grid */}
        <section className="container mx-auto px-4 -mt-12 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/recharge">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-3">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Smartphone className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="font-semibold mb-1">Recharge</h3>
                  <p className="text-xs text-muted-foreground">Quick mobile recharge</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/bill-payment">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-3">
                    <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                      <CreditCard className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                  <h3 className="font-semibold mb-1">Pay Bills</h3>
                  <p className="text-xs text-muted-foreground">Pay your bills online</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/plans">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-3">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="font-semibold mb-1">View Plans</h3>
                  <p className="text-xs text-muted-foreground">Browse all plans</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/support">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-3">
                    <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                      <HeadphonesIcon className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                  <h3 className="font-semibold mb-1">Support</h3>
                  <p className="text-xs text-muted-foreground">Get help anytime</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>

        {/* Services Overview */}
        <section className="container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
              Comprehensive telecom solutions designed to meet the diverse needs of individuals and businesses across
              India
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Smartphone className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Mobile Services</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Prepaid and postpaid plans with extensive network coverage across India
                </p>
                <Link
                  href="/services/mobile"
                  className="text-sm font-medium text-primary hover:underline inline-flex items-center"
                >
                  Learn more <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Wifi className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Broadband & FTTH</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  High-speed fiber internet with unlimited data plans for home and office
                </p>
                <Link
                  href="/services/broadband"
                  className="text-sm font-medium text-primary hover:underline inline-flex items-center"
                >
                  Learn more <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Landline</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Reliable landline services with affordable calling plans nationwide
                </p>
                <Link
                  href="/services/landline"
                  className="text-sm font-medium text-primary hover:underline inline-flex items-center"
                >
                  Learn more <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Building2 className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Enterprise</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Customized solutions for businesses including leased lines and MPLS VPN
                </p>
                <Link
                  href="/services/enterprise"
                  className="text-sm font-medium text-primary hover:underline inline-flex items-center"
                >
                  Learn more <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Featured Plans */}
        <section className="bg-muted/30 py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Popular Plans</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Choose from our most popular plans designed for every need
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="text-sm font-medium text-accent mb-2">PREPAID</div>
                  <h3 className="text-2xl font-bold mb-1">₹299</h3>
                  <p className="text-sm text-muted-foreground mb-6">28 days validity</p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                      <span>2GB/day high-speed data</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                      <span>Unlimited voice calls</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                      <span>100 SMS/day</span>
                    </li>
                  </ul>
                  <Button className="w-full bg-primary hover:bg-primary-dark">Recharge Now</Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow border-primary border-2 relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full">
                  MOST POPULAR
                </div>
                <CardContent className="p-6">
                  <div className="text-sm font-medium text-accent mb-2">PREPAID</div>
                  <h3 className="text-2xl font-bold mb-1">₹599</h3>
                  <p className="text-sm text-muted-foreground mb-6">84 days validity</p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                      <span>2GB/day high-speed data</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                      <span>Unlimited voice calls</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                      <span>100 SMS/day</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                      <span>Free BSNL Tunes</span>
                    </li>
                  </ul>
                  <Button className="w-full bg-accent hover:bg-accent-dark">Recharge Now</Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="text-sm font-medium text-accent mb-2">FTTH</div>
                  <h3 className="text-2xl font-bold mb-1">₹799</h3>
                  <p className="text-sm text-muted-foreground mb-6">per month</p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                      <span>100 Mbps speed</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                      <span>Unlimited data</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                      <span>Free router</span>
                    </li>
                  </ul>
                  <Button className="w-full bg-primary hover:bg-primary-dark">Get Connection</Button>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-8">
              <Link href="/plans">
                <Button variant="outline" size="lg">
                  View All Plans
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose BSNL */}
        <section className="container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose BSNL</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              India's most trusted telecom service provider with decades of excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2">Nationwide Coverage</h3>
              <p className="text-sm text-muted-foreground">
                Extensive network reaching even the remotest corners of India
              </p>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center">
                  <Shield className="h-8 w-8 text-accent" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2">Trusted & Secure</h3>
              <p className="text-sm text-muted-foreground">
                Government-backed reliability with top-notch security standards
              </p>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <CreditCard className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2">Affordable Plans</h3>
              <p className="text-sm text-muted-foreground">Best value for money with plans starting from just ₹99</p>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center">
                  <Users className="h-8 w-8 text-accent" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-sm text-muted-foreground">Round-the-clock customer service in multiple languages</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg mb-8 text-white/90 max-w-2xl mx-auto">
              Join millions of satisfied customers and experience the BSNL difference today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent-dark text-white">
                Find a Store Near You
                <MapPin className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                Contact Support
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileNav />
    </div>
  )
}
