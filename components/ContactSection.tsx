'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Phone, Mail, MapPin, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <section id="contact" className="bg-foreground py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-[family-name:var(--font-heading)] text-xs font-medium uppercase tracking-[0.3em] text-card/50">
              Get in Touch
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-heading)] text-4xl font-semibold tracking-tight text-card md:text-5xl">
              <span className="text-balance">Schedule Your Private Tour</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-card/60">
              Experience luxury living firsthand. Our dedicated team will guide
              you through our exclusive properties and help you find your
              perfect home.
            </p>

            <div className="mt-12 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-card/20 bg-card/5">
                  <Phone className="size-5 text-card" />
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-heading)] text-sm font-semibold tracking-tight text-card">Phone</h3>
                  <p className="mt-1 text-sm text-card/60">+1 (212) 555-0199</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-card/20 bg-card/5">
                  <Mail className="size-5 text-card" />
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-heading)] text-sm font-semibold tracking-tight text-card">Email</h3>
                  <p className="mt-1 text-sm text-card/60">concierge@astonestates.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-card/20 bg-card/5">
                  <MapPin className="size-5 text-card" />
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-heading)] text-sm font-semibold tracking-tight text-card">Office</h3>
                  <p className="mt-1 text-sm text-card/60">
                    432 Park Avenue, 57th Floor
                    <br />
                    New York, NY 10022
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="rounded-2xl border border-border bg-card p-8 md:p-10">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-12 text-center"
                >
                  <div className="flex size-16 items-center justify-center rounded-full bg-foreground">
                    <CheckCircle className="size-8 text-background" />
                  </div>
                  <h3 className="mt-6 font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-tight text-foreground">
                    Thank You
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    We&apos;ve received your inquiry. Our team will contact you
                    within 24 hours to schedule your private tour.
                  </p>
                  <Button
                    onClick={() => {
                      setIsSubmitted(false)
                      setFormData({ name: '', email: '', phone: '', message: '' })
                    }}
                    variant="outline"
                    className="mt-8 rounded-xl font-[family-name:var(--font-heading)] uppercase tracking-wide"
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <>
                  <h3 className="font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-tight text-foreground">
                    Request a Tour
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Fill out the form below and we&apos;ll be in touch shortly.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="font-[family-name:var(--font-heading)] text-xs font-medium uppercase tracking-wide text-foreground"
                      >
                        Full Name
                      </label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Smith"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        required
                        className="h-12 rounded-xl"
                      />
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="font-[family-name:var(--font-heading)] text-xs font-medium uppercase tracking-wide text-foreground"
                        >
                          Email
                        </label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          required
                          className="h-12 rounded-xl"
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="phone"
                          className="font-[family-name:var(--font-heading)] text-xs font-medium uppercase tracking-wide text-foreground"
                        >
                          Phone
                        </label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="h-12 rounded-xl"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="font-[family-name:var(--font-heading)] text-xs font-medium uppercase tracking-wide text-foreground"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        placeholder="Tell us about your ideal property..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="flex w-full rounded-xl border border-input bg-transparent px-4 py-3 text-base shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="h-12 w-full rounded-xl bg-primary font-[family-name:var(--font-heading)] uppercase tracking-wide text-primary-foreground hover:bg-primary/90"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <svg
                            className="size-4 animate-spin"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Send className="size-4" />
                          Send Message
                        </span>
                      )}
                    </Button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
