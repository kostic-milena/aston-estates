'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

const navLinks = [
  { label: 'Properties', href: '#listings' },
  { label: 'Collections', href: '#collections' },
  { label: 'Build With Us', href: '#process' },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${isScrolled
            ? 'bg-background/95 shadow-sm backdrop-blur-md'
            : 'bg-transparent'
          }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className={`font-[family-name:var(--font-heading)] text-xl font-semibold tracking-tight transition-colors ${isScrolled ? 'text-foreground' : 'text-card'
              }`}
          >
            ASTON ESTATES
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`font-[family-name:var(--font-heading)] text-sm font-medium tracking-wide transition-colors hover:text-muted-foreground ${isScrolled ? 'text-foreground' : 'text-card/90'
                  }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Button
              asChild
              className={`hidden rounded-xl font-[family-name:var(--font-heading)] text-sm font-medium uppercase tracking-wide transition-all duration-300 md:inline-flex ${isScrolled
                  ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                  : 'bg-card text-foreground hover:bg-card/90'
                }`}
            >
              <a href="#contact">Schedule a Tour</a>
            </Button>

            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className={`md:hidden ${isScrolled ? 'text-foreground' : 'text-card'}`}
              aria-label="Open menu"
            >
              <Menu className="size-6" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background"
          >
            <div className="flex h-full flex-col p-6">
              <div className="flex items-center justify-between">
                <span className="font-[family-name:var(--font-heading)] text-xl font-semibold tracking-tight">
                  ASTON ESTATES
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="size-6" />
                </button>
              </div>

              <nav className="mt-12 flex flex-col gap-6">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-[family-name:var(--font-heading)] text-2xl font-medium tracking-tight text-foreground"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <div className="mt-auto">
                <Button
                  asChild
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full rounded-xl bg-primary font-[family-name:var(--font-heading)] uppercase tracking-wide text-primary-foreground"
                >
                  <a href="#contact">Schedule a Tour</a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
