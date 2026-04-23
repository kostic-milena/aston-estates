'use client'

import { motion } from 'framer-motion'
import {
  Waves,
  Building2,
  Crown,
  Trees,
  Mountain,
  Castle,
  LayoutGrid,
} from 'lucide-react'

const categories = [
  { id: 'all', label: 'All', icon: LayoutGrid },
  { id: 'waterfront', label: 'Waterfront', icon: Waves },
  { id: 'modernist', label: 'Modernist', icon: Building2 },
  { id: 'penthouse', label: 'Penthouse', icon: Crown },
  { id: 'estate', label: 'Estate', icon: Trees },
  { id: 'mountain', label: 'Mountain View', icon: Mountain },
  { id: 'historic', label: 'Historic', icon: Castle },
]

interface FilterBarProps {
  selected: string
  onSelect: (id: string) => void
}

export function FilterBar({ selected, onSelect }: FilterBarProps) {
  return (
    <div className="scrollbar-hide flex gap-3 overflow-x-auto pb-2">
      {categories.map((category, index) => {
        const Icon = category.icon
        const isSelected = selected === category.id

        return (
          <motion.button
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            onClick={() => onSelect(category.id)}
            className={`flex shrink-0 items-center gap-2 rounded-xl border px-5 py-2.5 font-[family-name:var(--font-heading)] text-xs font-medium uppercase tracking-wide transition-all duration-300 ${
              isSelected
                ? 'border-foreground bg-foreground text-background'
                : 'border-border bg-card text-muted-foreground hover:border-foreground hover:text-foreground'
            }`}
          >
            <Icon className="size-4" />
            {category.label}
          </motion.button>
        )
      })}
    </div>
  )
}
