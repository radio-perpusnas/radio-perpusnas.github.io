import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Headphones, Mic2, Radio, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ambilPenyiar, type Penyiar } from '../../services/catalog'
import { Kosong, Pemuatan } from '../common/StateBox'

const fotoBawaan = `${import.meta.env.BASE_URL}placeholder-penyiar.svg`

type FilterPeran = 'semua' | 'announcer' | 'host'

type PenyiarDenganPeran = Penyiar & {
  peran?: string | null
  role?: string | null
}

function deteksiPeran(orang: PenyiarDenganPeran): 'announcer' | 'host' {
  const nilai = (orang.peran ?? orang.role ?? '').toLowerCase()
  if (nilai.includes('host') || nilai.includes('moderator')) return 'host'
  return 'announcer'
}

interface OnAirPersonalitiesProps {
  tampilkanFilter?: boolean
}

export default function OnAirPersonalities({
  tampilkanFilter = false,
}: OnAirPersonalitiesProps) {
  const [penyiar, setPenyiar] = useState<PenyiarDenganPeran[]>([])
  const [memuat, setMuat] = useState(true)
  const [filter, setFilter] = useState<FilterPeran>('semua')
  const [dipilih, setDipilih] = useState<PenyiarDenganPeran | null>(null)
  const [bisaKiri, setBisaKiri] = useState(false)
  const [bisaKanan, setBisaKanan] = useState(false)
  const sliderRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    let masihAktif = true
    void ambilPenyiar().then((data) => {
      if (!masihAktif) return
      setPenyiar(data)
      setMuat(false)
    })
    return () => {
      masihAktif = false
    }
  }, [])

  const tersaring = useMemo(() => {
    if (!tampilkanFilter) return penyiar.slice(0, 3)
    if (filter === 'semua') return penyiar
    return penyiar.filter((orang) => deteksiPeran(orang) === filter)
  }, [penyiar, filter, tampilkanFilter])

  // Cek apakah slider bisa digeser ke kiri atau ke kanan
  const cekScroll = useCallback(() => {
    const el = sliderRef.current
    if (!el || !tampilkanFilter) return
    setBisaKiri(el.scrollLeft > 2)
    setBisaKanan(el.scrollLeft + el.clientWidth < el.scrollWidth - 2)
  }, [tampilkanFilter])

  useEffect(() => {
    const el = sliderRef.current
    if (!el || !tampilkanFilter) return
    el.scrollTo({ left: 0 })
    const timer = window.setTimeout(cekScroll, 100)
    el.addEventListener('scroll', cekScroll, { passive: true })
    window.addEventListener('resize', cekScroll)
    return () => {
      window.clearTimeout(timer)
      el.removeEventListener('scroll', cekScroll)
      window.removeEventListener('resize', cekScroll)
    }
  }, [filter, tersaring.length, tampilkanFilter, cekScroll])

  // Tutup modal dengan tombol Escape & kunci scroll background saat modal terbuka
  useEffect(() => {
    if (!dipilih) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDipilih(null)
    }
    const overflowAwal = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = overflowAwal
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [dipilih])

  const geserSlider = (arah: 'kiri' | 'kanan') => {
    if (!sliderRef.current) return
    const jarak = sliderRef.current.clientWidth * 0.85
    sliderRef.current.scrollBy({
      left: arah === 'kiri' ? -jarak : jarak,
      behavior: 'smooth',
    })
  }

  const daftarTab: { id: FilterPeran; label: string; ikon: typeof Radio }[] = [
    { id: 'semua', label: 'Semua', ikon: Radio },
    { id: 'announcer', label: 'Announcer / Broadcaster', ikon: Mic2 },
    { id: 'host', label: 'Host', ikon: Headphones },
  ]

  const isDipilihHost = dipilih ? deteksiPeran(dipilih) === 'host' : false
  const IkonDipilih = isDipilihHost ? Headphones : Mic2

  return (
    <section aria-labelledby="judul-penyiar">
      {/* Header Section */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-4 dark:border-slate-800 sm:flex-row sm:items-end">
        <div>
          <h2
            id="judul-penyiar"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            className="mt-1 text-xl font-bold tracking-tight text-[#0B3B60] dark:text-slate-100 sm:text-2xl"
          >
            On-Air Personalities
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Suara-suara di balik siaran radio dan siniar Widya Bahana Swara Perpusnas.
          </p>
        </div>

        {/* Filter hanya tampil di halaman Tentang */}
        {tampilkanFilter && (
          <div
            role="tablist"
            aria-label="Filter peran penyiar"
            className="flex gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {daftarTab.map((tab) => {
              const Ikon = tab.ikon
              const aktif = filter === tab.id
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={aktif}
                  onClick={() => setFilter(tab.id)}
                  className={`relative inline-flex shrink-0 items-center gap-1.5 pb-2 text-xs font-bold transition-colors sm:text-sm ${
                    aktif
                      ? 'text-[#0B3B60] dark:text-sky-300'
                      : 'text-slate-500 hover:text-[#0B3B60] dark:text-slate-400 dark:hover:text-sky-300'
                  }`}
                >
                  <Ikon size={14} aria-hidden="true" />
                  {tab.label}
                  {aktif && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#0B3B60] dark:bg-sky-400"
                    />
                  )}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Konten Kartu */}
      <div className="mt-6">
        {memuat ? (
          <Pemuatan pesan="Memuat daftar penyiar..." />
        ) : tersaring.length === 0 ? (
          <Kosong
            judul={
              filter === 'semua'
                ? 'Profil penyiar belum diisi'
                : `Belum ada data ${filter === 'host' ? 'Host' : 'Announcer / Broadcaster'}`
            }
            pesan={
              filter === 'semua'
                ? 'Foto dan bio penyiar akan muncul di sini setelah pengelola menambahkannya.'
                : 'Pilih tab Semua untuk melihat jajaran tim siaran WBS lainnya.'
            }
          />
        ) : (
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            {/* Tombol Panah Kiri (Di Luar Kartu, ala Program Unggulan) */}
            {tampilkanFilter && tersaring.length > 3 && (
              <button
                type="button"
                onClick={() => geserSlider('kiri')}
                disabled={!bisaKiri}
                aria-label="Geser ke kiri"
                className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B3B60] text-white shadow-sm transition-all hover:bg-[#082d49] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 dark:disabled:bg-slate-800 dark:disabled:text-slate-600 sm:inline-flex"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
            )}

            <ul
              ref={sliderRef}
              className={
                tampilkanFilter
                  ? 'flex flex-1 snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
                  : 'grid flex-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'
              }
            >
              {tersaring.map((orang) => {
                const isHost = deteksiPeran(orang) === 'host'
                const IkonPeran = isHost ? Headphones : Mic2

                const headerBg = isHost
                  ? 'bg-gradient-to-r from-[#0d6268] via-[#117a82] to-[#1a9aa3] dark:from-teal-950 dark:via-teal-900 dark:to-teal-800'
                  : 'bg-gradient-to-r from-[#0B3B60] via-[#105082] to-[#1a6ba6] dark:from-slate-800 dark:via-sky-950 dark:to-sky-900'

                const badgeStyle = isHost
                  ? 'bg-[#0d6268] text-white shadow-sm shadow-[#0d6268]/25 dark:bg-teal-500/20 dark:text-teal-300 dark:shadow-none'
                  : 'bg-[#0B3B60] text-white shadow-sm shadow-[#0B3B60]/25 dark:bg-sky-500/20 dark:text-sky-300 dark:shadow-none'

                const borderHover = isHost
                  ? 'hover:border-[#0d6268]/50 dark:hover:border-teal-400/50'
                  : 'hover:border-[#0B3B60]/50 dark:hover:border-sky-400/50'

                return (
                  <li
                    key={orang.id}
                    className={
                      tampilkanFilter
                        ? 'w-[82%] shrink-0 snap-start sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]'
                        : undefined
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setDipilih(orang)}
                      className={`group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-300/80 bg-white text-center shadow-md shadow-slate-200/60 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B60] focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-900 dark:shadow-none dark:focus-visible:ring-sky-400 ${borderHover}`}
                    >
                      {/* Banner Warna di Bagian Atas */}
                      <div className={`relative h-20 w-full overflow-hidden ${headerBg}`}>
                        <IkonPeran
                          aria-hidden="true"
                          size={92}
                          strokeWidth={1.25}
                          className="pointer-events-none absolute -bottom-5 -right-2 text-white/15 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                        />
                      </div>

                      {/* Area Konten + Foto Mengapung */}
                      <div className="relative flex flex-1 flex-col items-center px-6 pb-6 text-center">
                        <img
                          src={orang.foto_url ?? fotoBawaan}
                          alt={orang.foto_url ? `Foto ${orang.nama}` : 'Foto penyiar belum tersedia'}
                          width={96}
                          height={96}
                          loading="lazy"
                          decoding="async"
                          className="-mt-12 h-24 w-24 rounded-full bg-slate-100 object-cover shadow-md ring-4 ring-white transition-transform duration-200 group-hover:scale-105 dark:bg-slate-800 dark:ring-slate-900"
                        />

                        {/* Badge Peran */}
                        <span
                          className={`mt-3.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide ${badgeStyle}`}
                        >
                          <IkonPeran size={12} aria-hidden="true" />
                          {isHost ? 'Host' : 'Announcer / Broadcaster'}
                        </span>

                        {/* Nama & Bio */}
                        <h3
                          style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                          className="mt-2.5 text-lg font-bold text-[#0B3B60] dark:text-slate-100"
                        >
                          {orang.nama}
                        </h3>
                        {orang.bio && (
                          <p className="mt-1 line-clamp-2 max-w-xs text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                            {orang.bio}
                          </p>
                        )}
                      </div>
                    </button>
                  </li>
                )
              })}
            </ul>

            {/* Tombol Panah Kanan (Di Luar Kartu, ala Program Unggulan) */}
            {tampilkanFilter && tersaring.length > 3 && (
              <button
                type="button"
                onClick={() => geserSlider('kanan')}
                disabled={!bisaKanan}
                aria-label="Geser ke kanan"
                className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B3B60] text-white shadow-sm transition-all hover:bg-[#082d49] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 dark:disabled:bg-slate-800 dark:disabled:text-slate-600 sm:inline-flex"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            )}

            {/* Tombol Panah + Label Sejajar di Samping Kanan Kartu (Khusus Beranda) */}
            {!tampilkanFilter && (
              <Link
                to="/tentang"
                aria-label="Lihat semua penyiar"
                title="Kenali semua tim"
                className="group flex shrink-0 flex-col items-center gap-2 self-center"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-300/80 bg-white text-[#0B3B60] shadow-sm transition-all duration-200 group-hover:border-[#0B3B60] group-hover:bg-[#0B3B60] group-hover:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-sky-300 dark:group-hover:border-sky-400 dark:group-hover:bg-sky-400 dark:group-hover:text-slate-950">
                  <ArrowRight
                    size={20}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="text-center text-[11px] font-semibold leading-tight text-[#0B3B60] dark:text-sky-300">
                  Lihat semua
                </span>
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Modal Detail Penyiar */}
      {dipilih && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-nama-penyiar"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setDipilih(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-200/80 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Banner Modal */}
            <div
              className={`relative h-28 w-full overflow-hidden ${
                isDipilihHost
                  ? 'bg-gradient-to-r from-[#0d6268] via-[#117a82] to-[#1a9aa3] dark:from-teal-950 dark:via-teal-900 dark:to-teal-800'
                  : 'bg-gradient-to-r from-[#0B3B60] via-[#105082] to-[#1a6ba6] dark:from-slate-800 dark:via-sky-950 dark:to-sky-900'
              }`}
            >
              <IkonDipilih
                aria-hidden="true"
                size={120}
                strokeWidth={1.25}
                className="pointer-events-none absolute -bottom-6 -right-3 text-white/15"
              />
              <button
                type="button"
                onClick={() => setDipilih(null)}
                aria-label="Tutup detail penyiar"
                className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/25 text-white transition-colors hover:bg-black/45"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {/* Isi Modal */}
            <div className="relative flex flex-col items-center px-6 pb-6 text-center">
              <img
                src={dipilih.foto_url ?? fotoBawaan}
                alt={dipilih.foto_url ? `Foto ${dipilih.nama}` : 'Foto penyiar belum tersedia'}
                width={112}
                height={112}
                className="relative z-10 -mt-14 h-28 w-28 shrink-0 rounded-full bg-slate-100 object-cover shadow-lg ring-4 ring-white dark:bg-slate-800 dark:ring-slate-900"
              />

              <span
                className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold tracking-wide ${
                  isDipilihHost
                    ? 'bg-[#0d6268] text-white dark:bg-teal-500/20 dark:text-teal-300'
                    : 'bg-[#0B3B60] text-white dark:bg-sky-500/20 dark:text-sky-300'
                }`}
              >
                <IkonDipilih size={13} aria-hidden="true" />
                {isDipilihHost ? 'Host' : 'Announcer / Broadcaster'}
              </span>

              <h3
                id="modal-nama-penyiar"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                className="mt-3 text-xl font-bold text-[#0B3B60] dark:text-slate-100"
              >
                {dipilih.nama}
              </h3>

              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {dipilih.bio || 'Belum ada bio singkat untuk penyiar ini.'}
              </p>

              <button
                type="button"
                onClick={() => setDipilih(null)}
                className="mt-6 rounded-full border border-slate-300 bg-slate-100 px-6 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}