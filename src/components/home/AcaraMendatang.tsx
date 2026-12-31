import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock, Tv } from 'lucide-react'
import { ambilAcaraMendatang, type AcaraMendatang } from '../../services/catalog'
import { formatTanggal, labelKanal } from '../../utils/formatters'
import { Kosong, Pemuatan } from '../common/StateBox'

function pecahTanggal(tanggalIso: string) {
  const bagian = formatTanggal(tanggalIso).split(' ')
  if (bagian.length >= 3) {
    return {
      hari: bagian[0],
      bulanTahun: `${bagian[1]} ${bagian[2]}`.toUpperCase(),
    }
  }
  return {
    hari: tanggalIso.slice(8, 10) || '--',
    bulanTahun: tanggalIso.slice(0, 7),
  }
}

export default function AcaraMendatang() {
  const [acara, setAcara] = useState<AcaraMendatang[]>([])
  const [memuat, setMuat] = useState(true)

  useEffect(() => {
    let masihAktif = true
    void ambilAcaraMendatang().then((data) => {
      if (!masihAktif) return
      setAcara(data)
      setMuat(false)
    })
    return () => {
      masihAktif = false
    }
  }, [])

  return (
    <section aria-labelledby="judul-acara">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2
            id="judul-acara"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            className="text-xl font-bold text-perpusnas-blue dark:text-slate-100 sm:text-2xl"
          >
            Acara Mendatang
          </h2>
          <p className="mt-1 text-sm text-perpusnas-gray-600 dark:text-slate-400">
            Program live dan talkshow yang segera disiarkan.
          </p>
        </div>
      </div>

      <div className="mt-5">
        {memuat ? (
          <Pemuatan pesan="Memuat acara mendatang..." />
        ) : acara.length === 0 ? (
          <Kosong
            judul="Belum ada acara mendatang"
            pesan="Pengumuman acara live akan muncul di sini setelah petugas menerbitkannya."
          />
        ) : (
          <ul className="grid gap-4 lg:grid-cols-2">
            {acara.map((item) => {
              const { hari, bulanTahun } = pecahTanggal(item.tanggal)
              return (
                <li key={item.id}>
                  <Link
                    to={`/acara/${item.id}`}
                    className="group flex h-full overflow-hidden rounded-2xl border border-slate-300/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-perpusnas-blue/50 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-400/50"
                  >
                    {/* Blok Tanggal (Kiri) */}
                    <div className="flex w-24 shrink-0 flex-col items-center justify-center gap-0.5 bg-gradient-to-br from-perpusnas-blue to-sky-700 px-3 py-4 text-center text-white dark:from-sky-900 dark:to-slate-800 sm:w-28">
                      <span className="text-2xl font-extrabold leading-none tracking-tight sm:text-3xl">
                        {hari}
                      </span>
                      <span className="text-[10px] font-semibold tracking-wider text-white/85 dark:text-sky-200">
                        {bulanTahun}
                      </span>
                    </div>

                    {/* Info & Aksi (Kanan) */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 px-4 py-4 sm:px-5">
                      <div>
                        <h3 className="line-clamp-1 text-base font-bold text-perpusnas-gray-900 transition-colors group-hover:text-perpusnas-blue dark:text-slate-100 dark:group-hover:text-sky-300">
                          {item.judul}
                        </h3>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-perpusnas-gray-600 dark:text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <Clock
                              size={13}
                              className="text-perpusnas-blue dark:text-sky-400"
                              aria-hidden="true"
                            />
                            {item.jam_mulai.slice(0, 5)} WIB
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Tv
                              size={13}
                              className="text-perpusnas-blue dark:text-sky-400"
                              aria-hidden="true"
                            />
                            {labelKanal(item.kanal)}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-end border-t border-slate-200 pt-2.5 dark:border-slate-700/80">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-perpusnas-blue transition-transform duration-200 group-hover:translate-x-0.5 dark:text-sky-300">
                          Lihat detail
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}