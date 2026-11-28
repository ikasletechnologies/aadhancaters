import type React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface GalleryPaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

/**
 * Circular pagination controls: Previous | 1 | 2 | 3 | Next.
 * Hidden automatically when totalPages <= 1.
 */
export const GalleryPagination: React.FC<GalleryPaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav className="gal-pagination" aria-label="Gallery pagination">
      <button
        type="button"
        className="gal-page-btn"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        aria-label="Previous page"
      >
        <ChevronLeft size={18} strokeWidth={2.2} />
      </button>

      {pages.map((p) => {
        const isActive = p === currentPage
        return (
          <button
            key={p}
            type="button"
            className={`gal-page-btn${isActive ? ' gal-page-btn--active' : ''}`}
            onClick={() => onPageChange(p)}
            aria-current={isActive ? 'page' : undefined}
            aria-label={`Page ${p}`}
          >
            {p}
          </button>
        )
      })}

      <button
        type="button"
        className="gal-page-btn"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        aria-label="Next page"
      >
        <ChevronRight size={18} strokeWidth={2.2} />
      </button>
    </nav>
  )
}

