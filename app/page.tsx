'use client'

import { useState } from 'react'
import { Navigation } from '@/components/Navigation'
import { HeroSection } from '@/components/HeroSection'
import { CollectionsSection } from '@/components/CollectionsSection'
import { ListingsSection } from '@/components/ListingsSection'
import { ProcessSection } from '@/components/ProcessSection'
import { ContactSection } from '@/components/ContactSection'
import { Footer } from '@/components/Footer'

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <CollectionsSection
        onCategorySelect={setSelectedCategory}
        selectedCategory={selectedCategory}
      />
      <ListingsSection initialFilter={selectedCategory} />
      <ProcessSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
