import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Headphones, Mic2, X } from 'lucide-react'
import { ambilPenyiar, type Penyiar } from '../../services/catalog'
import { bandingkanUrutan } from '../../utils/urutan'
import { Kosong, Pemuatan } from '../common/StateBox'

const fotoBawaan = `${import.meta.env.BASE_URL}placeholder-penyiar.svg`

type FilterPeran = 'announcer' | 'host'

type PenyiarDenganPeran = Penyiar & {
  peran?: string | null
  role?: string | null
  urutan?: number | null
  created_at?: string | null
  tampilkan_nama?: boolean | null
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
  tampilkanFilter: _tampilkanFilter = true,
}: OnAirPersonalitiesProps) {
  const [penyiar, setPenyiar] = useState<PenyiarDenganPeran[]>([])
  const [memuat, setMuat] = useState(true)
  const [filter, setFilter] = useState<FilterPeran>('announcer')
  const [dipilih, setDipilih] = useState<PenyiarDenganPeran | null>(null)
  const [modalTerlihat, setModalTerlihat] = useState(false)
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
    return penyiar
      .filter((orang) => deteksiPeran(orang) === filter)
      .sort(bandingkanUrutan)
  }, [penyiar, filter])

  const cekScroll = useCallback(() => {
    const el = sliderRef.current
    if (!el) return
    setBisaKiri(el.scrollLeft > 4)
    setBisaKanan(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    const el = sliderRef.current
    if (!el) return
    el.scrollTo({ left: 0 })
    const timer = window.setTimeout(cekScroll, 100)
    window.addEventListener('resize', cekScroll)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('resize', cekScroll)
    }
  }, [filter, tersaring.length, memuat, cekScroll])

  useEffect(() => {
    if (!dipilih) {
      setModalTerlihat(false)
      return
    }
    const raf = window.requestAnimationFrame(() => setModalTerlihat(true))
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') tutupModal()
    }
    const overflowAwal = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.cancelAnimationFrame(raf)
      document.body.style.overflow = overflowAwal
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [dipilih])

  const tutupModal = () => {
    setModalTerlihat(false)
    window.setTimeout(() => setDipilih(null), 180)
  }

  const geserSlider = (arah: 'kiri' | 'kanan') => {
    const el = sliderRef.current
    if (!el) return
    const kartu = el.firstElementChild as HTMLElement | null
    const langkah = kartu ? kartu.offsetWidth + 14 : Math.max(el.clientWidth * 0.8, 260)
    el.scrollBy({
      left: arah === 'kiri' ? -langkah : langkah,
      behavior: 'smooth',
    })
  }

  const daftarTab: { id: FilterPeran; label: string; ikon: typeof Mic2 }[] = [
    { id: 'announcer', label: 'Announcer/Broadcaster', ikon: Mic2 },
    { id: 'host', label: 'Host', ikon: Headphones },
  ]

  const isDipilihHost = dipilih ? deteksiPeran(dipilih) === 'host' : false
  const IkonDipilih = isDipilihHost ? Headphones : Mic2

  const activeTabClass =
    'bg-slate-900 text-white shadow-sm dark:bg-[#F5B700] dark:text-slate-950'

  const badgeClass =
    'bg-slate-900 text-white ring-2 ring-white dark:bg-[#F5B700] dark:text-slate-950 dark:ring-slate-900'

  return (
    <section aria-labelledby="judul-penyiar">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-4 dark:border-slate-800 sm:flex-row sm:items-end">
        <div>
          <h2
            id="judul-penyiar"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl"
          >
            On-Air Personalities
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Suara-suara di balik siaran radio dan siniar Widya Bahana Swara Perpusnas.
          </p>
        </div>

        <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto">
          {tersaring.length > 0 && !memuat && (
            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={() => geserSlider('kiri')}
                disabled={!bisaKiri}
                aria-label="Geser ke kiri"
                className={`flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-800 shadow-sm transition dark:border-[#F5B700]/40 dark:bg-slate-900 dark:text-[#F5B700] ${
                  bisaKiri
                    ? 'hover:border-slate-900 hover:bg-slate-900 hover:text-white dark:hover:border-[#F5B700] dark:hover:bg-[#F5B700] dark:hover:text-slate-950'
                    : 'cursor-not-allowed opacity-35'
                }`}
              >
                <ChevronLeft size={18} strokeWidth={2.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => geserSlider('kanan')}
                disabled={!bisaKanan}
                aria-label="Geser ke kanan"
                className={`flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-800 shadow-sm transition dark:border-[#F5B700]/40 dark:bg-slate-900 dark:text-[#F5B700] ${
                  bisaKanan
                    ? 'hover:border-slate-900 hover:bg-slate-900 hover:text-white dark:hover:border-[#F5B700] dark:hover:bg-[#F5B700] dark:hover:text-slate-950'
                    : 'cursor-not-allowed opacity-35'
                }`}
              >
                <ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" />
              </button>
            </div>
          )}

          <div
            role="tablist"
            aria-label="Filter peran penyiar"
            className="grid w-full grid-cols-2 items-center gap-1 rounded-xl border border-slate-300 bg-slate-100/90 p-1 dark:border-slate-700/80 dark:bg-slate-800/80 sm:inline-flex sm:w-auto sm:gap-1.5 sm:p-1.5"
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
                  className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-[11px] font-bold transition-all sm:shrink-0 sm:gap-2 sm:px-4 sm:text-sm ${
                    aktif
                      ? activeTabClass
                      : 'text-slate-600 hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700/70 dark:hover:text-[#F5B700]'
                  }`}
                >
                  <Ikon
                    size={14}
                    className="shrink-0 sm:h-[15px] sm:w-[15px]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mt-5">
        {memuat ? (
          <Pemuatan pesan="Memuat daftar penyiar..." />
        ) : tersaring.length === 0 ? (
          <Kosong
            judul={`Belum ada data ${filter === 'host' ? 'Host' : 'Announcer/Broadcaster'}`}
            pesan="Foto dan bio penyiar akan muncul di sini setelah pengelola menambahkannya."
          />
        ) : (
          <ul
            ref={sliderRef}
            onScroll={cekScroll}
            className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-smooth px-4 py-2 scroll-px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 sm:scroll-px-6 lg:-mx-8 lg:px-8 lg:scroll-px-8"
          >
            {tersaring.map((orang) => {
              const isHost = deteksiPeran(orang) === 'host'
              const IkonPeran = isHost ? Headphones : Mic2

              const cardFrameStyle =
                'border-2 border-slate-400/90 bg-white hover:border-slate-900 focus-visible:ring-slate-700 dark:border dark:border-[#F5B700]/45 dark:bg-slate-900/90 dark:hover:border-[#F5B700] dark:focus-visible:ring-[#F5B700]'

              const photoBorderStyle =
                'border-slate-300 dark:border-[#F5B700]/30'

              return (
                <li
                  key={orang.id}
                  className="w-[58%] shrink-0 snap-start sm:w-[32%] md:w-[24%] lg:w-[21%] xl:w-[19%]"
                >
                  <button
                    type="button"
                    onClick={() => setDipilih(orang)}
                    className={`group flex h-full w-full cursor-pointer flex-col rounded-2xl p-2 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:shadow-none ${cardFrameStyle}`}
                  >
                    <div className="relative w-full">
                      <div
                        className={`aspect-[4/5] w-full overflow-hidden rounded-xl border bg-slate-100 dark:bg-slate-800 ${photoBorderStyle}`}
                      >
                        <img
                          src={orang.foto_url ?? fotoBawaan}
                          alt={orang.foto_url ? `Foto ${orang.nama}` : 'Foto penyiar belum tersedia'}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      <span
                        className={`absolute bottom-0 left-1/2 inline-flex max-w-[96%] -translate-x-1/2 translate-y-1/2 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-tight shadow-sm sm:text-[10px] ${badgeClass}`}
                      >
                        <IkonPeran size={11} aria-hidden="true" className="shrink-0" />
                        <span>
                          {isHost ? 'Host' : 'Announcer/Broadcaster'}
                        </span>
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col items-center justify-start px-1 pb-1 pt-5 text-center">
                      {orang.tampilkan_nama && orang.nama?.trim() && (
                        <h3
                          style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                          className="line-clamp-1 text-sm font-bold text-slate-900 dark:text-slate-100"
                        >
                          {orang.nama}
                        </h3>
                      )}
                      {orang.bio && (
                        <p
                          className={`text-[11px] leading-snug text-slate-600 dark:text-slate-400 ${
                            orang.tampilkan_nama && orang.nama?.trim()
                              ? 'mt-1 line-clamp-2'
                              : 'line-clamp-3'
                          }`}
                        >
                          {orang.bio}
                        </p>
                      )}
                    </div>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      {dipilih && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-nama-penyiar"
          onClick={tutupModal}
          className={`fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm transition-opacity duration-200 ${
            modalTerlihat ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-xs overflow-hidden rounded-2xl border-2 border-slate-400 bg-white p-4 shadow-2xl transition-all duration-200 dark:border-[#F5B700]/65 dark:bg-slate-900 sm:max-w-[340px] ${
              modalTerlihat ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-2 scale-95 opacity-0'
            }`}
          >
            <button
              type="button"
              onClick={tutupModal}
              aria-label="Tutup detail penyiar"
              className="absolute right-5 top-5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/55 text-white backdrop-blur-sm transition-colors hover:bg-slate-950/80"
            >
              <X size={16} aria-hidden="true" />
            </button>

            <div className="relative mx-auto w-full">
              <div className="aspect-[4/5] max-h-[46vh] w-full overflow-hidden rounded-xl border border-slate-300 bg-slate-100 dark:border-[#F5B700]/30 dark:bg-slate-800">
                <img
                  src={dipilih.foto_url ?? fotoBawaan}
                  alt={dipilih.foto_url ? `Foto ${dipilih.nama}` : 'Foto penyiar belum tersedia'}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <span
                className={`absolute bottom-0 left-1/2 inline-flex max-w-[96%] -translate-x-1/2 translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1 text-[10px] font-bold uppercase tracking-tight shadow-sm sm:text-[11px] ${badgeClass}`}
              >
                <IkonDipilih size={12} aria-hidden="true" className="shrink-0" />
                {isDipilihHost ? 'Host' : 'Announcer/Broadcaster'}
              </span>
            </div>

            <div className="flex flex-col items-center px-2 pb-1 pt-6 text-center">
              {dipilih.tampilkan_nama && dipilih.nama?.trim() && (
                <h3
                  id="modal-nama-penyiar"
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                  className="text-lg font-bold text-slate-900 dark:text-slate-100 sm:text-xl"
                >
                  {dipilih.nama}
                </h3>
              )}

              <p
                className={`line-clamp-4 whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-300 ${
                  dipilih.tampilkan_nama && dipilih.nama?.trim() ? 'mt-1.5' : ''
                }`}
              >
                {dipilih.bio || 'Belum ada bio singkat untuk penyiar ini.'}
              </p>

              <button
                type="button"
                onClick={tutupModal}
                className="mt-5 w-full rounded-full border border-slate-400 bg-slate-100 px-6 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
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