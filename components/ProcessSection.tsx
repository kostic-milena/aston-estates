'use client'

import { motion } from 'framer-motion'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'
import {
  Compass,
  PencilRuler,
  HardHat,
  KeyRound,
} from 'lucide-react'

const steps = [
  {
    id: 'discovery',
    title: 'Discovery',
    icon: Compass,
    heading: 'Understanding Your Vision',
    description:
      'We begin with an in-depth consultation to understand your lifestyle, preferences, and aspirations. Our team analyzes your needs, preferred locations, and investment goals to craft a personalized roadmap.',
    details: [
      'One-on-one consultation with our design team',
      'Site selection and feasibility analysis',
      'Budget planning and timeline development',
      'Initial concept sketches and mood boards',
    ],
    image:
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'design',
    title: 'Design',
    icon: PencilRuler,
    heading: 'Architectural Excellence',
    description:
      'Our award-winning architects transform your vision into detailed plans. Every element is meticulously designed to maximize space, light, and functionality while maintaining aesthetic brilliance.',
    details: [
      'Custom architectural drawings and 3D renderings',
      'Interior design and material selection',
      'Smart home integration planning',
      'Permit acquisition and regulatory compliance',
    ],
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2071&auto=format&fit=crop',
  },
  {
    id: 'construction',
    title: 'Construction',
    icon: HardHat,
    heading: 'Precision Building',
    description:
      'With plans approved, our master craftsmen bring your home to life. Using premium materials and time-honored techniques combined with modern technology, we ensure exceptional quality at every stage.',
    details: [
      'Foundation and structural framework',
      'Premium material sourcing and installation',
      'Weekly progress reports and site visits',
      'Quality assurance inspections',
    ],
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2076&auto=format&fit=crop',
  },
  {
    id: 'handover',
    title: 'Handover',
    icon: KeyRound,
    heading: 'Welcome Home',
    description:
      'The moment you have been waiting for. We conduct a comprehensive walkthrough, ensuring every detail meets our exacting standards and your expectations before handing you the keys to your dream home.',
    details: [
      'Final inspection and punch list completion',
      'Smart home system orientation',
      'Comprehensive warranty documentation',
      'Concierge move-in coordination',
    ],
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073&auto=format&fit=crop',
  },
]

export function ProcessSection() {
  return (
    <section id="process" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="font-[family-name:var(--font-heading)] text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
            Our Process
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Build With Us
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            From initial concept to the moment you receive your keys, we guide
            you through every step of creating your perfect residence.
          </p>
        </motion.div>

        <Tabs defaultValue="discovery" className="w-full">
          <TabsList className="mx-auto mb-10 grid h-auto w-full max-w-2xl grid-cols-2 gap-2 bg-transparent md:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon
              return (
                <TabsTrigger
                  key={step.id}
                  value={step.id}
                  className="flex flex-col gap-2 rounded-xl border border-border bg-card py-4 data-[state=active]:border-foreground data-[state=active]:bg-foreground data-[state=active]:text-background"
                >
                  <Icon className="size-5" />
                  <span className="font-[family-name:var(--font-heading)] text-xs font-medium uppercase tracking-wide">{step.title}</span>
                </TabsTrigger>
              )
            })}
          </TabsList>

          {steps.map((step, index) => (
            <TabsContent key={step.id} value={step.id} className="mt-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="grid gap-8 lg:grid-cols-2 lg:items-center"
              >
                <div className="order-2 lg:order-1">
                  <div className="flex items-center gap-3">
                    <span className="flex size-8 items-center justify-center rounded-full bg-foreground font-[family-name:var(--font-heading)] text-sm font-semibold text-background">
                      {index + 1}
                    </span>
                    <h3 className="font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                      {step.heading}
                    </h3>
                  </div>
                  <p className="mt-4 leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {step.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-3 text-sm text-foreground"
                      >
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-foreground" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="order-1 overflow-hidden rounded-2xl lg:order-2">
                  <img
                    src={step.image}
                    alt={step.heading}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
