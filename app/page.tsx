// app/page.tsx
import Link from 'next/link';
import Image from 'next/image';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex flex-col justify-between p-8 relative overflow-hidden">
      {/* Header / Logo */}
      <header className="w-full max-w-7xl mx-auto">
        <Image
          src="/favicon.png"
          alt="JasaWebSEO Logo"
          width={180}
          height={50}
          className="h-12 w-auto object-contain"
          priority
        />
      </header>

      {/* Main Hero Content */}
      <main className="flex-1 flex flex-col items-center justify-center text-center z-10 max-w-3xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
          Dashboard Monitoring Website Client
        </h1>
        <p className="text-gray-600 italic text-lg md:text-xl mb-8 max-w-2xl">
          Kelola data website client, pantau masa berlaku domain dan hosting, serta dapatkan pemberitahuan sebelum layanan berakhir.
        </p>

        <Link
          href="/login"
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg shadow-md hover:shadow-lg transition-all text-lg"
        >
          Login in
        </Link>
      </main>

      {/* Footer / Spacing */}
      <footer className="text-center text-xs text-gray-400 py-4">
        &copy; {new Date().getFullYear()} JasaWebSEO. All rights reserved.
      </footer>
    </div>
  );
}