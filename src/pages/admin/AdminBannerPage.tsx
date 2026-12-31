import { useEffect, useState, type FormEvent } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import UnggahGambarField from '../../components/admin/UnggahGambarField'
import { Kosong, Pemuatan } from '../../components/common/StateBox'
import { useNotifikasiGalat } from '../../hooks/useNotifikasiGalat'
import { PESAN_GAMBAR_TIDAK_VALID, terimaBerkas } from '../../services/aset'
import {
  ambilSemuaBannerAdmin,
  hapusBanner,
  simpanBanner,
  type BannerBeranda,
} from '../../services/banner'

export default function AdminBannerPage() {
  const [daftar, setDaftar] = useState<BannerBeranda[]>([])
  const [memuat, setMuat] = useState(true)
  const [galat, setGalat] = useState('')
  useNotifikasiGalat(galat)
  const [pesan, setPesan] = useState('')
  const [menampilkanForm, setMenampilkanForm] = useState(false)
  const [suntingId, setSuntingId] = useState<string | null>(null)

  const [judulBaris1, setJudulBaris1] = useState('')
  const [judulBaris2, setJudulBaris2] = useState('')
  const [jadwal, setJadwal] = useState('')
  const [deskripsi, setDeskripsi] = useState('')
  const [warnaBg, setWarnaBg] = useState('bg-[#0B3B60]')
  const [ikon, setIkon] = useState('Radio')
  const [tampilkanTeks, setTampilkanTeks] = useState(false)
  const [tautan, setTautan] = useState('')
  const [urutan, setUrutan] = useState(1)
  const [aktif, setAktif] = useState(true)
  const [berkas, setBerkas] = useState<File | null>(null)
  const [gambarPath, setGambarPath] = useState<string | null>(null)
  const [gambarUrl, setGambarUrl] = useState<string | null>(null)
  const [hapusGambarLama, setHapusGambarLama] = useState(false)

  const batasUrutan = suntingId ? Math.max(1, daftar.length) : daftar.length + 1

  async function muat(): Promise<void> {
    setMuat(true)
    const hasil = await ambilSemuaBannerAdmin()
    if (hasil.galat) setGalat(hasil.galat)
    setDaftar(hasil.banner)
    setMuat(false)
  }

  useEffect(() => {
    void muat()
  }, [])

  function isiForm(item?: BannerBeranda): void {
    setGalat('')
    setPesan('')
    setMenampilkanForm(true)
    setSuntingId(item?.id ?? null)
    setJudulBaris1(item?.judul_baris1 ?? '')
    setJudulBaris2(item?.judul_baris2 ?? '')
    setJadwal(item?.jadwal ?? '')
    setDeskripsi(item?.deskripsi ?? '')
    setWarnaBg(item?.warna_bg ?? 'bg-[#0B3B60]')
    setIkon(item?.ikon ?? 'Radio')
    setTampilkanTeks(item?.tampilkan_teks ?? false)
    setTautan(item?.tautan ?? '')
    setUrutan(item?.urutan ?? daftar.length + 1)
    setAktif(item?.aktif ?? true)
    setBerkas(null)
    setGambarPath(item?.gambar_path ?? null)
    setGambarUrl(item?.gambar_url ?? null)
    setHapusGambarLama(false)
  }

  async function simpan(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault()
    setGalat('')
    if (berkas && !terimaBerkas(berkas)) {
      setGalat(PESAN_GAMBAR_TIDAK_VALID)
      return
    }

    const hasil = await simpanBanner({
      id: suntingId,
      judul_baris1: judulBaris1,
      judul_baris2: judulBaris2,
      jadwal,
      deskripsi,
      warna_bg: warnaBg,
      ikon,
      gambar: berkas,
      gambar_path: gambarPath,
      gambar_url: gambarUrl,
      hapusGambarLama,
      tampilkan_teks: tampilkanTeks,
      tautan,
      urutan: Math.min(Math.max(1, urutan), batasUrutan),
      aktif,
    })

    if (hasil.galat) {
      setGalat(hasil.galat)
      return
    }

    setPesan(suntingId ? 'Banner diperbarui.' : 'Banner ditambahkan.')
    setMenampilkanForm(false)
    setSuntingId(null)
    await muat()
  }

  async function hapus(item: BannerBeranda): Promise<void> {
    setGalat('')
    const err = await hapusBanner(item)
    if (err) setGalat(err)
    else setPesan('Banner dihapus.')
    await muat()
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-perpusnas-blue">Banner Beranda</h1>
          <p className="mt-2 text-sm text-perpusnas-gray-600">
            Kelola foto banner paling atas di beranda. Rasio yang disarankan 16:6 (sekitar 1280×480 px).
          </p>
        </div>
        <button
          type="button"
          onClick={() => isiForm()}
          className="inline-flex items-center gap-2 rounded-full bg-perpusnas-blue px-5 py-2.5 text-sm font-bold text-white"
        >
          <Plus size={16} aria-hidden="true" />
          Tambah Banner
        </button>
      </div>

      {galat && (
        <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{galat}</p>
      )}
      {pesan && (
        <p role="status" className="mt-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">{pesan}</p>
      )}

      {menampilkanForm && (
        <section className="mt-6 rounded-2xl border border-perpusnas-blue/10 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-perpusnas-blue">{suntingId ? 'Sunting Banner' : 'Banner Baru'}</h2>
          <form onSubmit={(e) => void simpan(e)} className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <UnggahGambarField
                id="bn-gambar"
                label="Foto banner"
                nilai={gambarUrl}
                berkas={berkas}
                padaPilih={(file) => {
                  setBerkas(file)
                  if (file) setHapusGambarLama(false)
                }}
                padaHapus={() => {
                  setGambarUrl(null)
                  setHapusGambarLama(true)
                }}
                placeholder={`${import.meta.env.BASE_URL}placeholder-poster.svg`}
                bantuan="Jika foto sudah berisi teks desain banner, biarkan opsi 'Tampilkan teks di atas foto' tidak dicentang."
              />
            </div>

            <div className="md:col-span-2">
              <label className="inline-flex items-center gap-2 text-sm font-medium text-perpusnas-gray-900">
                <input
                  type="checkbox"
                  checked={tampilkanTeks}
                  onChange={(e) => setTampilkanTeks(e.target.checked)}
                  className="rounded border-perpusnas-blue/30"
                />
                Tampilkan teks judul &amp; deskripsi di atas foto banner
              </label>
            </div>

            <div>
              <label htmlFor="bn-j1" className="block text-sm font-semibold text-perpusnas-gray-900">Judul baris 1</label>
              <input id="bn-j1" value={judulBaris1} onChange={(e) => setJudulBaris1(e.target.value)} className="mt-2 w-full rounded-lg border border-perpusnas-blue/20 px-3 py-2.5 text-sm" />
            </div>
            <div>
              <label htmlFor="bn-j2" className="block text-sm font-semibold text-perpusnas-gray-900">Judul baris 2</label>
              <input id="bn-j2" value={judulBaris2} onChange={(e) => setJudulBaris2(e.target.value)} className="mt-2 w-full rounded-lg border border-perpusnas-blue/20 px-3 py-2.5 text-sm" />
            </div>
            <div>
              <label htmlFor="bn-jadwal" className="block text-sm font-semibold text-perpusnas-gray-900">Label / jadwal (opsional)</label>
              <input id="bn-jadwal" value={jadwal} onChange={(e) => setJadwal(e.target.value)} className="mt-2 w-full rounded-lg border border-perpusnas-blue/20 px-3 py-2.5 text-sm" />
            </div>
            <div>
              <label htmlFor="bn-urutan" className="block text-sm font-semibold text-perpusnas-gray-900">Urutan tampil</label>
              <input
                id="bn-urutan"
                type="number"
                min={1}
                max={batasUrutan}
                value={urutan}
                onChange={(e) => setUrutan(Number(e.target.value))}
                className="mt-2 w-full rounded-lg border border-perpusnas-blue/20 px-3 py-2.5 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="bn-deskripsi" className="block text-sm font-semibold text-perpusnas-gray-900">Deskripsi singkat (opsional)</label>
              <textarea id="bn-deskripsi" rows={2} value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} className="mt-2 w-full resize-y rounded-lg border border-perpusnas-blue/20 px-3 py-2.5 text-sm" />
            </div>
            <div>
              <label htmlFor="bn-warna" className="block text-sm font-semibold text-perpusnas-gray-900">Warna latar cadangan</label>
              <select id="bn-warna" value={warnaBg} onChange={(e) => setWarnaBg(e.target.value)} className="mt-2 w-full rounded-lg border border-perpusnas-blue/20 bg-white px-3 py-2.5 text-sm">
                <option value="bg-[#0B3B60]">Biru Perpusnas</option>
                <option value="bg-[#0d6268]">Toska</option>
                <option value="bg-[#7a2835]">Merah Marun</option>
                <option value="bg-[#2c2f7a]">Ungu Indigo</option>
              </select>
            </div>
            <div>
              <label htmlFor="bn-ikon" className="block text-sm font-semibold text-perpusnas-gray-900">Ikon cadangan</label>
              <select id="bn-ikon" value={ikon} onChange={(e) => setIkon(e.target.value)} className="mt-2 w-full rounded-lg border border-perpusnas-blue/20 bg-white px-3 py-2.5 text-sm">
                <option value="Radio">Radio</option>
                <option value="Mic">Mikrofon</option>
                <option value="BookOpen">Buku</option>
                <option value="Headphones">Headphones</option>
              </select>
            </div>
            <div className="flex items-center">
              <label className="inline-flex items-center gap-2 text-sm font-medium text-perpusnas-gray-900">
                <input type="checkbox" checked={aktif} onChange={(e) => setAktif(e.target.checked)} className="rounded border-perpusnas-blue/30" />
                Aktif (tampilkan di beranda)
              </label>
            </div>
            <div className="flex items-end justify-end gap-2">
              <button type="submit" className="rounded-full bg-perpusnas-blue px-6 py-3 text-sm font-bold text-white">Simpan</button>
              <button type="button" onClick={() => setMenampilkanForm(false)} className="rounded-full border border-perpusnas-blue/20 px-5 py-3 text-sm font-semibold text-perpusnas-blue">Batal</button>
            </div>
          </form>
        </section>
      )}

      <div className="mt-6">
        {memuat ? (
          <Pemuatan pesan="Memuat banner..." />
        ) : daftar.length === 0 ? (
          <Kosong judul="Belum ada banner khusus" pesan="Saat ini beranda masih memakai slide bawaan. Tambahkan banner baru lewat tombol di atas." />
        ) : (
          <div className="space-y-3">
            {daftar.map((item) => (
              <article key={item.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-perpusnas-blue/10 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className={`h-16 w-28 shrink-0 overflow-hidden rounded-lg ${item.warna_bg}`}>
                    {item.gambar_url && (
                      <img src={item.gambar_url} alt={item.judul_baris1 || 'Banner'} className="h-full w-full object-cover" />
                    )}
                  </div>
                  <div>
                    <h2 className="font-bold text-perpusnas-blue">
                      {`${item.judul_baris1} ${item.judul_baris2}`.trim() || 'Banner tanpa judul'}
                    </h2>
                    <p className="mt-1 text-xs text-perpusnas-gray-600">
                      Urutan {item.urutan} · {item.aktif ? 'Aktif' : 'Nonaktif'}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => isiForm(item)} aria-label={`Sunting ${item.judul_baris1}`} className="rounded-lg bg-perpusnas-blue-light p-2 text-perpusnas-blue">
                    <Pencil size={15} aria-hidden="true" />
                  </button>
                  <button type="button" onClick={() => void hapus(item)} aria-label={`Hapus ${item.judul_baris1}`} className="rounded-lg bg-red-50 p-2 text-red-800">
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}