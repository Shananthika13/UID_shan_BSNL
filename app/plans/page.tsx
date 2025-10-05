"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { MobileNav } from "@/components/mobile-nav"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { CheckCircle2, Smartphone, Wifi, Phone, Zap, Clock, Star, TrendingUp, Filter } from "lucide-react"

interface Plan {
  id: number
  name: string
  price: number
  validity: number
  data: string
  calls: string
  sms: string
  category: "prepaid" | "postpaid" | "broadband"
  type: "popular" | "data" | "validity" | "budget" | "unlimited"
  featured: boolean
  badge?: string
  ott?: string[]
}

const allPlans: Plan[] = [
  // Prepaid Plans
  {
    id: 1,
    name: "Smart 299",
    price: 299,
    validity: 28,
    data: "2GB/day",
    calls: "Unlimited",
    sms: "100/day",
    category: "prepaid",
    type: "popular",
    featured: true,
    ott: ["Disney+ Hotstar"],
  },
  {
    id: 2,
    name: "Value 599",
    price: 599,
    validity: 84,
    data: "2GB/day",
    calls: "Unlimited",
    sms: "100/day",
    category: "prepaid",
    type: "popular",
    featured: true,
    badge: "Best Value",
    ott: ["Disney+ Hotstar", "Amazon Prime"],
  },
  {
    id: 3,
    name: "Annual 1499",
    price: 1499,
    validity: 365,
    data: "2GB/day",
    calls: "Unlimited",
    sms: "100/day",
    category: "prepaid",
    type: "validity",
    featured: false,
    badge: "Annual Plan",
    ott: ["Disney+ Hotstar", "Amazon Prime", "Netflix"],
  },
  {
    id: 4,
    name: "Data Pro 399",
    price: 399,
    validity: 56,
    data: "3GB/day",
    calls: "Unlimited",
    sms: "100/day",
    category: "prepaid",
    type: "data",
    featured: false,
  },
  {
    id: 5,
    name: "Budget 155",
    price: 155,
    validity: 24,
    data: "1GB/day",
    calls: "Unlimited",
    sms: "100/day",
    category: "prepaid",
    type: "budget",
    featured: false,
  },
  {
    id: 6,
    name: "Unlimited 999",
    price: 999,
    validity: 180,
    data: "Unlimited",
    calls: "Unlimited",
    sms: "Unlimited",
    category: "prepaid",
    type: "unlimited",
    featured: false,
    badge: "Unlimited",
  },
  // Postpaid Plans
  {
    id: 7,
    name: "Postpaid 399",
    price: 399,
    validity: 30,
    data: "40GB",
    calls: "Unlimited",
    sms: "100/day",
    category: "postpaid",
    type: "popular",
    featured: true,
  },
  {
    id: 8,
    name: "Postpaid 599",
    price: 599,
    validity: 30,
    data: "75GB",
    calls: "Unlimited",
    sms: "100/day",
    category: "postpaid",
    type: "data",
    featured: false,
    ott: ["Netflix", "Amazon Prime"],
  },
  {
    id: 9,
    name: "Postpaid 999",
    price: 999,
    validity: 30,
    data: "150GB",
    calls: "Unlimited",
    sms: "Unlimited",
    category: "postpaid",
    type: "unlimited",
    featured: false,
    badge: "Premium",
    ott: ["Netflix", "Amazon Prime", "Disney+ Hotstar"],
  },
  // Broadband Plans
  {
    id: 10,
    name: "Fiber Basic",
    price: 499,
    validity: 30,
    data: "50 Mbps",
    calls: "Unlimited",
    sms: "N/A",
    category: "broadband",
    type: "budget",
    featured: false,
  },
  {
    id: 11,
    name: "Fiber Plus",
    price: 799,
    validity: 30,
    data: "100 Mbps",
    calls: "Unlimited",
    sms: "N/A",
    category: "broadband",
    type: "popular",
    featured: true,
    ott: ["Disney+ Hotstar"],
  },
  {
    id: 12,
    name: "Fiber Ultra",
    price: 1299,
    validity: 30,
    data: "200 Mbps",
    calls: "Unlimited",
    sms: "N/A",
    category: "broadband",
    type: "unlimited",
    featured: false,
    badge: "Ultra Fast",
    ott: ["Netflix", "Amazon Prime", "Disney+ Hotstar"],
  },
]

export default function PlansPage() {
  const [activeCategory, setActiveCategory] = useState<"prepaid" | "postpaid" | "broadband">("prepaid")
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [showOTTOnly, setShowOTTOnly] = useState(false)
  const [sortBy, setSortBy] = useState<"price-low" | "price-high" | "validity">("price-low")

  const handleTypeToggle = (type: string) => {
    setSelectedTypes((prev) => (prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]))
  }

  const clearFilters = () => {
    setPriceRange([0, 2000])
    setSelectedTypes([])
    setShowOTTOnly(false)
  }

  let filteredPlans = allPlans.filter((plan) => {
    if (plan.category !== activeCategory) return false
    if (plan.price < priceRange[0] || plan.price > priceRange[1]) return false
    if (selectedTypes.length > 0 && !selectedTypes.includes(plan.type)) return false
    if (showOTTOnly && !plan.ott) return false
    return true
  })

  // Sort plans
  filteredPlans = [...filteredPlans].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price
    if (sortBy === "price-high") return b.price - a.price
    if (sortBy === "validity") return b.validity - a.validity
    return 0
  })

  const activeFiltersCount = selectedTypes.length + (showOTTOnly ? 1 : 0)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-muted/30">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-4xl font-bold mb-3">Browse All Plans</h1>
              <p className="text-white/90">Find the perfect plan that suits your needs and budget</p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8">
          {/* Category Tabs */}
          <Tabs value={activeCategory} onValueChange={(v) => setActiveCategory(v as any)} className="mb-8">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
              <TabsTrigger value="prepaid" className="flex items-center gap-2">
                <Smartphone className="h-4 w-4" />
                <span className="hidden sm:inline">Prepaid</span>
              </TabsTrigger>
              <TabsTrigger value="postpaid" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span className="hidden sm:inline">Postpaid</span>
              </TabsTrigger>
              <TabsTrigger value="broadband" className="flex items-center gap-2">
                <Wifi className="h-4 w-4" />
                <span className="hidden sm:inline">Broadband</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Filters Sidebar */}
            <div className="lg:w-80 shrink-0">
              <Card className="sticky top-4">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Filter className="h-4 w-4" />
                      Filters
                      {activeFiltersCount > 0 && (
                        <Badge variant="secondary" className="ml-2">
                          {activeFiltersCount}
                        </Badge>
                      )}
                    </CardTitle>
                    {activeFiltersCount > 0 && (
                      <Button variant="ghost" size="sm" onClick={clearFilters} className="h-auto p-0 text-primary">
                        Clear All
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Price Range */}
                  <div>
                    <Label className="mb-3 block">
                      Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
                    </Label>
                    <Slider
                      min={0}
                      max={2000}
                      step={50}
                      value={priceRange}
                      onValueChange={setPriceRange}
                      className="mb-2"
                    />
                  </div>

                  {/* Plan Type */}
                  <div>
                    <Label className="mb-3 block">Plan Type</Label>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="popular"
                          checked={selectedTypes.includes("popular")}
                          onCheckedChange={() => handleTypeToggle("popular")}
                        />
                        <Label htmlFor="popular" className="cursor-pointer flex items-center gap-2">
                          <Star className="h-4 w-4 text-primary" />
                          Popular
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="data"
                          checked={selectedTypes.includes("data")}
                          onCheckedChange={() => handleTypeToggle("data")}
                        />
                        <Label htmlFor="data" className="cursor-pointer flex items-center gap-2">
                          <Zap className="h-4 w-4 text-primary" />
                          High Data
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="validity"
                          checked={selectedTypes.includes("validity")}
                          onCheckedChange={() => handleTypeToggle("validity")}
                        />
                        <Label htmlFor="validity" className="cursor-pointer flex items-center gap-2">
                          <Clock className="h-4 w-4 text-primary" />
                          Long Validity
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="budget"
                          checked={selectedTypes.includes("budget")}
                          onCheckedChange={() => handleTypeToggle("budget")}
                        />
                        <Label htmlFor="budget" className="cursor-pointer flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-primary" />
                          Budget
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="unlimited"
                          checked={selectedTypes.includes("unlimited")}
                          onCheckedChange={() => handleTypeToggle("unlimited")}
                        />
                        <Label htmlFor="unlimited" className="cursor-pointer flex items-center gap-2">
                          <Zap className="h-4 w-4 text-primary" />
                          Unlimited
                        </Label>
                      </div>
                    </div>
                  </div>

                  {/* OTT Benefits */}
                  <div>
                    <Label className="mb-3 block">Additional Benefits</Label>
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="ott"
                        checked={showOTTOnly}
                        onCheckedChange={(checked) => setShowOTTOnly(checked as boolean)}
                      />
                      <Label htmlFor="ott" className="cursor-pointer">
                        OTT Subscriptions Included
                      </Label>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Plans Grid */}
            <div className="flex-1">
              {/* Sort & Results Count */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-muted-foreground">
                  Showing <span className="font-semibold text-foreground">{filteredPlans.length}</span> plans
                </p>
                <div className="flex items-center gap-2">
                  <Label htmlFor="sort" className="text-sm">
                    Sort by:
                  </Label>
                  <select
                    id="sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="h-9 rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="validity">Validity</option>
                  </select>
                </div>
              </div>

              {/* Plans Grid */}
              {filteredPlans.length > 0 ? (
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredPlans.map((plan) => (
                    <Card
                      key={plan.id}
                      className={`hover:shadow-lg transition-shadow relative ${
                        plan.featured ? "border-primary border-2" : ""
                      }`}
                    >
                      {plan.badge && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full">
                          {plan.badge}
                        </div>
                      )}
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-bold text-lg mb-1">{plan.name}</h3>
                            <div className="flex items-baseline gap-1">
                              <span className="text-3xl font-bold text-primary">₹{plan.price}</span>
                              <span className="text-sm text-muted-foreground">
                                /{plan.category === "broadband" ? "month" : `${plan.validity}d`}
                              </span>
                            </div>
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
                            <span>{plan.category === "broadband" ? `${plan.data} speed` : `${plan.data} data`}</span>
                          </li>
                          <li className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                            <span>{plan.calls} calls</span>
                          </li>
                          {plan.sms !== "N/A" && (
                            <li className="flex items-center gap-2 text-sm">
                              <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                              <span>{plan.sms} SMS</span>
                            </li>
                          )}
                          {plan.category !== "broadband" && (
                            <li className="flex items-center gap-2 text-sm">
                              <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                              <span>{plan.validity} days validity</span>
                            </li>
                          )}
                        </ul>

                        {plan.ott && plan.ott.length > 0 && (
                          <div className="mb-4 p-3 bg-muted/50 rounded-lg">
                            <p className="text-xs font-semibold mb-2 text-muted-foreground">OTT Benefits:</p>
                            <div className="flex flex-wrap gap-1">
                              {plan.ott.map((service) => (
                                <Badge key={service} variant="secondary" className="text-xs">
                                  {service}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        <Button className="w-full" variant={plan.featured ? "default" : "outline"}>
                          {plan.category === "prepaid" ? "Recharge Now" : "Subscribe"}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">No plans found</h3>
                    <p className="text-muted-foreground mb-4">Try adjusting your filters to see more plans</p>
                    <Button onClick={clearFilters}>Clear All Filters</Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <MobileNav />
    </div>
  )
}
