import { Link } from 'react-router-dom'
import { Facebook, Instagram, Mail, MapPin, Youtube } from 'lucide-react'
import { lacakKlikMenu } from '../../services/ga4'

const mediaSosial = [
  { label: 'YouTube WBS', href: 'https://www.youtube.com/@WBSRadioPerpusnas', ikon: Youtube },
  { label: 'Instagram', href: 'https://www.instagram.com/perpusnas.go.id', ikon: Instagram },
  { label: 'Facebook', href: 'https://www.facebook.com/ayokeperpusnas', ikon: Facebook },
]

export default function Footer() {
  return (
    <footer className="bg-perpusnas-blue-dark pb-20 text-white dark:border-t dark:border-slate-800/80 dark:bg-slate-900/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-xl bg-white p-2 shadow-sm dark:border dark:border-white/15 dark:bg-white/10">
              <img
                src={`${import.meta.env.BASE_URL}LOGO-PERPUSNAS.svg`}
                alt="Logo Perpustakaan Nasional RI"
                width={52}
                height={46}
                className="h-11 w-[50px] object-contain"
              />
            </div>
            <div>
              <p className="text-base font-bold tracking-tight">WBS Perpusnas</p>
              <p className="text-xs text-perpusnas-gold/90">Radio &amp; Siniar</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
            Layanan Radio dan Siniar Widya Bahana Swara Perpustakaan Nasional RI. Siaran literasi untuk seluruh pemustaka,
            kapan saja dan di mana saja.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-perpusnas-gold">Tautan Cepat</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            <li>
              <Link className="inline-block transition-all hover:translate-x-1 hover:text-perpusnas-gold" to="/jadwal" onClick={() => lacakKlikMenu('Jadwal Siaran', '/jadwal', 'footer')}>Jadwal Siaran</Link>
            </li>
            <li>
              <Link className="inline-block transition-all hover:translate-x-1 hover:text-perpusnas-gold" to="/program" onClick={() => lacakKlikMenu('Jelajah Program', '/program', 'footer')}>Jelajah Program</Link>
            </li>
            <li>
              <Link className="inline-block transition-all hover:translate-x-1 hover:text-perpusnas-gold" to="/berita" onClick={() => lacakKlikMenu('Berita & Artikel', '/berita', 'footer')}>Berita &amp; Artikel</Link>
            </li>
            <li>
              <Link className="inline-block transition-all hover:translate-x-1 hover:text-perpusnas-gold" to="/tentang" onClick={() => lacakKlikMenu('Tentang WBS', '/tentang', 'footer')}>Tentang WBS</Link>
            </li>
            <li>
              <Link className="inline-block transition-all hover:translate-x-1 hover:text-perpusnas-gold" to="/kontak" onClick={() => lacakKlikMenu('Kontak & WhatsApp', '/kontak', 'footer')}>Kontak &amp; WhatsApp</Link>
            </li>
            <li>
              <Link className="inline-block transition-all hover:translate-x-1 hover:text-perpusnas-gold" to="/kebijakan-privasi" onClick={() => lacakKlikMenu('Kebijakan Privasi', '/kebijakan-privasi', 'footer')}>Kebijakan Privasi</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-perpusnas-gold">Hubungi Studio</h2>
          <div className="mt-4 space-y-3 text-sm text-white/75">
            <p className="flex items-start gap-2.5 leading-relaxed">
              <MapPin size={16} className="mt-0.5 shrink-0 text-perpusnas-gold/90" aria-hidden="true" />
              <span>
                Gedung Fasilitas Layanan Perpustakaan Nasional RI, Jl. Medan Merdeka Selatan No. 11, Jakarta Pusat 10110
              </span>
            </p>
            <a
              href="mailto:wbsradio@perpusnas.go.id"
              className="inline-flex items-center gap-2.5 text-white transition-colors hover:text-perpusnas-gold"
            >
              <Mail size={16} className="shrink-0 text-perpusnas-gold/90" aria-hidden="true" />
              wbsradio@perpusnas.go.id
            </a>
          </div>
          <div className="mt-5 flex gap-3">
            {mediaSosial.map(({ label, href, ikon: Ikon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-full border border-white/20 p-2.5 text-white/80 transition-all hover:border-perpusnas-gold hover:bg-perpusnas-gold/10 hover:text-perpusnas-gold"
              >
                <Ikon size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 dark:border-slate-800/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Prototipe karya mahasiswa magang. Belum menjadi situs resmi Perpustakaan Nasional RI.</p>
          <p>Pusat Jasa Informasi Perpustakaan dan Pengelolaan Naskah Nusantara (PUJASINTARA)</p>
        </div>
      </div>
    </footer>
  )
}
