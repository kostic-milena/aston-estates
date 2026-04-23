'use client'

import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PropertyCard } from '@/components/PropertyCard'
import { FilterBar } from '@/components/FilterBar'
import { properties, getPropertiesByCategory } from '@/lib/properties'

interface ListingsSectionProps {
  initialFilter?: string
}

export function ListingsSection({ initialFilter = 'all' }: ListingsSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState(initialFilter)

  useEffect(() => {
    if (initialFilter !== selectedFilter) {
      setSelectedFilter(initialFilter)
    }
  }, [initialFilter])

  const filteredProperties = useMemo(() => {
    return getPropertiesByCategory(selectedFilter)
  }, [selectedFilter])

  return (
    <section id="listings" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Live Listings
          </h2>
          <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
            Browse our current selection of extraordinary properties. Each
            residence represents the pinnacle of luxury living.
          </p>
        </motion.div>

        <div className="mb-8">
          <FilterBar selected={selectedFilter} onSelect={setSelectedFilter} />
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProperties.map((property, index) => (
              <PropertyCard
                key={property.id}
                property={property}
                index={index}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredProperties.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-16 text-center"
          >
            <p className="font-[family-name:var(--font-heading)] text-xl text-muted-foreground">
              No properties found in this category.
            </p>
            <button
              onClick={() => setSelectedFilter('all')}
              className="mt-4 font-medium text-foreground underline-offset-4 hover:underline"
            >
              View all properties
            </button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
