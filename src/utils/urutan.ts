export interface PunyaUrutan {
  urutan?: number | null
  nama?: string | null
  created_at?: string | null
}

export function normalisasiUrutan(nilai: unknown, fallback = 1): number {
  const angka = typeof nilai === 'number' ? nilai : Number(nilai)
  if (!Number.isFinite(angka)) return fallback
  const bulat = Math.trunc(angka)
  return bulat >= 1 ? bulat : fallback
}

export function bandingkanUrutan<T extends PunyaUrutan>(a: T, b: T): number {
  const ua = typeof a.urutan === 'number' && a.urutan >= 1 ? a.urutan : Number.MAX_SAFE_INTEGER
  const ub = typeof b.urutan === 'number' && b.urutan >= 1 ? b.urutan : Number.MAX_SAFE_INTEGER
  if (ua !== ub) return ua - ub

  const createdA = a.created_at ?? ''
  const createdB = b.created_at ?? ''
  if (createdA !== createdB) return createdA.localeCompare(createdB)

  return (a.nama ?? '').localeCompare(b.nama ?? '', 'id')
}