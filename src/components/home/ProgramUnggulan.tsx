import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { ambilSeriUnggulan, type SeriKatalog } from '../../services/catalog'
import SeriCard from '../catalog/SeriCard'
import { Kosong, Pemuatan } from '../common/StateBox'

export default function ProgramUnggulan() {
  const [seri, setSeri] = useState<SeriKatalog[]>([])
  const [memuat, setMuat] = useState(true)
  const [bisaKiri, setBisaKiri] = useState(false)
  const [bisaKanan, setBisaKanan] = useState(false)
  const sliderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let masihAktif = true
    void ambilSeriUnggulan().then((data) => {
      if (!masihAktif) return
      setSeri(data)
      setMuat(false)
    })
    return () => {
      masihAktif = false
    }
  }, [])

  const cekScroll = () => {
    const el = sliderRef.current
    if (!el) return
    setBisaKiri(el.scrollLeft > 4)
    setBisaKanan(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }

  useEffect(() => {
    cekScroll()
    window.addEventListener('resize', cekScroll)
    return () => window.removeEventListener('resize', cekScroll)
  }, [seri, memuat])

  const geser = (arah: 'kiri' | 'kanan') => {
    const el = sliderRef.current
    if (!el) return
    const kartu = el.firstElementChild as HTMLElement | null
    const langkah = kartu ? kartu.offsetWidth + 16 : el.clientWidth * 0.8
    el.scrollBy({
      left: arah === 'kiri' ? -langkah : langkah,
      behavior: 'smooth',
    })
  }

  return (
    <section aria-labelledby="judul-unggulan">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2
            id="judul-unggulan"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            className="text-xl font-bold text-perpusnas-blue dark:text-slate-100 sm:text-2xl"
          >
            Program Unggulan
          </h2>
          <p className="mt-1 text-sm text-perpusnas-gray-600 dark:text-slate-400">
            Seri pilihan untuk mulai menjelajah arsip WBS.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {seri.length > 0 && !memuat && (
            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={() => geser('kiri')}
                disabled={!bisaKiri}
                aria-label="Geser ke kiri"
                className={`flex h-9 w-9 items-center justify-center rounded-full border border-perpusnas-blue/20 bg-white text-perpusnas-blue shadow-sm transition dark:border-[#F5B700]/40 dark:bg-slate-900 dark:text-[#F5B700] ${
                  bisaKiri
                    ? 'hover:bg-perpusnas-blue hover:text-white dark:hover:bg-[#F5B700] dark:hover:text-slate-950'
                    : 'cursor-not-allowed opacity-35'
                }`}
              >
                <ChevronLeft size={18} strokeWidth={2.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => geser('kanan')}
                disabled={!bisaKanan}
                aria-label="Geser ke kanan"
                className={`flex h-9 w-9 items-center justify-center rounded-full border border-perpusnas-blue/20 bg-white text-perpusnas-blue shadow-sm transition dark:border-[#F5B700]/40 dark:bg-slate-900 dark:text-[#F5B700] ${
                  bisaKanan
                    ? 'hover:bg-perpusnas-blue hover:text-white dark:hover:bg-[#F5B700] dark:hover:text-slate-950'
                    : 'cursor-not-allowed opacity-35'
                }`}
              >
                <ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" />
              </button>
            </div>
          )}

          <Link
            to="/program"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-perpusnas-blue/10 px-4 py-2 text-xs font-semibold text-perpusnas-blue transition-colors hover:bg-perpusnas-blue hover:text-white dark:bg-[#F5B700]/15 dark:text-[#F5B700] dark:hover:bg-[#F5B700] dark:hover:text-slate-950"
          >
            Semua seri
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="mt-5">
        {memuat ? (
          <Pemuatan pesan="Memuat program unggulan..." />
        ) : seri.length === 0 ? (
          <Kosong
            judul="Belum ada seri unggulan"
            pesan="Daftar seri akan muncul setelah katalog tersedia."
          />
        ) : (
          <div
            ref={sliderRef}
            onScroll={cekScroll}
            className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 py-2 scroll-px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 sm:scroll-px-6 lg:-mx-8 lg:px-8 lg:scroll-px-8"
          >
            {seri.map((item) => (
              <div
                key={item.id}
                className="w-[82%] shrink-0 snap-start sm:w-[44%] lg:w-[30%]"
              >
                <SeriCard seri={item} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}