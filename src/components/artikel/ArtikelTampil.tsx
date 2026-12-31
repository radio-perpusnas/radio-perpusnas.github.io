import { sanitasiHtml } from '../../utils/sanitasiHtml'

export default function ArtikelTampil({ isi }: { isi: string }) {
  return (
    <div
      className="isi-artikel text-slate-700 dark:text-slate-300"
      dangerouslySetInnerHTML={{ __html: sanitasiHtml(isi) }}
    />
  )
}
