"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Smartphone, CreditCard, HeadphonesIcon, User } from "lucide-react"

export function MobileNav() {
  const pathname = usePathname()

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/recharge", icon: Smartphone, label: "Recharge" },
    { href: "/bill-payment", icon: CreditCard, label: "Pay Bills" },
    { href: "/support", icon: HeadphonesIcon, label: "Support" },
    { href: "/account", icon: User, label: "Account" },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background md:hidden">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 py-3 px-4 transition-colors ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
