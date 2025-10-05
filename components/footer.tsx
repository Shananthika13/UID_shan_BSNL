import Link from "next/link"
import { Facebook, Twitter, Instagram, Youtube, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-xl font-bold text-white">B</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-none text-primary">BSNL</span>
                <span className="text-[10px] leading-none text-muted-foreground">Wings of India</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              India's trusted telecom service provider, connecting millions across the nation.
            </p>
            <div className="flex gap-3">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Youtube className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services/prepaid" className="text-muted-foreground hover:text-primary transition-colors">
                  Prepaid Plans
                </Link>
              </li>
              <li>
                <Link href="/services/postpaid" className="text-muted-foreground hover:text-primary transition-colors">
                  Postpaid Plans
                </Link>
              </li>
              <li>
                <Link href="/services/broadband" className="text-muted-foreground hover:text-primary transition-colors">
                  Broadband
                </Link>
              </li>
              <li>
                <Link href="/services/ftth" className="text-muted-foreground hover:text-primary transition-colors">
                  FTTH
                </Link>
              </li>
              <li>
                <Link
                  href="/services/enterprise"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Enterprise Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/support" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/support/faq" className="text-muted-foreground hover:text-primary transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/support/complaint" className="text-muted-foreground hover:text-primary transition-colors">
                  Register Complaint
                </Link>
              </li>
              <li>
                <Link href="/support/track" className="text-muted-foreground hover:text-primary transition-colors">
                  Track Status
                </Link>
              </li>
              <li>
                <Link href="/support/centers" className="text-muted-foreground hover:text-primary transition-colors">
                  Service Centers
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/recharge" className="text-muted-foreground hover:text-primary transition-colors">
                  Recharge
                </Link>
              </li>
              <li>
                <Link href="/bill-payment" className="text-muted-foreground hover:text-primary transition-colors">
                  Pay Bills
                </Link>
              </li>
              <li>
                <Link href="/plans" className="text-muted-foreground hover:text-primary transition-colors">
                  View Plans
                </Link>
              </li>
              <li>
                <Link href="/account" className="text-muted-foreground hover:text-primary transition-colors">
                  My Account
                </Link>
              </li>
              <li>
                <Link href="/store-locator" className="text-muted-foreground hover:text-primary transition-colors">
                  Store Locator
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/about/leadership" className="text-muted-foreground hover:text-primary transition-colors">
                  Leadership
                </Link>
              </li>
              <li>
                <Link href="/about/careers" className="text-muted-foreground hover:text-primary transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/about/csr" className="text-muted-foreground hover:text-primary transition-colors">
                  CSR
                </Link>
              </li>
              <li>
                <Link href="/about/tenders" className="text-muted-foreground hover:text-primary transition-colors">
                  Tenders
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">© 2025 Bharat Sanchar Nigam Limited. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </Link>
              <Link href="/sitemap" className="text-muted-foreground hover:text-primary transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
