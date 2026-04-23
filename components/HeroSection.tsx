'use client'

import { motion } from 'framer-motion'
import { Search, TrendingUp } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-foreground">
      <div className="absolute inset-0 lg:hidden">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
          alt="Modern glass skyscraper architecture"
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/85" />
      </div>

      <div className="relative mx-auto grid min-h-screen max-w-7xl lg:grid-cols-2">
        <div className="relative z-10 flex flex-col justify-center px-6 py-32 lg:py-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-[family-name:var(--font-heading)] text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground"
          >
            Since 1987
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-balance font-[family-name:var(--font-heading)] text-4xl font-semibold leading-[1.1] tracking-tight text-card md:text-5xl lg:text-6xl"
          >
            Crafting
            <br />
            <span className="text-card/60">Exceptional</span>
            <br />
            Living Spaces
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-md text-pretty text-base font-normal leading-relaxed text-card/60 md:text-lg"
          >
            Discover bespoke luxury residences in the most sought-after
            neighborhoods. Every detail, meticulously designed.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by Neighborhood"
                className="h-12 border-none bg-card/10 pl-10 text-card placeholder:text-card/50 focus-visible:ring-accent"
              />
            </div>
            <Button
              size="lg"
              className="h-12 rounded-xl bg-primary px-8 font-[family-name:var(--font-heading)] uppercase tracking-wide text-primary-foreground hover:bg-primary/90"
            >
              Explore
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex items-center gap-8"
          >
            <div>
              <p className="font-[family-name:var(--font-heading)] text-3xl font-semibold tracking-tight text-card">500+</p>
              <p className="text-xs uppercase tracking-wider text-card/50">Homes Built</p>
            </div>
            <div className="h-12 w-px bg-card/20" />
            <div>
              <p className="font-[family-name:var(--font-heading)] text-3xl font-semibold tracking-tight text-card">$2.1B</p>
              <p className="text-xs uppercase tracking-wider text-card/50">Total Value</p>
            </div>
            <div className="h-12 w-px bg-card/20" />
            <div>
              <p className="font-[family-name:var(--font-heading)] text-3xl font-semibold tracking-tight text-card">98%</p>
              <p className="text-xs uppercase tracking-wider text-card/50">Satisfaction</p>
            </div>
          </motion.div>
        </div>

        <div className="relative hidden lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute inset-0"
          >
            <img
              src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop"
              alt="Modern luxury residence with pool at dusk"
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/50 to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="absolute bottom-20 right-8 rounded-2xl border border-border bg-card/95 p-5 shadow-2xl backdrop-blur-sm"
          >
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-foreground/5">
                <TrendingUp className="size-5 text-foreground" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Market Trend
                </p>
                <p className="font-[family-name:var(--font-heading)] text-lg font-semibold tracking-tight text-foreground">
                  +12.4% YoY
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Luxury home values in Manhattan continue their upward trajectory
            </p>
          </motion.div>
        </div>
      </div>

      
    </section>
  )
}
