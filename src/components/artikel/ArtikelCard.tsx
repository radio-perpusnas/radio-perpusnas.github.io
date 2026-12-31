import { Link } from 'react-router-dom'
import { ArrowUpRight, CalendarDays } from 'lucide-react'
import type { Artikel } from '../../types/database.types'
import { formatTanggalArtikel, namaKategoriArtikel } from '../../utils/formatArtikel'

type Props = {
  artikel: Artikel
  ke?: string
}

export default function ArtikelCard({ artikel, ke }: Props) {
  const tujuan = ke ?? `/berita/${artikel.slug}`
  const gambar = artikel.gambar_url ?? `${import.meta.env.BASE_URL}placeholder-poster.svg`
  const isArtikel = artikel.kategori === 'artikel'

  const badgeStyle = isArtikel
    ? 'bg-[#0d6268]/10 text-[#0d6268] dark:bg-teal-500/20 dark:text-teal-300'
    : 'bg-[#0B3B60]/10 text-[#0B3B60] dark:bg-sky-500/20 dark:text-sky-300'

  const hoverBorder = isArtikel
    ? 'hover:border-[#0d6268]/50 dark:hover:border-teal-400/50'
    : 'hover:border-[#0B3B60]/50 dark:hover:border-sky-400/50'

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-300/80 bg-white shadow-md shadow-slate-200/60 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:shadow-none ${hoverBorder}`}
    >
      <Link
        to={tujuan}
        className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B60] dark:focus-visible:ring-sky-400"
        aria-label={`Baca ${artikel.judul}`}
      >
        <div className="relative h-44 w-full shrink-0 overflow-hidden bg-perpusnas-blue-light dark:bg-slate-800">
          <img
            src={gambar}
            alt={artikel.teks_alternatif ?? (artikel.gambar_url ? artikel.judul : '')}
            width={640}
            height={360}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
            <span className={`inline-flex items-center rounded-full px-3 py-1 ${badgeStyle}`}>
              {namaKategoriArtikel(artikel.kategori)}
            </span>
            <span className="inline-flex items-center gap-1 text-perpusnas-gray-600 dark:text-slate-400">
              <CalendarDays size={12} aria-hidden="true" />
              {formatTanggalArtikel(artikel.diterbitkan_pada)}
            </span>
          </div>

          <h3
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            className={`mt-3 text-base font-bold leading-snug text-perpusnas-blue transition-colors dark:text-slate-100 ${
              isArtikel
                ? 'group-hover:text-[#0d6268] dark:group-hover:text-teal-300'
                : 'group-hover:text-[#0B3B60] dark:group-hover:text-sky-300'
            }`}
          >
            {artikel.judul}
          </h3>

          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-perpusnas-gray-600 dark:text-slate-400">
            {artikel.ringkasan}
          </p>

          <div className="mt-auto pt-4">
            <span
              className={`flex items-center justify-between border-t border-slate-200/80 pt-3 text-xs font-bold transition-colors dark:border-slate-800 ${
                isArtikel
                  ? 'text-[#0d6268] dark:text-teal-300'
                  : 'text-perpusnas-blue dark:text-sky-300'
              }`}
            >
              Baca selengkapnya
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}