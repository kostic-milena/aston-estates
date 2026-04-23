'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Bath, BedDouble, Maximize, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Property } from '@/lib/properties'

interface PropertyCardProps {
  property: Property
  index: number
}

export function PropertyCard({ property, index }: PropertyCardProps) {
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

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-xl border border-border bg-card transition-shadow duration-300 hover:shadow-lg"
    >
      <Link href={`/properties/${property.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={property.image}
            alt={property.title}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />

          {property.status !== 'available' && (
            <Badge
              className={`absolute left-4 top-4 rounded-lg font-[family-name:var(--font-heading)] text-[10px] font-medium uppercase tracking-wider ${
                property.status === 'new'
                  ? 'border-none bg-foreground text-background'
                  : 'border-none bg-background text-foreground'
              }`}
            >
              {property.status === 'new' ? 'New Construction' : 'Sold'}
            </Badge>
          )}

          <div className="absolute bottom-4 left-4 right-4">
            <p className="font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-tight text-card">
              {formatPrice(property.price)}
            </p>
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-balance font-[family-name:var(--font-heading)] text-lg font-semibold tracking-tight text-card-foreground transition-colors group-hover:text-muted-foreground">
            {property.title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{property.address}</p>

          <div className="mt-4 flex items-center gap-4 border-t border-border pt-4">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <BedDouble className="size-3.5" />
              <span className="text-xs font-medium">{property.beds} Beds</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Bath className="size-3.5" />
              <span className="text-xs font-medium">{property.baths} Baths</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Maximize className="size-3.5" />
              <span className="text-xs font-medium">{formatNumber(property.sqft)} Sqft</span>
            </div>
          </div>
        </div>
      </Link>

      <div className="px-5 pb-5">
        <Button
          asChild
          variant="outline"
          className="w-full gap-2 rounded-xl border-border font-[family-name:var(--font-heading)] text-xs font-medium uppercase tracking-wide transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-background hover:shadow-lg"
        >
          <Link href={`/properties/${property.id}`}>
            View Details
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </motion.article>
  )
}
