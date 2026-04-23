'use client'

import { use, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Maximize,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Check,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { getPropertyById } from '@/lib/properties'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'

export default function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const property = getPropertyById(id)
  const [selectedImage, setSelectedImage] = useState(0)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  if (!property) {
    return (
      <main className="min-h-screen">
        <Navigation />
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-20">
          <h1 className="font-[family-name:var(--font-heading)] text-3xl font-semibold tracking-tight">Property Not Found</h1>
          <p className="mt-4 text-muted-foreground">
            The property you&apos;re looking for doesn&apos;t exist.
          </p>
          <Button asChild className="mt-8">
            <Link href="/#listings">Browse All Properties</Link>
          </Button>
        </div>
        <Footer />
      </main>
    )
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="mx-auto max-w-7xl px-6 pb-20 pt-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            href="/#listings"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to Listings
          </Link>
        </motion.div>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1fr,380px]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <img
                  src={property.images[selectedImage]}
                  alt={property.title}
                  className="size-full object-cover"
                />
                {property.status !== 'available' && (
                  <Badge
                    className={`absolute left-6 top-6 text-sm uppercase tracking-wider ${
                      property.status === 'new'
                        ? 'border-none bg-accent text-accent-foreground'
                        : 'border-none bg-foreground/80 text-background'
                    }`}
                  >
                    {property.status === 'new' ? 'New Construction' : 'Sold'}
                  </Badge>
                )}
              </div>

              <div className="mt-4 grid grid-cols-4 gap-3">
                {property.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative aspect-[4/3] overflow-hidden rounded-lg transition-all duration-300 ${
                      selectedImage === index
                        ? 'ring-2 ring-accent ring-offset-2'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${property.title} - Image ${index + 1}`}
                      className="size-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-10"
            >
              <div className="flex flex-wrap items-center gap-2">
                {property.category.map((cat) => (
                  <Badge
                    key={cat}
                    variant="secondary"
                    className="capitalize"
                  >
                    {cat}
                  </Badge>
                ))}
              </div>

              <h1 className="mt-4 font-[family-name:var(--font-heading)] text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                {property.title}
              </h1>

              <div className="mt-3 flex items-center gap-2 text-muted-foreground">
                <MapPin className="size-4" />
                <span>{property.address}</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 grid grid-cols-2 gap-4 rounded-xl border border-border bg-card p-6 sm:grid-cols-5"
            >
              <div className="text-center">
                <p className="font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                  {formatPrice(property.price)}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                  Price
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2">
                  <BedDouble className="size-5 text-foreground" />
                  <span className="font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-tight text-foreground">
                    {property.beds}
                  </span>
                </div>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                  Bedrooms
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2">
                  <Bath className="size-5 text-foreground" />
                  <span className="font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-tight text-foreground">
                    {property.baths}
                  </span>
                </div>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                  Bathrooms
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2">
                  <Maximize className="size-5 text-foreground" />
                  <span className="font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-tight text-foreground">
                    {formatNumber(property.sqft)}
                  </span>
                </div>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                  Sq. Ft.
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2">
                  <Calendar className="size-5 text-foreground" />
                  <span className="font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-tight text-foreground">
                    {property.yearBuilt}
                  </span>
                </div>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                  Year Built
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-10"
            >
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-tight text-foreground">
                About This Property
              </h2>
              <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-muted-foreground">
                {property.description}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-10"
            >
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-tight text-foreground">
                Features &amp; Amenities
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {property.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 rounded-xl border border-border bg-card p-4"
                  >
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground">
                      <Check className="size-4 text-background" />
                    </div>
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-10"
            >
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-tight text-foreground">
                Location
              </h2>
              <div className="mt-4 aspect-[16/9] overflow-hidden rounded-xl border border-border bg-muted">
                <div className="flex size-full flex-col items-center justify-center gap-4 text-muted-foreground">
                  <MapPin className="size-12 text-accent/50" />
                  <div className="text-center">
                    <p className="font-medium text-foreground">
                      {property.address}
                    </p>
                    <p className="mt-1 text-sm">
                      Interactive map coming soon
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:sticky lg:top-28 lg:h-fit"
          >
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-4">
                <img
                  src={property.agent.image}
                  alt={property.agent.name}
                  className="size-16 rounded-xl object-cover"
                />
                <div>
                  <p className="font-[family-name:var(--font-heading)] font-semibold tracking-tight text-foreground">
                    {property.agent.name}
                  </p>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    Listing Agent
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <a
                  href={`tel:${property.agent.phone}`}
                  className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Phone className="size-4" />
                  <span>{property.agent.phone}</span>
                </a>
                <a
                  href={`mailto:${property.agent.email}`}
                  className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="size-4" />
                  <span>{property.agent.email}</span>
                </a>
              </div>

              <div className="my-6 border-t border-border" />

              <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold tracking-tight text-foreground">
                Request Information
              </h3>

              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div>
                  <Input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className="rounded-xl bg-background"
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    className="rounded-xl bg-background"
                  />
                </div>
                <div>
                  <textarea
                    placeholder={`I'm interested in ${property.title}...`}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    rows={4}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full rounded-xl bg-primary font-[family-name:var(--font-heading)] uppercase tracking-wide text-primary-foreground hover:bg-primary/90"
                  disabled={submitted}
                >
                  {submitted ? 'Request Sent!' : 'Request Info'}
                </Button>
              </form>
            </div>

            <div className="mt-6 rounded-2xl border border-border bg-card p-6">
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold tracking-tight text-foreground">
                Schedule a Tour
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Experience this extraordinary residence in person.
              </p>
              <Button
                variant="outline"
                className="mt-4 w-full rounded-xl border-foreground font-[family-name:var(--font-heading)] uppercase tracking-wide text-foreground hover:bg-foreground hover:text-background"
              >
                Book a Viewing
              </Button>
            </div>
          </motion.aside>
        </div>
      </div>

      <Footer />
    </main>
  )
}
