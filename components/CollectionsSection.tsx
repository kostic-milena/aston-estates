'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const collections = [
  {
    id: 'waterfront',
    title: 'Waterfront',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop',
    count: 24,
  },
  {
    id: 'modernist',
    title: 'Modernist',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop',
    count: 18,
  },
  {
    id: 'penthouse',
    title: 'Penthouse',
    image:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2080&auto=format&fit=crop',
    count: 12,
  },
  {
    id: 'estate',
    title: 'Estate',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop',
    count: 31,
  },
  {
    id: 'mountain',
    title: 'Mountain View',
    image:
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=2065&auto=format&fit=crop',
    count: 15,
  },
  {
    id: 'historic',
    title: 'Historic',
    image:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop',
    count: 9,
  },
]

interface CollectionsSectionProps {
  onCategorySelect?: (category: string) => void
  selectedCategory?: string
}

export function CollectionsSection({
  onCategorySelect,
  selectedCategory,
}: CollectionsSectionProps) {
  const handleClick = (categoryId: string) => {
    if (onCategorySelect) {
      onCategorySelect(categoryId)
      const listingsSection = document.getElementById('listings')
      if (listingsSection) {
        listingsSection.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <section id="collections" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Curated Collections
          </h2>
          <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
            Explore our carefully curated property collections, each representing
            a distinct lifestyle and architectural vision.
          </p>
        </motion.div>

        <div className="scrollbar-hide -mx-6 flex gap-4 overflow-x-auto px-6 pb-4">
          {collections.map((collection, index) => {
            const isSelected = selectedCategory === collection.id

            return (
              <motion.button
                key={collection.id}
                onClick={() => handleClick(collection.id)}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group relative w-64 shrink-0 overflow-hidden rounded-xl border border-border text-left transition-all duration-300 md:w-72 ${
                  isSelected ? 'ring-2 ring-foreground ring-offset-2' : ''
                }`}
              >
                <div className="aspect-[3/4]">
                  <img
                    src={collection.image}
                    alt={collection.title}
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold tracking-tight text-card">
                        {collection.title}
                      </h3>
                      <p className="text-xs uppercase tracking-wider text-card/60">
                        {collection.count} Properties
                      </p>
                    </div>
                    <div
                      className={`flex size-10 items-center justify-center rounded-full backdrop-blur-sm transition-all duration-300 ${
                        isSelected
                          ? 'bg-card'
                          : 'bg-card/20 group-hover:bg-card'
                      }`}
                    >
                      <ArrowRight className={`size-5 transition-transform group-hover:translate-x-0.5 ${isSelected ? 'text-foreground' : 'text-card group-hover:text-foreground'}`} />
                    </div>
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
