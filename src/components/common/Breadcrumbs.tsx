import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

type Item = { label: string; ke?: string }

export default function Breadcrumbs({ items }: { items: Item[] }) {
  return (
    <nav
      aria-label="Peta halaman"
      className="mb-6 flex flex-wrap items-center gap-1 text-xs text-perpusnas-gray-600 dark:text-slate-400"
    >
      <Link
        to="/"
        className="hover:text-perpusnas-blue hover:underline dark:hover:text-[#F5B700]"
      >
        Beranda
      </Link>
      {items.map((item, idx) => (
        <span key={`${item.label}-${idx}`} className="flex items-center gap-1">
          <ChevronRight size={12} aria-hidden="true" className="text-slate-400 dark:text-slate-500" />
          {item.ke ? (
            <Link
              to={item.ke}
              className="hover:text-perpusnas-blue hover:underline dark:hover:text-[#F5B700]"
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-perpusnas-gray-900 dark:text-slate-100">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  )
}