import { useState, useEffect } from 'react'
import { TraditionalMenuHero } from '@/components/menu'

const VALID_CATEGORIES = ['breakfast', 'lunch', 'dinner', 'sweet', 'bakshanam', 'custom']

export function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const p = window.location.pathname.toLowerCase().replace('/', '')
      const h = window.location.hash.replace('#', '').toLowerCase()
      if (VALID_CATEGORIES.includes(p)) return p
      if (VALID_CATEGORIES.includes(h)) return h
    }
    return 'overview'
  })

  useEffect(() => {
    const handleLocation = () => {
      const p = window.location.pathname.toLowerCase().replace('/', '')
      const h = window.location.hash.replace('#', '').toLowerCase()
      if (VALID_CATEGORIES.includes(p)) {
        setActiveCategory(p)
      } else if (VALID_CATEGORIES.includes(h)) {
        setActiveCategory(h)
      } else {
        setActiveCategory('overview')
      }
    }
    window.addEventListener('hashchange', handleLocation)
    window.addEventListener('popstate', handleLocation)
    return () => {
      window.removeEventListener('hashchange', handleLocation)
      window.removeEventListener('popstate', handleLocation)
    }
  }, [])

  const handleSelectCategory = (id: string) => {
    setActiveCategory(id)
    if (id === 'overview') {
      window.history.pushState(null, '', '/menu')
    } else {
      window.history.pushState(null, '', `#${id}`)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <TraditionalMenuHero
      activeCategory={activeCategory}
      onCategorySelect={handleSelectCategory}
    />
  )
}
