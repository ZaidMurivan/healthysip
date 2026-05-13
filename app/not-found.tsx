import Link from 'next/link'
import Button from './components/Button'

export default function NotFound() {
  return (
    <main className="w-full flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
      <div className="text-9xl mb-6">🧃</div>
      <h2 className="font-heading text-4xl font-bold text-dark mb-4">Waduh, Halaman Tidak Ditemukan!</h2>
      <p className="text-muted text-lg max-w-md mx-auto mb-8">
        Sepertinya minuman yang kamu cari tidak ada di menu kami, atau halamannya sudah dipindah.
      </p>
      <Link href="/">
        <Button size="lg">Kembali ke Beranda</Button>
      </Link>
    </main>
  )
}
