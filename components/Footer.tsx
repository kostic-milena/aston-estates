'use client'

import { motion } from 'framer-motion'
import { Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react'

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
]

const quickLinks = [
  { label: 'Properties', href: '#listings' },
  { label: 'Collections', href: '#collections' },
  { label: 'Build With Us', href: '#process' },
  { label: 'About Us', href: '#about' },
  { label: 'Careers', href: '#careers' },
]

export function Footer() {
  return (
    <footer className="bg-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid gap-12 md:grid-cols-2 lg:grid-cols-4"
        >
          <div className="lg:col-span-2">
            <a href="#" className="font-[family-name:var(--font-heading)] text-xl font-semibold tracking-tight text-card">
              ASTON ESTATES
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-card/50">
              Crafting exceptional living spaces in the most prestigious
              neighborhoods since 1987. Every residence is a testament to
              timeless elegance and modern sophistication.
            </p>

            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex size-10 items-center justify-center rounded-xl border border-card/20 text-card/50 transition-all hover:border-card hover:bg-card hover:text-foreground"
                  >
                    <Icon className="size-4" />
                  </a>
                )
              })}
            </div>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-heading)] text-xs font-semibold uppercase tracking-wider text-card">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-card/50 transition-colors hover:text-card"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-heading)] text-xs font-semibold uppercase tracking-wider text-card">
              Contact
            </h4>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-card/50" />
                <span className="text-sm text-card/50">
                  432 Park Avenue, Suite 1500
                  <br />
                  New York, NY 10022
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-card/50" />
                <a
                  href="tel:+12125551234"
                  className="text-sm text-card/50 transition-colors hover:text-card"
                >
                  +1 (212) 555-1234
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-card/50" />
                <a
                  href="mailto:hello@astonestates.com"
                  className="text-sm text-card/50 transition-colors hover:text-card"
                >
                  hello@astonestates.com
                </a>
              </li>
            </ul>
          </div>
        </motion.div>

        <div className="mt-12 border-t border-card/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-xs text-card/40">
              &copy; {new Date().getFullYear()} Aston Estates. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-xs text-card/40 hover:text-card/60">
                Privacy Policy
              </a>
              <a href="#" className="text-xs text-card/40 hover:text-card/60">
                Terms of Service
              </a>
              <a href="#" className="text-xs text-card/40 hover:text-card/60">
                Cookie Settings
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
