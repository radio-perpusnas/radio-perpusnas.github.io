import { Link } from 'react-router-dom'
import { ArrowRight, Radio, Youtube } from 'lucide-react'
import AcaraMendatang from '../components/home/AcaraMendatang'
import ArtikelTerbaru from '../components/home/ArtikelTerbaru'
import HeroCarousel from '../components/home/HeroCarousel'
import HeroOnAir from '../components/home/HeroOnAir'
import MitraKami from '../components/home/MitraKami'
import OnAirPersonalities from '../components/home/OnAirPersonalities'
import ProgramUnggulan from '../components/home/ProgramUnggulan'
import VideoTerbaru from '../components/home/VideoTerbaru'

const ringkasan = [
  {
    ikon: Radio,
    label: 'Live 24 Jam',
    judul: 'Siaran Radio',
    deskripsi: 'Dengarkan radio WBS langsung dari studio tanpa terputus saat menjelajah situs.',
    aksi: 'Lihat jadwal',
    ke: '/jadwal',
    cardBg:
      'bg-gradient-to-br from-[#f0f6fb] via-white to-white border-[#0B3B60]/15 hover:border-[#0B3B60]/35 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900/90 dark:border-slate-800 dark:hover:border-sky-400/40',
    ikonBg:
      'bg-[#0B3B60] text-white shadow-sm shadow-[#0B3B60]/25 dark:bg-sky-500/20 dark:text-sky-300 dark:shadow-none',
    badgeBg: 'bg-[#0B3B60]/10 text-[#0B3B60] dark:bg-sky-400/15 dark:text-sky-300',
    watermarkColor: 'text-[#0B3B60]/[0.05] dark:text-sky-400/[0.06]',
    accentBar: 'bg-[#0B3B60] dark:bg-sky-400',
  },
  {
    ikon: Youtube,
    label: '331+ Episode',
    judul: 'Video Siniar',
    deskripsi: 'Jelajahi seri resmi dan rekaman pilihan program siaran Widya Bahana Swara.',
    aksi: 'Jelajahi katalog',
    ke: '/program',
    cardBg:
      'bg-gradient-to-br from-[#eef7f7] via-white to-white border-[#0d6268]/15 hover:border-[#0d6268]/35 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900/90 dark:border-slate-800 dark:hover:border-teal-400/40',
    ikonBg:
      'bg-[#0d6268] text-white shadow-sm shadow-[#0d6268]/25 dark:bg-teal-500/20 dark:text-teal-300 dark:shadow-none',
    badgeBg: 'bg-[#0d6268]/10 text-[#0d6268] dark:bg-teal-400/15 dark:text-teal-300',
    watermarkColor: 'text-[#0d6268]/[0.05] dark:text-teal-400/[0.06]',
    accentBar: 'bg-[#0d6268] dark:bg-teal-400',
  },
]

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="space-y-6">
        <HeroCarousel />
        <HeroOnAir />
      </div>

      <section aria-label="Layanan WBS" className="mt-8 grid gap-5 sm:grid-cols-2">
        {ringkasan.map(
          ({
            ikon: Ikon,
            label,
            judul,
            deskripsi,
            aksi,
            ke,
            cardBg,
            ikonBg,
            badgeBg,
            watermarkColor,
            accentBar,
          }) => (
            <Link
              key={judul}
              to={ke}
              className={`group relative flex items-start gap-5 overflow-hidden rounded-2xl border p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-7 ${cardBg}`}
            >
              {/* Garis aksen tipis di sisi atas */}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-1 ${accentBar}`}
              />

              {/* Watermark ikon besar transparan di pojok kanan bawah */}
              <Ikon
                aria-hidden="true"
                size={128}
                strokeWidth={1.25}
                className={`pointer-events-none absolute -bottom-6 -right-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${watermarkColor}`}
              />

              {/* Kotak Ikon Solid di Kiri */}
              <span
                className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105 ${ikonBg}`}
              >
                <Ikon size={26} strokeWidth={1.8} aria-hidden="true" />
              </span>

              {/* Konten Teks di Kanan */}
              <div className="relative z-10 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                    className="text-xl font-bold tracking-tight text-[#0B3B60] dark:text-slate-100"
                  >
                    {judul}
                  </h2>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${badgeBg}`}>
                    {label}
                  </span>
                </div>

                <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {deskripsi}
                </p>

                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0B3B60] dark:text-sky-300">
                  {aksi}
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          )
        )}
      </section>

      <div className="mt-10 space-y-10">
        <AcaraMendatang />
        <VideoTerbaru />
        <ProgramUnggulan />
        <ArtikelTerbaru />
        <OnAirPersonalities />
        <MitraKami />
      </div>
    </div>
  )
}