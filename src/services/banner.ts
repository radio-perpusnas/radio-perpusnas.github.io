import { supabase } from './supabase'
import { hapusGambar, jalurGambar, unggahGambar, type FolderAset } from './aset'

export type BannerBeranda = {
  id: string
  judul_baris1: string
  judul_baris2: string
  jadwal: string
  deskripsi: string
  warna_bg: string
  ikon: string
  gambar_path: string | null
  gambar_url: string | null
  tampilkan_teks: boolean
  tautan: string | null
  urutan: number
  aktif: boolean
  dibuat_pada?: string
  diubah_pada?: string
}

export type DraftBanner = {
  id: string | null
  judul_baris1: string
  judul_baris2: string
  jadwal: string
  deskripsi: string
  warna_bg: string
  ikon: string
  gambar: File | null
  gambar_path: string | null
  gambar_url: string | null
  hapusGambarLama: boolean
  tampilkan_teks: boolean
  tautan: string
  urutan: number
  aktif: boolean
}

type Galat = string | null

const FOLDER_BANNER = 'banner' as FolderAset

function tabelBanner() {
  // Cast ke any agar tidak error sebelum database.types.ts digenerate ulang
  return (supabase as any).from('banner_beranda')
}

function koneksi(): Galat {
  return supabase ? null : 'Koneksi ke studio belum tersedia. Periksa pengaturan Supabase.'
}

async function rapikanUrutanBanner(idPrioritas?: string, targetUrutan?: number): Promise<void> {
  if (!supabase) return
  const { data, error } = await tabelBanner()
    .select('id, urutan')
    .order('urutan', { ascending: true })
    .order('dibuat_pada', { ascending: true })

  if (error || !data) return

  const daftar = [...(data as Array<{ id: string; urutan: number }>)]

  if (idPrioritas && typeof targetUrutan === 'number') {
    const idxAsal = daftar.findIndex((item) => item.id === idPrioritas)
    if (idxAsal !== -1) {
      const [dipindah] = daftar.splice(idxAsal, 1)
      const idxTujuan = Math.min(Math.max(0, targetUrutan - 1), daftar.length)
      daftar.splice(idxTujuan, 0, dipindah)
    }
  }

  const perubahan = daftar
    .map((item, idx) => ({ id: item.id, urutanLama: item.urutan, urutanBaru: idx + 1 }))
    .filter((item) => item.urutanLama !== item.urutanBaru)

  if (perubahan.length === 0) return

  await Promise.all(
    perubahan.map((item) =>
      tabelBanner().update({ urutan: item.urutanBaru }).eq('id', item.id)
    )
  )
}

export async function ambilBannerPublik(): Promise<BannerBeranda[]> {
  if (!supabase) return []
  const { data, error } = await tabelBanner()
    .select('*')
    .eq('aktif', true)
    .order('urutan', { ascending: true })
    .order('dibuat_pada', { ascending: true })

  if (error) {
    console.error('[WBS] Gagal memuat banner:', error.message)
    return []
  }
  return (data ?? []) as BannerBeranda[]
}

export async function ambilSemuaBannerAdmin(): Promise<{ banner: BannerBeranda[]; galat: Galat }> {
  const galatKoneksi = koneksi()
  if (galatKoneksi) return { banner: [], galat: galatKoneksi }

  const { data, error } = await tabelBanner()
    .select('*')
    .order('urutan', { ascending: true })
    .order('dibuat_pada', { ascending: true })

  return {
    banner: (data ?? []) as BannerBeranda[],
    galat: error ? `Gagal memuat banner: ${error.message}` : null,
  }
}

export async function simpanBanner(draft: DraftBanner): Promise<{ id: string; galat: Galat }> {
  if (!supabase) return { id: '', galat: koneksi() }

  const id = draft.id ?? crypto.randomUUID()
  let gambarPath = draft.gambar_path
  let gambarUrl = draft.gambar_url
  const targetUrutan = Math.max(1, Number.isFinite(draft.urutan) ? draft.urutan : 1)

  try {
    if (draft.gambar) {
      gambarPath = jalurGambar(FOLDER_BANNER, id, draft.gambar)
      gambarUrl = await unggahGambar(FOLDER_BANNER, id, draft.gambar)
    } else if (draft.hapusGambarLama && draft.gambar_path) {
      await hapusGambar(draft.gambar_path)
      gambarPath = null
      gambarUrl = null
    }

    const sekarang = new Date().toISOString()
    const payload = {
      judul_baris1: draft.judul_baris1.trim(),
      judul_baris2: draft.judul_baris2.trim(),
      jadwal: draft.jadwal.trim(),
      deskripsi: draft.deskripsi.trim(),
      warna_bg: draft.warna_bg || 'bg-[#0B3B60]',
      ikon: draft.ikon || 'Radio',
      gambar_path: gambarPath,
      gambar_url: gambarUrl,
      tampilkan_teks: draft.tampilkan_teks,
      tautan: draft.tautan.trim() || null,
      urutan: targetUrutan,
      aktif: draft.aktif,
      diubah_pada: sekarang,
    }

    const respons = draft.id
      ? await tabelBanner().update(payload).eq('id', draft.id)
      : await tabelBanner().insert({ ...payload, id, dibuat_pada: sekarang })

    if (respons.error) return { id: '', galat: `Gagal menyimpan banner: ${respons.error.message}` }

    await rapikanUrutanBanner(id, targetUrutan)
    return { id, galat: null }
  } catch (error) {
    return { id: '', galat: error instanceof Error ? error.message : 'Gagal menyimpan banner.' }
  }
}

export async function hapusBanner(banner: BannerBeranda): Promise<Galat> {
  if (!supabase) return koneksi()
  const { error } = await tabelBanner().delete().eq('id', banner.id)
  if (error) return `Gagal menghapus banner: ${error.message}`

  await rapikanUrutanBanner()

  if (banner.gambar_path) {
    try {
      await hapusGambar(banner.gambar_path)
    } catch {
      // Baris sudah terhapus; file lama di storage tidak menghalangi.
    }
  }
  return null
}