import { useEffect, useState, type FormEvent } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { LogIn, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { lacakEvent, lacakKlikMenu } from '../../services/ga4'

const navigasi = [
  { label: 'Beranda', ke: '/' },
  { label: 'Jadwal', ke: '/jadwal' },
  { label: 'Program', ke: '/program' },
  { label: 'Berita', ke: '/berita' },
  { label: 'Tentang', ke: '/tentang' },
  { label: 'Kontak', ke: '/kontak' },
]

function kelasTautan(isActive: boolean, seluler = false) {
  const dasar = seluler
    ? 'block rounded-xl px-4 py-3 text-sm transition-colors'
    : 'rounded-full px-3.5 py-2 text-sm transition-colors'

  return isActive
    ? `${dasar} bg-perpusnas-blue/10 font-semibold text-perpusnas-blue dark:bg-[#F5B700]/15 dark:text-[#F5B700]`
    : `${dasar} font-medium text-perpusnas-gray-600 hover:bg-slate-100 hover:text-perpusnas-blue dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-[#F5B700]`
}

function ThemeToggle({
  gelap,
  onToggle,
}: {
  gelap: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={gelap}
      aria-label={gelap ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
      onClick={onToggle}
      className="relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border border-slate-200 bg-slate-100 p-1 transition-colors dark:border-slate-700 dark:bg-slate-800"
    >
      {/* Ikon latar */}
      <span className="flex w-full items-center justify-between px-1 text-slate-400 dark:text-slate-500">
        <Sun size={12} aria-hidden="true" />
        <Moon size={12} aria-hidden="true" />
      </span>

      {/* Bulatan geser */}
      <span
        className={`absolute left-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-perpusnas-blue shadow-sm transition-transform duration-200 dark:bg-slate-950 dark:text-[#F5B700] ${
          gelap ? 'translate-x-6' : 'translate-x-0'
        }`}
      >
        {gelap ? <Moon size={13} aria-hidden="true" /> : <Sun size={13} aria-hidden="true" />}
      </span>
    </button>
  )
}

export default function Header() {
  const [menuBuka, setMenuBuka] = useState(false)
  const [kataKunci, setKataKunci] = useState('')
  const [gelap, setGelap] = useState(() => {
    if (typeof window === 'undefined') return false
    return localStorage.getItem('wbs-theme') === 'dark'
  })
  const navigate = useNavigate()

  useEffect(() => {
    const root = document.documentElement
    if (gelap) {
      root.classList.add('dark')
      localStorage.setItem('wbs-theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('wbs-theme', 'light')
    }
  }, [gelap])

  function cari(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const q = kataKunci.trim()
    if (!q) return
    navigate(`/cari?q=${encodeURIComponent(q)}`)
    setKataKunci('')
    setMenuBuka(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur-md transition-colors dark:border-slate-800/80 dark:bg-slate-950/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:gap-4 lg:px-8">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-90"
          aria-label="Beranda Radio & Siniar WBS Perpusnas"
          onClick={() => setMenuBuka(false)}
        >
          <img
            src={`${import.meta.env.BASE_URL}LOGO-PERPUSNAS.svg`}
            alt="Logo Perpustakaan Nasional RI"
            width={45}
            height={40}
            className="h-10 w-[45px] shrink-0 object-contain"
          />
          <span className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-perpusnas-blue dark:text-slate-100">
              WBS Perpusnas
            </span>
            <span className="block text-[11px] font-medium text-perpusnas-gray-600 dark:text-slate-400">
              Radio &amp; Siniar
            </span>
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="mx-auto hidden items-center gap-1 lg:flex">
          {navigasi.map((item) => (
            <NavLink
              key={item.ke}
              to={item.ke}
              end={item.ke === '/'}
              className={({ isActive }) => kelasTautan(isActive)}
              onClick={() => lacakKlikMenu(item.label, item.ke, 'header')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <form onSubmit={cari} role="search" className="hidden w-48 lg:block xl:w-60">
          <div className="relative">
            <Search
              size={15}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
            />
            <input
              type="search"
              value={kataKunci}
              onChange={(e) => setKataKunci(e.target.value)}
              placeholder="Cari program atau episode..."
              aria-label="Cari program atau episode"
              className="w-full rounded-full border border-slate-200/80 bg-slate-50 py-2 pl-9 pr-4 text-sm text-perpusnas-gray-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-perpusnas-blue focus:bg-white focus:ring-2 focus:ring-perpusnas-blue/15 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:border-slate-700 dark:focus:border-[#F5B700]/70 dark:focus:bg-slate-900 dark:focus:ring-[#F5B700]/20"
            />
          </div>
        </form>

        {/* Toggle Dark/Light Mode (Desktop) */}
        <div className="hidden lg:flex lg:items-center">
          <ThemeToggle gelap={gelap} onToggle={() => setGelap((prev) => !prev)} />
        </div>

        <Link
          to="/admin/masuk"
          onClick={() => lacakEvent('masuk_click', { posisi: 'header' })}
          className="hidden shrink-0 items-center gap-1.5 rounded-full bg-perpusnas-blue px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-perpusnas-blue/90 hover:shadow dark:bg-[#F5B700] dark:text-slate-950 dark:hover:bg-[#e0a800] lg:inline-flex"
        >
          <LogIn size={14} aria-hidden="true" />
          Masuk
        </Link>

        {/* Toggle & Tombol Menu (Mobile) */}
        <div className="ml-auto flex items-center gap-2 lg:hidden">
          <ThemeToggle gelap={gelap} onToggle={() => setGelap((prev) => !prev)} />
          <button
            type="button"
            onClick={() => setMenuBuka((buka) => !buka)}
            aria-label={menuBuka ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuBuka}
            aria-controls="menu-seluler"
            className="rounded-xl border border-slate-200 p-2 text-perpusnas-blue transition-colors hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {menuBuka ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuBuka && (
        <div
          id="menu-seluler"
          className="border-t border-slate-200/70 bg-white px-4 py-4 shadow-lg dark:border-slate-800 dark:bg-slate-950 lg:hidden"
        >
          <form onSubmit={cari} role="search" className="mb-3">
            <div className="relative">
              <Search
                size={15}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
              />
              <input
                type="search"
                value={kataKunci}
                onChange={(e) => setKataKunci(e.target.value)}
                placeholder="Cari program atau episode..."
                aria-label="Cari program atau episode"
                className="w-full rounded-full border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-4 text-sm text-perpusnas-gray-900 outline-none transition-all placeholder:text-slate-400 focus:border-perpusnas-blue focus:bg-white focus:ring-2 focus:ring-perpusnas-blue/15 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#F5B700]/70 dark:focus:bg-slate-900"
              />
            </div>
          </form>
          <nav aria-label="Navigasi seluler" className="space-y-1">
            {navigasi.map((item) => (
              <NavLink
                key={item.ke}
                to={item.ke}
                end={item.ke === '/'}
                className={({ isActive }) => kelasTautan(isActive, true)}
                onClick={() => {
                  setMenuBuka(false)
                  lacakKlikMenu(item.label, item.ke, 'header')
                }}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <Link
            to="/admin/masuk"
            onClick={() => {
              setMenuBuka(false)
              lacakEvent('masuk_click', { posisi: 'header' })
            }}
            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-perpusnas-blue px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-perpusnas-blue/90 dark:bg-[#F5B700] dark:text-slate-950 dark:hover:bg-[#e0a800]"
          >
            <LogIn size={16} aria-hidden="true" />
            Masuk Panel Pengelola
          </Link>
        </div>
      )}
    </header>
  )
}