import { useEffect, useMemo, useRef, useState } from 'react'
import { BookOpen, ChevronLeft, ChevronRight, Headphones, Mic, Radio } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { ambilBannerPublik, type BannerBeranda } from '../../services/banner'

const IKON_MAP: Record<string, LucideIcon> = {
  Radio,
  Mic,
  BookOpen,
  Headphones,
}

const DEFAULT_SLIDES: BannerBeranda[] = [
  {
    id: 'radio-wbs',
    judul_baris1: 'RADIO',
    judul_baris2: 'WBS',
    jadwal: 'SIARAN LANGSUNG • 24 JAM',
    deskripsi: 'Alunan musik, informasi literasi, dan kabar terbaru dari Perpusnas RI.',
    warna_bg: 'bg-[#0B3B60]',
    ikon: 'Radio',
    gambar_path: null,
    gambar_url: null,
    tampilkan_teks: false,
    tautan: null,
    urutan: 1,
    aktif: true,
  },
  {
    id: 'lib-talks',
    judul_baris1: 'LIB',
    judul_baris2: 'TALKS',
    jadwal: 'SETIAP SENIN • 10:00 WIB',
    deskripsi: 'Bincang santai seputar dunia perpustakaan, buku, dan pegiat literasi.',
    warna_bg: 'bg-[#0d6268]',
    ikon: 'Mic',
    gambar_path: null,
    gambar_url: null,
    tampilkan_teks: false,
    tautan: null,
    urutan: 2,
    aktif: true,
  },
  {
    id: 'naskah-nusantara',
    judul_baris1: 'NASKAH',
    judul_baris2: 'NUSANTARA',
    jadwal: 'SETIAP RABU • 13:00 WIB',
    deskripsi: 'Mengupas kisah dan kekayaan manuskrip kuno koleksi Nusantara.',
    warna_bg: 'bg-[#7a2835]',
    ikon: 'BookOpen',
    gambar_path: null,
    gambar_url: null,
    tampilkan_teks: false,
    tautan: null,
    urutan: 3,
    aktif: true,
  },
  {
    id: 'audio-book',
    judul_baris1: 'AUDIO',
    judul_baris2: 'BOOK',
    jadwal: '00:00 - 05:00 WIB',
    deskripsi: 'Dengarkan pembacaan kisah sastra pilihan untuk menemani waktu istirahat.',
    warna_bg: 'bg-[#2c2f7a]',
    ikon: 'Headphones',
    gambar_path: null,
    gambar_url: null,
    tampilkan_teks: false,
    tautan: null,
    urutan: 4,
    aktif: true,
  },
]

export default function HeroCarousel() {
  const [slides, setSlides] = useState<BannerBeranda[]>(DEFAULT_SLIDES)
  const [indexAktif, setIndexAktif] = useState(0)
  const sliderRef = useRef<HTMLDivElement>(null)
  const scrollTimerRef = useRef<number | null>(null)
  const sedangLompatRef = useRef(false)

  // Jika slide > 1, tambahkan kloning slide terakhir di depan & slide pertama di belakang
  const trackSlides = useMemo(() => {
    if (slides.length <= 1) return slides
    return [slides[slides.length - 1], ...slides, slides[0]]
  }, [slides])

  useEffect(() => {
    let masihAktif = true
    void ambilBannerPublik().then((data) => {
      if (!masihAktif || data.length === 0) return
      setSlides(data)
      setIndexAktif(0)
    })
    return () => {
      masihAktif = false
    }
  }, [])

  // Posisikan scroll awal di slide asli pertama (posisi 1 pada trackSlides)
  useEffect(() => {
    const el = sliderRef.current
    if (!el || slides.length <= 1) return
    const frame = requestAnimationFrame(() => {
      el.scrollLeft = el.clientWidth
    })
    return () => cancelAnimationFrame(frame)
  }, [slides])

  const geserKeTrack = (trackIndex: number) => {
    const el = sliderRef.current
    if (!el) return
    el.scrollTo({
      left: trackIndex * el.clientWidth,
      behavior: 'smooth',
    })
  }

  const prev = () => {
    const el = sliderRef.current
    if (!el || slides.length <= 1) return
    const posisiSekarang = Math.round(el.scrollLeft / (el.clientWidth || 1))
    geserKeTrack(posisiSekarang - 1)
  }

  const next = () => {
    const el = sliderRef.current
    if (!el || slides.length <= 1) return
    const posisiSekarang = Math.round(el.scrollLeft / (el.clientWidth || 1))
    geserKeTrack(posisiSekarang + 1)
  }

  const keSlide = (realIndex: number) => {
    if (slides.length <= 1) return
    geserKeTrack(realIndex + 1)
    setIndexAktif(realIndex)
  }

  const onScroll = () => {
    const el = sliderRef.current
    if (!el || el.clientWidth === 0 || slides.length <= 1 || sedangLompatRef.current) return

    const posisi = Math.round(el.scrollLeft / el.clientWidth)
    const realIndex =
      posisi === 0 ? slides.length - 1 : posisi === trackSlides.length - 1 ? 0 : posisi - 1
    if (realIndex !== indexAktif) setIndexAktif(realIndex)

    // Tunggu scroll berhenti, lalu lompat instan jika berada di kloningan ujung
    if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current)
    scrollTimerRef.current = window.setTimeout(() => {
      const posisiAkhir = Math.round(el.scrollLeft / el.clientWidth)
      if (posisiAkhir === 0) {
        sedangLompatRef.current = true
        el.scrollLeft = slides.length * el.clientWidth
        requestAnimationFrame(() => {
          sedangLompatRef.current = false
        })
      } else if (posisiAkhir === trackSlides.length - 1) {
        sedangLompatRef.current = true
        el.scrollLeft = el.clientWidth
        requestAnimationFrame(() => {
          sedangLompatRef.current = false
        })
      }
    }, 150)
  }

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current)
    }
  }, [])

  // Auto-slide setiap 6 detik (selalu maju ke kanan tanpa pernah mundur)
  useEffect(() => {
    if (slides.length <= 1) return
    const timer = setInterval(() => {
      const el = sliderRef.current
      if (!el) return
      const posisiSekarang = Math.round(el.scrollLeft / (el.clientWidth || 1))
      el.scrollTo({
        left: (posisiSekarang + 1) * el.clientWidth,
        behavior: 'smooth',
      })
    }, 6000)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <section
      aria-label="Sorotan program siaran"
      className="relative overflow-hidden rounded-2xl bg-[#0B3B60] text-white"
    >
      <div
        ref={sliderRef}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {trackSlides.map((slide, trackIdx) => {
          const IkonProgram = IKON_MAP[slide.ikon] ?? Radio
          const pakaiGambarPenuh = Boolean(slide.gambar_url) && !slide.tampilkan_teks

          return (
            <div
              key={`${slide.id}-${trackIdx}`}
              className={`relative min-h-[340px] w-full shrink-0 snap-start overflow-hidden sm:min-h-[420px] lg:min-h-[480px] ${slide.warna_bg || 'bg-[#0B3B60]'}`}
            >
              {slide.gambar_url ? (
                <>
                  <img
                    src={slide.gambar_url}
                    alt={`${slide.judul_baris1} ${slide.judul_baris2}`.trim() || 'Banner WBS'}
                    draggable={false}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
                  />
                  {!pakaiGambarPenuh && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent"
                    />
                  )}
                </>
              ) : (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 left-[10%] h-[160%] w-[56%] -rotate-12 rounded-[64px] border-[48px] border-white/10"
                />
              )}

              {!pakaiGambarPenuh && (
                <div className="relative z-10 mx-auto flex min-h-[340px] max-w-5xl flex-col items-center justify-between gap-8 px-14 py-10 sm:min-h-[420px] sm:px-20 md:flex-row lg:min-h-[480px] lg:py-14">
                  <div className="flex flex-col items-center text-center md:items-start md:text-left">
                    {slide.jadwal && (
                      <span className="inline-block rounded-full bg-white/20 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                        {slide.jadwal}
                      </span>
                    )}
                    <h2
                      style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                      className="mt-3 text-5xl font-extrabold uppercase leading-[0.94] tracking-tight sm:text-6xl lg:text-[72px]"
                    >
                      {slide.judul_baris1}
                      {slide.judul_baris2 && (
                        <>
                          <br />
                          {slide.judul_baris2}
                        </>
                      )}
                    </h2>
                    {slide.deskripsi && (
                      <p className="mt-4 max-w-md text-sm font-medium leading-relaxed text-white/90 sm:text-base">
                        {slide.deskripsi}
                      </p>
                    )}
                  </div>

                  {!slide.gambar_url && (
                    <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-[32px] bg-white/15 text-white shadow-inner backdrop-blur-sm sm:h-44 sm:w-44 lg:h-52 lg:w-52">
                      <IkonProgram size={72} strokeWidth={1.75} aria-hidden="true" />
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Slide sebelumnya"
            className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white transition hover:bg-black/55 sm:left-4"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Slide berikutnya"
            className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white transition hover:bg-black/55 sm:right-4"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>

          <div className="absolute inset-x-0 bottom-4 z-20 flex justify-center gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => keSlide(i)}
                aria-label={`Tampilkan slide ${slide.judul_baris1} ${slide.judul_baris2}`.trim()}
                className={`h-2.5 w-2.5 rounded-full border border-white transition ${
                  i === indexAktif ? 'bg-white' : 'bg-black/25 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}