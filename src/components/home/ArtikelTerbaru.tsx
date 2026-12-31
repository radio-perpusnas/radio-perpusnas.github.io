import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CalendarDays } from 'lucide-react'
import { ambilArtikelTerbaru } from '../../services/artikel'
import type { Artikel } from '../../types/database.types'
import { formatTanggalArtikel, namaKategoriArtikel } from '../../utils/formatArtikel'

export default function ArtikelTerbaru() {
  const [artikel, setArtikel] = useState<Artikel[]>([])

  useEffect(() => {
    let masihAktif = true
    void ambilArtikelTerbaru(3).then(({ artikel: data }) => {
      if (masihAktif) setArtikel(data)
    })
    return () => {
      masihAktif = false
    }
  }, [])

  if (artikel.length === 0) return null

  return (
    <section aria-labelledby="artikel-terbaru-judul">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2
            id="artikel-terbaru-judul"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            className="text-xl font-bold text-perpusnas-blue dark:text-slate-100 sm:text-2xl"
          >
            Berita &amp; Artikel Terbaru
          </h2>
          <p className="mt-1 text-sm text-perpusnas-gray-600 dark:text-slate-400">
            Informasi dan tulisan resmi dari Layanan Radio dan Siniar WBS.
          </p>
        </div>
        <Link
          to="/berita"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-perpusnas-blue/10 px-4 py-2 text-xs font-semibold text-perpusnas-blue transition-colors hover:bg-perpusnas-blue hover:text-white dark:bg-sky-400/15 dark:text-sky-300 dark:hover:bg-sky-400 dark:hover:text-slate-950"
        >
          Lihat semua
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-5 divide-y divide-slate-200/80 border-t border-slate-200/80 dark:divide-slate-800 dark:border-slate-800">
        {artikel.map((item) => {
          const gambar = item.gambar_url ?? `${import.meta.env.BASE_URL}placeholder-poster.svg`

          return (
            <Link
              key={item.id}
              to={`/berita/${item.slug}`}
              className="group flex flex-col gap-4 py-4 transition-colors sm:flex-row sm:items-center sm:gap-5"
            >
              {/* Thumbnail kiri ramping */}
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl bg-perpusnas-blue-light dark:bg-slate-800 sm:w-44 lg:w-48">
                <img
                  src={gambar}
                  alt={item.teks_alternatif ?? (item.gambar_url ? item.judul : '')}
                  width={384}
                  height={240}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Konten teks kanan */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-perpusnas-gray-600 dark:text-slate-400">
                  <span className="rounded-full bg-perpusnas-blue-light px-2.5 py-0.5 font-semibold text-perpusnas-blue dark:bg-sky-400/15 dark:text-sky-300">
                    {namaKategoriArtikel(item.kategori)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={13} aria-hidden="true" />
                    {formatTanggalArtikel(item.diterbitkan_pada)}
                  </span>
                </div>

                <h3
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                  className="mt-1.5 text-base font-bold leading-snug text-perpusnas-blue transition-colors group-hover:text-[#0d6268] dark:text-slate-100 dark:group-hover:text-sky-300 sm:text-lg"
                >
                  {item.judul}
                </h3>

                {item.ringkasan && (
                  <p className="mt-1 line-clamp-2 max-w-2xl text-sm leading-relaxed text-perpusnas-gray-600 dark:text-slate-400">
                    {item.ringkasan}
                  </p>
                )}

                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-perpusnas-blue transition-colors group-hover:text-[#0d6268] dark:text-sky-300 dark:group-hover:text-sky-200">
                  Baca selengkapnya
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}